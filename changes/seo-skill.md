- New `seo` skill (fixes #516), adapted from the ECC skill of the
  same name and rewritten from scratch for Hukix: a unique title
  and meta description per page, one canonical URL per page, a
  sitemap and `robots.txt` that agree with the pages and each
  other, internal linking with descriptive anchors, structured
  data (JSON-LD) matching the visible content, and no keyword
  stuffing, audited with `site_info`/`site_check` and reported as
  a pass/fail checklist quoting the offending tag, with honest
  when-not-to-use limits. Ships in `.hukix/skills/seo/SKILL.md`
  with the other worked examples, is listed in
  `docs/writing-skills.md`, and the shipped-examples selftest now
  pins that it loads through the real loader with a one-line
  description.
