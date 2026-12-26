import { readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

/**
 * Deletes builds of earlier versions, so only the file for the current
 * version stays in the output directory.
 */
export default function removeStaleBuilds({ dir, pattern, keep }) {
  return {
    name: "remove-stale-builds",
    buildStart() {
      let files;
      try {
        files = readdirSync(dir);
      } catch {
        return;
      }
      for (const file of files) {
        if (pattern.test(file) && file !== keep) {
          rmSync(join(dir, file));
        }
      }
    },
  };
}
