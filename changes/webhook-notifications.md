- Webhook notifications on task completion (fixes #386). Configure
  endpoints with the `webhooks` key in `.hukix.json` (URL strings or
  objects with `events`, `headers`, an HMAC `secret` sent as
  `X-Hukix-Signature`, and `timeout`), the `HUKIX_WEBHOOK_URL`
  environment variable, or repeatable `--webhook-url` flags, and
  Hukix POSTs one JSON payload (stop reason, prompt and result
  secret-redacted and truncated, steps, usage, cost) when a turn
  finishes. Delivery is a single best-effort attempt that warns once
  per failing URL and never fails the task; `--no-network` skips it,
  sub-agent turns never notify, and project-supplied entries load
  only in a trusted folder. Selftest coverage added in
  `TestWebhookNotifications`.
