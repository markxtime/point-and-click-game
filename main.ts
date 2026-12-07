// main.ts — the make.fun hand-in for "The Twelve O'Clock Letter".
//
// Copies game/ and screenshots/ (plus this repo's README.md and LICENSE) to
// /output and writes /output/dossier.json with the kit's buildDossier from
// vendor/makefun-game.ts. Node 22+, standard library only; nothing is installed.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The program must write the same bytes on both of its runs.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

async function main() {
  mkdirSync(out, { recursive: true });
  cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  if (existsSync(join(here, 'screenshots'))) {
    cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
  }
  for (const extra of ['README.md', 'LICENSE']) {
    const src = join(here, extra);
    if (existsSync(src)) cpSync(src, join(out, extra));
  }

  const vendorPath = join(here, 'vendor', 'makefun-game.ts');
  if (!existsSync(vendorPath)) {
    console.error('main.ts: vendor/makefun-game.ts is missing; cannot build the dossier.');
    process.exitCode = 2;
    return;
  }
  const vendor = await import(vendorPath);
  const dossier = vendor.buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`main.ts: wrote ${out}/dossier.json (${Buffer.byteLength(dossier)} bytes)`);
}

main().catch((err) => {
  console.error(`main.ts: ${err instanceof Error ? err.message : String(err)}`);
  process.exitCode = 1;
});
