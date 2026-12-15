- New `postgres-patterns` skill (fixes #518): shipped skill at
  `.hukix/skills/postgres-patterns/SKILL.md`, adapted from the ECC
  skill and rewritten from scratch — EXPLAIN-first indexing with
  a before/after plan, constraints in the schema not just the app,
  short transactions around multi-write flows, connection pooling,
  killing N+1 with joins/LATERAL, a worked bookings example, a
  proof check, and honest limits (when NOT to use it). Registered
  in `docs/writing-skills.md` and asserted by the shipped-examples
  selftest.
