// news-image-20261204: copy the bundled front-page image to the output dir.
// Runs with no network and no dependencies; deterministic — the same bytes
// land in the output on every run, because it only copies entry.png.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const src = join(repoRoot, "entry.png");
const dest = join(outDir, "entry.png");
copyFileSync(src, dest);

// MAKEFUN_VERIFY=1: read the output back and confirm it is byte-identical
// to the bundled image, so a bad copy fails loudly instead of shipping
// a corrupt entry.
if (process.env.MAKEFUN_VERIFY === "1") {
  const digest = (p) => createHash("sha256").update(readFileSync(p)).digest("hex");
  const srcHash = digest(src);
  const destHash = digest(dest);
  if (srcHash !== destHash) {
    console.error(`verify failed: ${dest} is ${destHash}, expected ${srcHash}`);
    process.exit(1);
  }
  console.log(`verified ${destHash}`);
}
