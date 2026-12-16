---
name: prompt-optimizer
description: Use when a request is vague — extract goal, constraints and output format, ask at most three questions, restate it sharp
---

A vague prompt does not fail loudly; it fails by making the agent
guess. Every guess is a coin flip the user did not agree to: the
wrong audience, the wrong length, a feature nobody asked for, a
deadline invented out of politeness. Sharpening the prompt first —
before any building starts — turns those silent guesses into a few
visible choices the user actually made. The agent's job here is not
to write a longer prompt; it is to find the decisions hiding inside
the short one and get them settled cheaply.

## When to use it

- The request names a thing but not its purpose: "make me a
  website", "write something about our launch", "fix the login".
- Two reasonable readings would produce visibly different work —
  different audience, scope, tone, format or deadline — and picking
  wrong means redoing it.
- The user says "you decide" about something they will clearly
  have an opinion on once they see it (price, name, wording sent
  to customers).
- A long task is about to start from a one-line brief. The longer
  the work, the cheaper a minute of sharpening is by comparison.

## Workflow

1. Extract what is already there. Read the request and pull out
   three things, writing each down in one line: the goal (what
   changes in the world when this succeeds, and for whom), the
   constraints (deadline, budget, tools, things that must not
   change, facts that must stay exact), and the output format
   (what artifact comes back — a page, a file, a table, a message —
   how long, in what tone, where it will be used). Mark each line
   as stated by the user, implied by context, or missing. Most
   vague prompts state half a goal and leave constraints and
   output format entirely missing; naming that gap is the point.
2. Keep the user's words for names and numbers. Product names,
   people's names, prices, dates, quantities and quoted wording
   are copied across exactly as the user wrote them — never
   rounded, renamed, translated or "improved". If the user wrote
   "Rs 4,999 for the first 50 customers until 31 March", the
   sharpened prompt says exactly that. These are the facts the
   user will check first, and silently altering one destroys
   trust in everything else the sharpening added.
3. Ask at most three clarifying questions. Pick only the missing
   decisions that change the work, in order of how much rework a
   wrong guess would cost. Each question offers concrete options
   where possible ("one page or separate pages for menu and
   orders?") instead of an open "what do you want?", because
   choosing is faster than composing. Three is a hard cap, not a
   target: if one question settles it, ask one. Everything not
   worth a question gets a stated default in the restatement, so
   the user can veto it in one word.
4. Restate the sharpened prompt. One compact block the user can
   approve or correct: goal in a sentence, constraints as a short
   list, output format named, defaults flagged as defaults, and
   the user's names and numbers verbatim. Then stop and let the
   user react before building — a sharpened prompt nobody
   confirmed is just a longer guess. If the user waves it through
   ("yes, go"), the restatement becomes the brief of record: work
   to it, and check the finished result against it.

Worked example, end to end. Vague prompt: "Make a website for my
bakery." Extraction: goal implied (customers find the bakery and
order), constraints missing (no deadline, no budget, no mention of
online payment), output format missing (one page? a shop?).
Names and numbers to preserve: none yet — which is itself a
finding. Three clarifying questions: (1) Is the site mainly for
walk-in customers finding you, or for taking orders online?
(2) What is the bakery called, and which area do you deliver to,
if anywhere? (3) Should prices be shown, and is there a launch
date? Answers: orders by phone, no online payment; "Crumb &
Craft", delivers within Gulberg; show prices, launch before Eid.
Sharpened prompt: "Build a one-page site for Crumb & Craft bakery
whose goal is phone orders from customers in Gulberg. Show the
menu with prices, opening hours and a tap-to-call button; no
online payment and no accounts. Warm, photo-led design, readable
on a phone first. Launch before Eid; if a detail is missing, flag
it rather than inventing it." Every added fact came from an
answer, not a guess, and the two defaults (one page, phone-first)
are visible for veto.

## Three vague prompts, sharpened

1. Vague: "Fix the login, it's broken." Clarifying questions
   needed: (1) What exactly happens — error message, blank page,
   or does it accept the password and bounce back? (2) For
   everyone or only some users? (3) When did it last work?
   Sharpened: "Since Tuesday, users with correct passwords are
   bounced back to the login page with no error; new signups work.
   Find the cause, fix it without changing the session timeout,
   and prove it with a test that logs in as an existing user."
2. Vague: "Write a post about our new feature." Clarifying
   questions needed: (1) Who reads it — existing users or people
   who have never heard of you? (2) Where does it run, and how
   long can it be? (3) What should a reader do after reading?
   Sharpened: "Write a 120-word launch post for existing users
   announcing scheduled exports, for the in-app changelog. Lead
   with the time it saves, name the two export formats exactly
   as in the UI, and end by pointing to Settings > Exports."
3. Vague: "Make the report better." Clarifying questions needed:
   (1) Better for whom — the person reading it weekly or the
   manager glancing monthly? (2) What decision does it feed?
   (3) Which numbers must stay exactly as they are? Sharpened:
   "Rework the weekly sales report for the shop manager: one
   summary table first (revenue, orders, refunds), detail after,
   same figures and column names as now, readable printed on
   one A4 page. Flag any figure you cannot source instead of
   estimating it."

Proof check: before building, read the sharpened prompt back
against the original. Every name and number from the user's words
appears unchanged; every added fact traces to an answer or is
flagged as a default; goal, constraints and output format are each
stated in one line; and no more than three clarifying questions
were asked. After the work is done, check the result against the
sharpened prompt line by line — if a constraint was dropped or a
default quietly became a decision, say so in the report instead
of hoping nobody notices.

When NOT to use this skill: do not sharpen a prompt that is
already precise — re-asking settled questions taxes the user and
signals you did not read it. It is also the wrong tool when the
user is exploring and wants options to react to ("show me three
directions for the homepage"); there, producing the options IS
the work, and interrogating first just delays the thing they
asked to see. Sharpening settles decisions; it must not become a
gate in front of work that is cheap to redo.

---

*Inspired by the ECC `prompt-optimizer` skill (affaan-m/ECC,
MIT), rewritten from scratch for Hukix; no ECC text is copied
here.*
