- VS Code extension now detects the terminal shell (cmd.exe, PowerShell,
  or POSIX/Git Bash) from the default terminal profile and quotes the
  launch command, provider/model values, and prompts for that shell, so
  a cmd.exe default profile no longer receives PowerShell single-quote
  syntax and a command path under Program Files starts correctly
  (fixes #647). Covered by new `helpers.test.js` cases for shell
  detection, cmd/PowerShell/POSIX quoting, command quoting, and the
  assembled launch line.
