---
name: admin-panel
description: Use when building or reviewing an admin panel: separate auth, confirmed destructive actions, audit log
---

You are building or reviewing an admin panel: the part of a site
where a small number of trusted people can change things every
visitor sees. Treat it as a separate, more dangerous application
that happens to share a database with the public site. Every
admin action needs three answers before it ships: who is allowed
to do this, how do we stop it happening by accident, and where
is the record afterwards.

1. Separate admin auth, with stronger requirements than customer
   login. Admin accounts are individual, never shared: one login
   per person, so the audit log can name a human. Require a
   stronger password policy than the public site, two-factor
   authentication, and a shorter session lifetime with
   re-authentication before sensitive actions (changing roles,
   deleting data, exporting user records). Rate-limit admin
   login attempts and alert on repeated failures. A customer
   session must never be upgradable into an admin session by
   flipping a flag in a cookie or token the client controls —
   check the role server-side on every admin request, not just
   when rendering the menu.

2. Least-privilege roles, checked per action. Split admin work
   into roles that match real jobs — for example viewer,
   editor, moderator, and super-admin — and give each role only
   the actions it needs. Enforce the check in the handler for
   each action, not only by hiding buttons: a hidden button is
   a hint, a server-side check is a rule. Default new accounts
   to the lowest role, and make granting a higher role itself
   an audited, confirmed action. Review who holds which role
   on a schedule; stale access for people who left is the most
   common admin-panel hole.

3. Confirm destructive actions, in proportion to the damage.
   Anything irreversible or wide-reaching — delete, bulk edit,
   refund, role change, data export — gets an explicit
   confirmation step that states what will happen, to how many
   records, and whether it can be undone. For the most
   destructive actions, require typing the record name or the
   word DELETE, and show a preview list before a bulk action
   runs. Prefer soft-delete with a restore window over hard
   delete where the data model allows it. Confirmation is not
   a substitute for authorisation: check the role first, then
   confirm, then act.

4. Audit-log who did what, and when. Every state-changing admin
   action writes an append-only audit log entry: the admin's
   identity, the action, the target record, the time, and —
   for edits — the before and after values of the changed
   fields. Log failed and denied attempts too; they are how
   you notice probing. The log is not editable from the admin
   panel itself, and entries are never deleted by the actions
   they describe. If an action cannot be logged, it should not
   silently proceed: fail closed or queue the entry durably
   before applying the change.

5. Keep admin routes out of public discovery. Never expose
   admin routes in public sitemaps, navigation, or robots
   files that advertise them; mark admin pages `noindex`, send
   `X-Robots-Tag: noindex` where you control headers, and keep
   admin URLs out of analytics and error reports shared with
   third parties. Obscurity is not security — steps 1 and 2
   are the security — but there is no reason to hand attackers
   a map. Also keep admin responses out of shared caches:
   `Cache-Control: private, no-store` on anything that shows
   non-public data.

6. Make the safe path the easy path. Default list views to
   read-only, put destructive buttons away from everyday ones
   (not next to Save), label them with the object they act on
   ("Delete user ana@example.com", not "Delete"), and offer an
   undo or restore wherever the domain allows. Test the panel
   as each role, including the role that should be refused:
   the refusal path is part of the feature.

Worked example: a shop's admin panel lets staff delete customer
accounts. An editor (role: editor, no delete permission) opens
a customer record and sees no delete button; sending the delete
request directly to the endpoint returns 403 and writes a
denied-attempt entry to the audit log. A super-admin opens the
same record, clicks "Delete user ana@example.com", and gets a
confirmation screen naming the account, its 3 past orders, and
that deletion is a soft-delete restorable for 30 days; she
types the email address to confirm and re-enters her password.
The account is soft-deleted and the audit log gains one entry:
`2026-12-15T10:04:11Z admin=priya action=user.soft_delete
target=user:4812 confirm=typed-email reauth=yes`. Proof check:
log in as each role and attempt the delete — only super-admin
succeeds, and only after confirmation and re-authentication;
the audit log shows the denied attempt, the confirmation, and
the deletion with actor and timestamp; the deleted account can
be restored within the window; and no admin URL appears in the
public sitemap, navigation, or a search-engine cache.

When NOT to use this skill: a single-user tool with no other
people's data does not need roles, confirmation tiers, and an
audit log — a password and a backup are proportionate there.
This skill also does not replace a security review or
penetration test of the panel; it is the checklist you build
to, not proof that the result is safe.
