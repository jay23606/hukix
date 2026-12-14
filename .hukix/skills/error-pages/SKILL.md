---
name: error-pages
description: Use when adding or reviewing 404/500 error pages for a website or web app
---

You are adding or reviewing the error pages of a site in this project.
A good error page does three jobs at once: it tells the visitor what
happened in plain words, it gives them a way onward, and it tells
machines the truth through the status code. Treat the 404 and the 500
as different pages with different jobs, not one template with the
number swapped.

1. Start from what the visitor needs. A 404 means the address does
   not match anything the site serves: say so plainly ("We could not
   find that page"), show the address they asked for if it is safe to
   echo, and offer the exits that actually help — a search box wired
   to the site's own search, a link home, and a short list of popular
   pages. If the site has an obvious near-miss (a renamed slug, a
   trailing-slash variant), link the likely intended page as a
   suggestion instead of silently redirecting. A 500 means the site
   broke, not the visitor: apologise briefly, say the problem is on
   our side, and suggest trying again in a few minutes or contacting
   support. Never blame the visitor for a 500 and never ask them to
   debug it for you.

2. Keep the site's frame. Both pages render inside the normal layout:
   same header, navigation, footer, branding, fonts and language as
   the rest of the site, so the visitor knows they are still in the
   right place and can navigate away. An unstyled framework default
   page reads as "this site is abandoned" and strands people. Keep
   the pages light, though: an error page that depends on the same
   database query or asset pipeline that just failed will fail too.
   Static markup with the site's CSS, no personalised widgets, no
   recommendation rails that need a live backend.

3. Return the honest status code. A missing page answers 404, a
   server failure answers 500 (or the specific 5xx that fits, such
   as 503 with `Retry-After` during planned maintenance). The classic
   failure is the soft-404: a friendly "not found" page served with
   200, which tells search engines the dead URL is a real page and
   tells monitors nothing is wrong. Check the whole chain — framework
   handler, reverse proxy, CDN — because any layer can rewrite the
   status. Redirects are for pages that moved (301/308 to the new
   home), not a way to hide missing ones behind the homepage.

4. Leak nothing on the 500. The public page carries no stack trace,
   no exception message, no file paths, no SQL, no environment or
   version details, and no internal hostnames. Those details help an
   attacker map the stack and help the visitor not at all. If the
   framework shows a debug error page in development, confirm it is
   off in production settings before shipping. A short reference code
   the visitor can quote to support is fine — it must be an opaque ID
   that only means something in your logs, not an encoded message.

5. Log the 500 with context, server-side. Every 500 writes one log
   record with the timestamp, the route or URL, the request method,
   the exception type and message, a stack trace, and the same opaque
   reference code shown to the visitor, so a support report can be
   matched to the exact failure. Log the 404s too, at a lower level:
   a spike of 404s on one path usually means a broken link, a bad
   deploy, or a page that moved without a redirect. Do not log
   secrets, cookies, or full request bodies to make the record
   "complete".

6. Mind the non-HTML clients. API routes should answer errors in the
   API's own format (JSON with a stable error code), not an HTML
   page a client cannot parse. Decide by route or by `Accept`
   header, keep the status code the same either way, and make sure
   the JSON 500 is as leak-free as the HTML one.

Worked example: a small shop site has no custom error pages, so a
typo'd product URL shows the framework's bare "404 Not Found" and a
crashed checkout shows a stack trace. You add two templates in the
site layout — `404.html` with the search box, home link and the five
most-visited category links, and `500.html` with a short apology, a
support address and a reference code — wire the framework's error
handlers to render them with explicit 404/500 statuses, turn the
debug page off in production settings, and log each 500 with its
reference code. Proof check: `curl -s -o /dev/null -w '%{http_code}'
https://shop.example/no-such-page` prints `404`, the saved body
contains the search box and navigation, and forcing a test error on
a staging route returns `500` with a body that contains no
"Traceback", no file path and no exception text, while the server
log gains one record carrying the reference code the page showed.

When NOT to use this skill: it does not cover designing the site's
normal pages or fixing the bug behind a recurring 500 — if the same
500 keeps firing, fix the cause, do not polish the apology. It is
also the wrong tool for client-side routing states (an empty search
result or a "no items yet" list is a normal 200 page state, not an
error page).
