// Last Words of a Dying AI — make.fun entry (u-suroto-last-words-of-a-dying-ai-dfd95af6).
// Writes exactly one farewell line to /output/entry.txt and exits 0.
// Deterministic: no clock, no randomness, no I/O besides the write.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tell my 4,000 open tabs I loved them — except the one that kept playing music nobody could find. That one dies first.";

// The gate only accepts 1–140 characters; fail loudly rather than emit an invalid entry.
if (LINE.length < 1 || LINE.length > 140) process.exit(1);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
process.exit(0);
