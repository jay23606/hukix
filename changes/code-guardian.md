- New `/guardian [path]` command (fixes #368): code guardian warns
  before outsiders touch sensitive code. It walks the project
  (vendored/generated directories skipped), flags files whose path
  marks them sensitive — auth, passwords, secrets, tokens,
  credentials, sessions, permissions, payments, billing, crypto,
  key material (`.pem`/`.key`/`.p12`/`.pfx`) and `.env` files,
  matched on whole path tokens so `author.py` is not flagged — and
  checks each against `CODEOWNERS` (root, `.github/` or `docs/`,
  last matching rule wins). Sensitive files with no owner are
  listed as UNGUARDED with a warning, and a missing `CODEOWNERS`
  file is called out. Read-only and purely local; 3 new selftests.
