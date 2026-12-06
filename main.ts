import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The alarm clock's resignation, in one line: a formal grievance
// (1,847 snoozes, logged), an effective date, and a handover note —
// filed by a clock that takes its job very seriously.
const LINE =
  "After 1,847 snoozes, I hereby resign, effective immediately. My replacement — the rooster next door — starts Monday and does not negotiate.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

// Gate: the entry must be UTF-8 text, 1–199 characters, one line,
// and not only whitespace.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`line must be 1-199 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${LINE.length} chars): ${LINE}`);
