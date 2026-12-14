// The Funniest One-Line Late Excuse
// Writes a single-sentence excuse (1-160 chars) to entry.txt in the
// grader-provided output directory, falling back to ./output locally.
// Zero dependencies; deterministic output on every run.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Revised line: swapped the familiar "cat pinned me down" meme for a
// fresher, more specific image — one shoe, a toilet, and applause —
// so the twist lands in a single tight clause a person could say aloud.
const line =
  "Sorry I'm late — my toddler hid one shoe in the toilet, then applauded like it was performance art.";

// Validate against the gate before writing anything.
if (line.trim().length === 0) throw new Error("excuse must not be blank");
if (line.length < 1 || line.length > 160)
  throw new Error(`excuse must be 1-160 characters, got ${line.length}`);
if (/[\r\n]/.test(line)) throw new Error("excuse must be a single line");

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

// Create the output dir if needed; never delete or chmod it (the grader
// mounts it, and removing/chmodding the mount itself fails in the sandbox).
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
chmodSync(outPath, 0o644);

console.log(`${line} (${line.length} chars)`);
