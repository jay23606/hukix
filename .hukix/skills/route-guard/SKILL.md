---
name: route-guard
description: Use when adding or reviewing login protection for private routes in a website or web app
---

You are protecting the private routes of a site in this project:
pages and endpoints that only a signed-in user — sometimes only a
specific user or role — may reach. The rule everything else hangs on
is simple: the server decides, on every request. Hiding a link in the
navigation is presentation, not protection; anyone can type the URL.

1. Inventory the routes before touching code. List every route the
   app serves and mark each one public, signed-in-only, or restricted
   further (a role, or the owner of the record in the URL). Default
   new routes to private and make public the explicit exception, so
   a route added later fails closed instead of leaking by omission.
   Include the unglamorous ones: file downloads, exports, admin
   actions, JSON endpoints behind a page, and every HTTP method, not
   just the GET that renders the form.

2. Check authentication on the server for every private route, in
   one shared place. Put the check in the framework's guard slot —
   middleware, a decorator, a before-request hook — so each handler
   inherits it instead of re-implementing it and one handler
   forgetting. Verify the session or token on the server against
   server-side state; never trust a user id, role, or "logged in"
   flag sent by the client, and never let a client-side route guard
   be the only barrier in a single-page app — the API behind it must
   refuse on its own. Hiding nav links and buttons for logged-out
   visitors is still good manners, but it is the second layer, never
   the check itself.

3. Send unauthenticated visitors somewhere useful. For a browser
   page, redirect to the login page with a return URL
   (`/login?next=/settings/billing`) so a successful sign-in lands
   them where they were headed instead of the homepage. Validate that
   return URL before using it: accept only local paths (starting with
   a single `/`, no scheme, no `//host`), or the login page becomes
   an open-redirect springboard for phishing links. For API routes,
   do not redirect at all — answer `401` with the API's usual error
   body, because a fetch client following a redirect to an HTML login
   page gets a confusing 200 and no usable error.

4. Separate "who are you" from "may you". Authentication proves
   identity; authorization decides whether this identity may touch
   this record. A signed-in user asking for another user's invoice,
   settings, or files must be refused even though they passed the
   login check, so ownership and role checks run per record, on the
   server, next to the query that loads it — scoping the query by the
   current user (`WHERE id = ? AND owner_id = ?`) beats loading the
   record and comparing afterwards, because the scoped query cannot
   forget the second half.

5. Choose 403 vs 404 deliberately. Answer `403 Forbidden` when the
   user may know the thing exists but may not use it — a settings
   page for a role they lack, an action their plan excludes; the
   honest refusal tells them to ask for access. Answer `404 Not
   Found` when revealing existence is itself the leak — another
   user's private record, an unlisted document — so probing ids
   learns nothing about which ones are real. Pick per route, write
   the choice down where the guard lives, and apply it consistently;
   mixing them at random teaches attackers which 404s are lies.

6. Keep private responses private in transit and in caches. Private
   pages go over HTTPS, session cookies carry `HttpOnly`, `Secure`,
   and a sensible `SameSite`, and private responses send
   `Cache-Control: no-store` (or at least `private`) so a shared
   cache or a back-button restore after logout does not replay one
   user's page to the next person on the machine. Logging out must
   invalidate the session server-side, not just delete the cookie —
   a copied cookie should stop working the moment its owner signs
   out or changes their password.

7. Test the direct URL, logged out. The proof is never "the link is
   hidden"; it is requesting the private address with no session and
   watching the server refuse. Cover at least: logged-out GET of a
   private page redirects to login with the return URL; logged-out
   request to a private API route answers 401; a signed-in user
   opening another user's record gets the chosen 403 or 404; and the
   same URLs succeed for their owner after login, landing back on
   the original page. Add these to the project's test suite so a
   future refactor that drops a guard fails loudly instead of
   shipping quietly.

Worked example: a small invoicing app has `/invoices/<id>` pages and
a nav that hides "Invoices" when logged out — but typing the URL
while logged out renders the invoice, because only the nav was
guarded. You add one server-side guard covering `/invoices/*` and
`/api/invoices/*`: no session on a page redirects to
`/login?next=/invoices/42`, no session on the API answers 401, and
the invoice query is scoped to the current user so a signed-in
stranger gets 404 for invoice 42, same as for an id that does not
exist. Proof check: `curl -s -o /dev/null -w '%{http_code}
%{redirect_url}' https://billing.example/invoices/42` while logged
out prints `302 https://billing.example/login?next=/invoices/42`,
the same request to `/api/invoices/42` prints `401`, a second user's
session gets `404`, and the owner's session gets `200` with the
invoice — the page is refused, not merely unlinked.

When NOT to use this skill: it guards routes in an app you control;
it does not design the login system itself (password storage, MFA,
OAuth provider setup) or replace a framework's tested auth library —
wire the guard to that library, do not hand-roll session crypto. It
is also the wrong tool for hiding unfinished features from everyone;
that is a feature flag, and a flag is not an access check.
