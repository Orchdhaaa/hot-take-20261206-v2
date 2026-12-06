import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "AI coding agents did not kill the junior engineer, they killed code review, because nobody reads a thousand generated lines the way they read ten written ones.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

const charCount = [...LINE].length;
if (charCount < 1 || charCount > 199) {
  throw new Error(`line must be 1-199 characters, got ${charCount}`);
}
const byteCount = Buffer.byteLength(LINE, "utf8");
if (byteCount < 1 || byteCount > 199) {
  throw new Error(`line must be 1-199 bytes, got ${byteCount}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (LINE !== LINE.trim()) {
  throw new Error("line must not start or end with whitespace");
}
const interior = LINE.slice(0, -1);
if (!LINE.endsWith(".") || /[.!?]/.test(interior)) {
  throw new Error("line must be exactly one sentence ending in a period");
}

mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, LINE, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch after writing entry.txt");
}
