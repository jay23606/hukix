- Future Self Review skill (fixes #376). A shipped worked
  example in `.hukix/skills/future-self-review/` reviews a change
  as the maintainer returning in two years, with no memory of why
  it was written: reconstruct the change cold from the repo, trace
  one real path with `file:line`, and report a verdict plus
  blockers (hidden intent, unstated invariants, unsafe rollback,
  tribal knowledge) with unknowns called out instead of guessed.
  Review-only unless fixes are asked for, and listed in the README
  and `docs/writing-skills.md` alongside `release-notes` and
  `test-writing`. Selftests cover the skill loading from the repo
  root, its catalogue entry, and `use_skill` returning its
  cold-start review steps.
