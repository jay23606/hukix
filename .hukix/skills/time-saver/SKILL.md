---
name: time-saver
description: Use when a task list is too long for the time available: estimate honestly, do high-impact work, skip the rest
---

You are making a plan under a time constraint. The user has more
candidate work than fits — a launch checklist, a backlog, a list
of fixes before a deadline — and needs a defensible do/skip split,
not a longer list. The output is a short plan the user can start
on immediately, with every skipped item named and the reason
stated, so nothing is dropped silently.

1. Fix the budget and the deadline first. Ask how much time is
   actually available and what "done" must include — a shipped
   page, a passing build, a reply sent. If the user has not stated
   either, ask; a plan without a budget is just a sorted wish
   list. Write both at the top of the plan so every later cut can
   be checked against them.

2. List only the work the user actually asked for. Do not invent
   scope, features or "while you're at it" improvements; if an
   item looks missing, name it as a question, not as a task. Group
   duplicates and merge items that are the same change described
   twice — a list padded with repeats makes the real work look
   bigger than it is.

3. Estimate effort in time, not adjectives. For each item give a
   rough duration (15 minutes, half a day) and say what the
   estimate assumes: known code or unknown, waiting on someone
   else, a migration or deploy in the loop. Mark the estimate
   low-confidence when it depends on something untested — a
   third-party API, a file nobody has opened yet. An honest
   "2 hours, if the export format is what the docs say" beats a
   confident "medium".

4. Score impact by who notices if it does not happen. High impact
   means a user, a customer or the deadline itself is blocked
   without it. Medium means it is visible but survivable for one
   cycle. Low means only the team would know. Say the sentence
   out loud for each item — "if we skip this, X happens" — and if
   you cannot finish that sentence, the impact is low by default.

5. Sort by impact per hour, then check dependencies. Do
   high-impact, low-effort items first: those are the time
   savers. Then high-impact, high-effort items that still fit the
   budget. A low-effort item that unblocks three others jumps the
   queue regardless of its own impact. Anything high-effort and
   low-impact is a skip candidate even if it is interesting —
   interesting is not a scheduling criterion.

6. Present the plan as do / defer / skip, with the maths shown.
   Do: the items that fit, in order, each with its estimate and a
   running total against the budget. Defer: worthwhile items that
   do not fit this cycle, with the trigger that would bring them
   back. Skip: items dropped outright, each with its reason —
   duplicate, low impact, superseded, not actually requested.
   Keep at least a small buffer unallocated; a plan that sums to
   exactly the budget is already late.

7. Re-run the split when reality changes. If an item overruns its
   estimate by half again, stop and re-plan the remainder instead
   of silently eating the buffer and then the deadline. When the
   user adds items mid-flight, they enter through the same
   estimate-and-score step and something else moves to defer —
   say what moved.

Worked example: a solo founder has 4 hours before a launch post
and lists nine tasks. Budget and deadline fixed first: 4 hours,
"done" means the signup page is live and the post can link to it.
Estimates with assumptions: fix the broken signup form (30
minutes, known bug), write the launch post (1 hour), add analytics
(45 minutes, if the snippet from the provider works first try —
low confidence), redesign the logo (half a day), reply to 40
waitlist emails (2 hours), set up a status page (1 hour), fix a
typo on the pricing page (5 minutes), migrate the blog (half a
day), record a demo video (3 hours). Impact sentences: without
the signup fix the post links to a broken page — high. Without
the typo fix, one visitor might notice — low, but it costs 5
minutes. Do, in order: signup fix (0:30), typo (0:05), launch
post (1:00), analytics (0:45, flagged low-confidence), waitlist
replies to the 10 most recent only (0:30) — total 2:50, leaving
over an hour of buffer. Defer: status page and demo video, back
when there is a full day. Skip: logo redesign and blog migration
for this launch — high effort, nobody is blocked without them.
Proof check: the do list's estimates sum to less than the budget
with buffer left over; every listed item appears exactly once
across do, defer and skip; each skip has a stated reason; no task
appears that the user did not ask for; and the first item can be
started immediately without waiting on anything else.

When NOT to use this skill: work that is mandatory regardless of
impact — a security fix, a legal or compliance deadline, a
contractual commitment — does not get scored against optional
tasks; schedule it first and plan around it. It also does not
replace estimating a whole project: for multi-week work with
unknowns that need spikes or prototypes, use it only to choose
what to investigate first, not to promise a delivery date.
