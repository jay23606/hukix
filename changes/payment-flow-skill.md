- New `payment-flow` skill (fixes #542): a detailed web skill for
  building and reviewing checkout and payment flows — the full
  total shown before payment, idempotent charging, a failure-path
  table for decline, timeout and duplicate submit, signature-
  verified webhooks as the source of truth, reconciliation from
  the provider, and a test-mode walkthrough before live keys, with
  a worked example and proof check. Listed in
  `docs/writing-skills.md`; shipped-examples selftests extended
  (no new test methods).
