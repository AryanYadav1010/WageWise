import { afterEach, beforeEach, expect, it } from "vitest";
import { spendGuard } from "../src/llm/spend.ts";
import { createMigratedDatabase, type TestDatabase } from "./db-helpers.ts";

let db: TestDatabase;
beforeEach(async () => { db = await createMigratedDatabase(); });
afterEach(async () => { await db.drop(); });

it.each([[201, 1000], [1000, 201]])("bounds concurrent reservations with caps %i/%i cents", async (day, month) => {
  const first = spendGuard(db.pool, day, month, 1, 2);
  const restarted = spendGuard(db.pool, day, month, 1, 2);
  const results = await Promise.allSettled([first(1200), restarted(1200)]);
  const successes = results.filter(result => result.status === "fulfilled");
  expect(successes).toHaveLength(1);
  await expect(restarted(200)).rejects.toThrow("ceiling");
  await successes[0]!.value(30, 10);
  const totals = await db.pool.query("SELECT micro_usd FROM model_spend");
  expect(totals.rows).toEqual([{micro_usd: "50"}, {micro_usd: "50"}]);
  await expect(restarted(200)).resolves.toBeTypeOf("function");
});
