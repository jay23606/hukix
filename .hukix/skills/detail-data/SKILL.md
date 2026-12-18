---
name: detail-data
description: Use when extracting and detailing project data for analysis or reporting, traced to source
---

# Detail Data

Detailing a project means turning its files into a structured,
source-traced account another model or a human can act on without
re-reading the whole tree. Work from evidence, not memory: never
invent a file, function, configuration value or dependency, and cite
the path (with line numbers where they matter) for every claim.

Hukix tools are called directly by name — `list_files`, `repo_digest`,
`repo_wiki`, `search_code`, `read_file`, `grep`. There is no shell
command that wraps them; do not prefix a tool name with a made-up CLI.

## When to use

- Someone asks what a project contains: its modules, entry points,
  data shapes, configuration surface or dependencies.
- You are preparing a prompt-ready digest or report for AI-assisted
  analysis, documentation generation or a handover.
- A question needs an inventory first ("where is X defined, what
  reads this env var, which files touch this table?").

## When NOT to use

- The question is about one known file — just `read_file` it.
- You are about to change code in an unfamiliar repo — the
  `codebase-onboarding` skill maps entry points, tests and
  conventions first.
- The data lives outside the repo (a database, an API, logs). Say
  what source you would need instead of detailing the code that
  merely talks to it.

## Workflow

1. **Inventory with `list_files`.** Scope the detail pass first:
   list the tree (a glob such as `src/**/*.py` when the task names an
   area), note generated/vendored directories to exclude, and count
   what you are about to cover. `list_files` respects `.gitignore`;
   only set `include_ignored` when the ignored files are the subject.
2. **Pack the shape with `repo_digest`.** One digest gives the
   directory tree plus delimited file contents, skipping binary and
   secret-looking files. Use it to see structure and sizes before
   reading anything in full; for a large repo, digest one top-level
   directory at a time rather than truncating the whole tree.
3. **Summarise per directory with `repo_wiki`.** Ask it for the
   purpose, entry points and per-directory summaries, then treat its
   output as a map to verify, not as fact: spot-check each summary
   against the files it cites before repeating it.
4. **Trace patterns with `search_code` and `grep`.** Find where a
   symbol, env var, table or config key is defined and every place
   it is read. Cite `file:line` matches with enough context that a
   reader can jump straight there. A name with zero matches is a
   finding too — report it as absent, not as assumed.
5. **Read the load-bearing files with `read_file`.** Entry points,
   manifests (`pyproject.toml`, `package.json`), schema/model
   definitions and config loaders get a full read; leaf modules get
   a digest-level summary. Record key functions/classes with their
   signatures, and notable configuration with where each value is
   set and where it is consumed — never copy a secret value into
   the report, name the variable only.
6. **Present the structured summary.** Use the template below.
   Separate what you verified from what you inferred, and list
   anything you could not check (unreadable files, generated code
   with no source, external services) under evidence gaps.

## Report template

```markdown
# Project data detail: <repo> @ <commit or date>

- Scope: <directories/files covered, exclusions and why>
- Entry points: <file:line — what starts here>
- Modules: <path — role, key functions/classes>
- Data shapes: <model/table/config — defined at file:line, read by>
- Configuration: <env var / setting — set where, consumed where>
- Dependencies: <manifest file — direct dependencies that matter>
- Evidence gaps: <not verified, and what would verify it>
```

## Worked example

Asked to detail a small service repo, the pass runs: `list_files`
shows 41 files with `vendor/` excluded; `repo_digest` on `src/`
reveals `src/app.py`, `src/models.py` and `src/config.py` as the
load-bearing files; `repo_wiki` summarises `src/` as "HTTP handlers
plus persistence", which a spot-check of `src/app.py:1-40` confirms;
`search_code` for `DATABASE_URL` finds it set in `.env.example:3`
(name only, no value copied) and read at `src/config.py:18`;
`read_file` on `src/models.py` gives the three model classes with
line ranges. The report lists those facts with citations, marks the
`vendor/` contents as out of scope, and notes under evidence gaps
that the deployed database schema was not inspected — only the
models that map to it.

## Proof check

- Every file, function and config claim carries a real path (and a
  line number where a reader would need one); nothing is cited from
  memory or from the wiki summary alone.
- Tool names are called directly; no invented shell wrapper appears
  anywhere in the instructions you followed or the report you wrote.
- No secret value appears in the report — variable names only.
- Scope, exclusions and evidence gaps are stated, so the reader
  knows exactly what this detail pass does and does not cover.

## Checklist

- [ ] Inventory taken with `list_files`, exclusions named
- [ ] Digest/wiki output spot-checked against cited files
- [ ] Patterns traced with `search_code`, `file:line` cited
- [ ] Load-bearing files read in full, secrets named not copied
- [ ] Report follows the template, gaps listed honestly
