import { createHash, timingSafeEqual } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { extname, join } from "node:path";
import type { FastifyInstance } from "fastify";

const sha256 = (value: string) => createHash("sha256").update(value).digest();

/** Puts every page and API route behind one login. Only the platform's health check gets through without it. */
export function requireLogin(app: FastifyInstance, login: string): void {
  const failedAttempts = app.createRateLimit({ max: 8, timeWindow: "1 minute" });
  const expected = sha256(`Basic ${Buffer.from(login).toString("base64")}`);
  app.addHook("onRequest", async (request, reply) => {
    if (request.url === "/api/health") return;
    // Hashed so the comparison takes the same time whatever was sent, including its length.
    if (timingSafeEqual(sha256(request.headers.authorization ?? ""), expected)) return;
    const limit = await failedAttempts(request);
    if (!limit.isAllowed && limit.isExceeded) return reply.code(429).header("retry-after", limit.ttlInSeconds).send({ error: "RATE_LIMITED", requestId: request.id });
    return reply.code(401).header("www-authenticate", 'Basic realm="WageWise evaluation preview", charset="UTF-8"')
      .send({ error: "LOGIN_REQUIRED", message: "Sign in to continue.", requestId: request.id });
  });
}

const CONTENT_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".woff2": "font/woff2"
};

/** Serves the built web app from memory. Each file is its own route, so no request can reach anything else on disk. */
export function registerWebApp(app: FastifyInstance, root: string): void {
  for (const file of readdirSync(root, { recursive: true, encoding: "utf8" })) {
    const type = CONTENT_TYPES[extname(file)];
    if (type === undefined) continue;
    const body = readFileSync(join(root, file));
    app.get(file === "index.html" ? "/" : `/${file}`, (_request, reply) => reply.type(type).send(body));
  }
}
