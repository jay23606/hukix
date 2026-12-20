---
name: context-budget
description: Use when a long Hukix session risks context overflow — budget files, tool output and checkpoints before compaction
---

Long agent sessions rarely die because the task is hard; they die
because the context fills with exploration nobody needs any more,
and compaction then summarises away the one detail that mattered.
Treat context as a budget you spend deliberately: on the files
that matter, in summaries instead of raw output, with state
checkpointed before anything is compacted.

## When to use it

- A session is getting long, the same files keep being re-read,
  or a context-overflow / compaction warning appears.
- Starting a big task in a big repo: decide up front what earns
  a place in context and what gets summarised or skipped.
- Handing work to a sub-agent, or resuming after compaction,
  when the next step depends on decisions made hours ago.

## When NOT to use it

- The task is small and the relevant files fit comfortably:
  budgeting a three-file fix is overhead, just read them.
- You are debugging and the exact bytes matter (a failing test's
  full output, a diff under review). Summarising away the
  evidence to save tokens trades a cheap resource for the only
  copy of the truth — keep it, and drop something else.

## Workflow

1. **Measure before assuming.** Check how full the context
   actually is and what is eating it (Hukix reports usage per
   turn; `/cost` shows the session total) before dropping
   anything. "It feels long" is not a measurement, and the
   biggest spender is usually tool output, not the files you
   meant to read.
2. **Spend on the files that matter.** Read the entry point and
   the files the change touches in full; skim or grep the rest
   for the one symbol you need instead of loading whole modules
   "for background". A search result line costs almost nothing;
   a 2,000-line file you never edit costs its whole length on
   every later turn.
3. **Summarise tool output as you go.** After a test run, a log
   dump or a directory listing, write down the three facts you
   will act on ("baseline 1,152 OK, skipped=1; failure is in
   TestX; the flag is `--dry-run`") and let the raw output go.
   Future turns need the conclusion, not the transcript. Never
   paste a whole file back into the conversation to "show your
   work" — cite the path and the line.
4. **Drop stale exploration.** Dead-end hypotheses, superseded
   plans, files read for a task that changed direction: name
   them as dropped in your next summary so compaction does not
   lovingly preserve them. If a fact might matter later, it
   belongs in a file in the repo (a note, a changes fragment),
   not in context.
5. **Checkpoint state before compaction.** Before `/compact` (or
   when overflow looks near), write a short checkpoint: the
   goal, decisions made and why, files changed, test evidence,
   and the exact next step. Put it where it survives — the
   session, a scratch file, the PR body — not only in the
   transcript that is about to be summarised. After compaction,
   re-read the checkpoint first and verify one or two facts
   against the repo before trusting the summary.
6. **Re-budget at phase changes.** Exploration, implementation
   and verification need different context. When the phase
   changes, deliberately release the previous phase's material
   (the rejected approaches, the full test log) and load only
   what the next phase touches.

## Worked example: budgeting a sample task

Task: "Add a `--dry-run` flag to Hukix." Measured first: the
session is at roughly 60% after exploration, mostly one full
read of `hukix.py` and two test logs.

| Item | Decision | Why |
|---|---|---|
| `hukix.py` argument parsing + `run_tool` | Keep in full | The change lives there; every edit needs exact context |
| Rest of `hukix.py` (providers, REPL) | Drop to grep-on-demand | Read for background, never edited; a symbol search re-fetches any line in one call |
| Two full selftest logs (~900 lines each) | Summarise to "baseline 893 OK skipped=1; dry-run tests +7" | The conclusion is the evidence; the logs are reproducible by re-running |
| Three rejected designs from exploration | One line each: what and why rejected | Prevents re-litigating them after compaction without keeping the debate |
| `docs/cli-reference.md` flag table | Keep the table only | The PR edits it; the rest of the doc is one grep away |
| Checkpoint note | Written before `/compact`: goal, design chosen, files touched, next step = wire REPL toggle | Survives compaction verbatim; verified against `git diff` after |

Result: the implementation phase starts near 25% instead of 60%,
compaction (when it comes) summarises conclusions instead of raw
logs, and nothing dropped was unrecoverable — every dropped item
is either reproducible (re-run, re-grep) or recorded (checkpoint,
rejected-design lines).

## Proof check

- After budgeting, state the goal, the last decision and the
  next step from memory of the checkpoint alone; if you cannot,
  the checkpoint is incomplete — fix it before compacting.
- Every dropped item is either reproducible in one tool call or
  written down somewhere that survives compaction. Anything
  neither kept, summarised nor reproducible was not budgeted, it
  was lost.
- Re-measure after the next phase: usage should reflect the new
  phase's files, not the accumulated whole session.
- Run `loophalt_scan` on any files the task changed, as usual —
  a tidy context is not a substitute for verification.

---

*Inspired by the ECC `context-budget` skill (affaan-m/ECC, MIT),
rewritten from scratch for Hukix; no ECC text is copied here.*
