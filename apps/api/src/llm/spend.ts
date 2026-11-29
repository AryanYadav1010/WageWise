import { withTransaction, type Pool } from "../db/pool.ts";
import { AnswerModelError } from "./answer-model.ts";

export type ReserveSpend = (maxOutput: number) => Promise<(input: number, output: number) => Promise<void>>;

export function spendGuard(pool: Pool, dailyCents: number, monthlyCents: number, inputRate: number, outputRate: number): ReserveSpend {
  // Integer microdollars per token (equivalently dollars per million), rounded UP by the operator.
  // Reserve a full 2M-token input window, including provider-added schema tokens.
  const cost = (input: number, output: number) => input * inputRate + output * outputRate;
  return async maxOutput => {
    const reserved = cost(2_000_000, maxOutput);
    const day = await withTransaction(pool, async client => {
      const result = await client.query<{day: string}>("SELECT (CURRENT_TIMESTAMP AT TIME ZONE 'UTC')::date AS day");
      const currentDay = result.rows[0]!.day;
      for (const [kind, start, cap] of [
        ["month", currentDay.slice(0, 7) + "-01", monthlyCents],
        ["day", currentDay, dailyCents]
      ] as const) {
        if (reserved > cap * 10_000) throw new AnswerModelError("rate_limited", "Model spend ceiling reached");
        const row = await client.query(`
          INSERT INTO model_spend(period_kind, period_start, micro_usd) VALUES ($1, $2, $3)
          ON CONFLICT (period_kind, period_start) DO UPDATE SET micro_usd = model_spend.micro_usd + EXCLUDED.micro_usd
          WHERE model_spend.micro_usd + EXCLUDED.micro_usd <= $4`, [kind, start, reserved, cap * 10_000]);
        if (row.rowCount !== 1) throw new AnswerModelError("rate_limited", "Model spend ceiling reached");
      }
      return currentDay;
    });
    // Only refund after a definitive usage response. Crashes and uncertain failures keep the reservation.
    return async (input, output) => {
      if (!Number.isSafeInteger(input) || input < 0 || !Number.isSafeInteger(output) || output < 0) return;
      const refund = reserved - cost(input, output);
      if (!Number.isSafeInteger(refund) || refund <= 0) return;
      await withTransaction(pool, async client => {
        for (const [kind, start] of [["month", day.slice(0, 7) + "-01"], ["day", day]]) {
          await client.query("UPDATE model_spend SET micro_usd = micro_usd - $1 WHERE period_kind = $2 AND period_start = $3", [refund, kind, start]);
        }
      });
    };
  };
}
