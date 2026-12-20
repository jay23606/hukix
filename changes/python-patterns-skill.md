- New `python-patterns` skill (fixes #511), adapted from the ECC
  skill of the same name and rewritten from scratch for Hukix:
  dataclasses for config instead of loose dicts, context managers
  for anything that must be closed, `pathlib` over string paths,
  explicit error types raised with context (Hukix's `ToolError`
  as the model), no mutable default arguments, and never a bare
  `except:` — each pattern with a before/after snippet that runs
  as-is, plus a worked example and a proof check. Ships in
  `.hukix/skills/python-patterns/SKILL.md` with the other worked
  examples, is listed in `docs/writing-skills.md`, and the
  shipped-examples selftest now pins that it loads through the
  real loader with a one-line description.
