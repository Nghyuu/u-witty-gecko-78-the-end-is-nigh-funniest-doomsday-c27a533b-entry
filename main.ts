import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve everything from this file's own location, never the working directory.
const here = dirname(fileURLToPath(import.meta.url));
void here;

// One fresh doomsday prediction: a concrete day plus a short funny reason.
const line =
  "The world ends on February 29, 2032, when leap day finally collects every birthday it skipped and demands them back all at once.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");

try {
  chmodSync(target, 0o644);
} catch {
  // File permissions are best-effort; the written line is what matters.
}
