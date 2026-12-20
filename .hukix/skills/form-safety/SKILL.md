---
name: form-safety
description: Use when building or reviewing a form that must validate on client and server
---

You are building or reviewing a form — checkout, signup, booking,
contact. Every field is input from a stranger's machine, and the
browser is under their control, not yours. A form is safe when a
careless user gets fast, friendly guidance and a deliberate
attacker, bypassing the page entirely, still cannot get bad data
accepted.

1. Client validation for speed. Validate in the browser so honest
   mistakes are caught instantly, before a round trip: required
   fields, obvious format errors, a quantity of zero. Use native
   input types and constraints where they fit, and mirror them in
   script for anything richer. This layer exists for user
   experience only — it proves nothing about what actually arrives
   at the server, because anyone can disable it, edit the page, or
   post to the endpoint directly with a script.

2. Server validation for truth. The server re-checks every rule as
   if the client had checked nothing: presence, type, length,
   range, format, and that referenced records exist and belong to
   this user. Reject the whole submission on any failure; never
   silently repair suspicious input into something acceptable, and
   never store a value the server did not itself validate. If the
   two layers disagree, the server's answer is the only one that
   counts.

3. Same rules both sides, from one source where possible. Rules
   written twice drift apart: the client allows 50 characters, the
   server allows 30, and users hit an error the page promised was
   fine. Define each field's constraints once — a shared schema,
   a config the form renders from, constants generated for both
   sides — so tightening a rule changes both layers together. Where
   sharing is impossible, keep a test that feeds the same cases to
   both validators and fails when they disagree.

4. Inline errors tied to fields. When validation fails, put each
   message next to its field, name what is wrong and how to fix it
   ("Enter a date in the future", not "Invalid input"), keep the
   user's other entries intact, and move focus to the first
   problem. A single banner at the top with the form wiped clean
   teaches users to abandon it. Server failures re-render the same
   way, so a bypassed or no-script submission still gets a usable
   form back rather than a dead-end error page.

5. Never trust hidden fields or prices from the client. Anything
   the browser sends can be edited, including fields the page does
   not show: a hidden `price`, `discount`, `user_id` or `is_admin`
   is a suggestion from the attacker. Look prices up server-side
   from the product id, take identity from the session, compute
   totals on the server, and treat every client-supplied amount as
   display text at most. The same goes for quantities, dates and
   options — check them against what the server knows is allowed,
   not against what the form offered.

6. Bound the damage a valid-looking form can do. Cap field lengths
   and file sizes server-side, rate-limit repeated submissions,
   require a CSRF token on state-changing forms, and make repeat
   submits harmless (a double-clicked order button creates one
   order, not two). Validation decides whether input is well
   formed; these decide whether well-formed input can still hurt.

Worked example: a bakery order form takes a product, quantity and
pickup date, and the page shows a total computed in script. The
client checks quantity 1–20 and a future date inline; the server
re-checks both from the same shared limits, looks the price up
from the product id, and ignores the posted total entirely.
Proof check: submit the form normally and it succeeds; then bypass
the page and post directly to the endpoint with the price field
tampered to 0.01, a quantity of 500 and yesterday's date — the
server rejects the tampered submission with field-level errors and
creates no order, showing the client layer was never load-bearing.

When NOT to use this skill: it does not replace authentication or
authorisation — a perfectly validated form can still let the wrong
person act, which is a session and permissions problem. It is also
not a spam or abuse strategy on its own; bots submitting
well-formed junk need rate limits, captchas or moderation, not
stricter field rules.
