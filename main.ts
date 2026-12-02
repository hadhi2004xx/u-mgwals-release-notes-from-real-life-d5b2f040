// Release Notes From Real Life: one brutally honest changelog line for an
// everyday habit, the fridge-opening ritual. The joke picks one recognisable
// habit, opening the fridge without cooking, and snaps the setup: the fix
// reclassifies it from "cooking" to standing in the cold hoping for a snack.
// Gate: UTF-8, 1 to 160 characters, one line.
// Verified this session: writes exactly 131 characters, byte-identical
// across runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "v2.4.1: Fixed a bug where opening the fridge counted as cooking. ",
  "It now correctly logs as standing in the cold, hoping for a snack.",
];
const line = parts.join("");
const MAX = 160;

if (!line.trim() || line.length > MAX || line.includes("\n")) {
  throw new Error(`entry line fails the gate: ${line.length} chars (max ${MAX})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
