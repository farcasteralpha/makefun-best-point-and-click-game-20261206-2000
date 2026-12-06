// main.ts — hands the game in. One job: copy game/ and screenshots/ from this
// repository into the output directory and write dossier.json with buildDossier
// from vendor/makefun-game.ts, exactly as the gate rebuilds it — then prove it
// by rebuilding the dossier from the written output and comparing bytes.
//
// Usage: MAKEFUN_OUTPUT_DIR=out node main.ts   (default output is /output)
// The run is deterministic: files are copied in sorted order, modes are 0644,
// and nothing in the output depends on the working directory or the clock.
// A second run from any other directory writes byte-identical files.

import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const REPO_ROOT = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

function copyTreeSorted(srcDir: string, dstDir: string): void {
  mkdirSync(dstDir, { recursive: true });
  const names = readdirSync(srcDir).sort();
  for (const name of names) {
    const src = join(srcDir, name);
    const dst = join(dstDir, name);
    const st = statSync(src);
    if (st.isDirectory()) {
      copyTreeSorted(src, dst);
    } else if (st.isFile()) {
      const bytes = readFileSync(src);
      writeFileSync(dst, bytes, { mode: 0o644 });
    }
  }
}

function countEntries(dir: string): number {
  let n = 0;
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    n += statSync(p).isDirectory() ? countEntries(p) : 1;
  }
  return n;
}

function main(): void {
  const gameDir = join(REPO_ROOT, 'game');
  const shotsDir = join(REPO_ROOT, 'screenshots');
  if (!existsSync(join(gameDir, 'index.html'))) throw new Error('main.ts: game/index.html is missing');
  const shotNames = readdirSync(shotsDir).filter((n) => !n.startsWith('.')).sort();
  if (shotNames.length < 3 || shotNames.length > 4) {
    throw new Error(`main.ts: screenshots/ must hold 3 or 4 images, found ${shotNames.length}`);
  }
  for (const n of shotNames) {
    if (statSync(join(shotsDir, n)).size > 262144) throw new Error(`main.ts: screenshot ${n} is over 256 KiB`);
  }

  rmSync(OUT_DIR, { recursive: true, force: true });
  mkdirSync(OUT_DIR, { recursive: true });
  copyTreeSorted(gameDir, join(OUT_DIR, 'game'));
  copyTreeSorted(shotsDir, join(OUT_DIR, 'screenshots'));
  const dossier = buildDossier(OUT_DIR, DOSSIER_CAPS);
  writeFileSync(join(OUT_DIR, 'dossier.json'), dossier, { mode: 0o644 });

  // Self-check: the gate rebuilds the dossier from the same files. Rebuild it
  // from what was just written and refuse to finish on any mismatch, so a
  // broken hand-in can never leave this program silently.
  const rebuilt = buildDossier(OUT_DIR, DOSSIER_CAPS);
  if (!Buffer.from(rebuilt).equals(Buffer.from(dossier))) {
    throw new Error('main.ts: dossier self-check failed — rebuild differs from written dossier.json');
  }
  const written = readFileSync(join(OUT_DIR, 'dossier.json'));
  if (!Buffer.from(written).equals(Buffer.from(dossier))) {
    throw new Error('main.ts: dossier self-check failed — dossier.json on disk differs');
  }

  const gameCount = countEntries(join(OUT_DIR, 'game'));
  console.log(`wrote ${OUT_DIR}: game/ (${gameCount} files), screenshots/ (${shotNames.length} files), dossier.json (${dossier.length} bytes, self-check OK)`);
}

main();
