- New `link-check` skill (fixes #538), detailing the web-skills
  batch entry in original wording: crawl internal links including
  anchors (path and fragment checked as two claims), normalise
  before judging, check external links with a timeout and a HEAD
  request first, distinguish 404 from redirect chains, report
  every broken target with its linking page, then fix at the
  source and re-run the whole crawl until it comes back clean.
  Ships in `.hukix/skills/link-check/SKILL.md` with the other
  worked examples, is listed in `docs/writing-skills.md`, and the
  shipped-examples selftest now pins that it loads through the
  real loader with a one-line description.
