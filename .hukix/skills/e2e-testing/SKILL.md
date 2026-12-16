---
name: e2e-testing
description: Use when a built site needs browser-level end-to-end proof of its main and money paths
---

Unit tests prove pieces; they do not prove a visitor can sign up,
check out, or even see the heading. End-to-end (e2e) testing drives
the built site the way a person does — real pages, real clicks, real
navigation — and fails loudly when that journey breaks. Write the
smallest set of journeys that would embarrass you if they broke, run
them against a local preview, and keep the evidence.

## When to use it

- A generated or edited site is about to be called done, and its
  value depends on a journey (signup, checkout, booking, contact)
  rather than a single page rendering.
- A bug report says "the button does nothing" or "checkout is
  broken" — reproduce it as a journey before fixing it.
- A refactor touched routing, forms, auth, or payment wiring, where
  unit tests pass but the wired-up flow may not.

## When NOT to use it

- Checking pure logic (pricing maths, validation rules, formatting):
  a unit test is faster, stabler, and points at the exact line.
- Pixel-perfect layout review: e2e asserts behaviour, not beauty;
  load the `browser-qa` skill for the visual pass instead.

## The workflow

1. **Pick journeys, money path first.** Write one happy path (land,
   understand, act, succeed) and, before anything else, the money
   path: signup and checkout (or the equivalent commitment step).
   Add a journey only when its breakage would be a real incident;
   fifty shallow journeys that flake teach everyone to ignore red.
2. **Run against a local preview server.** Serve the exact build you
   will ship — `serve_site` for a Hukix-built site, or the project's
   own preview command — on a local port, with seeded/test data and
   test-mode payment keys. Never point e2e at production: it creates
   accounts, orders, and noise real users then trip over.
3. **Select by role and testid, not by layout.** Find elements the
   way a user (and a screen reader) does: role plus accessible name
   (`getByRole('button', {name: 'Pay'})`), a label, or an explicit
   `data-testid` for things with no accessible name. CSS chains like
   `div:nth-child(3) > span` break when a wrapper div moves, and a
   test that breaks on cosmetics gets deleted instead of believed.
4. **Wait for conditions, never fixed sleeps.** No `sleep(2)` "to let
   it load": wait until the heading is visible, the URL changed, or
   the confirmation text appears, with a timeout that fails the test
   naming what never arrived. Sleeps make suites slow on fast
   machines and flaky on slow ones — the worst of both.
5. **Assert what the user sees.** End each journey on a visible,
   user-meaningful fact: the confirmation heading, the order number,
   the signed-in name in the header. "No exception was thrown" and
   "status was 200" are not proof the journey worked.
6. **Keep failure evidence.** On failure, save the trace, a
   screenshot, the page URL, and the console/network errors, and
   print where they are. A red test with a screenshot is a bug
   report; a red test with only "timeout" is a shrug. Re-run the
   single failing journey alone before believing it — if it passes
   alone and fails in the suite, you have shared state to isolate
   (fresh account/data per journey), not a product bug.
7. **Prove the test can fail.** Break the thing on purpose once —
   remove the heading, rename the button — and watch the journey go
   red with a message that names the missing piece. A test that has
   never been seen failing is decoration.

## Worked example

The `examples/` folder beside this file is a complete, runnable
minimum: `fixture.html` is a one-page site with a heading and a
signup form, and `check_heading.py` serves it from a local preview
server (standard library only), loads the page over HTTP, and
asserts the heading a visitor would read. Run it:

```bash
python3 .hukix/skills/e2e-testing/examples/check_heading.py
# PASS: heading 'Welcome to the fixture shop' found at http://127.0.0.1:<port>/fixture.html
```

Delete the `<h1>` from a copy of the fixture and point the check at
the copy — it must fail loudly, naming the heading it expected:

```bash
python3 .hukix/skills/e2e-testing/examples/check_heading.py --fixture /tmp/fixture.html
# FAIL: expected heading 'Welcome to the fixture shop' ... (exit 1)
```

That script is the floor, not the ceiling: it proves the page loads
and says the right thing, but it does not click. When a browser
harness (for example Playwright) is available in the project, grow
the same journey into real clicks, keeping the rules above:

```text
open preview URL
expect heading role "Welcome to the fixture shop" visible
click button role "Create account"
fill label "Email" with a fresh test address
click button role "Sign up"
expect heading role "Check your inbox" visible   # no fixed sleeps
on failure: save trace + screenshot, print their paths
```

## Proof check

- The money path (signup/checkout) and one happy path run green
  against a local preview of the shipped build, start to finish.
- Selectors are roles/labels/testids; a grep for fixed sleeps in the
  e2e suite comes back empty.
- Removing the asserted heading (or button) turns the journey red
  with a message naming what is missing; restoring it goes green.
- A forced failure leaves a trace/screenshot whose path the run
  prints, and the report says which journeys actually ran.

---
Inspired by the ECC `e2e-testing` skill (affaan-m/ECC, MIT licence);
written from scratch for Hukix — no ECC text copied.
