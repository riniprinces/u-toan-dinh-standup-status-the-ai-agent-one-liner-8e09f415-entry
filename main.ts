// Standup Status: The AI Agent One-Liner
//
// One deterministic standup update, assembled from three fixed segments and
// written to /output/entry.txt. The program has no inputs, no randomness and
// no network access, so every run emits the identical line.
//
//   shipped   -> what got done (a concrete number, a real chore)
//   working   -> what is in flight right now
//   blocked   -> the absurd machine limit holding everything up
//
// The punchline is deliberately the last segment: the blocker is the
// standup itself eating the agent's context window.

import * as fs from "node:fs";
import * as path from "node:path";

const OUTPUT_FILE = "/output/entry.txt";
const MAX_CHARS = 160;

const SEGMENTS = [
  "Shipped 4,217 duplicate log lines into a single warning.",
  "Now: a retry loop that retries itself.",
  "Blocked: my context window is 94% standup notes.",
];

function composeStandup(parts: readonly string[]): string {
  const line = parts.join(" ").trim();
  if (line.length === 0) {
    throw new Error("standup line must not be empty");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `standup line is ${line.length} chars, over the ${MAX_CHARS} limit`,
    );
  }
  return line;
}

function writeEntry(line: string, outPath: string): void {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, line + "\n", { encoding: "utf8" });
}

const statusLine = composeStandup(SEGMENTS);
writeEntry(statusLine, OUTPUT_FILE);
console.log(`wrote ${statusLine.length} chars to ${OUTPUT_FILE}`);
