- New `detail-team-process` skill (fixes #400): details 50 team and
  process skills — standups, planning, reviews, incidents, RFCs/ADRs,
  onboarding, estimation, triage, launch and deprecation among them —
  each with its trigger, concrete steps and a verify/pitfall line,
  grounded in Hukix surfaces (`spawn_agent`, `/friendly-review`,
  `/memory`, `loophalt_scan`). Ships in
  `.hukix/skills/detail-team-process/`; the shipped-examples selftests
  assert it loads, carries all 50 numbered skills within the body
  limit, and is usable via `use_skill`.
