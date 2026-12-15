- New `typescript-patterns` skill (fixes #512), adapted from the
  ECC skill of the same name and rewritten from scratch for Hukix:
  strict mode, discriminated unions for tool results, `unknown`
  over `any` at boundaries, type guards for API payloads, and
  exhaustive `never` switch checks, with a worked example whose
  snippets compile under `tsc --strict`. Ships in
  `.hukix/skills/typescript-patterns/SKILL.md` with the other
  worked examples, is listed in `docs/writing-skills.md`, credits
  ECC as the inspiration in its footer, and the shipped-examples
  selftest now pins that it loads through the real loader with a
  one-line description.
