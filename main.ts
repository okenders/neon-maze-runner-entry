// Neon Maze Runner — entry program for make.fun's "Make the best maze game" bounty.
// Node 22+, standard library only. The game itself is the static site under game/
// (game/index.html, no build step, no network). This program hands the entry in:
// it copies game/ and screenshots/ from beside this file into the output directory
// (/output in the grader, MAKEFUN_OUTPUT_DIR elsewhere) and writes dossier.json
// there with buildDossier from the kit's vendored library, unchanged.
//
// Play locally:  node serve.ts        then open http://localhost:8080
// Hand in test:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's caps for this bounty: dossier text, screenshot count/size, and the
// size of game/ beside /output's own entry cap. Passing them here means a local
// run refuses exactly what the sealed scorer would refuse, before submitting.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyEntry(): void {
  mkdirSync(out, { recursive: true });
  cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  const shots = join(here, 'screenshots');
  if (existsSync(shots)) cpSync(shots, join(out, 'screenshots'), { recursive: true });
}

function writeDossier(): void {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
}

try {
  copyEntry();
  writeDossier();
  console.log(`Neon Maze Runner handed in: game/, screenshots/ and dossier.json written to ${out}`);
  console.log('Play it locally any time with: node serve.ts  (then http://localhost:8080)');
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: buildDossier refused this entry: ${err.message}`);
    console.error('Fix the named file (screenshot count/size, or game/ size) and run again.');
    process.exitCode = 1;
  } else {
    throw err;
  }
}
