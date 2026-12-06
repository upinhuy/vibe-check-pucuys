// Vibe Check — one funny, specific line naming the vibe this codebase gives off.
// The codebase is this very repo: a single program whose whole career is
// writing one sentence to /output/entry.txt, dressed up by a README that
// pretends it is a serious software project.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "A single main.ts prints one sentence into entry.txt while its README, wearing three live badges, insists this is a serious software project.";

// The gate only accepts 1–199 characters: fail loudly instead of writing
// an entry the judge would never see.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-199`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} characters to /output/entry.txt`);
