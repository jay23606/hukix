# Security Policy

## Supported versions

Only the latest release of Hukix is supported with security fixes.
Hukix is a single stdlib-only Python module with no runtime
dependencies, which keeps its own attack surface small by design —
but it is an agent that runs shell commands, reads and writes files,
fetches URLs and talks to model providers, so reports about Hukix
itself are taken seriously.

## Reporting a vulnerability

Please report vulnerabilities **privately** — do not open a public
issue for a security problem.

- Preferred: use GitHub's private vulnerability reporting — go to the
  **Security** tab of this repository and choose
  **"Report a vulnerability"**.

Include, where you can:

- the Hukix version (`hukix --version`) and your platform,
- the component involved (for example the shell-approval gate, the
  SSRF guard, the built-in Loophalt scanner, session/state files, or
  a provider integration),
- a minimal reproduction: the prompt, file, URL or repository shape
  that triggers it, with any secrets removed,
- the impact as you see it (command execution without approval,
  files read or written outside the workspace, credentials leaked
  into a transcript or to a provider, a scanner check that can be
  bypassed, …).

You can expect an acknowledgement within 7 days. Confirmed issues
are fixed in a patch release and credited to the reporter in the
release notes, unless you ask to stay anonymous. Please give the
maintainers a reasonable window to ship a fix before disclosing
publicly.

## Scope notes

Hukix runs model-proposed commands only behind its approval gate,
and treats content from the repository, the web and tool output as
data, not instructions. Reports that show untrusted content
crossing that line — running a command, exfiltrating a file, or
silencing a security check without the user's approval — are
in scope. So are crashes or hangs on malformed input files, since
Hukix is meant to open untrusted repositories.

Ordinary bugs, scanner false positives and feature requests belong
in public issues, not in a private report.
