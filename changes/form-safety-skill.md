- New `form-safety` skill (fixes #531): a detailed web skill for
  forms that validate on both sides — client validation for speed,
  server validation for truth, same rules from one source where
  possible, inline errors tied to fields, never trust hidden
  fields or prices from the client, with a worked example whose
  proof check rejects a tampered submission server-side. Listed
  in `docs/writing-skills.md`; shipped-examples selftests extended
  (no new test methods).
