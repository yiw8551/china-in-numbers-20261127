// China in Numbers — hand-in program for the best-national-statistics-site bounty.
//
// The site itself is the static file tree in app/ (open app/index.html in any
// browser; it needs no server and loads nothing from the network). This
// program's only job is the hand-in: copy app/ and screenshots/ into the
// output directory and write dossier.json there with the vendored make.fun
// library, byte for byte as the scorer builds it. The grader sets the output
// directory; locally, MAKEFUN_OUTPUT_DIR stands in for it.
//
// Run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTree(name) {
  const from = join(repoDir, name);
  if (!existsSync(from)) return;
  cpSync(from, join(outputDir, name), { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
copyTree('app');
copyTree('screenshots');

// The caps below are the scorer's own (see the bounty rules): at most 4
// screenshots of 256 KiB each, at most 993 entries and 16 MiB under app/,
// and the dossier text capped at 160 KiB.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
