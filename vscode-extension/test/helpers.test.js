"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");

const { baseArgs, buildSelectionPrompt, launchArgs, selectionPromptArg, shellQuote } = require("../helpers");

function config(values = {}) {
  return { get: (key) => values[key] };
}

test("shellQuote protects POSIX shell substitutions and special text", () => {
  assert.equal(shellQuote("$(touch /tmp/pwn)", "linux"), "'$(touch /tmp/pwn)'");
  assert.equal(shellQuote("`id`", "darwin"), "'`id`'");
  assert.equal(shellQuote("don't", "linux"), "'don'\\''t'");
  assert.equal(shellQuote("first\nsecond", "linux"), "'first\nsecond'");
});

test("shellQuote keeps the existing PowerShell quoting behavior", () => {
  assert.equal(shellQuote("$(Get-Item .)", "win32"), "'$(Get-Item .)'");
  assert.equal(shellQuote("`Get-Location`", "win32"), "'`Get-Location`'");
  assert.equal(shellQuote("don't", "win32"), "'don''t'");
  assert.equal(shellQuote("first\nsecond", "win32"), "'first\nsecond'");
});

test("baseArgs includes only configured provider and model values", () => {
  assert.deepEqual(baseArgs(config()), []);
  assert.deepEqual(baseArgs(config({ provider: "openai" })), ["--provider", "openai"]);
  assert.deepEqual(baseArgs(config({ model: "gpt-test" })), ["--model", "gpt-test"]);
  assert.deepEqual(baseArgs(config({ provider: "ollama", model: "qwen" })), [
    "--provider",
    "ollama",
    "--model",
    "qwen",
  ]);
});

test("buildSelectionPrompt includes path, line range, question and fenced code", () => {
  const prompt = buildSelectionPrompt({
    question: "Why is this broken?",
    filePath: "/workspace/src/app.js",
    startLine: 10,
    endLine: 12,
    code: "if (x) {\n  run();\n}",
  });
  assert.equal(
    prompt,
    [
      "Please answer this question about /workspace/src/app.js (lines 10-12):",
      "",
      "Why is this broken?",
      "",
      "```",
      "if (x) {\n  run();\n}",
      "```",
    ].join("\n")
  );
});

test("buildSelectionPrompt uses singular wording for a single line", () => {
  const prompt = buildSelectionPrompt({
    question: "What does this do?",
    filePath: "/workspace/src/app.js",
    startLine: 5,
    endLine: 5,
    code: "run();",
  });
  assert.ok(prompt.startsWith("Please answer this question about /workspace/src/app.js (line 5):"));
});

test("selectionPromptArg keeps quotes, substitutions and backticks inside one quoted argument", () => {
  const details = {
    question: "don't run $(touch /tmp/pwn) or `id`?",
    filePath: "/workspace/it's app.js",
    startLine: 3,
    endLine: 3,
    code: "const x = `id`; // $(touch /tmp/pwn) don't",
  };
  const raw = buildSelectionPrompt(details);
  const argLinux = selectionPromptArg(details, "linux");
  assert.equal(argLinux, "'" + raw.replace(/'/g, "'\\''") + "'");
  assert.ok(argLinux.startsWith("'"));
  assert.ok(argLinux.endsWith("'"));
  assert.ok(argLinux.includes("$(touch /tmp/pwn)"));
  assert.ok(argLinux.includes("`id`"));
  assert.ok(argLinux.includes("it'\\''s app.js"));
  assert.ok(argLinux.includes("don'\\''t run"));
  assert.ok(argLinux.includes("// $(touch /tmp/pwn) don'\\''t"));

  const argWin32 = selectionPromptArg(details, "win32");
  assert.equal(argWin32, "'" + raw.replace(/'/g, "''") + "'");
  assert.ok(argWin32.includes("it''s app.js"));
  assert.ok(argWin32.includes("$(touch /tmp/pwn)"));
  assert.ok(argWin32.includes("`id`"));
});

test("launchArgs preserves normal command assembly and fallback", () => {
  assert.deepEqual(launchArgs("python hukix.py", config(), ["--review"]), [
    "python hukix.py",
    "--review",
  ]);
  assert.deepEqual(launchArgs("", config({ provider: "openrouter", model: "m" }), ["build"]), [
    "hukix",
    "--provider",
    "openrouter",
    "--model",
    "m",
    "build",
  ]);
});
