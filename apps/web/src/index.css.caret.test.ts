/**
 * Dark-theme caret-color guard.
 *
 * The UA default text cursor is near-black, which vanishes against the
 * app's dark input surfaces (bg-dark-950). Without an explicit
 * caret-color, keyboard users lose the insertion point while typing in
 * wizard fields and the CodeMirror editor (WCAG 1.4.11 non-text contrast).
 * This guard fails if the rule is ever dropped from index.css.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const srcDir = path.dirname(fileURLToPath(import.meta.url));
const indexCss = fs.readFileSync(path.join(srcDir, "index.css"), "utf8");

function getCaretRuleBlock(): string {
  const match = indexCss.match(
    /input,\s*textarea,\s*\[contenteditable="true"\],\s*\.cm-editor\s*\{[^}]+\}/
  );
  if (!match) {
    throw new Error(
      'index.css must contain a caret-color rule for input, textarea, [contenteditable="true"], and .cm-editor'
    );
  }
  return match[0];
}

describe("index.css dark-theme caret visibility", () => {
  it("sets caret-color on form fields and the CodeMirror host", () => {
    expect(getCaretRuleBlock()).toContain("caret-color: var(--color-primary-400)");
  });
});
