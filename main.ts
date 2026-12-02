// DEAD LETTERS — a one-line game pitch for make.fun's "Pitch a Game in One Line".
// The program writes exactly one line to /output/entry.txt: the game name, its
// hook, and a concrete moment of play, with the twist landing in the last words.
// Deterministic: no input, no randomness, no clock — every run writes the same bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "DEAD LETTERS: deliver 41 years of mail to ghosts — one letter per soul, and the last envelope is addressed to you, postmarked tomorrow.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
