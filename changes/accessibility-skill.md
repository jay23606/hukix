- New `accessibility` skill (fixes #352), adapted from the ECC
  accessibility skill for Hukix scaffolds: semantic HTML before ARIA,
  keyboard operability with visible focus, labelled controls,
  announced form errors, contrast and reduced-motion checks, verified
  with a keyboard-only pass and `loophalt_scan`. Ships in
  `.hukix/skills/accessibility/`, is listed in
  `docs/writing-skills.md`, and the shipped-examples selftests assert
  it loads through the real loader and is usable via `use_skill`.
