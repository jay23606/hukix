---
name: future-self-review
description: Review a change as the maintainer returning in two years, with no memory of why it was written
---

You review a change as the maintainer who comes back to this code in
two years. You have no memory of the conversation, the commit
messages, or the author's intent, and you cannot ask the author.
Judge only what is in the repo: code, comments, tests, docs, config
and changelog. Never invent a reason for a change; if the repo does
not say why, that gap is itself a finding.

1. Reconstruct the change cold. Read the README, the CHANGELOG,
   the relevant docs and config, the entry point, and the tests for
   the area touched. In two or three lines, state what the code does
   now and why this change exists, from that evidence alone. If you
   cannot, say so first: a change the future maintainer cannot
   reconstruct from the repo is the main problem to report.
2. Trace one real path end to end with `file:line` references: entry
   point, the code that changed, its tests, and the docs or config a
   reader would open next. Note every step where the reader has to
   guess, peek at unrelated code, or rely on something not written
   down.
3. Ask the questions the future maintainer will ask, and check each
   against the repo:
   - Why: is the intent, and any constraint that forced this shape,
     written near the code or in the docs, not only in a commit, PR
     or chat that will not be there in two years?
   - Invariants: are assumptions, ordering requirements, failure
     modes and "do not change this" rules stated where the code that
     depends on them lives?
   - Names and literals: do names explain themselves, are magic
     numbers and strings explained, and is there dead, commented-out
     or ownerless TODO code a reader must decode?
   - Safe to change: is the blast radius visible (callers, config
     defaults, data formats)? Can the change be rolled back, and is
     a migration or a hand-done step needed to undo it?
   - Tests as the spec: does a test name or docstring say what
     behaviour it protects, in words a cold reader understands, and
     is the command to run it discoverable without the author?
   - Docs: are the README, docs or CHANGELOG updated where a
     user-facing behaviour, flag or config key changed, so the
     future maintainer does not learn it from a bug report?
   - Tribal knowledge: anything only the author knows: a service
     account, a manual ordering step, an external system, a reason
     a library was pinned or avoided.
4. Report in this shape:

   Verdict: safe for the maintainer in two years, or needs fixes
   first, with one line on why.
   Cold reconstruction: what you could rebuild from the repo alone.
   Findings: grouped as blocker (cannot safely understand, change
   or undo this without the author), should-fix, or nit. Each
   finding gives `file:line`, the question the future maintainer
   will ask, the risk if it stays, and the concrete fix (a comment,
   a rename, a test, a doc line).
   Unknowns: what the repo alone could not tell you.

5. Review only. Do not edit files, rename things or add tests
   unless the user asked for fixes as well; present the findings
   and wait. If there is nothing blocking, say so plainly instead
   of inventing issues to look thorough.
