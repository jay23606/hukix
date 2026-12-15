- New `codebase-onboarding` skill (fixes #528), adapted from the ECC
  codebase-onboarding skill for Hukix in original wording: read the
  README and CONTRIBUTING first, find entry points and the test
  command, run the suite for a baseline before editing, map the
  module layout and conventions (naming, errors, logging), and fill
  in the onboarding report template — the worked example is this
  repo. Ships in `.hukix/skills/codebase-onboarding/`, is listed in
  `docs/writing-skills.md`, and the shipped-examples selftests assert
  it loads through the real loader and is usable via `use_skill`.
