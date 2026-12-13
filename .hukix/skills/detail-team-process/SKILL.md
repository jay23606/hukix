---
name: detail-team-process
description: Use when planning, running or reviewing team rituals, delivery, reviews, incidents or stakeholder work
---

# Detail: team and process skills (50)

Pick the one skill whose trigger matches the task, apply its steps in
order, and finish with its verify line before reporting done. Combine at
most two (e.g. bug triage + stakeholder updates); if none matches, say so
instead of forcing a ritual. Record durable outcomes where the team will
find them — issue, PR, runbook, or the project memory file (`.hukix/memory.md`,
listed with `/memory`) — never only in chat. Delegate independent research
to a sub-agent (`spawn_agent`) and keep decisions with a named human owner.

### 1. Standup facilitation
Use daily to surface blockers. Each person: done, next, blocked — 60s max; park discussion, note owner+time for follow-ups. Verify: every blocker has an owner. Pitfall: status theatre with no unblocking.

### 2. Sprint planning
Use at sprint start. Confirm capacity, pull only ready items, state one sprint goal, name risks/dependencies. Verify: goal fits capacity with buffer. Pitfall: filling to 100% and calling it commitment.

### 3. Backlog refinement
Use before planning. Split epics, add acceptance criteria, estimate roughly, drop stale items. Verify: top items are startable without a meeting. Pitfall: refining everything instead of the next slice.

### 4. Code review etiquette
Use when reviewing. Review the change, not the author; label nit/blocker/question; suggest, don't rewrite silently; approve when good enough. Verify: comments are actionable. Pitfall: blocking on taste. Try `/friendly-review` for tone.

### 5. PR description writing
Use before opening a PR. State why, what changed, how tested (exact command+result), risk/rollback, linked issue. Verify: a stranger can review without asking context. Pitfall: "misc fixes" with no test evidence.

### 6. Incident roles
Use when production breaks. Assign commander, comms, investigator, scribe; commander decides, others feed facts. Verify: one voice updates stakeholders on a cadence. Pitfall: everyone debugging, nobody communicating.

### 7. Postmortem facilitation
Use after an incident. Build timeline from evidence, find contributing factors (not a culprit), agree owned actions with dates. Verify: actions are tracked, blameless tone kept. Pitfall: "human error" as root cause.

### 8. RFC writing
Use for a consequential proposal. Problem, options considered, trade-offs, recommendation, open questions, decision date. Verify: reviewers can disagree with specifics. Pitfall: writing the RFC after already deciding.

### 9. Decision records (ADR)
Use when a choice will be questioned later. Context, decision, alternatives, consequences; one file per decision, supersede don't edit history. Verify: future reader knows why. Pitfall: recording what, not why.

### 10. Onboarding buddy
Use for a new joiner. Buddy answers "silly" questions, pairs on first PR, checks access/setup day one, weekly check-in for a month. Verify: first change shipped in week one. Pitfall: buddy assigned on paper only.

### 11. Mentoring
Use for growth over months. Agree one goal, meet regularly, give stretch work with safety net, review evidence of progress. Verify: mentee drives agenda. Pitfall: mentor solving instead of coaching.

### 12. Pair programming
Use on hard or risky code. Driver types, navigator thinks ahead; swap every 25-30 min; both can explain the result. Verify: tests pass, knowledge shared. Pitfall: one person watching silently.

### 13. Mob programming
Use when whole team must learn/decide. One driver, rotating, group navigates; timebox, park tangents. Verify: decision or code produced, all spoke. Pitfall: mob for routine work that one person could do.

### 14. Estimation
Use to forecast, not promise. Compare to similar past work, give range + confidence, name unknowns, re-estimate when scope moves. Verify: range stated, not a single date. Pitfall: treating estimate as deadline.

### 15. Roadmapping
Use to sequence outcomes. Now/next/later by outcome, not feature dates; show dependencies and what you won't do. Verify: stakeholders can see trade-offs. Pitfall: roadmap as a dated promise list.

### 16. Stakeholder updates
Use weekly or at milestones. Progress vs goal, risks, decisions needed, next milestone; lead with bad news early. Verify: reader knows what you need from them. Pitfall: activity list with no outcome.

### 17. Release coordination
Use when shipping. Freeze scope, checklist owners, comms, rollback trigger, watch metrics after. Verify: rollback rehearsed or at least named. Pitfall: releasing Friday with no watcher. Draft notes with the `release-notes` skill.

### 18. On-call handover
Use at rotation change. Open incidents, flaky alerts, recent changes, risky deploys, who to escalate to. Verify: incoming can act without pinging outgoing. Pitfall: "all quiet" hiding known noise.

### 19. Runbook writing
Use for repeatable ops. Trigger, exact commands, expected output, failure branches, escalation. Verify: a tired stranger at 3am can follow it. Pitfall: steps only the author understands.

### 20. Meeting facilitation
Use for any group decision. Agenda+pre-read, timebox topics, capture decisions/owners live, end early if done. Verify: notes sent same day. Pitfall: meeting with no decision or owner.

### 21. Async status updates
Use instead of a meeting. Written: done, next, blocked, links to evidence; same template, same cadence. Verify: searchable later. Pitfall: updates nobody reads because nothing is asked.

### 22. Conflict resolution
Use when people disagree. Separate problem from person, state interests not positions, agree facts, decide or escalate with options. Verify: both can state the other's view. Pitfall: avoiding it until it explodes.

### 23. Feedback delivery
Use promptly, privately. Specific observation, impact, request; invite response; follow up. Verify: behaviour described, not character judged. Pitfall: sandwiching until the point is lost.

### 24. Delegation
Use to grow capacity. Give outcome, constraints, deadline, check-in point — not step-by-step control. Verify: delegate can decide details. Pitfall: delegating tasks but keeping every decision.

### 25. Prioritisation
Use when demand exceeds capacity. Rank by impact, urgency, effort, risk; make the cut line explicit. Verify: below-the-line items named. Pitfall: everything P0, so nothing is.

### 26. Scope negotiation
Use when asked for more. Trade scope, time, quality explicitly: "yes, if we drop X or slip Y". Verify: agreement written down. Pitfall: silent yes, then missed deadline.

### 27. Risk register
Use on larger work. List risk, likelihood, impact, mitigation, owner, review date. Verify: top risks have active mitigations. Pitfall: register written once, never revisited.

### 28. Dependency mapping
Use before committing dates. Map teams, APIs, approvals, external vendors; mark critical path and single points of failure. Verify: each dependency has a contact. Pitfall: discovering dependencies mid-sprint.

### 29. Demo preparation
Use before showing work. Script the story (problem→change→result), seed realistic data, rehearse, have a fallback recording. Verify: demo runs end-to-end once. Pitfall: live-coding the demo unrehearsed.

### 30. Retrospective actions
Use after a retro. Pick 1-3 actions, owner+date each, review last retro's actions first. Verify: actions visible in next sprint plan. Pitfall: long list, none done, same complaints.

### 31. OKR drafting
Use quarterly. Objective is qualitative; 2-4 measurable key results; ambitious but not fantasy. Verify: KRs measure outcomes, not tasks. Pitfall: "ship feature X" as a key result.

### 32. Capacity planning
Use before planning. People × days minus leave, on-call, meetings, support; reserve buffer for unplanned work. Verify: plan fits real capacity. Pitfall: planning on headcount, not available time.

### 33. Hiring interview loops
Use when hiring. Define role scorecard first, structured questions, independent written feedback before debrief. Verify: decision against scorecard. Pitfall: gut-feel debrief where loudest voice wins.

### 34. Design review
Use before building UI/flow. Walk user journey, edge/empty/error states, accessibility, copy. Verify: decisions and open questions recorded. Pitfall: reviewing pixels, ignoring states. Pair with `accessibility` skill.

### 35. Architecture review
Use before structural change. Context, constraints, options, failure modes, migration/rollback. Verify: dissent heard and recorded. Pitfall: review as rubber stamp after building.

### 36. Change management
Use rolling out process/tool changes. Why, who affected, pilot group, training, feedback loop, sunset old way. Verify: adoption measured. Pitfall: announcing by email and assuming done.

### 37. Documentation ownership
Use when docs rot. Every doc has an owner and review date; update docs in same PR as code. Verify: stale docs deleted or fixed. Pitfall: ownerless wiki nobody trusts.

### 38. Knowledge sharing
Use to spread know-how. Short demo/write-up, record it, link from onboarding; rotate presenters. Verify: material findable later. Pitfall: knowledge only in one person's head/chat.

### 39. Tech-debt triage
Use periodically. Classify debt by pain×risk, link to incidents/slowdowns, schedule paydown visibly. Verify: top debt items have owners/dates. Pitfall: debt list as guilt pile, never scheduled.

### 40. Bug triage
Use on incoming bugs. Reproduce, severity vs priority, dedupe, assign or close with reason. Verify: every bug has next step or closure. Pitfall: severity inflation making triage meaningless.

### 41. Support rotation
Use for user questions. Named responder, response-time target, escalate patterns into bugs/docs. Verify: handover notes between rotations. Pitfall: support invisible, same person always interrupted.

### 42. Customer escalation
Use when a customer is blocked/angry. Acknowledge, single owner, update cadence, fix or workaround, follow up after. Verify: customer knows next update time. Pitfall: silence while engineering investigates.

### 43. Vendor evaluation
Use before buying/adopting. Requirements, trial with real workload, security/cost/exit terms, reference checks. Verify: exit plan exists. Pitfall: choosing on demo, discovering lock-in later.

### 44. Budget tracking
Use monthly. Actual vs forecast, flag variance early, tie spend to outcomes, cut zombie subscriptions. Verify: surprises explained, not discovered at quarter end. Pitfall: tracking spend, never acting on it.

### 45. Compliance checklist
Use before audits/releases. Map requirement→evidence→owner; collect evidence as you go, not before deadline. Verify: evidence links current. Pitfall: screenshots assembled the night before.

### 46. Accessibility review process
Use in design+PR stages. Keyboard pass, labels, contrast, focus order; load the `accessibility` skill for criteria. Verify: checks recorded in PR. Pitfall: a11y as final polish after launch.

### 47. Security review process
Use for auth/data/tool changes. Threat-model briefly, least privilege, secrets handling, run `loophalt_scan` on changed code. Verify: findings fixed or accepted in writing. Pitfall: review only after release.

### 48. Launch checklist
Use before go-live. Feature flag, monitoring/alerts, docs, support briefed, rollback, comms. Verify: each item owner-checked, not assumed. Pitfall: launching with no one watching dashboards.

### 49. Sunset / deprecation process
Use retiring a feature/API. Announce early, migration path, usage metrics, staged shutdown, final removal. Verify: remaining users contacted directly. Pitfall: silent removal breaking dependents.

### 50. Team working agreements
Use when team forms or friction grows. Agree response times, review SLAs, meeting norms, definition of done; revisit quarterly. Verify: agreements written where new joiners find them. Pitfall: unwritten norms enforced as rules.

## Verification

Before reporting done: name the skill(s) used, show the artefact produced
(decision, owner+date, checklist, update), and state what remains open.
If the outcome is durable, save it via the memory file or linked issue/PR
and use `/commit` only when the user asked for a commit. Never claim a
ritual happened because it was scheduled — evidence beats intention.
