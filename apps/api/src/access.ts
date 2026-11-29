import { readdirSync, readFileSync } from "node:fs";
import { extname, join } from "node:path";
import type { FastifyInstance } from "fastify";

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
