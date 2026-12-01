// fortune-one-breath-r2 — make.fun one-liner entry.
// One sentence of fortune-cookie wisdom for a person living in 2026,
// at most 80 characters. Writes only to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entry =
  "Your future is built in small daily choices, not in one big lucky break.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
// Never writes inside the repo: the scoring sandbox mounts /bot read-only.
