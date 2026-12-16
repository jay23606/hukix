---
name: auth-flow
description: Use when building or auditing login, logout and session expiry
---

You are building or auditing an authentication flow: login,
logout, and session expiry. Most auth bugs are not broken
password checks; they are the edges — a session that survives
logout, a cookie a script can read, an expiry that eats an
hour of unsaved work. Walk the whole lifecycle, not just the
login form.

1. Set the session cookie flags deliberately. `HttpOnly` so
   page scripts cannot read the session id, `Secure` so it only
   travels over HTTPS, and `SameSite=Lax` (or `Strict` where
   the flow allows) so cross-site requests do not carry it by
   default. Scope `Path` as narrowly as the app allows, and
   give the cookie a name that reveals nothing about the stack.

2. Rotate the session on login. The session id a visitor had
   before signing in must not be the one they hold afterwards:
   issue a fresh id at the moment credentials check out, and
   again on any privilege change (password change, role
   elevation, step-up confirmation). This kills session
   fixation, where an attacker plants an id and waits for the
   victim to authenticate it.

3. Make logout real, server-side. Clicking logout must
   invalidate the session on the server, not merely delete the
   cookie in the browser: after logout, replaying the old
   session id must get a signed-out response. Expire the cookie
   too, and offer "sign out everywhere" that revokes all of
   the user's sessions after a password change or a suspected
   compromise.

4. Expire sessions without destroying work. Set both an idle
   timeout and an absolute lifetime, and warn before expiry
   hits: a visible countdown or prompt ("you will be signed
   out in 2 minutes — stay signed in?") that lets an active
   user extend, while unsaved form input is preserved or
   restored after re-login. Silent expiry that discards a long
   form is a data-loss bug wearing a security costume.

5. Rate-limit login attempts. Throttle by account and by IP,
   with growing delays or a challenge after a handful of
   failures, and log the failures where someone will see them.
   Keep error messages uniform — "invalid email or password"
   whether the account exists or not — so the form cannot be
   used to enumerate users. Never lock an account so hard that
   an attacker can deny the real owner access indefinitely.

6. Protect the neighbours: password reset tokens that are
   single-use and short-lived, reset links that do not log the
   user in by themselves, and session ids that never appear in
   URLs (where they leak into logs, referrers and screenshots).

## Worked example

Auditing a sample app's auth setup, checklist run:

- Login response sets `session=…; HttpOnly; Secure;
  SameSite=Lax; Path=/` — flags verified in the raw
  `Set-Cookie` header, not assumed from framework defaults.
- Session id before login (`anon-7f2…`) differs from the id
  after login (`sess-91a…`): rotation confirmed.
- Logout, then replay the pre-logout `sess-91a…` cookie
  against `/account`: server answers with a redirect to
  `/login`, so invalidation is server-side, not cosmetic.
- Idle 25 minutes: at 23 minutes a warning banner offers
  "stay signed in"; ignoring it signs out at 25 with the
  half-written form restored after re-login.
- Ten wrong passwords in a minute: attempts slow down and a
  challenge appears; the error text is identical for a real
  and a made-up email address.

Two findings from that run: the reset token lived for 24 hours
(shortened to 1), and `SameSite` was missing on the
remember-me cookie (set to `Lax`, with its own rotation).

## Proof check

- Raw `Set-Cookie` shows HttpOnly, Secure and SameSite on
  every auth cookie.
- Session id changes at login and at privilege changes.
- After logout, replaying the old session id server-side gets
  a signed-out response.
- Expiry warns first and unsaved work survives re-login.
- Repeated failed logins are throttled, with uniform errors.

## When NOT to use

- You need identity itself — SSO, OAuth/OIDC provider setup,
  passkeys, MFA enrolment: use a vetted identity library or
  provider and its own guidance; do not hand-roll protocols.
- The app has no accounts at all (static site, public tool):
  adding sessions "just in case" only creates attack surface.
