// Drama Queen Houseplant — writes the entry line to the output file.
// The entry is a fixed 107-character line; the program writes it verbatim,
// UTF-8 with no trailing newline, and nothing else.
import { mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "You watered me once, in March. Now you bring home a new plant while I audition for the compost bin.";

const scriptDir = dirname(fileURLToPath(import.meta.url));

function resolveOutputPath(): string {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir) {
    return join(resolve(scriptDir, outputDir), "entry.txt");
  }
  const outputPath = process.env.OUTPUT_PATH;
  if (outputPath) {
    return resolve(scriptDir, outputPath);
  }
  const arg = process.argv[2];
  if (arg) {
    const target = resolve(scriptDir, arg);
    try {
      if (statSync(target).isDirectory()) {
        return join(target, "entry.txt");
      }
    } catch {
      // Path does not exist yet; treat as a file path.
    }
    return target;
  }
  return "/output/entry.txt";
}

const outPath = resolveOutputPath();
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
