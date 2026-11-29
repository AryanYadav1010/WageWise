import { buildApp } from "./app.ts";
import { loadConfig, loadLocalEnvFile } from "./config.ts";
import { BgeSmallProvider } from "./embeddings/bge-provider.ts";
import { createPool } from "./db/pool.ts";
import { loadHolidaySnapshot } from "./domain/bank-holidays.ts";
import { createChat, createGuidanceSearch } from "./services.ts";

loadLocalEnvFile();
const config = loadConfig();

// A person is waiting: a slow search should fail and fall back quickly, unlike a batch job.
const API_QUERY_TIMEOUT_MS = 10_000;
const pool = config.DATABASE_URL === undefined ? null : createPool(config.DATABASE_URL, "wagewise-api", API_QUERY_TIMEOUT_MS);
const guidanceSearch = pool === null ? null : createGuidanceSearch(config, pool);
const app = await buildApp({
  config,
  holidaySnapshot: loadHolidaySnapshot(),
  now: () => new Date(),
  guidanceSearch,
  chat: guidanceSearch === null || pool === null ? null : createChat(config, guidanceSearch, pool),
  checkDatabase: pool === null ? null : async () => {
    if (config.EMBEDDING_PROVIDER === "none") throw new Error("Semantic retrieval disabled");
    const ready = await pool.query("SELECT 1 FROM retrievable_chunks rc JOIN chunk_embeddings e USING (chunk_id) WHERE e.model_id = $1 LIMIT 1", [new BgeSmallProvider().modelId]);
    if (!ready.rowCount) throw new Error("No indexed guidance");
    await pool.query("SELECT 1 FROM model_spend LIMIT 1");
  },
  webRoot: config.NODE_ENV === "production" ? new URL("../../web/dist", import.meta.url).pathname : null
});
app.addHook("onClose", async () => { await pool?.end(); });
if (config.ANTHROPIC_API_KEY !== undefined && config.SEARCH_MIN_SIMILARITY === undefined) {
  app.log.warn("chat disabled: SEARCH_MIN_SIMILARITY is not set (calibrate it with npm run eval:retrieval)");
}

try {
  await app.listen({ port: config.PORT, host: config.HOST });
  // Load the model now, so a restart can't leave the first visitor with keyword matches while it loads.
  if (config.NODE_ENV === "production") {
    guidanceSearch?.({ query: "tax code", nation: null, asOfDate: new Date().toISOString().slice(0, 10), limit: 1 }, app.log)
      .catch(() => app.log.warn("warm-up search failed"));
  }
} catch {
  app.log.error("Unable to start API");
  process.exitCode = 1;
}
