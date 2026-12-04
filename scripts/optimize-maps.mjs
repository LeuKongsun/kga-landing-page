// Builds web-sized WebP copies of the showcase maps in public/maps-gallery.
// Originals stay outside the repo (SRC). Run: node scripts/optimize-maps.mjs
import sharp from "sharp";
import fs from "node:fs";

const SRC = "D:/KGA/WORK/Map";
const OUT = "public/maps-gallery";
fs.mkdirSync(OUT, { recursive: true });

const MAPS = [
  { id: "koh-kong-terrain", file: "Professional Map/ContourStyleUp.jpg" },
  { id: "western-topo", file: "Professional Map/TOPOStyleUp.jpg" },
  { id: "cambodia-relief", file: "Professional Map/cute cambodia.jpg" },
  { id: "vealveng-relief", file: "Vealveng District1.jpg" },
  { id: "teukchhou-relief", file: "TeukChhou District.jpg" },
  { id: "landcover-2023", file: "Professional Map/Cambodia Landcover Map1.jpg" },
  { id: "pp-population", file: "Professional Map/Population Map of Phnom Penh.jpg" },
  { id: "choropleth", file: "Professional Map/cambodia.png" },
  { id: "rainfall", file: "Professional Map/Rainfall Distribution Map.jpg" },
  { id: "hydrology", file: "Professional Map/Hydro_Final ft Basemap.jpg" },
  { id: "kampong-thom", file: "Professional Map/KompongThom_ShelterOfHeart.png" },
  { id: "soil", file: "Professional Map/SoilMap.jpg" },
  { id: "landuse-plan", file: "Professional Map/Preypros LU PLanning Map.jpg" },
  { id: "vintage", file: "Professional Map/vintage cambodia.jpg" },
  { id: "cross-stitch", file: "Cross_Stitch_Style.jpg" },
  {
    id: "city-posters",
    files: [
      "Stylist Maps/compressed/PP 8x10-1.png",
      "Stylist Maps/compressed/PP 8x10-2.png",
      "Stylist Maps/compressed/PP 8x10-3.png",
    ],
  },
];

const open = (f) => sharp(`${SRC}/${f}`, { limitInputPixels: false, sequentialRead: true });

// Optional: node scripts/optimize-maps.mjs id1 id2 ... to rebuild only those maps.
const only = process.argv.slice(2);
for (const m of MAPS) {
  if (only.length && !only.includes(m.id)) continue;
  let base;
  if (m.files) {
    // Posters: line the portraits up side by side on a white strip.
    const H = 1600;
    const tiles = await Promise.all(
      m.files.map((f) => open(f).resize({ height: H }).png().toBuffer())
    );
    const metas = await Promise.all(tiles.map((t) => sharp(t).metadata()));
    const gap = 40;
    const W = metas.reduce((s, x) => s + x.width, 0) + gap * (tiles.length + 1);
    let left = gap;
    const comp = tiles.map((input, i) => {
      const c = { input, left, top: gap };
      left += metas[i].width + gap;
      return c;
    });
    base = await sharp({ create: { width: W, height: H + gap * 2, channels: 3, background: "#f4f1ea" } })
      .composite(comp)
      .png()
      .toBuffer();
  } else {
    base = await open(m.file).rotate().toBuffer();
  }
  const img = () => sharp(base, { limitInputPixels: false });
  const full = await img().resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true }).webp({ quality: 80 }).toBuffer();
  const thumb = await img().resize({ width: 900, height: 900, fit: "inside", withoutEnlargement: true }).webp({ quality: 78 }).toBuffer();
  fs.writeFileSync(`${OUT}/${m.id}-full.webp`, full);
  fs.writeFileSync(`${OUT}/${m.id}-thumb.webp`, thumb);
  const meta = await sharp(full).metadata();
  console.log(m.id, `${meta.width}x${meta.height}`, `full ${(full.length / 1e6).toFixed(2)}MB`, `thumb ${(thumb.length / 1e3).toFixed(0)}KB`);
}
