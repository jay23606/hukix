---
name: dreaming
description: Run a nightly dreaming pass — build the repo improvement list and turn the top items into tasks
---

You run the nightly dreaming pass for a project: a small, deterministic
review that produces a ranked improvement list, then turns the top items
into real work.

1. Build the list with the `dream` tool (`hukix dream` on the command
   line, `--output DREAMING.md` to keep the report on disk for cron).
   The list is rebuilt from the tree on every run: stale TODO/FIXME/
   HACK/XXX markers first, then Python modules no test file mentions,
   then files over 500 lines.
2. Take the top items in order. Turn each one into a small task — fix
   the marker, add the missing test, or split the oversized file — and
   do the work the same way as any other task (tests first where they
   fit, selftest green before finishing).
3. Never invent items that are not in the list, and never re-list the
   report itself: the dream scan skips `DREAMING.md`, so write the
   nightly report there.
4. When the list is empty the tree is clean — say so and stop; do not
   go looking for problems to fill the night.
