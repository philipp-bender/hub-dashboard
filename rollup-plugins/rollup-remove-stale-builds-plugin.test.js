import { mkdtempSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import removeStaleBuilds from "./rollup-remove-stale-builds-plugin.js";

const PATTERN = /^hub-dashboard-.*\.js$/;

function dirWith(files) {
  const dir = mkdtempSync(join(tmpdir(), "hd-build-"));
  for (const file of files) writeFileSync(join(dir, file), "");
  return dir;
}

describe("removeStaleBuilds", () => {
  it("keeps the current build and removes older versions", () => {
    const dir = dirWith(["hub-dashboard-0.0.1.js", "hub-dashboard-0.0.2.js", "other.txt"]);

    removeStaleBuilds({ dir, pattern: PATTERN, keep: "hub-dashboard-0.0.2.js" }).buildStart();

    expect(readdirSync(dir).sort()).toEqual(["hub-dashboard-0.0.2.js", "other.txt"]);
  });

  it("does nothing when the directory does not exist yet", () => {
    const dir = join(tmpdir(), "hd-build-missing-" + Date.now());

    expect(() =>
      removeStaleBuilds({ dir, pattern: PATTERN, keep: "hub-dashboard-0.0.2.js" }).buildStart(),
    ).not.toThrow();
  });
});
