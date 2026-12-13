- INTENT.md support (fixes #343, Memory Code v1): when `INTENT.md`
  (or `.hukix/INTENT.md`) is present, it is loaded into the system
  context on session start — after project memory, before planning —
  with a one-line notice, so the agent reads why the project exists
  and what must not change before it plans. A missing file is a
  silent no-op, and an untrusted folder contributes no intent, like
  project memory. New `/intent` command views it; `/intent edit`
  opens it in `$VISUAL`/`$EDITOR` (creating a template first when
  missing) and applies edits to the running session. 5 new selftests.
