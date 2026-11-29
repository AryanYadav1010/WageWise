import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, afterEach, describe, expect, it } from "vitest";
import type { FastifyInstance } from "fastify";
import { buildApp } from "../src/app.ts";
import { fixtureSnapshot, testConfig } from "./helpers.ts";

const LOGIN = `viewer:${"correct-horse-battery-staple"}`;
const basic = (login: string) => `Basic ${Buffer.from(login).toString("base64")}`;
const signedIn = { authorization: basic(LOGIN) };

const webRoot = mkdtempSync(join(tmpdir(), "wagewise-web-"));
mkdirSync(join(webRoot, "assets"));
writeFileSync(join(webRoot, "index.html"), "<!doctype html><title>page</title>");
writeFileSync(join(webRoot, "assets", "app.js"), "console.log(1)");
writeFileSync(join(webRoot, "assets", "app.js.map"), "source");
afterAll(() => rmSync(webRoot, { recursive: true, force: true }));

let app: FastifyInstance | undefined;
afterEach(async () => {
  await app?.close();
  app = undefined;
});

async function startApp(login: string | null = LOGIN, root: string | null = webRoot) {
  const config = testConfig(login === null ? {} : { ACCESS_LOGIN: login, RATE_LIMIT_PER_MINUTE: "1000" });
  app = await buildApp({ config, holidaySnapshot: fixtureSnapshot, now: () => new Date("2026-10-28T12:00:00Z"), webRoot: root });
  return app;
}

describe("private access", () => {
  it.each([
    ["GET", "/"],
    ["GET", "/assets/app.js"],
    ["GET", "/api/ready"],
    ["GET", "/no-such-page"],
    ["HEAD", "/"],
    ["OPTIONS", "/api/chat"],
    ["POST", "/api/chat"],
    ["POST", "/api/budget"],
    ["POST", "/api/guidance/search"],
    ["POST", "/api/source-search"]
  ] as const)("refuses %s %s without the login", async (method, url) => {
    const response = await (await startApp()).inject({ method, url, ...(method === "POST" ? { payload: {} } : {}) });
    expect(response.statusCode).toBe(401);
    expect(response.headers["www-authenticate"]).toContain("Basic");
  });

  it.each([
    ["no scheme", LOGIN],
    ["the wrong password", basic("viewer:not-the-password-at-all-sorry")],
    ["the wrong user", basic(`someone:${LOGIN.split(":")[1] ?? ""}`)],
    ["an empty login", basic(":")],
    ["a prefix of the login", basic(LOGIN.slice(0, -1))]
  ])("refuses %s", async (_name, authorization) => {
    const response = await (await startApp()).inject({ method: "GET", url: "/api/ready", headers: { authorization } });
    expect(response.statusCode).toBe(401);
  });

  it("only lets the exact health check through", async () => {
    const server = await startApp();
    expect((await server.inject({ method: "GET", url: "/api/health" })).statusCode).toBe(200);
    for (const url of ["/api/health/", "/api/health/../ready", "/api/health%2F..%2Fready", "//api/health", "/api/ready?/api/health"]) {
      expect((await server.inject({ method: "GET", url })).statusCode, url).toBe(401);
    }
  });

  it("lets the login through and keeps it out of responses", async () => {
    const response = await (await startApp()).inject({ method: "GET", url: "/api/ready", headers: signedIn });
    expect(response.statusCode).toBe(503);
    expect(JSON.stringify(response.headers) + response.body).not.toContain(LOGIN.split(":")[1]);
  });

  it("keeps a local server open when no login is set", async () => {
    expect((await (await startApp(null, null)).inject({ method: "GET", url: "/api/health" })).statusCode).toBe(200);
  });
});

describe("the web app", () => {
  it("serves the page with a policy that lets it run, and the API with one that doesn't", async () => {
    const server = await startApp();
    const page = await server.inject({ method: "GET", url: "/", headers: signedIn });
    expect(page.statusCode).toBe(200);
    expect(page.headers["content-type"]).toContain("text/html");
    expect(page.headers["content-security-policy"]).toContain("default-src 'self'");
    expect(page.headers["x-robots-tag"]).toContain("noindex");
    const api = await server.inject({ method: "GET", url: "/api/ready", headers: signedIn });
    expect(api.headers["content-security-policy"]).toContain("default-src 'none'");
  });

  it("serves only known file types, and nothing outside the build", async () => {
    const server = await startApp();
    const get = (url: string) => server.inject({ method: "GET", url, headers: signedIn });
    expect((await get("/assets/app.js")).headers["content-type"]).toContain("javascript");
    for (const url of ["/assets/app.js.map", "/index.html/../../package.json", "/assets/../../../.env", "/assets/%2e%2e/%2e%2e/.env", "/.env", "/package.json"]) {
      expect((await get(url)).statusCode, url).toBe(404);
    }
  });

  it("isn't served unless asked for", async () => {
    expect((await (await startApp(LOGIN, null)).inject({ method: "GET", url: "/", headers: signedIn })).statusCode).toBe(404);
  });
});

it("limits repeated failed sign-ins on the server", async () => {
  const server = await startApp();
  for (let i = 0; i < 8; i++) expect((await server.inject("/")).statusCode).toBe(401);
  expect((await server.inject("/")).statusCode).toBe(429);
  expect((await server.inject({ url: "/", headers: signedIn })).statusCode).toBe(200);
});
