// The Honest Excuse — one line, written exactly as it would be said.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry it's late: I spent the week keeping my status dot green, nudging the mouse every nine minutes, and somehow never used those hands for the report.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
