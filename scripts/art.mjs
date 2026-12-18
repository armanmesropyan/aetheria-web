import sharp from "sharp";
import fs from "node:fs";
import { createHash } from "node:crypto";
const m = "Marketing/WebsiteAssets/",
  a = "Assets/_Aetheria/Art/",
  inventory = [];
async function make(name, file, w, grid) {
  const data = fs.readFileSync("../aetheria/" + file);
  const s = sharp(data),
    { width, height } = await s.metadata();
  if (grid) {
    const [cols, rows, i] = grid,
      x = Math.floor(width / cols),
      y = Math.floor(height / rows);
    s.extract({
      left: x * (i % cols),
      top: y * Math.floor(i / cols),
      width: x,
      height: y,
    });
  }
  if (w) s.resize({ width: w, withoutEnlargement: true });
  await s.webp({ quality: 90 }).toFile("public/art/" + name + ".webp");
  inventory.push(
    [name, file, createHash("sha256").update(data).digest("hex")].join(","),
  );
}
for (const id of ["Hero", "Logo", "Icon"])
  await make(id, m + id + ".png", id === "Icon" ? 160 : 0);
await sharp("public/art/Hero.webp")
  .extract({ left: 0, top: 240, width: 810, height: 425 })
  .resize(1200)
  .jpeg()
  .toFile("public/share.jpg");
for (const [i, id] of [
  "Realm",
  "Elves",
  "Dwarves",
  "Frozen",
  "Demon",
  "Sky",
].entries()) {
  await make("land" + i, a + "Resources/" + id + "/Land0.png", 0, [
    2,
    1,
    i === 3 ? 1 : 0,
  ]);
  await make("seal" + i, m + "Emblems.png", 180, [3, 2, i]);
  await make("gem" + i, m + "Gems.png", 120, [3, 2, i]);
}
await make("Kael", a + "Items/Kael.png");
await make("small", a + "Items/Kael.png", 640);
await make("wake", a + "Resources/Story/wake.png", 720);
for (const npc of ["mira", "bram", "kael"])
  await make("npc-" + npc, m + npc + ".png", 0, [3, 2, 0]);
for (const [i, id] of [
  "Combat/Legends",
  "Resources/Elves/F0",
  "Resources/Dwarves/F0",
  "Combat/Bestiary",
].entries())
  await make("enemy" + i, a + id + ".png", 0, [3, 2, [1, 2, 2, 0][i]]);
for (let i = 0; i < 4; i++)
  await make("spell" + i, a + "Combat/Spells.png", 140, [2, 2, i]);
for (const i of [0, 2, 7, 14, 23, 32])
  await make("gear" + i, a + "Resources/Relics.png", 140, [8, 6, i]);
for (const l of ["en", "ru"]) {
  await make(l + "Lesson", "docs/aet-015.1/shots/Lesson-guild-0-" + l + ".jpg");
  for (const i of [2, 5, 6, 7, 8])
    await make(
      l + i,
      "Marketing/RawScreenshots/" + l + "-Phone-0" + i + ".jpg",
    );
  for (const id of [
    "Cascade",
    "Inventory",
    "Talents",
    "SpellBook",
    "AdvancedSpell",
    "StoryArtifacts",
    "StoryDwRunes",
    "GuildHall",
    "GuildRanks",
    "Blacksmith",
    "StoryPrologue",
    "StoryChoice",
    "StoryTower",
    "StoryEndless",
  ])
    await make(l + id, "docs/aet-014.1/" + l + "/" + id + ".webp");
  for (const id of ["human", "elven", "frozen"])
    await make(l + id, "docs/aet-014.2/Gate-" + l + "-" + id + ".webp");
}
fs.writeFileSync(
  "docs/art.csv",
  "webp,source,sha256\n" + inventory.join("\n") + "\n",
);

fs.copyFileSync(
  "../aetheria/docs/aet-015.1/visits.mp4",
  "public/lessons-ru.mp4",
);
