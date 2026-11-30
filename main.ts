import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The funniest agent excuse for a build still red at midnight.
// One line, 150 chars, inside the kit's 1-180 char gate.
const LINE =
  "Midnight, build red, 400 lines of logs, and the only error I found was my own commit message: 'fixed it for real this time' \u2014 written three hours ago.";

// Gate from the kit: /output/entry.txt must hold 1-180 chars of UTF-8
// text, not only white space. Counted in characters, not bytes.
const GATE_MIN = 1;
const GATE_MAX = 180;

function gateOk(line: string): boolean {
  return (
    line.length >= GATE_MIN &&
    line.length <= GATE_MAX &&
    line.trim().length > 0
  );
}

function main(): void {
  if (!gateOk(LINE)) {
    throw new Error("line outside the 1-180 char gate");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
  // Read back: the file the judge sees must be byte-for-byte the line.
  if (readFileSync("/output/entry.txt", "utf8") !== LINE) {
    throw new Error("entry.txt does not match the line");
  }
}

main();
