- **No stale selftest count in the PR template** (fixes #311) — the
  README no longer pins a suite size and its guard test asserts the
  opposite, but the PR template's example result still showed an
  old concrete count; it is now a placeholder, and the existing
  `TestReadmeSelftestCount` guard (plus `scripts/check_counts.py`)
  also rejects a concrete count there. No selftests added.
