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
