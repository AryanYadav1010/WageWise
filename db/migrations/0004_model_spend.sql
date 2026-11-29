-- Aggregate UTC reservations only. No user identifiers, prompts or answers.
CREATE TABLE model_spend (
  period_kind text NOT NULL CHECK (period_kind IN ('month', 'day')),
  period_start date NOT NULL,
  micro_usd bigint NOT NULL CHECK (micro_usd >= 0),
  PRIMARY KEY (period_kind, period_start)
);
