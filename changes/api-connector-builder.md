- New shipped `api-connector-builder` skill (fixes #406): the ECC
  skill of the same name adapted for Hukix, so adding an API
  connector or provider starts from the host repo's existing
  integration pattern instead of vendor docs alone. The body names
  Hukix's own surfaces with their registration steps — a
  `make_provider` branch with `CONFIG_PROVIDERS`,
  `PROVIDER_KEY_ENVS` and a `docs/providers.md` section, an MCP
  entry checked with `hukix config validate`, a built-in tool
  (`TOOL_SPECS` plus `TOOL_FUNCS`, the README Tools table row, and
  a read-only/write classification), or a plugin bundle checked
  with `hukix plugins validate` — plus the house rules for auth
  (name the env var, never the value), transient-only retry with
  `Retry-After`, and hermetic tests in `tests/selftest.py`. Ships
  in `.hukix/skills/api-connector-builder/`, is listed in
  `docs/writing-skills.md` and the README alongside the existing
  skill examples, and the shipped-examples selftests assert it
  loads through the real loader and is usable via `use_skill`.
