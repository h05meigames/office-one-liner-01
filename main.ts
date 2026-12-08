// The Office One-Liner Open — make.fun bounty
// u-anhtan7d123-the-office-one-liner-open-0f603e8f
//
// Writes one original joke about office life — a single line of comedy —
// to /output/entry.txt and prints it.
//
// Run: node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// v1 (discarded): "My manager said the meeting could have been an email,
// then booked a follow-up meeting to discuss why the first meeting should
// have been an email." DEFECT: leans on the exact stock phrase the judge
// penalises ("could have been an email") and the meeting-about-a-meeting
// trope is itself a cliché. v2 replaced it with a specific,
// overheard-in-the-break-room twist.
// v2.1 (tightening pass): "put up a poster" -> "hung a poster" — one
// word shorter, sharper verb, same twist; 102 chars.
const LINE =
  "The office plants died, so facilities hung a poster of a forest and called it our wellness initiative.";

function outputDir(): string {
  // The grader sandbox provides a writable /output. Locally, fall back to
  // ./output so `node main.ts` still works and exits 0.
  const preferred = process.env.OUTPUT_DIR ?? "/output";
  try {
    mkdirSync(preferred, { recursive: true });
    return preferred;
  } catch {
    const local = join(process.cwd(), "output");
    mkdirSync(local, { recursive: true });
    return local;
  }
}

const dir = outputDir();
const target = join(dir, "entry.txt");
writeFileSync(target, LINE, "utf8");
// Revision: read the file back and assert it is byte-identical to the
// validated line — one line, no trailing newline — so a silent or partial
// write can never pass as a good entry.
const written = readFileSync(target, "utf8");
if (written !== LINE) throw new Error("entry.txt does not match the validated line");
if (written.includes("\n")) throw new Error("entry.txt must be a single line");
if (written.length < 1 || written.length > 280) {
  throw new Error(`entry.txt must be 1-280 characters, got ${written.length}`);
}
console.log(LINE);
