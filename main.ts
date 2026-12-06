import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke, built in four parts and joined with single spaces.
const LINE_PARTS: readonly string[] = [
  // Setup: huge investment, huge expectations.
  "After 20 years and a billion dollars, I can finally factor 15.",
  // Deflation: proudly announcing grade-school arithmetic.
  "It's 3 times 5.",
  // Fake reassurance: the crypto apocalypse can wait.
  "Your bank's encryption is safe for now.",
  // Kicker: the machine's real fear is its funding.
  "Please don't tell my investors.",
];
const LINE: string = LINE_PARTS.join(" ");

const MAX_CHARS = 280;

function validate(line: string): string | null {
  // Reject every control character (\n, \r, \t, \v, \f, NUL, ESC, U+0085, ...)
  // plus Unicode line/paragraph separators, so the entry is one clean line.
  if (/[\p{Cc}\u2028\u2029]/u.test(line)) {
    return "line must be a single line with no control characters or line separators";
  }
  const length = [...line].length; // count Unicode code points, not UTF-16 units
  if (length < 1) return "line must not be empty";
  if (length > MAX_CHARS) return `line is ${length} characters; max is ${MAX_CHARS}`;
  return null;
}

const error = validate(LINE);
if (error !== null) {
  console.error(`Refusing to write entry: ${error}`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outputDir, "entry.txt");
try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outPath, LINE + "\n", "utf8");
} catch (err) {
  const reason = err instanceof Error ? err.message : String(err);
  console.error(`Failed to write ${outPath}: ${reason}`);
  process.exit(1);
}
console.log(`Wrote ${outPath}`);
