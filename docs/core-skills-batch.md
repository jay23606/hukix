# Core skills batch 03 (next 50)

Detailing the next 50 core skills (batch 03) in the skills-1000 plan
(fixes #417): the planning, debugging, refactoring, review and
release know-how every Hukix task leans on, written as triggers a
skill can fire on. These are distinct from the skills already
shipped in `.hukix/skills/` and from the business/shops and web/APIs
batches — a selftest asserts the names do not collide.

Each entry is a skill to detail as its own `.hukix/skills/<name>/SKILL.md`
(see [writing-skills.md](writing-skills.md)): the trigger is the one-line
`description` the model matches on, and the deliverable column is what the
skill body must produce and how its work is verified before it is called
done. Skills are detailed one per PR, in order, so this batch stays a
checklist rather than fifty half-written skills.

| # | Skill | Use when | Deliverable / verification |
|---|---|---|---|
| 1 | `problem-framing` | a request is vague or solution-shaped | one-paragraph problem statement naming who hurts and how success is recognised; restate it back and get agreement before building |
| 2 | `requirements-elicitation` | requirements arrive as a feature list | questions that surface constraints, non-goals and edge cases; every requirement traceable to a stated need, none invented |
| 3 | `acceptance-test-design` | work needs a definition of done | acceptance checks written before the change, each observable from outside; the failing check shown red first |
| 4 | `task-breakdown` | a task is too big for one sitting | ordered sub-tasks each independently verifiable, dependencies named; no sub-task hides an unknown bigger than itself |
| 5 | `dependency-mapping` | changing one thing may break others | map of callers, data flows and owners for the touched area; spot-check the map against imports/search, not memory |
| 6 | `estimation-calibration` | estimating effort or duration | estimate with its basis (similar past work, unknowns listed) and a range, not a point; revisit it when an unknown resolves |
| 7 | `risk-and-rollback-plan` | a change could hurt users if wrong | top risks with likelihood/impact and the rollback step for each; rollback rehearsed or honestly marked unrehearsed |
| 8 | `decision-log` | a choice will be questioned later | dated record of options, decision, and why the losers lost; linked from the code/docs it governs |
| 9 | `spike-and-prototype` | feasibility is unknown | time-boxed throwaway that answers one named question; findings written up, prototype code never silently promoted |
| 10 | `reproduction-first-debugging` | a bug is reported but not seen | smallest reproduction that fails on demand before any fix; the same reproduction green after, kept as a regression test |
| 11 | `log-driven-diagnosis` | failure only shows in production/logs | timeline built from log evidence with exact lines quoted; hypothesis separated from observed fact |
| 12 | `bisect-regression-hunt` | something worked before and broke | bisect plan/results narrowing to the introducing change; the culprit commit's diff explains the symptom |
| 13 | `root-cause-analysis` | the same class of bug keeps returning | cause chain past the first "why" to a process/code gap, with a fix at that level, not just the instance |
| 14 | `minimal-fix-discipline` | a fix tempts a rewrite | smallest change that resolves the issue, unrelated cleanups split out; diff reviewed line by line against the issue |
| 15 | `refactor-safety-net` | refactoring code with thin tests | characterisation tests pinning current behaviour before moving code; suite green before, during and after |
| 16 | `rename-and-move-refactor` | renaming/moving modules or symbols | every reference updated (code, docs, config, strings); search for the old name returns only intentional mentions |
| 17 | `extract-module-plan` | a file/module has grown several jobs | extraction plan with the new boundary and what stays; behaviour pinned by tests, imports acyclic after |
| 18 | `dead-code-removal` | code may be unused | evidence of no callers (search, entry points, dynamic dispatch checked) before deletion; suite green and size delta reported |
| 19 | `dependency-upgrade-plan` | upgrading a library/framework | changelog risks for the version jump, staged upgrade with tests at each step, rollback version named |
| 20 | `deprecation-plan` | retiring a feature/API/config | deprecation notice, migration path and removal date; usage measured before removal, not assumed zero |
| 21 | `git-branch-hygiene` | branches pile up or diverge | branch inventory with merged/stale classification; deletions listed and confirmed, never bulk-deleted blind |
| 22 | `commit-message-craft` | writing commits others must read | subject says what and why in one line, body records context and tests; `git log` alone explains the change |
| 23 | `pull-request-description` | opening a PR for review | summary, linked issue, test evidence and risk notes a reviewer needs; claims in the description match the diff |
| 24 | `code-review-checklist` | reviewing someone else's change | findings ordered by severity with file/line references; correctness, tests and docs checked, style last |
| 25 | `review-response-etiquette` | responding to review comments | every comment answered with a change or a reasoned disagreement; re-request review only when threads are resolved |
| 26 | `merge-conflict-resolution` | a branch conflicts with its base | both sides' intent preserved (code, docs, counts, tests); full suite run on the merged result, not each side alone |
| 27 | `release-readiness-check` | cutting a release | checklist over tests, changelog, version, docs and rollback; each item evidenced, blockers named not waved through |
| 28 | `versioning-policy` | choosing version numbers/bumps | bump justified by the change class (breaking/feature/fix) against the project's stated policy; changelog matches |
| 29 | `documentation-audit` | docs may have drifted from code | doc claims spot-checked against the real CLI/code with mismatches listed; fixes land with the audit, not as TODOs |
| 30 | `readme-first-run` | a README must get a newcomer running | install/run steps executed from a clean state exactly as written; every command's output matches the README |
| 31 | `tutorial-writing` | teaching a workflow end to end | tutorial with a runnable result at each step; a fresh reader following only the text reaches the promised outcome |
| 32 | `api-reference-writing` | documenting an API surface | every entry with signature, parameters, errors and a runnable example; examples executed against the real code |
| 33 | `error-message-writing` | users hit errors they cannot act on | messages naming what failed, why, and the next step; no internal jargon, secrets or stack traces leaked to users |
| 34 | `naming-review` | names mislead or collide | rename proposals with the confusion each removes; search shows the old name's every use accounted for |
| 35 | `configuration-design` | adding settings/flags/env vars | one documented home per setting with precedence stated; defaults safe, invalid values rejected with a clear error |
| 36 | `feature-flag-cleanup` | a flag has served its rollout | flag and dead branch removed once the winning path is permanent; tests cover the surviving path only |
| 37 | `observability-plan` | a system fails silently | logs/metrics/traces named per failure mode with the question each answers; a forced failure is visible in the output |
| 38 | `metrics-and-alerts-design` | alerts are noisy or missing | alerts tied to user-visible symptoms with thresholds and a runbook link; each alert's action stated, vanity metrics cut |
| 39 | `incident-response-runbook` | production is down or degraded | runbook: detect, triage, mitigate, communicate, with owners and commands; walked through once before it is needed |
| 40 | `postmortem-writing` | an incident has ended | blameless timeline, root cause and follow-up actions with owners/dates; facts separated from speculation |
| 41 | `data-retention-policy` | stored data grows without rules | retention per data class with deletion method and legal holds noted; deletion actually run and verified on a sample |
| 42 | `privacy-by-design-review` | handling personal data | data inventory with purpose and minimisation per field; anything collected without a purpose is removed or justified |
| 43 | `threat-modelling-basics` | designing a feature with an attack surface | assets, entry points and top threats listed with mitigations; each mitigation checked in code, not just intended |
| 44 | `secrets-handling-audit` | keys/tokens may leak | search of code, logs and history for secret patterns; findings rotated, not just deleted, and storage moved to env/vault |
| 45 | `internationalisation-readiness` | a product may ship in more languages | hard-coded strings, date/number formats and plural rules inventoried; one locale switch proves the plumbing |
| 46 | `localisation-string-audit` | translated strings drift from source | missing/stale/placeholder-broken strings listed per locale; rendered pages checked, not just catalogue files |
| 47 | `performance-budget-setting` | performance work lacks a target | budget numbers (load, size, latency) with how each is measured; current state measured against the budget |
| 48 | `load-and-soak-test-plan` | traffic or duration may break it | load profile, duration and pass/fail thresholds agreed first; results with percentiles and resource graphs, not averages |
| 49 | `chaos-and-failure-drills` | resilience is assumed, not shown | one failure injected at a time (kill, delay, corrupt) with expected behaviour stated first; recovery timed and reported |
| 50 | `technical-debt-triage` | debt list grows faster than fixes | debt items scored by pain and risk with the top item scheduled; deliberate debt recorded with its repayment trigger |

## Rules for every skill in this batch

- Original writing only: describe the procedure in Hukix's own words,
  following the format in [writing-skills.md](writing-skills.md).
- Evidence over assertion: a skill that reports numbers, prices or
  findings must show where they came from and re-check them.
- No secrets in a skill file: reference environment variables or config,
  never paste keys, tokens or customer data.
- Advice boundaries stay explicit where they apply (legal, tax, medical):
  the skill prepares and organises, a qualified human decides.
