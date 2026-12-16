- New `prompt-optimizer` skill (fixes #526): shipped skill at
  `.hukix/skills/prompt-optimizer/SKILL.md`, adapted from the ECC
  `prompt-optimizer` skill (affaan-m/ECC, MIT) and rewritten from
  scratch in original wording, with ECC credited in the footer.
  It sharpens a vague request before building starts: extract the
  goal, constraints and output format, keep the user's words for
  names and numbers, ask at most three clarifying questions, and
  restate the sharpened prompt for approval. Includes one worked
  example end to end, three vague prompts shown sharpened with
  the clarifying questions needed, a proof check, and honest
  when-NOT-to-use limits. Registered in `docs/writing-skills.md`
  and asserted by the shipped-examples selftest.
