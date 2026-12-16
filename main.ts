import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, exactly one line.
const line =
  "Priya said 'don't touch prod' in 2024, so I promoted the TODO to prod, added monitoring, and gave it an on-call rota. It paged me Sunday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
