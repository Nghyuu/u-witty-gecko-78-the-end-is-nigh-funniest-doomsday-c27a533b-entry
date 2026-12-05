// doomsday-entry-3b — writes a single doomsday one-liner to entry.txt.
//
// The line names a concrete end-of-the-world day and gives one funny
// reason for it, in a single line with no trailing newline. The program
// writes only to $MAKEFUN_OUTPUT_DIR and throws if it is unset.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The world ends on December 31, 2034, when the calendar runs out of pages and the universe can't find a 2035 anywhere.";

function main(): void {
  if (LINE.length < 1 || LINE.length > 200) {
    throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  mkdirSync(outDir, { recursive: true });

  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");

  try {
    chmodSync(target, 0o644);
  } catch {
    // Permissions are best-effort; the file itself is already written.
  }
}

main();
