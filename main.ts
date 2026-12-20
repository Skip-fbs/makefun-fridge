// What the Fridge Grumbles at 2 AM — make.fun entry
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "It's 2 AM, the leftover pasta is gone, and somehow I'm the one who gets blamed for the empty shelf and the humming.";

if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`line must be one line of 1-140 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`${LINE} (${LINE.length} chars)`);
console.log(`Wrote ${join(outDir, "entry.txt")}`);
