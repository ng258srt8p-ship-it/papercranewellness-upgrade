// Social share thumbnail (og:image): the origami crane mark on the site's
// paper background — no photography. Runs as `prebuild` (locally and in the
// GitHub deploy workflow) and writes public/og-image.webp, a 1200×900 image
// the static <meta> tags in index.html point link previewers (Applebot,
// iMessage, Twitter) at without running JS.
//
// The crane path is extracted from src/components/Logo.tsx (CRANE_D) at run
// time so the share image can never drift from the header/footer logo; the
// potrace y-flip transform matches CraneMark's group. Do not hand-edit the path.
import { readFileSync, statSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const logoPath = resolve(root, "src/components/Logo.tsx");
const match = readFileSync(logoPath, "utf8").match(/const CRANE_D\s*=\s*"([^"]+)"/);
if (!match) {
  console.error(`[sync-og] could not find CRANE_D in ${logoPath}`);
  process.exit(1);
}
const CRANE_D = match[1];
// CraneMark renders viewBox 0 0 1368 1194 through translate(0 1194) scale(0.1 -0.1).
const CRANE_W = 136.8;
const CRANE_H = 119.4;
// Brand tokens from src/index.css: paper background, navy mark.
const PAPER = "#fbfaf6";
const NAVY = "#24363a";

const W = 1200;
const H = 900;
const markH = Math.round(H * 0.6); // crane fills 60% of the height, centered
const s = markH / CRANE_H;
const markW = CRANE_W * s;
const tx = (W - markW) / 2;
const ty = (H - markH) / 2;

// librsvg renders the potrace y-flip (negative scale) on a bare <g> as empty;
// wrapping the mark in a nested <svg viewBox> with the same flip inside it works.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${PAPER}"/>
  <svg x="${tx.toFixed(2)}" y="${ty.toFixed(2)}" width="${markW.toFixed(2)}" height="${markH}" viewBox="0 0 1368 1194" overflow="visible">
    <g transform="translate(0 1194) scale(0.1 -0.1)">
      <path d="${CRANE_D}" fill="${NAVY}"/>
    </g>
  </svg>
</svg>`;

const dest = resolve(root, "public/og-image.webp");
await sharp(Buffer.from(svg)).webp({ quality: 85 }).toFile(dest);

const { size } = statSync(dest);
console.log(`[sync-og] crane mark → og-image.webp ${W}×${H} (${Math.round(size / 1024)} kB)`);