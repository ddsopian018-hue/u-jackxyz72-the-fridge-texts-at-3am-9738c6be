import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* v2 hinge: passive-aggressive inventory report exposing the diet lie. */
const line =
  "3am inventory: Sunday meal prep untouched, ice cream gone, kale performing for guests. I'm not your fridge anymore, I'm your alibi.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
