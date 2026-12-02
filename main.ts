// main.ts — "Pitch a Game in One Line"
// (u-shino-pitch-a-game-in-one-line-a0014c57).
//
// The entry's program: writes one game pitch line to /output/entry.txt.
// Outside the grading sandbox, MAKEFUN_OUTPUT_DIR stands in for /output
// (the same convention the program/v1 harness uses).
// Deterministic: the line is a constant — no clock, no randomness, no input,
// no environment-dependent order — so every run writes the exact same bytes.
// Gate: entry.txt must be UTF-8 text of 1 to 140 characters, not only white
// space (this line is 123 characters).
//
// The pitch: LOADING — you ARE the loading screen. The hook is the reversal
// (the thing every player ignores becomes the game), the play moment is
// concrete (juggle three minigames at once for eight seconds), and the stake
// is immediate (the player quits before the game even starts).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The pitch in three beats: the title + role reversal, the play moment,
// then the stake — the player quitting before the game even starts.
// Beat order matters: name the game, show the hook, then land the
// consequence, so a publisher reads the whole pitch in one breath.
const TITLE = 'LOADING:';
const ROLE = 'you are the loading screen';
const PLAY = '— juggle three minigames for eight seconds,';
const STAKE = 'or the player quits before the game starts.';

// Join with exactly one space so the beats read as one line, not fragments.
function buildLine(parts: string[]): string {
  return parts.join(' ');
}

const LINE = buildLine([TITLE, ROLE, PLAY, STAKE]);

// Enforce the house gate here, so a future edit that breaks it fails loudly
// in development instead of silently at the gate: entry.txt must be UTF-8
// text of 1 to 140 characters, not only white space — and exactly one line,
// since the competition pitches a game "in one line".
const MAX_CHARS = 140;
if (
  LINE.length === 0 ||
  LINE.length > MAX_CHARS ||
  LINE.trim().length === 0 ||
  LINE.includes('\n')
) {
  throw new Error(
    `Pitch line must be one line of 1 to ${MAX_CHARS} characters, got ${LINE.length}`,
  );
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
