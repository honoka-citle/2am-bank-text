import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "Bank, 2:00 AM: 'A charge of $4.99 was declined. Not for fraud — we just felt you should sleep on it. Literally. It's 2 AM.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT + "\n", "utf8");
