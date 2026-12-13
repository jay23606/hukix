- Config hierarchy: user, project and project-local config with clear
  precedence (fixes #84). Personal defaults live in
  `~/.hukix/config.json`, checked-in project settings in
  `.hukix.json`, and personal per-project overrides in
  `.hukix.local.json` (gitignored). Later layers override scalars,
  lists concatenate (duplicates removed) and dicts merge key-wise;
  `hukix config show` prints the effective config with each value's
  source layer annotated, `hukix config validate` and `hukix
  doctor` check every layer, and CLI flags still override all layers
  for the run. 13 new selftests.
