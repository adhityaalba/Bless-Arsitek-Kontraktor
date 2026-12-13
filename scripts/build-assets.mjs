// Mengolah sumber di assets/source menjadi berkas web di public/images.
// Jalankan dari root proyek: node scripts/build-assets.mjs
import sharp from "sharp";
import { mkdirSync, writeFileSync, readdirSync } from "node:fs";

const GEN = "assets/source/generated";
const CLIENT = "assets/source/client";
const OUT = "public/images";
for (const d of ["hero", "styles", "portfolio", "video"]) mkdirSync(`${OUT}/${d}`, { recursive: true });
mkdirSync("src/content/generated", { recursive: true });

/* ── Hero: render + sketsa dalam beberapa lebar, depth map kecil ── */
const heroSets = [
  { key: "l", widths: [1600, 2560, 3840], depthW: 1024, src: "landscape" },
  { key: "p", widths: [900, 1440, 2160], depthW: 576, src: "portrait" },
];
for (const set of heroSets) {
  for (const kind of ["render", "sketch"]) {
    for (const w of set.widths) {
      await sharp(`${GEN}/hero-${kind}-${set.src}.jpg`)
        .resize({ width: w })
        .webp({ quality: kind === "sketch" ? 80 : 86, effort: 5 })
        .toFile(`${OUT}/hero/${kind}-${set.key}-${w}.webp`);
    }
  }
  await sharp(`${GEN}/hero-depth-${set.src}.png`)
    .resize({ width: set.depthW })
    .greyscale()
    .jpeg({ quality: 92 })
    .toFile(`${OUT}/hero/depth-${set.key}.jpg`);
}

/* ── Maket gaya (ilustrasi) ── */
for (const s of ["tropis-modern", "minimalis-modern", "industrial", "classic-eropa"]) {
  await sharp(`${GEN}/style-${s}.jpg`).resize({ width: 1856 }).jpeg({ quality: 90, mozjpeg: true }).toFile(`${OUT}/styles/${s}.jpg`);
}

/* ── Portofolio klien: nama berkas sumber → slug ── */
const portfolio = {
  "rumah-mr-iwan": "rumah-mr-iwan-1789366379944-camakc.png",
  "rumah-mr-panji": "rumah-mr-panji-1789366242185-rzjti8.jpeg",
  "rumah-mr-herdian": "rumah-mr-herdian-1789454561799-5n458f.png",
  "rumah-mrs-ulif": "rumah-mrs-ulif-1789454805825-dtowck.png",
  "rumah-mrs-nia": "rumah-mrs-nia-1789361502916-0aoeok.png",
  "rumah-mr-priyo": "rumah-mr-priyo-1789360932111-cjdvws.png",
  "rumah-mr-rifaul": "mr-rifaul-1784345208459-ayyrm0.png",
  "rumah-mrs-ida": "mrs-ida-1784344168646-y7sg5i.png",
  "rumah-mr-sandy": "rumah-minimalis-industrial-1777537191614-yw6qm8.png",
  "rumah-mr-pungky": "rumah-classic-modern-1777536273571-cswfmv.jpg",
  "rumah-mr-bayu": "rumah-1-1777533986985-0o1g1x.png",
  "rumah-mr-isnuri": "rumah-mrisnuri-1779173729051-829nr7.png",
  "rumah-mr-leo": "rumah-mrleo-1777698583344-bqc1dy.png",
  "rumah-mr-sri-hartono": "rumah-mrsri-hartono-1779175675338-qy1bvg.png",
  "rumah-mr-dewangga": "rumah-mrdewangga-1779178093888-4g3r3m.png",
  "rumah-mr-andik": "rumah-mrandik-1779178980655-csn1iu.png",
  "rumah-mrs-siti": "rumah-ibu-siti-1-1779180256757-6ruqh2.png",
  "rumah-mr-puji": "rumah-bapak-puji-1779247937524-avk3vb.png",
  "rumah-mr-bilqis": "rumak-pak-1767836135587-r9ao7h.png",
  "rumah-mr-naja": "rumah-bapak-naja-1779251101156-892113.png",
  "rumah-mrs-siti-kediri": "rumah-ibu---kediri-1766029582755-onjjcx.jpg",
  "rumah-ibu-hesty": "rumah-ibu-hesty-1779267355549-2ojz2t.png",
  "rumah-mr-yayang": "rumah-bapak-yayang-1779172378302-txy69d.png",
  "rumah-bu-eva": "rumah-bu-eva-1779163687793-0zde9h.png",
  "rumah-mr-edy": "rumah-bapak-edy-kediri-1-1765767986106-vzcos2.png",
  "rumah-ibu-siti": "rumah-ibu-siti-1779166107371-vuc5vg.png",
  "rumah-bapak-yusron": "bapak-yusron-1780907488436-l8lhfe.png",
  "progres-rumah-mr-wo": "rumah-bapak-wo-1770604793955-1qx18d.png",
  "interior-kamar-mandi": "kamar-mandi-1767928011991-8iv3p6.png",
  "interior-ruang-karaoke": "ruang-karaoke-1767926848795-o5w6qy.png",
  "interior-ruang-keluarga": "ruang-tamu-1767920077221-fqmmwx.png",
  "interior-kamar-anak": "kamar-anak-1767925250255-m7lfmo.png",
  "interior-ruang-makan": "desain-interior-1763524336003-pii093.png",
  "komersial-bengkel-mobil": "komersial-1768351982683-jend1b.png",
};
const meta = {};
for (const [slug, file] of Object.entries(portfolio)) {
  const info = await sharp(`${CLIENT}/${file}`)
    .resize({ width: 1920, withoutEnlargement: true })
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(`${OUT}/portfolio/${slug}.jpg`);
  meta[slug] = { w: info.width, h: info.height };
}
writeFileSync("src/content/generated/portfolio-meta.json", JSON.stringify(meta, null, 2) + "\n");

/* ── Thumbnail video YouTube milik klien ── */
for (const f of readdirSync(CLIENT).filter((n) => n.startsWith("yt-"))) {
  await sharp(`${CLIENT}/${f}`).resize({ width: 1280 }).jpeg({ quality: 84, mozjpeg: true }).toFile(`${OUT}/video/${f.slice(3)}`);
}

/* ── Logo, ikon dan OG ── */
const INK = "#1e1c19";
await sharp(`${CLIENT}/logo.png`).trim().png().toFile(`${OUT}/logo.png`);
// Tanda gedung saja (tanpa wordmark) untuk header kecil
const logoMeta = await sharp(`${OUT}/logo.png`).metadata();
await sharp(`${OUT}/logo.png`)
  .extract({ left: 0, top: 0, width: logoMeta.width, height: Math.round(logoMeta.height * 0.62) })
  .trim()
  .png()
  .toFile(`${OUT}/logo-mark.png`);
const mark = (size) =>
  sharp(`${OUT}/logo-mark.png`).resize({ width: Math.round(size * 0.66), height: Math.round(size * 0.66), fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
for (const [size, file] of [[512, "src/app/icon.png"], [180, "src/app/apple-icon.png"]]) {
  await sharp({ create: { width: size, height: size, channels: 4, background: INK } })
    .composite([{ input: await mark(size), gravity: "center" }])
    .png()
    .toFile(file);
}
const ogLogo = await sharp(`${OUT}/logo.png`).resize({ height: 300 }).toBuffer();
const shade = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="${INK}" stop-opacity=".96"/><stop offset=".5" stop-color="${INK}" stop-opacity=".55"/><stop offset="1" stop-color="${INK}" stop-opacity="0"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/></svg>`,
);
await sharp(`${GEN}/hero-render-landscape.jpg`)
  .resize(1200, 630, { fit: "cover", position: "right" })
  .composite([{ input: shade }, { input: ogLogo, left: 90, top: 165 }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile("public/og.jpg");

console.log("assets ok:", Object.keys(meta).length, "portfolio images");
