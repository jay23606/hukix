---
name: git-workflow
description: Use when committing, branching, rebasing or opening a PR for a Hukix task
---

Every Hukix task ends the same way: a commit someone can review, or a
pull request someone can merge. The git history is the project's
memory of *why* — code shows what changed, commits and PRs are where
the reason lives. This skill keeps that memory readable: small
commits, honest messages, branches nobody else has to untangle.

## When to use it

- You are about to commit work from a Hukix session, or split a pile
  of changes into reviewable commits.
- You are starting a task and need a branch name, or deciding whether
  to rebase or merge to catch up with the main branch.
- You are writing a pull request description and want a reviewer to
  say yes without a round of questions.

## Small commits, imperative subjects

One commit, one logical change. If the subject line needs the word
"and", it is probably two commits. A reviewer should be able to
revert any single commit without losing unrelated work.

Write the subject in the imperative mood, as if completing the
sentence "This commit will …", and keep it under about 72
characters:

```
Add retry with backoff to the provider client
Fix off-by-one in the session token counter
Rename Nexvora config keys to Hukix, keep old names loading
Document the plugin bundle layout in cli-reference
```

Not `added stuff`, not `fix bug`, not `WIP`. If the change needs
explaining, add a body: what was wrong, why this fix, and anything a
future reader would otherwise have to rediscover. Reference the
issue the work closes (`Fixes #521`) in the body or the PR, not
instead of a real subject.

Before committing, look at what you are actually committing —
`git status` and `git diff --staged` — and run the project's checks
(for Hukix itself, `python3 -m unittest tests.selftest`). Never
commit secrets, generated junk, or a file you cannot explain.

## Branch naming

Name branches after the work, not the person:

```
fix/521-git-workflow-skill
feat/plugin-custom-tools
docs/cli-reference-plugins
```

A type prefix (`fix/`, `feat/`, `docs/`), the issue number when
there is one, and two to four words of slug. One branch per task;
if the task grows a second unrelated change, that is a second
branch and a second PR.

## Rebase your own branch, merge shared ones

The rule is about who else has the history:

- **Your branch, only you have it:** rebase onto the latest main to
  catch up (`git fetch && git rebase origin/main`). History stays
  linear, conflicts surface in your commits where you understand
  them, and the PR diff shows only your change.
- **A branch other people have pulled** (a shared feature branch,
  anything a teammate is building on): merge main into it instead.
  Rebasing rewrites commits others already have, and their next pull
  turns into a tangle of duplicates.
- **Never force-push shared history.** Force-pushing your own
  unshared branch after a rebase is normal (`git push
  --force-with-lease`, which refuses if someone else pushed in the
  meantime). Force-pushing main or a shared branch destroys other
  people's work — there is no version of "I needed to" that makes
  it fine. If a bad commit landed on a shared branch, revert it
  with a new commit.

When a rebase conflict is bigger than the change itself, stop and
say so: merging, or splitting the work, beats an afternoon of
conflict archaeology.

## Pull requests: what, why, how tested

A PR description answers three questions before the reviewer has to
ask them:

```markdown
Fixes #521.

## What
Adds the `git-workflow` shipped skill at
`.hukix/skills/git-workflow/SKILL.md`, registered in
`docs/writing-skills.md` and asserted in the shipped-examples
selftest.

## Why
Every Hukix task ends in a commit or PR, but nothing in the repo
taught the conventions (small imperative commits, branch naming,
rebase-vs-merge). Contributors guessed, and reviewers paid for it.

## How tested
- `python3 -m unittest tests.selftest` — all green.
- Read the skill end to end as a new contributor following the
  worked example.
```

Keep the PR itself as small as the commits inside it: one issue,
one logical change, no drive-by refactors hiding in the diff. If
you spot unrelated breakage, file it or mention it — do not fold it
in silently.

## Worked example, end to end

A new contributor picks up issue #521, "add a git-workflow skill":

1. Branch from fresh main:
   `git switch main && git pull && git switch -c fix/521-git-workflow-skill`
2. Write the skill, register it in the docs index, add the selftest
   assertion. Run `python3 -m unittest tests.selftest` — green.
3. Stage deliberately, not blindly: `git add .hukix/skills/git-workflow
   docs/writing-skills.md tests/selftest.py`, then
   `git diff --staged` to read the exact change once.
4. Commit: `git commit -m "Add git-workflow skill (fixes #521)"`
   with a body explaining the conventions it covers.
5. Main moved meanwhile, so rebase the (unshared) branch:
   `git fetch && git rebase origin/main`, re-run the selftest.
6. Push and open the PR: `git push -u origin fix/521-git-workflow-skill`,
   description in the what/why/how-tested shape above.
7. Reviewer asks for a wording change: make it, commit it as its own
   small commit (`Tighten the force-push warning`), push normally.
   Do not squash away the conversation unless the maintainer asks.
8. After merge, delete the branch locally and on the remote. The
   history that matters is on main now.

## Proof check

Before calling git work done, verify, do not assume:

- `git log --oneline main..HEAD` — every subject reads as an
  imperative sentence and each commit is one logical change.
- `git diff main...HEAD --stat` — the PR touches only files the
  description claims it touches.
- The project's tests pass on the branch as pushed, not as you
  remember them locally.
- The PR description names what changed, why, and how it was
  tested, and links the issue it fixes.

## When NOT to use it

- A throwaway spike or local experiment nobody will review: commit
  however is fastest, or not at all — ceremony there is waste. The
  conventions start when the work is headed for other people.
- A repo with its own established conventions that differ (squash-
  only merges, ticket-prefixed subjects, a release-branch flow):
  follow the repo you are in. This skill is the default when no
  local rule exists, not a rule over other teams' rules.

---
Adapted for Hukix from the ECC `git-workflow` skill (affaan-m/ECC,
MIT), rewritten from scratch in original wording.
