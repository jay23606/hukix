---
name: verification-loop
description: Use before reporting work done: state a falsifiable claim, run the check, read the output, attach evidence
---

# Verification loop

Proof receipts are core to Hukix, and this loop is how one is earned.
The rule underneath every step: never report "done" from intention.
You report what a check actually showed, or you say plainly that no
check has run yet.

## When to use it

- Before telling the user a fix, feature, refactor or document is
  finished, working, merged or shipped.
- When a claim is about to leave the session: a PR description, a
  changelog fragment, a status update, a number quoted to the user.
- Whenever you catch yourself writing "should work now" — that
  sentence is the loop asking to be run.

## The workflow

1. **State the claim so it can fail.** Write one sentence that a
   check could prove wrong: not "the parser is fixed" but "the
   parser accepts a trailing comma and the selftest that covers it
   passes". Name the exact behaviour, the exact input or scope, and
   what "passing" looks like. If no imaginable output would change
   your mind, the claim is a mood, not a claim — sharpen it first.
2. **Run the check that could falsify it.** Pick the cheapest check
   that would actually catch the failure you are worried about: the
   repo's own test command (`python3 -m unittest tests.selftest`
   here), a targeted reproduction script, loading the page, reading
   the file back from disk. A check that cannot fail — re-reading
   your own diff, asking the same model that wrote the code — proves
   nothing. Prefer the project's real gate over a proxy for it.
3. **Read the actual output.** Not the exit code alone, and never
   your memory of what the output usually says. Read the test count,
   the failing names, the numbers in the receipt. A suite that
   "passed" while running zero tests, or a count that dropped since
   the last run, is a failure wearing a green coat. Quote the line
   that matters; if you cannot find it in the output, it did not
   happen.
4. **Fix and re-run.** When the check fails, the loop is working —
   that is its job. Fix the cause the output names, not the symptom
   nearest the cursor, then run the same check again, unchanged.
   Do not weaken the check to make it pass: no deleting the failing
   test, no loosening the assertion, no narrowing the claim after
   the fact so the failure falls outside it. If the claim itself was
   wrong, say so and restate it openly at step 1.
5. **Attach the evidence.** The report carries the receipt: the exact
   command, the exact result (counts, not adjectives), and where the
   work lives (PR link, file path, commit). "Ran the selftest —
   1,140 tests, OK (skipped=1)" can be checked by anyone; "all tests
   pass" cannot. Evidence first, conclusion second, every time.

## Worked example

A contributor fixes a bug where Hukix's skill loader silently drops
a skill whose description spans two lines.

- **Claim:** "A skill with a two-line description now loads, and the
  shipped-examples selftest still passes."
- **Falsifying check:** add the two-line skill to a scratch project,
  load it through the real loader, and run
  `python3 -m unittest tests.selftest`. The first run fails:
  `AssertionError: 'two-line' not found in skills` — the loader is
  still stopping at the first line. Good: the check caught what
  intention would have shipped.
- **Fix:** the loader joins continuation lines of the frontmatter
  description instead of discarding them, and a regression test
  covers the two-line case by name.
- **Re-run:** same command, same check. Output now reads
  `Ran 1141 tests ... OK (skipped=1)`, and the scratch skill loads
  with its full description. The count went *up* by one — the new
  regression test — which is itself part of the evidence.
- **Receipt in the PR:** "Fixes #NNN. Verification:
  `python3 -m unittest tests.selftest` — Ran 1141 tests, OK
  (skipped=1); two-line description regression test added."

Notice what never appears: "should be fixed now". Every sentence in
the report traces to a line of output somebody else can reproduce.

## When NOT to use it

- Pure opinion or taste — naming, wording, layout preference. There
  is no falsifying check for "this reads better"; say it is a
  judgement call instead of dressing it as verification.
- When no check can run in this environment (no network, missing
  credentials, hardware you cannot reach). The loop then ends at
  step 1 with an honest "unverified, because …" — never with a
  borrowed receipt from a different run, machine or commit.

## Proof check

Before sending any "done" report, confirm all five: the claim was
stated so it could fail; the check run could actually falsify it;
you read the output itself, counts included; any failure was fixed
and the same check re-run unchanged; and the evidence — exact
command and exact result — is attached to the report. If one is
missing, the loop is not finished, and neither is the work.

---
Inspired by the ECC `verification-loop` skill (affaan-m/ECC, MIT);
written from scratch for Hukix, in original wording.
