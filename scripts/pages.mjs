import fs from "node:fs";
import config from "../src/config.json" with { type: "json" };
import meta from "../src/meta.json" with { type: "json" };
const { siteUrl, approved } = config,
  base = new URL(siteUrl).pathname;
if (approved && !config.legal.effectiveDate) {
  throw new Error(
    "Set the agreed effective date before publishing legal documents.",
  );
}
const theme = "#05152d";
const image = siteUrl + "share.jpg";
const alt =
  "Aetheria — a hero overlooking a floating city and glowing crystals";
const gameId = siteUrl + "#game";
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": siteUrl + "#website",
      name: config.name,
      url: siteUrl,
      inLanguage: ["en", "ru"],
      about: { "@id": gameId },
    },
    {
      "@type": "VideoGame",
      "@id": gameId,
      name: config.name,
      url: siteUrl,
      description: meta[""][2],
      image,
      gamePlatform: ["Android", "iOS"],
      inLanguage: ["en", "ru"],
      genre: ["Fantasy", "Match-3", "RPG"],
    },
  ],
};
const manifest = {
  name: config.name,
  short_name: config.name,
  description: meta[""][2],
  lang: "en",
  start_url: base,
  scope: base,
  display: "browser",
  theme_color: theme,
  background_color: theme,
  icons: [
    "android-chrome-192x192.png",
    "android-chrome-512x512.png",
    "maskable-icon-512x512.png",
  ].map((file) => ({
    src: base + file,
    type: "image/png",
    sizes: file.includes("192") ? "192x192" : "512x512",
    purpose: file.startsWith("maskable") ? "maskable" : "any",
  })),
};
fs.writeFileSync(
  "public/site.webmanifest",
  JSON.stringify(manifest, null, 2) + "\n",
);
let urls = [];
for (const [slug, [name, , desc]] of Object.entries(meta)) {
  const path = slug ? slug + "/" : "",
    url = siteUrl + path,
    title = name + (slug ? " · Aetheria" : ""),
    draft = slug && slug !== "support" && !approved;
  if (path) fs.mkdirSync(path, { recursive: true });
  if (!draft) urls.push(url);
  fs.writeFileSync(
    path + "index.html",
    `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="${theme}">
<link rel="icon" href="${base}favicon.ico" sizes="16x16 32x32 48x48">
<link rel="icon" type="image/png" sizes="16x16" href="${base}favicon-16x16.png">
<link rel="icon" type="image/png" sizes="32x32" href="${base}favicon-32x32.png">
<link rel="icon" type="image/svg+xml" sizes="any" href="${base}favicon.svg">
<link rel="apple-touch-icon" sizes="180x180" href="${base}apple-touch-icon.png">
<meta name="apple-mobile-web-app-title" content="${config.name}">
<link rel="manifest" href="${base}site.webmanifest">
<meta property="og:site_name" content="${config.name}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${alt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${desc}">
<meta name="twitter:image" content="${image}">
<meta name="twitter:image:alt" content="${alt}">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
${draft ? '<meta name="robots" content="noindex">' : ""}
${slug ? "" : `<link rel="preload" as="image" href="${base}art/Hero.webp">`}
</head><body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body></html>`,
  );
}
fs.writeFileSync(
  "public/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + siteUrl + "sitemap.xml\n",
);
fs.writeFileSync(
  "public/sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls.map((u) => "<url><loc>" + u + "</loc></url>").join("") +
    "</urlset>",
);
