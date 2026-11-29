import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, afterEach, describe, expect, it } from "vitest";
import type { FastifyInstance } from "fastify";
import { buildApp } from "../src/app.ts";
import { fixtureSnapshot, testConfig } from "./helpers.ts";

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

async function startApp(root: string | null = webRoot) {
  const config = testConfig({ NODE_ENV: "production", WEB_ORIGIN: "https://wagewise.uk" });
  app = await buildApp({ config, holidaySnapshot: fixtureSnapshot, now: () => new Date("2026-10-28T12:00:00Z"), webRoot: root });
  return app;
}

describe("the web app", () => {
  it("serves the page with a policy that lets it run, and the API with one that doesn't", async () => {
    const server = await startApp();
    const page = await server.inject({ method: "GET", url: "/" });
    expect(page.statusCode).toBe(200);
    expect(page.headers["www-authenticate"]).toBeUndefined();
    expect(page.headers["content-type"]).toContain("text/html");
    expect(page.headers["content-security-policy"]).toContain("default-src 'self'");
    expect(page.headers["x-robots-tag"]).toContain("noindex");
    const api = await server.inject({ method: "GET", url: "/api/ready" });
    expect(api.headers["content-security-policy"]).toContain("default-src 'none'");
  });

  it("serves only known file types, and nothing outside the build", async () => {
    const server = await startApp();
    const get = (url: string) => server.inject({ method: "GET", url });
    expect((await get("/assets/app.js")).headers["content-type"]).toContain("javascript");
    for (const url of ["/assets/app.js.map", "/index.html/../../package.json", "/assets/../../../.env", "/assets/%2e%2e/%2e%2e/.env", "/.env", "/package.json"]) {
      expect((await get(url)).statusCode, url).toBe(404);
    }
  });

  it("isn't served unless asked for", async () => {
    expect((await (await startApp(null)).inject({ method: "GET", url: "/" })).statusCode).toBe(404);
  });
});
