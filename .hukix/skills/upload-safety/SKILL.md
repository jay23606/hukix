---
name: upload-safety
description: Use when adding or reviewing file uploads that must not hurt server or users
---

You are adding or reviewing file uploads — avatars, attachments,
product photos, documents. An upload endpoint accepts arbitrary
bytes from strangers and stores them on your infrastructure, which
makes it one of the easiest ways to get a server compromised or
turned into someone else's file host. Treat every uploaded file as
hostile until it has been checked, renamed and quarantined.

1. Allowlist types by content, not just extension. Decide the short
   list of types this feature actually needs (say JPEG, PNG and
   PDF) and verify each upload against it by inspecting the file's
   actual content — magic bytes and a real parser that can decode
   it — never by trusting the filename extension or the
   client-supplied `Content-Type`, both of which the uploader
   controls. A renamed executable or script wearing a `.jpg` name
   must fail here. Reject anything not on the allowlist outright;
   a blocklist of dangerous extensions always misses one.

2. Size limits enforced server-side. Cap each file's size and the
   total per request on the server, while streaming, so an
   oversized upload is cut off early instead of filling the disk
   first and being measured after. Client-side size checks are a
   courtesy for honest users; the server limit is the one that
   protects the disk, memory and bandwidth. Reject with a clear
   message naming the limit, and clean up the partial file.

3. Store outside the web root, or with random names. Uploaded files
   must never be reachable at a guessable URL in a directory the
   server executes code from. Prefer storage outside the web root,
   served through a handler that checks permission first; where
   files must be web-accessible, rename each one to a random
   unguessable name with an extension you choose from the verified
   type, and configure that directory to never execute scripts.
   The original filename is display text for the user, kept in the
   database — it never becomes a path.

4. Scan, then serve with a safe content-type. Where the stakes
   warrant it, virus-scan uploads before anyone can download them,
   and quarantine anything flagged. When serving, send the
   content-type matching the verified type (not the claimed one),
   plus `Content-Disposition` for downloads and
   `X-Content-Type-Options: nosniff`, so a file that slipped past
   checks cannot be reinterpreted by a browser as HTML or script
   in your site's origin. Images get re-encoded on the way in
   where possible, which strips embedded payloads and metadata.

5. Per-user quotas and ownership. Give each account a storage quota
   and an upload rate limit, enforced server-side, so one user
   cannot fill the disk or use you as free hosting. Record who
   uploaded each file, check ownership or sharing permission on
   every download, and make deletion actually remove the bytes.
   Anonymous upload features need the tightest limits of all, plus
   an expiry for files nobody claimed.

6. Fail closed and log the rejections. Any check that errors —
   parser crash, scanner timeout, unknown type — rejects the
   upload rather than waving it through. Log rejections with the
   account, claimed name, detected type and reason; a stream of
   renamed executables from one account is an attack in progress,
   and the log is how you notice.

Worked example: a bakery site lets customers upload a photo for a
custom cake. The endpoint allowlists JPEG and PNG by content,
caps files at 5 MB server-side, stores them outside the web root
under random names, re-encodes them, and serves them back with the
verified content-type after an ownership check. Proof check: a
genuine photo uploads and displays; then a script renamed to
`cake.jpg` is posted — the content check detects it is not an
image, the renamed executable upload is shown rejected with a
clear error, nothing is stored, and the rejection appears in the
log with the detected type.

When NOT to use this skill: it does not make untrusted content safe
to display — a valid image or PDF can still carry offensive or
misleading content, which needs moderation, not file checks. It is
also not a backup or retention policy; how long uploads are kept
and how they are restored is a separate decision.
