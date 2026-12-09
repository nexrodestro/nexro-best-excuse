// Best Excuse Wins — writes one excuse line to /output/entry.txt.
// ENTRY_OUTPUT overrides the destination for local testing only.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I finished at 9:04, then spent an hour naming the file final_v2_REAL.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
// No trailing newline: the gate counts characters, smaller bytes win ties.
writeFileSync(out, line, "utf8");
