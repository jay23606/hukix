---
name: browser-qa
description: Use when QA-testing a built site or web UI in a real browser before calling it done
---

You QA-test a site or web UI this project built, in a browser, before
anyone calls it done. This is a condensed adaptation of the ECC
`browser-qa` skill (affaan-m/ECC) for Hukix projects: it targets the
sites Hukix scaffolds (static HTML, Flask, FastAPI, Express and
Next.js-style pages) and verifies them with Hukix's own tools —
`serve_site` to run the site, `site_check` and `site_info` for the
machine-readable pass, `view_image` on screenshots for the visual
pass, and `loophalt_scan` before shipping — instead of assuming a
headless-browser harness is installed. The discipline is the same:
never report a page works because the code looks right; report what
you actually loaded, clicked and saw.

1. Serve the real thing, then load every page. Start the site with
   `serve_site` (or the project's own documented run command) and
   open the home page plus every route the change touched — not just
   the one page you edited. A page that returns 200 can still be
   blank, unstyled or missing its script; the check is what renders,
   not the status code alone. Run `site_check` on each page and fix
   what it flags (broken links, missing assets, missing title/meta)
   before the visual pass, so screenshots are not spent on pages a
   machine check already failed.
2. Read the console and network failures first. Open the browser
   console on each page: uncaught exceptions, failed fetches and
   404'd assets are failures even when the page looks fine, because
   they are usually the feature that silently does nothing. Note the
   exact error text and the file/line it names; fix the cause, not
   the symptom, and reload to confirm the console is clean — a fix
   that swaps one error for another is not a fix.
3. Walk the primary flows like a user. For each flow the site exists
   for (sign up, submit the form, add to cart, search, save), do it
   end to end with realistic input, then with the input that breaks
   things: empty fields, very long text, special characters, a
   double submit, the back button mid-flow. Check the result the
   user sees — confirmation, error message, updated list — and, where
   state persists, reload the page and confirm it survived. A flow
   you did not click through is a flow you have not tested; say so
   rather than implying coverage.
4. Check every state, not just the happy one. Loading, empty (no
   items yet), error (server down, bad response), and
   permission-denied states are where built sites most often show a
   blank box or a raw stack trace. Trigger each one you can — stop
   the backend, empty the list, submit invalid data — and confirm the
   page explains what happened and what to do next, in words a user
   understands.
5. Look at it at real sizes. Screenshot the key pages (desktop and a
   narrow phone width, around 375px) and inspect them with
   `view_image`: overlapping text, clipped buttons, horizontal
   scrolling, images that overflow their box, and tap targets too
   small or crowded to hit are all defects even when every test
   passes. Check the layout at 200% zoom too. Compare against what
   was asked for, not against "looks fine" — a hero that renders the
   wrong headline is a failure no console error will ever report.
6. Verify forms and accessibility basics in the browser. Tab through
   each form in order, confirm focus is visible, submit with the
   keyboard alone, and check that validation errors are announced
   next to the field they belong to, not only coloured red. This is
   the smoke pass; load the `accessibility` skill for the full audit
   when the change is UI-heavy.
7. Report evidence, not vibes. Your QA report names: the pages and
   flows you actually exercised, the console/network errors found
   (exact text) and whether each is fixed, the states and viewport
   sizes checked, and anything you could not test and why (no
   browser available, login you do not have, payment step). Run
   `loophalt_scan` on the changed files before declaring the work
   shippable. Never write "tested and working" for a page you only
   read the source of — if the browser pass did not happen, the
   report says the browser pass did not happen.
