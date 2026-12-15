import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Dry, slightly needy, and watching the midnight kitchen. */
const line =
  "u up? you opened me twice at 3am, stared, took nothing, and left. the cheese saw everything. come back with a plate or stop teasing me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
