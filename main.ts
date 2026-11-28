// Deal Lantern — the hand-in program (Node 22, standard library only).
//
// It assembles the entry the gate reads: the static site in app/, the
// screenshots in screenshots/, and the dossier the judge reads, written
// with the vendored make.fun library. The grader runs it twice in a fresh
// container with no network; both runs must write the same bytes, so this
// program reads nothing but the repository beside it and writes nothing
// but deterministic files. Outside the grader, MAKEFUN_OUTPUT_DIR stands
// in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

// The repository root is the directory this file lives in.
const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate's caps, from the kit's RULES.txt: at most 4 screenshots of at
// most 256 KiB each, app/ at most 993 entries and 16 MiB, dossier text at
// most 160 KiB. The library enforces them when it builds the dossier.
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function copyTree(source, target) {
  cpSync(source, target, { recursive: true });
}

function countEntries(dir) {
  let total = 0;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    total += 1;
    if (statSync(path).isDirectory()) total += countEntries(path);
  }
  return total;
}

// Lay out /output from scratch: the site, then the screenshots.
mkdirSync(outputDir, { recursive: true });
copyTree(join(repoRoot, "app"), join(outputDir, "app"));
mkdirSync(join(outputDir, "screenshots"), { recursive: true });
if (existsSync(join(repoRoot, "screenshots"))) {
  copyTree(join(repoRoot, "screenshots"), join(outputDir, "screenshots"));
}

// The dossier is built from the laid-out /output, never from the repo,
// so what the judge reads is exactly what the gate scored.
const dossier = buildDossier(outputDir, DOSSIER_CAPS);
writeFileSync(join(outputDir, "dossier.json"), dossier);

console.log(
  `handed in ${countEntries(join(outputDir, "app"))} app entries, ` +
    `${readdirSync(join(outputDir, "screenshots")).length} screenshots, ` +
    `dossier ${dossier.byteLength} bytes -> ${outputDir}`,
);
