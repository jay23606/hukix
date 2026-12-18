- Cost estimates now cover every hosted provider's default
  model (fixes #629): `DEFAULT_PRICES` gains list-price rows
  for deepseek (`deepseek-chat`, peak), cerebras and fireworks
  (`gpt-oss-120b`), xai (`grok-4.7`, under-200K tier), azure
  (`gpt-4.1`, Global Standard), bedrock (the US-profile
  Sonnet 4.5 default at its 10% regional premium, plus the
  bare/global ids), openrouter (the `:free` default,
  explicitly) and iteracompute (`deepseek-v4.1-flash`), so
  `/cost` and cost_lens report a number instead of unknown.
  Default models now live in one `PROVIDER_DEFAULT_MODELS`
  table that `_make_provider` reads, and a selftest asserts
  every hosted default prices to a number.
