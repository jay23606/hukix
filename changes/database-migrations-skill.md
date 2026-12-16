- New `database-migrations` skill (fixes #517), adapted from the ECC
  database-migrations skill and rewritten from scratch:
  expand-migrate-contract zero-downtime schema change, reversible
  migrations with the `down` written first, backfills in bounded
  idempotent batches, never editing a shipped migration, and the
  rollback tested up/down/up, with a worked up/down example that
  runs against scratch SQLite. Ships in
  `.hukix/skills/database-migrations/`, is listed in
  `docs/writing-skills.md`, and the shipped-examples selftests assert
  it loads through the real loader and is usable via `use_skill`.
