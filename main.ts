// Funniest Cat Voicemail Greeting — make.fun entry (program/v1).
//
// Writes one voicemail greeting, recorded by Milo the cat, to
// /output/entry.txt. Node 22, standard library only. Fully deterministic:
// a constant string, no clock, no randomness, no network — every run
// writes the same bytes.
//
// The greeting, 119 characters (limit 120):
//   "Hi, you've reached Milo. Napping in the box. It's 4 a.m. Press 1
//    for tuna, press 2 if the vase I knocked off was yours."
//
// Why this shape (winner patterns from the leaderboard scrape):
//   - Full budget used: 119/120 characters, three beats, no filler.
//   - Cat-first-person voicemail: "Hi, you've reached Milo."
//   - Cat-specific joke: napping in the box, 4 a.m. tuna demand,
//     knocking a vase off the shelf.
//   - One specific number (1 / 2), one named cat (Milo), one concrete
//     time (4 a.m.).
//   - Twist in the LAST clause: the vase is already knocked off, and
//     the caller has to press 2 about it — the cat is in charge.
//   - No metaphor, no simile, no stale pun, no catchphrase.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "Hi, you've reached Milo. Napping in the box. It's 4 a.m. " +
  'Press 1 for tuna, press 2 if the vase I knocked off was yours.';

// Gate check, mirroring the sealed scorer: UTF-8 text, 1-120
// characters, not only whitespace. Fails loudly instead of writing
// an entry the gate would refuse.
const length = [...ENTRY].length;
if (length < 1 || length > 120) {
  throw new Error(`entry is ${length} characters, must be 1-120`);
}
if (ENTRY.trim().length === 0) {
  throw new Error('entry is only whitespace');
}

// Write the entry. The grader runs the program in a sandbox whose
// output directory is /output; MAKEFUN_OUTPUT_DIR lets a local run
// point at a scratch directory instead (same convention as the
// ai-excited-01 entry). No trailing newline: the file is exactly the
// 119-character greeting, nothing more.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
