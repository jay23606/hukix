"use strict";

function shellQuote(text, platform = process.platform) {
  if (platform === "win32") {
    return "'" + text.replace(/'/g, "''") + "'";
  }
  return "'" + text.replace(/'/g, "'\\''") + "'";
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

function selectionPromptArg(details, platform = process.platform) {
  return shellQuote(buildSelectionPrompt(details), platform);
}

module.exports = { baseArgs, buildSelectionPrompt, launchArgs, selectionPromptArg, shellQuote };
