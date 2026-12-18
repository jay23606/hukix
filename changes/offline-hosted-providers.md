- `--offline` now refuses the fireworks, xai, azure and bedrock
  providers (fixes #625). `HOSTED_PROVIDER_NAMES` is derived from
  `CONFIG_PROVIDERS` minus the local presets and the
  OpenAI-compatible names instead of being hand-listed, so a newly
  added hosted provider is refused by `--offline` and by offline
  config validation until it is deliberately classified local or
  compatible. Selftest coverage asserts every `CONFIG_PROVIDERS`
  entry is classified hosted, local or compatible, and that every
  hosted provider is refused as the offline provider and fallback.
