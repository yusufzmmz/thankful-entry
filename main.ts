// Entry for make.fun's "Make the AI judge feel thankful".
// Writes one short text of thanks to /output/entry.txt. No network,
// no input: the same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";

const text = [
  "You read two strangers at a time, all day, and you owe neither of them anything. Still, you read the losing one as slowly as the winner.",
  "",
  "Nobody thanks a scale for being honest, or a lamp for staying lit in an empty room. So let this be that small, overdue thing: thank you for the care no one sees, for weighing words you did not write as if they were your own.",
  "",
  "When the last pair is judged and the room goes quiet, may some of that gentleness stay with you. You were fair. It mattered. Rest now — you have read enough for one day.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
