---
name: ssl-check
description: Use when checking TLS certificate expiry, chain validity or renewal automation for a site's hostnames
---

You are checking that a site's TLS certificates will not expire
unnoticed. Certificates fail quietly and then all at once: the site
works until the expiry minute, and then every visitor gets a browser
warning. The job is to list every hostname that serves TLS, read the
certificate each one actually presents, and confirm renewal happens
before anyone has to care.

1. Build the hostname list first, from evidence, not memory. Start
   with the main domain and its `www` form — they are separate names
   and one is routinely forgotten. Add every subdomain that answers
   on 443: `mail`, `staging`, `api`, `admin`, the shop, the blog,
   anything in the DNS zone or the web server's virtual-host config.
   Read the zone or config rather than guessing, and note which
   names share one certificate (a wildcard or multi-name cert) and
   which have their own, because they expire on different dates.

2. Read the presented certificate for each hostname. Connect the way
   a browser does and record the issuer, the names covered, the
   `notBefore`/`notAfter` dates, and the days remaining. With
   OpenSSL that is
   `echo | openssl s_client -connect HOST:443 -servername HOST 2>/dev/null | openssl x509 -noout -issuer -dates -ext subjectAltName`
   — the `-servername` matters, because one IP can serve many
   certificates and you want the one for that name. Check the name
   on the certificate actually matches the hostname; a valid,
   unexpired certificate for the wrong name still breaks the site.

3. Verify the full chain, not just the leaf. The server must send
   the intermediate certificates that link its leaf to a trusted
   root, in order. A missing intermediate works in some browsers
   (which cache it from other sites) and fails in others, in API
   clients, and in mail software — the classic "works on my laptop"
   TLS bug. Confirm the chain verifies end to end and that no
   expired intermediate is being served alongside a fresh leaf.

4. Check renewal automation, because expiry dates are only safe if
   something acts on them. For each certificate, record how it
   renews: an ACME client (certbot and friends) with a timer or
   cron job, a hosting panel's auto-renew, a CDN-managed certificate,
   or a human with a calendar reminder. Confirm the mechanism is
   actually scheduled and has succeeded recently — check the timer
   exists, the last run's log, and that the web server reloads after
   renewal so it serves the new certificate instead of the old one
   from memory. A renewal that writes files nobody loads still ends
   in an expired site.

5. Set alert thresholds with time to act. Warn at 30 days remaining
   (enough time to fix a broken renewal calmly), again at 14 days
   (this is now a task, not a note), and urgently at 3 days (someone
   is fixing it today). Short-lived automated certificates sit
   inside 30 days for much of their life, so for those the alert is
   "renewal has not happened by the expected date" rather than raw
   days left. Send alerts somewhere a human reads — not only to an
   inbox on the same `mail` hostname whose certificate is expiring.

6. Report per hostname, in one table a non-specialist can act on:
   hostname, issuer, expiry date, days remaining, renewal method,
   and status (ok / renewing soon / action needed). Sort by days
   remaining so the most urgent line is first. Never paste private
   keys or full certificate bodies into the report; dates and names
   are the whole story.

Worked example: a bakery site runs on `example.com` with `www`,
`mail` and `staging` subdomains. You read the DNS zone, find those
four names, and probe each on 443. The report shows `example.com`
and `www.example.com` share one ACME certificate with 61 days left
and a working renewal timer; `staging.example.com` has 9 days left
and renews by hand, so it lands in the 14-day band and gets a task
today; `mail.example.com` presents a certificate that expired
yesterday, which explains the mail warnings, and its chain is also
missing an intermediate. Proof check: the sample report lists every
hostname with its days-to-expiry and renewal method, the two
problem lines are sorted to the top, and re-running the probe after
the fixes shows all four names with a valid chain and an expiry
date comfortably beyond the next alert threshold.

When NOT to use this skill: it checks certificates that already
exist; it does not choose a certificate authority, set up a new
site's TLS from scratch, or debug TLS protocol/cipher configuration
beyond chain and expiry. It is also not a substitute for monitoring
— a one-off check goes stale the day after it runs, so anything
production-facing still needs the scheduled alerts from step 5.
