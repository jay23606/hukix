"use strict";

// Hukix for VS Code — a thin launcher over the Hukix CLI.
// The agent itself lives in the terminal (that is where its approvals,
// streaming and REPL belong); this extension wires it into the editor:
// open it, review the current diff, start a one-prompt build, or ask
// about the current selection.

const vscode = require("vscode");
const {
  buildLaunchCommand,
  buildSelectionPrompt,
  detectShellType,
  findReusableTerminal,
  pickWorkspaceFolder,
  shellQuote,
} = require("./helpers");

function workspaceCwd() {
  // Multi-root workspaces (issue #648): root the agent at the folder
  // containing the active editor, not unconditionally at the first
  // folder, so Ask About Selection in a second root does not send a
  // path the agent's confinement then refuses.
  const editor = vscode.window.activeTextEditor;
  const activeFolder =
    editor && editor.document && editor.document.uri
      ? vscode.workspace.getWorkspaceFolder(editor.document.uri)
      : undefined;
  const folder = pickWorkspaceFolder(
    vscode.workspace.workspaceFolders,
    activeFolder
  );
  return folder ? folder.uri.fsPath : undefined;
}

// The terminal we create runs the user's default profile, which on
// Windows may be cmd.exe or Git Bash instead of PowerShell. Quote for
// the shell that will actually receive the text: read the default
// profile's name and shell path from the terminal settings.
function terminalShellType() {
  if (process.platform !== "win32") return "posix";
  const termCfg = vscode.workspace.getConfiguration("terminal.integrated");
  const profileName = termCfg.get("defaultProfile.windows");
  const profiles = termCfg.get("profiles.windows") || {};
  const profile = profileName ? profiles[profileName] : null;
  const hint = [profileName, profile && profile.path, profile && profile.source]
    .filter(Boolean)
    .join(" ");
  return detectShellType(hint, process.platform);
}

function launch(extraArgs, name) {
  const cfg = vscode.workspace.getConfiguration("hukix");
  const terminalName = name || "Hukix";
  // Reuse the named terminal while it is still alive (issue #650) so
  // a day of commands does not litter the panel with Hukix terminals;
  // hukix.reuseTerminal=false restores a fresh terminal per launch.
  const cwd = workspaceCwd();
  const terminal =
    (cfg.get("reuseTerminal") !== false &&
      findReusableTerminal(vscode.window.terminals, terminalName, cwd)) ||
    vscode.window.createTerminal({
      name: terminalName,
      cwd,
    });
  terminal.sendText(
    buildLaunchCommand(
      cfg.get("command"),
      cfg,
      extraArgs || [],
      process.platform,
      terminalShellType()
    )
  );
  terminal.show();
  return terminal;
}

function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand("hukix.open", () => launch([], "Hukix"))
  );
  context.subscriptions.push(
    vscode.commands.registerCommand("hukix.review", () =>
      launch(["--review"], "Hukix Review"))
  );
  context.subscriptions.push(
    vscode.commands.registerCommand("hukix.buildPrompt", async () => {
      const prompt = await vscode.window.showInputBox({
        prompt: "What should Hukix build?",
        placeHolder: "e.g. a landing page for a coffee shop with pricing and contact form",
      });
      if (!prompt) return;
      launch([prompt], "Hukix Build");
    })
  );
  context.subscriptions.push(
    vscode.commands.registerCommand("hukix.askSelection", async () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor || !editor.document) return;
      const document = editor.document;
      const selection = editor.selection;
      const isEmpty = !selection
        ? true
        : typeof selection.isEmpty === "boolean"
          ? selection.isEmpty
          : selection.start.line === selection.end.line &&
            selection.start.character === selection.end.character;
      let code;
      let startLine;
      let endLine;
      if (!isEmpty) {
        code = document.getText(selection);
        startLine = selection.start.line + 1;
        endLine = selection.end.line + 1;
        if (selection.end.character === 0 && selection.end.line > selection.start.line) {
          endLine -= 1;
        }
      } else {
        const lineNumber = selection ? selection.active.line : 0;
        code = document.lineAt(lineNumber).text;
        startLine = lineNumber + 1;
        endLine = lineNumber + 1;
      }
      const question = await vscode.window.showInputBox({
        prompt: "What should Hukix explain or fix about this code?",
        placeHolder: "e.g. why does this loop never terminate?",
      });
      if (!question) return;
      const filePath =
        (document.uri && document.uri.fsPath) ||
        document.fileName ||
        (document.uri && document.uri.toString()) ||
        "";
      launch(
        [buildSelectionPrompt({ question, filePath, startLine, endLine, code })],
        "Hukix Ask"
      );
    })
  );
}

function deactivate() {}

module.exports = { activate, deactivate, shellQuote };
