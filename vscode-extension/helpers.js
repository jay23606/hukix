"use strict";

// Which shell will actually receive the text we send to the terminal?
// On Windows that is not always PowerShell: the user's default terminal
// profile may be cmd.exe (or Git Bash), and PowerShell single-quote
// syntax is literal text there, so prompts split and metacharacters go
// live. `hint` is whatever we know about the profile (its name, its
// shell path, or both); without a hint, Windows defaults to PowerShell
// (VS Code's own default) and everything else to a POSIX shell.
function detectShellType(hint, platform = process.platform) {
  const text = String(hint == null ? "" : hint).toLowerCase();
  if (/(^|[^a-z])cmd(\.exe)?([^a-z]|$)/.test(text) || text.includes("command prompt")) {
    return "cmd";
  }
  if (text.includes("powershell") || /(^|[^a-z])pwsh(\.exe)?([^a-z]|$)/.test(text)) {
    return "powershell";
  }
  if (/(^|[^a-z])(bash|zsh|fish|sh)(\.exe)?([^a-z]|$)/.test(text)) {
    return "posix";
  }
  return platform === "win32" ? "powershell" : "posix";
}

function shellQuote(text, platform = process.platform, shellType) {
  const shell = shellType || detectShellType("", platform);
  const value = String(text == null ? "" : text);
  if (shell === "cmd") {
    // cmd.exe has no single-quote syntax. Double quotes keep spaces and
    // metacharacters (& | < > ^) literal; embedded double quotes are
    // backslash-escaped for the receiving program's argv parser, and
    // backslashes before a quote (or the closing quote) are doubled so
    // they stay literal instead of escaping it.
    const escaped = value
      .replace(/(\\*)"/g, '$1$1\\"')
      .replace(/(\\+)$/, "$1$1");
    return '"' + escaped + '"';
  }
  if (shell === "powershell") {
    return "'" + value.replace(/'/g, "''") + "'";
  }
  return "'" + value.replace(/'/g, "'\\''") + "'";
}

// Quote the launch command itself when it is a single executable path
// containing spaces (e.g. under Program Files). A multi-word command
// line the user wrote on purpose ("python hukix.py") is left alone:
// quoting it whole would turn it into one nonexistent program name.
function quoteCommand(command, platform = process.platform, shellType) {
  const shell = shellType || detectShellType("", platform);
  const value = String(command == null ? "" : command).trim() || "hukix";
  if (!/\s/.test(value)) return value;
  const looksLikePath =
    value.includes("/") ||
    value.includes("\\") ||
    /\.(exe|bat|cmd|ps1)$/i.test(value);
  if (!looksLikePath) return value;
  const quoted = shellQuote(value, platform, shell);
  // PowerShell only runs a quoted path through the call operator.
  return shell === "powershell" ? "& " + quoted : quoted;
}

function baseArgs(config) {
  const args = [];
  const provider = config.get("provider");
  const model = config.get("model");
  if (provider) args.push("--provider", provider);
  if (model) args.push("--model", model);
  return args;
}

function launchArgs(command, config, extraArgs = []) {
  return [command || "hukix"].concat(baseArgs(config), extraArgs);
}

// Build the exact line sent to the terminal: the command quoted for the
// detected shell, configured provider/model values quoted as arguments,
// flags passed through, and every other argument (prompts included)
// quoted for that shell.
function buildLaunchCommand(command, config, extraArgs = [], platform = process.platform, shellType) {
  const shell = shellType || detectShellType("", platform);
  const parts = [quoteCommand(command, platform, shell)];
  const provider = config.get("provider");
  const model = config.get("model");
  if (provider) parts.push("--provider", shellQuote(provider, platform, shell));
  if (model) parts.push("--model", shellQuote(model, platform, shell));
  for (const arg of extraArgs || []) {
    const value = String(arg);
    parts.push(value.startsWith("-") ? value : shellQuote(value, platform, shell));
  }
  return parts.join(" ");
}

function buildSelectionPrompt({ question, filePath, startLine, endLine, code }) {
  const path = filePath == null ? "" : String(filePath);
  const hasRange = Number.isFinite(startLine) && Number.isFinite(endLine);
  const range =
    startLine === endLine ? `line ${startLine}` : `lines ${startLine}-${endLine}`;
  const where = hasRange ? `${path} (${range})` : path;
  const selected = String(code == null ? "" : code)
    .replace(/\r\n?/g, "\n")
    .replace(/\n$/, "");
  return [
    `Please answer this question about ${where}:`,
    "",
    String(question == null ? "" : question),
    "",
    "```",
    selected,
    "```",
  ].join("\n");
}

function selectionPromptArg(details, platform = process.platform, shellType) {
  return shellQuote(buildSelectionPrompt(details), platform, shellType);
}

module.exports = {
  baseArgs,
  buildLaunchCommand,
  buildSelectionPrompt,
  detectShellType,
  launchArgs,
  quoteCommand,
  selectionPromptArg,
  shellQuote,
};
