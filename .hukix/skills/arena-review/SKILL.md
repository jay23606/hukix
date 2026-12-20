---
name: arena-review
description: Use for hard or shape-defining tasks: judge independent candidates against fixed criteria, then graft
---

Some tasks have no single obvious shape: a naming scheme, an API
surface, a migration plan, the structure of a report. One draft
anchors you to the first idea that came to mind. This skill builds
several independent candidates instead, judges them against criteria
fixed in advance, and grafts the strongest parts into one final
answer — with a record of what was taken, what was rejected, and
why, so the choice can be audited later.

1. Fix the judging criteria before generating candidates. Write
   down, in a table, each criterion, what evidence would satisfy
   it, and how much it counts (must-pass, or a weight). Criteria
   written after seeing the candidates quietly bend toward a
   favourite; criteria written before are a contract. If a
   criterion cannot be checked from evidence — a test result, a
   measured number, a quoted requirement — rewrite it until it
   can, or drop it. "Feels cleaner" is not a criterion.

2. Generate candidates independently — no peeking. Each candidate
   is produced from the task statement and the criteria alone,
   without reading, summarising, or reacting to the others.
   Vary the approach deliberately (different structure, different
   trade-off, different starting assumption), not just the
   wording: three paraphrases of one idea are one candidate.
   Three is the usual number; more only helps if each is genuinely
   a different bet. Label them A, B, C and freeze them before
   judging starts — no quiet edits once scores appear.

3. Score with evidence, not taste. Fill the criteria table cell
   by cell. Every score cites its evidence: the test that passed
   or failed, the line count, the requirement quoted back, the
   example that breaks. A score with no evidence behind it is
   marked as a guess, and guesses never break a tie. Must-pass
   criteria eliminate a candidate outright, however well it does
   elsewhere — say so plainly instead of averaging the failure
   away.

4. Graft, do not just pick a winner. The final answer is usually
   one candidate's spine with the best parts of the others grafted
   on. State what was grafted from each candidate and what was
   rejected and why, candidate by candidate. Rejected parts matter
   as much as grafted ones: they are the ideas a reviewer would
   otherwise re-propose next week, and the record shows they were
   considered and lost on evidence. Check the grafted result as a
   whole — parts that scored well separately can contradict each
   other when combined.

5. Proof check before delivery. Re-read the criteria table
   against the final answer: every must-pass criterion is met
   with evidence, every grafted part is named, every rejection
   has a reason, and no score in the table rests on taste alone.
   If the final answer fails a criterion that a rejected
   candidate passed, either fix the answer or write down why the
   trade was worth it. Then delete nothing: keep the frozen
   candidates and the table with the answer, so anyone can
   re-run the judging.

Worked example: the task is choosing how a small CLI reports a
failed config file. Criteria fixed first, before any candidate:
(C1, must-pass) the message names the file and the offending key;
(C2) a first-time user can fix it without reading docs, checked by
whether the message itself contains the fix; (C3) scripts can
detect the failure, checked by a non-zero exit code; (C4) short
enough for one terminal line at 80 columns, counted. Three
candidates, written independently: A prints one line,
`error: config.toml: unknown key 'prot' (did you mean 'port'?)`,
and exits 2. B prints a boxed multi-line report with the valid
keys listed, and exits 1. C prints JSON to stderr and exits 2.
Criteria table, scored on evidence:

| Criterion | A | B | C |
| --- | --- | --- | --- |
| C1 names file + key (must) | yes, both in line | yes, both in box | yes, both fields |
| C2 fix without docs | yes, suggests 'port' | yes, lists valid keys | no, raw fields only |
| C3 script-detectable | exit 2 | exit 1 | exit 2 |
| C4 one line, 80 cols | 58 chars | 6 lines | 91 chars |

Final answer: A's one-line message and exit code 2 form the spine.
Grafted from B: when the key is far from every valid key (no
suggestion to offer), append the valid-key list — B's evidence on
C2 was the strongest there. Grafted from C: the same fields
available as JSON behind a `--json` flag, for scripts that parse
rather than grep. Rejected: B's box as the default (fails C4, six
lines for a typo), C's JSON as the default (fails C2 for a human
at a terminal), and A's bare message with no fallback (fails C2
when there is no near match). Proof check: C1 met in all three
output forms, C2 met by the suggestion or the list, C3 exit 2,
C4 58 chars in the common case; the `--json` form is exempt from
C4 because scripts, not terminals, read it — noted, not hidden.

When NOT to use this skill: skip it for routine work with one
known-good shape — a bug fix, a rename, a format conversion —
where three candidates cost more than the decision is worth. It
also does not settle questions of fact: if a test, a measurement,
or a source can answer the question directly, run that instead of
judging candidates about it.
