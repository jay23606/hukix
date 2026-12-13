- Fireworks AI provider preset (fixes #468). `hukix --provider
  fireworks` resolves with only `FIREWORKS_API_KEY` set, following
  the cerebras pattern: `https://api.fireworks.ai/inference/v1`
  (OpenAI-compatible), default model
  `accounts/fireworks/models/gpt-oss-120b`, opt-in only and never
  auto-detected. Registered in the VS Code extension enum, the
  CLI reference and the providers guide. 1 new selftest.
