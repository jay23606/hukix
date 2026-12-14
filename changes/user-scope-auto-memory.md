- Persistent memory across projects (fixes #356). The `remember`
  tool gains `scope: "user"`: the fact is saved to
  `~/.hukix/memory.md` (plain Markdown, same secret refusal, dedupe
  and cap as project scope) and loads into every later session in
  every project, right after the user-level memory file — including
  untrusted-folder sessions, since the file is the user's own.
  Project scope (`.hukix/memory.md`) is unchanged and stays the
  default; `/memory` now lists both scopes under their own
  headings, and the dry-run preview names the file it would write.
  New selftests cover cross-project recall, untrusted-folder
  loading, scope validation, per-scope dedupe and the listing.
