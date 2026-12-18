// Run from the website root with the original Unity marketing assets alongside it.
import sharp from "sharp";
import fs from "node:fs";
const source = "../aetheria/Marketing/WebsiteAssets/";
const svg = (w, h, body) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${body}</svg>`,
  );
const sizes = [16, 32, 48];
const icons = await Promise.all(
  sizes.map(async (size) => {
    const png = await sharp("public/favicon.svg", { density: 576 })
      .resize(size)
      .png()
      .toBuffer();
    if (size !== 48)
      fs.writeFileSync(`public/favicon-${size}x${size}.png`, png);
    return png;
  }),
);
// ICO directory with one full-colour PNG per resolution.
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
icons.forEach((png, i) => {
  const p = 6 + 16 * i;
  header[p] = header[p + 1] = sizes[i];
  header.writeUInt16LE(1, p + 4);
  header.writeUInt16LE(32, p + 6);
  header.writeUInt32LE(png.length, p + 8);
  header.writeUInt32LE(offset, p + 12);
  offset += png.length;
});
fs.writeFileSync("public/favicon.ico", Buffer.concat([header, ...icons]));
const emblem = source + "Icon.png";
for (const n of [180, 192, 512]) {
  await sharp(emblem)
    .resize(n)
    .removeAlpha()
    .png()
    .toFile(
      "public/" +
        (n === 180 ? "apple-touch-icon" : `android-chrome-${n}x${n}`) +
        ".png",
    );
}
// Extend the original background so the entire crest fits a circular mask.
await sharp(emblem)
  .resize(372)
  .extend({ top: 70, bottom: 70, left: 70, right: 70, extendWith: "copy" })
  .removeAlpha()
  .png()
  .toFile("public/maskable-icon-512x512.png");
const logo = await sharp(source + "Logo.png")
  .resize(628)
  .png()
  .toBuffer();
const shade = svg(
  1200,
  630,
  `<defs>
<linearGradient id="depth" x2="0" y2="1"><stop offset=".42" stop-color="#031338" stop-opacity="0"/><stop offset=".77" stop-color="#031338" stop-opacity=".65"/><stop offset="1" stop-color="#010b26" stop-opacity=".96"/></linearGradient>
<radialGradient id="light"><stop stop-color="#009fff" stop-opacity=".48"/><stop offset="1" stop-color="#014070" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="630" fill="url(#depth)"/><ellipse cx="600" cy="542" rx="512" ry="180" fill="url(#light)"/>`,
);
// The near field uses the crystal garden from the foot of the same panorama.
const garden = await sharp(source + "Hero.png")
  .extract({ left: 0, top: 1190, width: 810, height: 250 })
  .composite([
    {
      blend: "dest-in",
      input: svg(
        810,
        250,
        `<defs><radialGradient id="fade"><stop offset=".53" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient></defs><ellipse cx="8" cy="255" rx="302" ry="136" fill="url(#fade)"/><ellipse cx="802" cy="245" rx="310" ry="246" fill="url(#fade)"/>`,
      ),
    },
  ])
  .png()
  .toBuffer();
const foreground = await sharp(garden)
  .resize(1010)
  .extract({ left: 505, top: 0, width: 505, height: 312 })
  .png()
  .toBuffer();
const flowers = await sharp(garden)
  .extract({ left: 0, top: 0, width: 390, height: 250 })
  .png()
  .toBuffer();
await sharp(source + "Hero.png")
  .extract({ left: 0, top: 286, width: 810, height: 426 })
  .resize(1200, 630)
  .composite([
    { input: shade },
    { input: foreground, left: 695, top: 318 },
    { input: flowers, left: 0, top: 380 },
    { input: logo, left: 286, top: 386 },
  ])
  .jpeg({ quality: 93, chromaSubsampling: "4:4:4" })
  .toFile("public/share.jpg");

// A local proof sheet, never included in the published site.
const sample = svg(
  900,
  400,
  `<rect width="900" height="400" fill="#061327"/>
<rect width="450" height="104" fill="#f1f3f7"/><rect x="450" width="450" height="104" fill="#272b33"/>
<g font-family="Arial, sans-serif" font-size="17">
${[0, 450].map((x) => `<g transform="translate(${x},0)" fill="${x ? "#edf3fa" : "#172333"}"><text x="56" y="58">Aetheria</text><text x="212" y="58">Aetheria</text><text x="374" y="58">Aetheria</text></g>`).join("")}
<g text-anchor="middle" fill="#ffe19d"><text x="115" y="360">SVG</text><text x="338" y="360">Apple Touch</text><text x="562" y="360">Android</text><text x="785" y="360">Maskable</text></g></g>`,
);
const tiles = [];
for (const x of [0, 450])
  for (const [index, size] of sizes.entries())
    tiles.push({
      input: icons[index],
      left: x + [28, 168, 314][index],
      top: 52 - size / 2,
    });
for (const [i, file] of [
  "favicon.svg",
  "apple-touch-icon.png",
  "android-chrome-512x512.png",
  "maskable-icon-512x512.png",
].entries()) {
  const tile = sharp("public/" + file, { density: 288 }).resize(170);
  if (i === 3)
    tile.composite([
      {
        input: svg(170, 170, '<circle cx="85" cy="85" r="85"/>'),
        blend: "dest-in",
      },
    ]);
  tiles.push({
    input: await tile.png().toBuffer(),
    left: [30, 253, 477, 700][i],
    top: 148,
  });
}
fs.mkdirSync("docs/aet-017.4", { recursive: true });
await sharp(sample).composite(tiles).png().toFile("docs/aet-017.4/icons.png");
