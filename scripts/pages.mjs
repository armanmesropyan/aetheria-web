import fs from "node:fs";
import config from "../src/config.json" with { type: "json" };
import meta from "../src/meta.json" with { type: "json" };
const { siteUrl, approved } = config,
  base = new URL(siteUrl).pathname;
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
<link rel="canonical" href="${url}"><link rel="icon" href="${base}art/Icon.webp">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${siteUrl}share.jpg"><meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
${draft ? '<meta name="robots" content="noindex">' : ""}
${slug ? "" : `<link rel="preload" as="image" href="${base}art/Hero.webp"><script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "VideoGame", name: config.name, url, image: siteUrl + "share.jpg", gamePlatform: ["Android", "iOS"], inLanguage: ["en", "ru"], genre: ["Match-3", "RPG"] })}</script>`}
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
