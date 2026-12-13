- New `agent-security-hardening` skill (fixes #353), adapted from the
  ECC agent-security-hardening skill for Hukix: untrusted tool results
  and prompt injection, least-privilege tool lists, approval gates for
  irreversible actions, secret redaction, bounded runs and auditable
  logs, verified with scripted-provider selftests and `loophalt_scan`.
  Ships in `.hukix/skills/agent-security-hardening/`, is listed in
  `docs/writing-skills.md`, and the shipped-examples selftests assert
  it loads through the real loader and is usable via `use_skill`.
