- New `agent-self-evaluation` skill (fixes #412), adapted from the
  ECC agent-self-evaluation skill for Hukix: self-rate a non-trivial
  task's output on 5 axes (accuracy, completeness, clarity,
  actionability, conciseness) with evidence for every score below 5.
  Ships in `.hukix/skills/agent-self-evaluation/` as `SKILL.md` plus
  supporting files — evaluation criteria, the report template, the
  worked high/low-score examples, the hook integration guide
  (rewritten for the Hukix `.hukix.json` hooks mapping) and the
  stdlib-only evaluator script — adapted to the Hukix skill format
  (frontmatter `name` and a one-line trigger description, no
  references to skills that do not exist in Hukix). Listed in
  `docs/writing-skills.md` and the README alongside the existing
  skill examples (including `backend-patterns`), and the
  shipped-examples selftests assert it loads through the real loader,
  is usable via `use_skill`, ships its supporting files, and its
  evaluator script runs.
