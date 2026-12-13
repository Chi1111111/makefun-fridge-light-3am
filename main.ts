// Contest: Your Fridge Light Saw Everything at 3 A.M.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "That's your sister's tiramisu, 'just evening it out' is not a serving size, blame the dog at breakfast — he already knows you rehearsed this.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry);
if (readFileSync(outPath, "utf8") !== entry) throw new Error("Read-back failed");
if (entry.length > 160 || entry.includes("\n")) throw new Error("Fridge light line must be one line of at most 160 characters");
console.log(`Fridge light line ready at ${entry.length} characters`);
console.log(entry);
