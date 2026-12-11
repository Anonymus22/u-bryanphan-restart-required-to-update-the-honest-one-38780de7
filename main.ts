import { mkdirSync, writeFileSync } from "node:fs";

// One line: the brutally honest "restart required to install updates"
// popup. Revised: keep the worst-moment timing (40 unsaved tabs, the
// never-saved doc, a deadline in 9 minutes) but land the sting on the
// payoff being absurdly small — a button you never use, 3% rounder —
// so the honesty hurts because the interruption bought almost nothing.
const line =
  "Restart required to install updates: we waited for your 40 unsaved tabs, the doc you never saved, and a deadline in 9 minutes — all so a button you never use can be 3% rounder.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
