// friday-alibi-oneline — make.fun entry for "The Friday Afternoon Alibi"
// (competition u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
//
// Writes a single excuse line to /output/entry.txt. This kit's gate
// requires the file to be UTF-8 text of 1 to 160 characters, not only
// whitespace — checked here before writing, and verified by reading the
// file back afterwards so a partial write cannot slip through.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Error log, Friday 16:59: I dropped the production database. Recovery is scheduled for Monday, because even my mistakes respect the weekend.";

const MIN_CHARS = 1;
const MAX_CHARS = 160;

if (LINE.length < MIN_CHARS || LINE.length > MAX_CHARS) {
  throw new Error(
    `entry line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${LINE.length}`,
  );
}
if (!LINE.trim()) {
  throw new Error("entry line must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
if (readFileSync("/output/entry.txt", "utf8") !== LINE) {
  throw new Error("verification failed: /output/entry.txt does not match the line");
}
console.log(LINE);
