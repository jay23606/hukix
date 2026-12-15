- New `tdd-workflow` skill (fixes #523), adapted from the ECC
  skill of the same name and rewritten from scratch for Hukix:
  red-green-refactor in small steps, the failing test written from
  the acceptance criteria and run red before any code, one
  behaviour per test, the smallest change to green, refactor only
  on green, and honest limits (spikes, throwaway scripts,
  prose-only changes). Ships in `.hukix/skills/tdd-workflow/SKILL.md`
  with the other worked examples, is listed in
  `docs/writing-skills.md`, and the shipped-examples selftest now
  pins that it loads through the real loader with a one-line
  description.
