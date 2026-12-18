"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "package.json"), "utf8"));

test("package.json registers hukix.askSelection for activation, palette and editor context", () => {
  assert.deepEqual(pkg.activationEvents, [
    "onCommand:hukix.open",
    "onCommand:hukix.review",
    "onCommand:hukix.buildPrompt",
    "onCommand:hukix.askSelection",
  ]);

  const commands = pkg.contributes.commands;
  assert.deepEqual(
    commands.map((entry) => entry.command),
    ["hukix.open", "hukix.review", "hukix.buildPrompt", "hukix.askSelection"]
  );
  assert.equal(
    commands.find((entry) => entry.command === "hukix.askSelection").title,
    "Hukix: Ask About Selection\u2026"
  );

  const paletteEntry = pkg.contributes.menus.commandPalette.find(
    (entry) => entry.command === "hukix.askSelection"
  );
  assert.ok(paletteEntry, "askSelection should appear in the command palette");
  assert.equal(paletteEntry.when, undefined);

  assert.deepEqual(pkg.contributes.menus["editor/context"], [
    { command: "hukix.askSelection", when: "editorHasSelection" },
  ]);
});

test("marketplace packaging: icon, .vscodeignore and CHANGELOG are present", () => {
  const root = path.join(__dirname, "..");
  assert.equal(typeof pkg.icon, "string");
  assert.ok(pkg.icon.endsWith(".png"), "icon should be a PNG");
  const iconPath = path.join(root, pkg.icon);
  assert.ok(fs.existsSync(iconPath), "icon file referenced by package.json must exist");
  // PNG header: width/height are big-endian uint32s at bytes 16..24.
  const header = fs.readFileSync(iconPath).subarray(0, 24);
  assert.equal(header.subarray(1, 4).toString("ascii"), "PNG");
  assert.ok(header.readUInt32BE(16) >= 128, "icon width must be at least 128");
  assert.ok(header.readUInt32BE(20) >= 128, "icon height must be at least 128");

  const ignore = fs.readFileSync(path.join(root, ".vscodeignore"), "utf8");
  assert.match(ignore, /^test\/\*\*$/m, ".vscodeignore must exclude the test folder");
  for (const runtime of ["extension.js", "helpers.js", "package.json", "README.md", pkg.icon, "CHANGELOG.md"]) {
    assert.ok(!ignore.split(/\r?\n/).includes(runtime), `.vscodeignore must keep ${runtime}`);
    assert.ok(fs.existsSync(path.join(root, runtime)), `${runtime} must exist to ship in the .vsix`);
  }

  const changelog = fs.readFileSync(path.join(root, "CHANGELOG.md"), "utf8");
  assert.match(changelog, /^## 0\.1\.0$/m);
  for (const command of ["Open Agent", "Review Current Diff", "Build From a Prompt", "Ask About Selection"]) {
    assert.ok(changelog.includes(command), `CHANGELOG 0.1.0 should describe ${command}`);
  }
});

test("package.json carries marketplace source/support metadata", () => {
  assert.deepEqual(pkg.repository, {
    type: "git",
    url: "https://github.com/loophalt/hukix.git",
    directory: "vscode-extension",
  });
  assert.equal(pkg.homepage, "https://hukix.dev");
  assert.deepEqual(pkg.bugs, { url: "https://github.com/loophalt/hukix/issues" });
  assert.ok(Array.isArray(pkg.keywords) && pkg.keywords.includes("hukix"));
});

test("package.json declares extraArgs/offline/plan/reuseTerminal settings", () => {
  const props = pkg.contributes.configuration.properties;
  assert.deepEqual(props["hukix.extraArgs"].default, []);
  assert.equal(props["hukix.extraArgs"].type, "array");
  assert.equal(props["hukix.offline"].default, false);
  assert.equal(props["hukix.plan"].default, false);
  assert.equal(props["hukix.reuseTerminal"].default, true);
});
