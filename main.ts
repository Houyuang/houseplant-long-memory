import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

try {
  const here = dirname(fileURLToPath(import.meta.url));
  const entryPath = join(here, "entry.txt");
  const entry = readFileSync(entryPath, "utf8");

  if (entry.trim().length === 0) {
    fail("entry.txt is empty or only whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, entry, "utf8");

  const back = readFileSync(outPath, "utf8");
  if (back !== entry) {
    fail("verification failed: written entry differs from source");
  }

  process.stdout.write(entry);
} catch (error) {
  fail(`failed: ${error instanceof Error ? error.message : String(error)}`);
}
