// The Worst Pizza Topping — writes one funny line to /output/entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE = "Try our gelato-and-anchovy pizza: it weeps on arrival, the anchovies watch you eat it, and the cheese comes with a signed apology from the cow.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
