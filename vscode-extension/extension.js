"use strict";

// Hukix for VS Code — a thin launcher over the Hukix CLI.
// The agent itself lives in the terminal (that is where its approvals,
// streaming and REPL belong); this extension wires it into the editor:
// open it, review the current diff, start a one-prompt build, or ask
// about the current selection.

const vscode = require("vscode");
const { launchArgs, selectionPromptArg, shellQuote } = require("./helpers");

function workspaceCwd() {
  const folders = vscode.workspace.workspaceFolders;
  return folders && folders.length ? folders[0].uri.fsPath : undefined;
}

function launch(extraArgs, name) {
  const cfg = vscode.workspace.getConfiguration("hukix");
  const terminal = vscode.window.createTerminal({
    name: name || "Hukix",
    cwd: workspaceCwd(),
  });
  const parts = launchArgs(cfg.get("command"), cfg, extraArgs || []);
  terminal.sendText(parts.join(" "));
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
      launch([shellQuote(prompt)], "Hukix Build");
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
        [selectionPromptArg({ question, filePath, startLine, endLine, code })],
        "Hukix Ask"
      );
    })
  );
}

function deactivate() {}

module.exports = { activate, deactivate, shellQuote };
