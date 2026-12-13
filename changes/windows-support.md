- Windows support: PowerShell shell tool and path-handling audit
  (fixes #98). On Windows `run_shell` now executes through PowerShell
  (`powershell -NoProfile -NonInteractive -Command <command>`, passed
  as one argv element so no extra quoting layer is added) instead of
  cmd.exe, and the approval prompt displays that actual invocation;
  the allowlist's first-word and chaining checks are PowerShell-aware
  (leading `&` call operator, `;`/`&&`/`||`/`|`/`$(...)` chain, while
  the backtick is the escape character, not substitution). Background
  tasks and hooks run through the same shell; a default
  `shell_session` opens PowerShell itself. Path handling:
  model-supplied paths have their backslashes normalised on Windows,
  `list_files` globs accept Windows-style `src\\**\\*.py` patterns,
  and scaffold READMEs label their run block ```powershell on Windows
  (commands themselves are identical on both platforms). Config
  discovery (`.hukix.json` via pathlib) and session storage
  (`Path.home() / ".hukix" / "sessions"`) were audited and need no
  change. CI now also runs the selftest on windows-latest.
  13 new selftests.
