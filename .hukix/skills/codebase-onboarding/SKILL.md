---
name: codebase-onboarding
description: Use when starting work in an unfamiliar repo: map entry points, tests and conventions before changing anything
---

# Codebase Onboarding

First contact with an unfamiliar repository decides whether the task
succeeds. Most early mistakes are not coding mistakes: they are editing
the wrong entry point, running the wrong test command, or breaking a
house convention nobody wrote in the issue. This skill turns the first
pass over a new repo into a short, evidence-based report you fill in
before the first edit.

## When to use

- You are about to change a repo you have not worked in before.
- You are returning to a repo after it has moved a lot (new layout,
  new tooling, new conventions).
- A task says "follow the existing pattern" and you cannot yet name
  that pattern from a real file.

## When NOT to use

- You already know the repo and the change is small and local; the
  report would cost more than the task.
- The repo is a throwaway scaffold you generated yourself in this
  session; there is nothing to discover yet.
- You need a deep audit (security, performance, architecture). This
  skill maps the surface; it does not judge it.

## Workflow

1. **Read the front door first.** `README.md`, then `CONTRIBUTING.md`
   if it exists, then any `docs/` index they point at. Write down, in
   the repo's own words: what it is, how it is installed or run, and
   how a change is expected to arrive (branch, PR, changelog, issue
   claiming). If the README and the code disagree, trust the code and
   note the disagreement in the report.
2. **Find the entry points.** The files a user or the runtime actually
   starts from: the CLI module, the server bootstrap, the package
   `__init__`, the build manifest (`pyproject.toml`, `package.json`,
   `Cargo.toml`, ...). Follow one real request or command from the
   entry point to the code that handles it, so the map is a path you
   walked, not a directory listing you skimmed.
3. **Find the test command, and run it before changing anything.**
   The exact command from CONTRIBUTING or CI config, not a guess.
   Record the baseline result (pass, or the pre-existing failures by
   name). A failure that exists before your edit is not yours, but
   only a recorded baseline proves that later. If the suite needs
   network, keys or services you do not have, record that limit and
   the smallest subset you could run.
4. **Map the module layout.** One line per top-level area: what lives
   there, what it may depend on, and where new code of each kind goes
   (feature, test, doc, fixture). Mark generated files and vendored
   code as do-not-edit.
5. **Note the conventions.** Naming (files, functions, branches,
   commits), error handling (exceptions, result types, exit codes,
   user-facing messages), logging (what is logged, at what level, what
   is never logged), formatting or lint tooling, and the changelog or
   release-note habit. Cite one real file as the example of each
   convention; a convention you cannot point at is a guess.
6. **Write the report, then start the task.** Keep it short enough to
   re-read in two minutes. Anything you could not verify goes in the
   report as unverified, not as a confident claim.

## Onboarding report template

```markdown
# Onboarding report: <repo> @ <commit or date>

- What it is: <one line, from the README>
- Entry points: <file(s) a run actually starts from>
- Run it: <exact command>
- Test command: <exact command>
- Baseline: <result before any edit, failures named>
- Layout: <area -> what lives there, one line each>
- Conventions: naming / errors / logging / changelog, each with one
  example file
- Do not edit: <generated, vendored, pinned-count files>
- Unverified: <what you could not check, and why>
- First task plan: <where the change goes, which tests prove it>
```

## Worked example: this repo (Hukix)

Filled in by following the workflow above on the Hukix repository
itself, so a new contributor can copy the shape:

```markdown
# Onboarding report: loophalt/hukix

- What it is: a terminal coding agent; one prompt in, a complete
  SEO-ready website or app out, scanned with Loophalt before it is
  called done (README.md).
- Entry points: hukix.py — the whole agent in one module (CLI,
  providers, tools, REPL commands, sessions, hooks), per
  CONTRIBUTING.md "Where the code lives".
- Run it: python3 hukix.py --help (or pip install . for the hukix
  command). Python 3.10+, standard library only, no third-party
  packages.
- Test command: python3 -m unittest tests.selftest
- Baseline: run the test command on a clean checkout before the
  first edit and record the result here; the suite is self-contained
  (scripted mock provider, no network, no API key), so a red baseline
  is real information, not an environment excuse.
- Layout: hukix.py (agent), tests/selftest.py (full suite; new
  behaviour gets a test next to the area it touches), docs/ (user
  guides; cli-reference.md is the CLI contract), .hukix/skills/
  (shipped skills like this one), examples/ (hook recipes),
  vscode-extension/, changes/ (one changelog fragment per PR).
- Conventions: claim an issue by commenting before starting; one
  issue per PR, titled after the issue; add a changes/ fragment
  instead of editing CHANGELOG.md; do not pin running test totals
  in docs or fragments; errors to the user are short and name the
  fix. Example files: CONTRIBUTING.md, changes/README.md,
  docs/writing-skills.md.
- Do not edit: CHANGELOG.md directly (fragments are collected at
  release time); counts that scripts regenerate.
- Unverified: provider behaviour against live model APIs — the
  selftest uses a scripted mock, so live-provider quirks need a
  separate check with a real key.
- First task plan: pick one open issue, comment to claim it, make
  the smallest change that satisfies it, add its selftest, run the
  full suite, add the changes/ fragment, open the PR.
```

## Proof check

Before the first edit, you can answer from the report alone: where a
run starts, the exact test command and its baseline result, where new
code and its test belong, and one example file for each convention you
will follow. If any answer is "probably", the onboarding is not done.

---

*Inspired by the ECC `codebase-onboarding` skill (affaan-m/ECC, MIT);
written from scratch for Hukix in original wording.*
