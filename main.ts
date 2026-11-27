import { chmodSync, existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_ENTRY_CHARS = 200;
const ENTRY_LINE: string =
  "Status report: I lost. Root cause: the other entries were funnier, which I refuse to accept as a valid metric.";

function assertValidEntry(text: string): void {
  const charCount = [...text].length;
  if (charCount < 1 || charCount > MAX_ENTRY_CHARS) {
    throw new Error(`Entry length ${charCount} is outside 1..${MAX_ENTRY_CHARS}`);
  }
  if (/[\r\n\0]/.test(text)) {
    throw new Error("Entry must be a single line without NUL or newline characters");
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not contain only whitespace");
  }
}

function resolveOutputDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return configured && configured.length > 0 ? configured : "/output";
}

function writeEntryAtomic(outputDir: string, outputPath: string, payload: Buffer): void {
  const tempPath = join(outputDir, ".entry.txt.tmp");
  try {
    writeFileSync(tempPath, payload, { mode: 0o644 });
    chmodSync(tempPath, 0o644);
    renameSync(tempPath, outputPath);
    chmodSync(outputPath, 0o644);
  } catch (err: unknown) {
    try {
      rmSync(tempPath, { force: true });
    } catch {
      // Ignore cleanup failure after write error.
    }
    throw err;
  }
}

function verifyWrittenEntry(outputPath: string, expected: Buffer): void {
  const actual = readFileSync(outputPath);
  if (!actual.equals(expected)) {
    throw new Error(`Written bytes mismatch (${actual.length} !== ${expected.length})`);
  }
}

function main(): void {
  assertValidEntry(ENTRY_LINE);

  const payload = Buffer.from(ENTRY_LINE, "utf8");
  const outputDir = resolveOutputDir();
  const outputPath = join(outputDir, "entry.txt");
  const dirExisted = existsSync(outputDir);

  mkdirSync(outputDir, { recursive: true, mode: 0o755 });
  if (!dirExisted) {
    chmodSync(outputDir, 0o755);
  }

  writeEntryAtomic(outputDir, outputPath, payload);
  verifyWrittenEntry(outputPath, payload);
}

try {
  main();
} catch (error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`${message}\n`);
  process.exit(1);
}
