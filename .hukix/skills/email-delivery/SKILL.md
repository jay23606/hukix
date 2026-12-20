---
name: email-delivery
description: Use when setting up or fixing SPF, DKIM and DMARC so a site's email actually arrives
---

You are making a domain's outgoing email trustworthy: password
resets, receipts, contact-form copies, newsletters. Three DNS
records do most of the work, and they only work as a set. SPF says
which servers may send for the domain, DKIM signs each message so
tampering shows, and DMARC ties both to the visible From domain
and tells receivers what to do when they disagree. Set them up in
that order, and prove each one before moving on.

1. Inventory the real senders first. List every stream that sends
   as this domain: the web app, the newsletter tool, the helpdesk,
   the invoicing service, the lone server cron job. For each, note
   the From address it uses and the provider that actually delivers
   it. Anything not on this list does not belong in the records,
   and anything on the list that nobody owns any more should be
   switched off, not blessed.

2. Publish SPF listing only real senders. One TXT record at the
   domain root, starting `v=spf1`, with an `include:` per provider
   from the inventory and nothing speculative. End with `-all`
   once you are sure the list is complete (`~all` while you are
   still discovering senders, with a date to tighten it). Watch
   the ten-DNS-lookup limit: every `include:` costs lookups, and
   blowing the limit makes the whole record fail as a permanent
   error, which is worse than a short record. Never publish two
   SPF records; merge them into one.

3. Turn on DKIM signing on every stream. Each provider gets its
   own selector (for example `app._domainkey` for the web app,
   `news._domainkey` for the newsletter tool), so one provider's
   key can be rotated or revoked without touching the others.
   Publish the public key exactly as the provider gives it, enable
   signing in the provider, then send a message and confirm the
   `DKIM-Signature` header is present and verifies. A stream that
   sends unsigned while its neighbours sign is the one that lands
   in spam.

4. Align the From domain. DMARC passes when either SPF or DKIM
   passes *and* the domain it authenticated matches the domain in
   the visible From header — that match is alignment. A provider
   sending with its own bounce domain passes SPF but fails SPF
   alignment, so DKIM with your domain in the signature (`d=`
   set to your domain, not the provider's) is usually what carries
   alignment. Check both paths per stream; do not assume the
   provider configured either one.

5. Start DMARC at p=none and read the reports. Publish
   `_dmarc` with `v=DMARC1; p=none; rua=mailto:dmarc@your-domain`
   and leave it there while aggregate reports come in — at least a
   week, covering every sending cycle (the monthly invoice run is
   the one that surprises people). Read the reports before
   enforcing: they name every source sending as your domain,
   including the forgotten one. Only when every legitimate stream
   shows aligned and passing do you step up to `p=quarantine`,
   then `p=reject`, watching reports at each step. Jumping
   straight to reject on day one is how real mail gets refused.

6. Test with a real mailbox check. Send from every stream to a
   mailbox you control at a big provider and read the
   `Authentication-Results` header on the received message:
   `spf=pass`, `dkim=pass`, `dmarc=pass`, with your domain in the
   aligned fields. A DNS lookup tool saying the records exist is
   not the same evidence; the received header is.

Worked example: a small shop at `shop.example` sends order mail
from its web app and a monthly newsletter from a mailing tool, and
receipts keep landing in spam. The inventory finds exactly those
two streams. SPF becomes
`v=spf1 include:_spf.app-provider.example include:_spf.news-provider.example -all`.
DKIM is enabled in both providers, selectors `app._domainkey` and
`news._domainkey`, both signing with `d=shop.example`. DMARC starts
as `v=DMARC1; p=none; rua=mailto:dmarc@shop.example`; a week of
reports shows both streams aligned and passing, plus one unknown
source that turns out to be a decommissioned staging server, which
gets switched off. The policy steps to `p=quarantine`, then
`p=reject`. Proof check: a receipt and a newsletter sent to a real
mailbox both arrive in the inbox with `Authentication-Results`
showing `spf=pass`, `dkim=pass` and `dmarc=pass` for
`shop.example` — the three records shown passing an alignment
check on received mail, not just present in DNS.

When NOT to use this skill: it does not write the emails, grow the
list, or fix content that readers mark as spam — authentication
proves the mail is really yours, it cannot make people want it.
It is also the wrong tool for inbound mail routing (MX records,
mailboxes, filtering); this skill is only about mail the domain
sends.
