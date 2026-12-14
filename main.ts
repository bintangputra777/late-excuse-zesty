// The Funniest One-Line Late Excuse — make.fun one-liner entry.
// Final line: tournament winner (14 candidates, see DOSSIER.md) — fresh
// single-sentence twist, sayable out loud, tight.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — my bus arrived on time, which confused everyone, so we all stood there a minute to make sure it wasn't a trap.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
