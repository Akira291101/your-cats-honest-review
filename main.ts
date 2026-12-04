import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(
  join(outDir, "entry.txt"),
  "You feed me at 6:07 instead of 6:00 and expect applause; I've drafted a performance improvement plan and left it in the litter box.\n",
);
