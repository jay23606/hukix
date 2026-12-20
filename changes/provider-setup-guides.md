- Provider setup guides (fixes #401): `docs/providers.md` gains a
  "Verify your setup" section (`hukix doctor` / `/doctor` checkup, how
  to read its endpoint result, and a one-turn smoke test), names the
  `compatible` alias in the summary table, and fixes a sentence the
  small-model subsection had orphaned. `TestProviderGuides` now also
  derives its checklist from the code — every `CONFIG_PROVIDERS`
  entry, `PROVIDER_KEY_ENVS` variable and local-preset base URL /
  base-URL variable / default model must appear in the guide — so a
  new provider cannot ship undocumented.
