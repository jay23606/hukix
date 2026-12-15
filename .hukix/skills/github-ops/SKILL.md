---
name: github-ops
description: Use when triaging GitHub issues and PRs: labels, duplicates, Fixes links, review requests, stale issues
---

You are running the GitHub queue for a Hukix project: issues
arriving, pull requests waiting, old threads going quiet. The
goal is a queue a maintainer can read at a glance — every issue
labelled for what it is, no two threads tracking the same bug,
every fix linked to the issue it closes, and nothing real closed
just because it got old. Work the queue in small passes and
leave each thread clearer than you found it.

1. Label with a small, fixed taxonomy. Labels answer three
   questions and no more: what kind of work is this (`bug`,
   `feature`, `docs`, `skills`), how ready is it for a newcomer
   (`good first issue`, `help wanted`), and what is it waiting
   on (`needs-info`, `blocked`, `duplicate`). Reuse the labels
   the repo already has; a new label needs a reason the existing
   ones cannot express, because every extra label is one more
   choice a triager can get wrong. An issue with no kind label
   is untriaged; an issue with five labels is usually
   over-labelled. When you change a label, the thread should
   make the reason obvious — a one-line comment beats a silent
   relabel when the reporter might disagree.

2. Search for duplicates before filing — and before triaging.
   Before opening an issue, search open and closed issues for
   the error text, the feature name and the obvious synonyms;
   the same bug is often filed under the symptom by one person
   and the cause by another. If it already exists, add your
   reproduction or detail to that thread instead of starting a
   second one. When triaging and you find a duplicate, link the
   two threads both ways, keep the one with the better
   reproduction or the earlier discussion, move any unique
   detail across, then close the other as a duplicate of the
   keeper — never close both, and never close the keeper by
   accident.

3. Link every PR to its issue with `Fixes #n`. A pull request
   that resolves an issue says so in the body with `Fixes #n`
   (or `Closes #n`), so merging closes the issue and the issue
   shows the fix that landed. One PR, one issue where possible:
   a PR fixing three issues is three reviews wearing a trench
   coat, and it cannot merge until all three are right. If a PR
   only partly addresses an issue, say `Refs #n` and state what
   remains, so nobody closes the issue on a partial fix. Title
   the PR for the change, not the ticket: `Fix #515: add
   security-review skill` tells a reviewer more than `Fix #515`.

4. Request review from the right owner. The reviewer is whoever
   owns the area the diff touches — check `CODEOWNERS` if the
   repo has one, otherwise the recent authors and mergers of
   the touched files — not whoever reviewed your last PR.
   Requesting review from everyone means no one feels
   responsible; request one owner, add a second only when the
   diff genuinely spans two areas. Give the reviewer what they
   need in the PR body: what changed, why, and how it was
   verified, so review is checking your work, not reconstructing
   it. If review stalls, a polite ping with a one-line summary
   after a few days is fine; re-requesting review on every push
   is noise.

5. Handle stale issues without closing real bugs. Age is not
   evidence. Before touching an old issue, check whether it
   still reproduces on current main, whether a merged PR already
   fixed it without linking, and whether the reporter answered
   the last question. Then act on what you found: fixed already
   — close it, linking the PR that fixed it; still real but
   quiet — refresh it with what you verified, relabel, and leave
   it open; waiting on the reporter — label `needs-info`, ask
   the one specific question, and only close after a stated
   grace period with no answer, saying it can be reopened with
   the missing detail. A confirmed bug with a reproduction is
   never closed for staleness alone; if it will not be fixed,
   say so honestly and label it, rather than letting a bot
   pretend it went away.

Worked example: a new issue arrives — "PDF export crashes on
large invoices", no labels, a stack trace attached. Triage
walkthrough: first the duplicate check — searching the error
text finds #412, "Export times out over 500 rows", open and
labelled `bug`; same code path, different symptom, so you link
the threads, copy the new stack trace into #412 as a comment,
and close the new issue as a duplicate of #412, thanking the
reporter. #412 keeps its `bug` label and gains `help wanted`
now that it has two reproductions. A contributor picks it up;
their PR is titled `Fix #412: stream PDF export instead of
building it in memory`, the body carries `Fixes #412`, what
changed and the test that proves a 5,000-row export completes,
and review is requested from the maintainer who last touched
the export module. On merge, #412 closes itself through the
`Fixes #412` link, and anyone landing on either thread can
follow the chain: report, duplicate, fix.

Proof check: every issue you touched has a kind label and, where
it fits, a readiness label; duplicates are linked both ways with
exactly one keeper open; each PR you opened or triaged carries
`Fixes #n` or an honest `Refs #n`, with review requested from
the area owner; and no issue was closed for age without a check
that it is fixed, answered, or past a stated `needs-info` grace
period.

When NOT to use this skill: it runs the queue, it does not
decide the roadmap — which features to build, whether a breaking
change is worth it, or who gets commit access are maintainer
calls to escalate, not triage moves. It is also not a substitute
for reading the code: if you cannot tell whether two reports are
the same bug, ask on the thread instead of closing one and
hoping.

---
Inspired by the ECC `github-ops` skill (affaan-m/ECC, MIT);
rewritten from scratch for Hukix, no ECC text copied.
