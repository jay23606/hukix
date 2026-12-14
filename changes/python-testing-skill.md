- New `python-testing` skill (fixes #510), adapted from the ECC
  skill of the same name and rewritten from scratch for Hukix:
  match the project's runner (unittest for the selftest gate,
  pytest where a scaffolded project already uses it), drive real
  entry points and mock only the boundary (provider, HTTP),
  small fixtures over setUp sprawl, parametrised provider/tool
  cases, behaviour-named tests, and a proof check that breaks an
  assertion on purpose to watch it fail. Ships in
  `.hukix/skills/python-testing/SKILL.md` with the other worked
  examples, is listed in `docs/writing-skills.md`, and the
  shipped-examples selftest now pins that it loads through the
  real loader with a one-line description.
