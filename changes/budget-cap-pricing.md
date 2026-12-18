- The `--max-budget-usd` / `--task-budget-usd` caps now price each call
  through the session cost meter — the built-in price table, `.hukix.json`
  `pricing` overrides and cached-input rates — instead of a second,
  stale three-model table, so a free model costs $0 against the cap, an
  opus model is charged its real rates, and overrides win (fixes #628).
  Genuinely unpriced usage still counts against the cap at the
  conservative $3/$15 per-1M fallback. Covered by new `TestMaxBudgetUsd`
  selftests (free model, opus, override, unpriced fallback, and the cap
  end to end).
