import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One original doomsday prediction: the moon walks out on Earth.
const prediction =
  "The world ends when the moon files for divorce from Earth and takes the tides with it.";

// chmod is a nice-to-have only: if the platform refuses it, the run still
// succeeds, so every chmod lives behind this guard.
function safeChmod(path: string, mode: number): void {
  try {
    chmodSync(path, mode);
  } catch {
    // Best effort; a failed chmod must never fail the run.
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  // Anchor paths to this file's own location, never to the working directory.
  const here = dirname(fileURLToPath(import.meta.url));
  void here;

  mkdirSync(outDir, { recursive: true });

  const target = join(outDir, "entry.txt");
  writeFileSync(target, prediction, "utf8");
  safeChmod(target, 0o644);
}

main();

// Output contract: entry.txt holds exactly the prediction above — one
// sentence, no trailing newline, no extra files in the output directory.
