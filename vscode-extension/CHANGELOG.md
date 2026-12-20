# Changelog

## 0.1.0

- Initial release of the Hukix VS Code extension, a thin launcher that
  runs the Hukix terminal coding agent in VS Code's integrated terminal.
- **Hukix: Open Agent in Terminal** — start an interactive Hukix
  session rooted at the workspace folder.
- **Hukix: Review Current Diff** — run `hukix --review` for a read-only,
  structured review of uncommitted changes, with a Loophalt scan.
- **Hukix: Build From a Prompt…** — ask for one prompt and start a
  one-shot build session with it.
- **Hukix: Ask About Selection…** — ask a question about the selected
  code (or the current line) with its file path and line range included.
- Settings for the launch command (`hukix.command`), provider
  (`hukix.provider`) and model (`hukix.model`).
