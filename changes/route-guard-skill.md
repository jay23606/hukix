- New `route-guard` skill (fixes #530) under
  `.hukix/skills/route-guard/`, original wording throughout: the
  server checks auth on every private route (never UI-only hiding),
  unauthenticated visitors redirect to login with a validated return
  URL while API routes answer 401, 403 vs 404 is chosen deliberately
  per route, and direct-URL access while logged out is the proof
  check. Listed in `docs/writing-skills.md`; the shipped-examples
  selftest asserts it loads with a one-line description and carries
  the key steps.
