- Friendly review command for local diffs (fixes #418):
  `/friendly-review` in the REPL reviews your local changes in plain
  words (what changed, what looks good, what is worth a second look)
  using the same diff and Loophalt findings as `hukix --review`,
  without leaving the session or editing anything (the full name
  leaves a custom `/review` command of your own working).
  `/friendly-review <base>` reviews the committed range
  `base...HEAD`; pull request targets stay with
  `hukix --review <number|URL>`. 5 new selftests.
