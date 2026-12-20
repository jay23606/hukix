- New `upload-safety` skill (fixes #541): a detailed web skill
  for file uploads that cannot hurt the server or other users —
  allowlist types by content not just extension, size limits
  enforced server-side, storage outside the web root or under
  random names, scan/serve with safe content-type, per-user
  quotas, with a worked example whose proof check rejects a
  renamed executable by content. Listed in
  `docs/writing-skills.md`; shipped-examples selftests extended
  (no new test methods).
