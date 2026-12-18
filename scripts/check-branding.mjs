import { chromium, firefox, webkit, devices } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
import fs from "node:fs";
import sharp from "sharp";
import config from "../src/config.json" with { type: "json" };
import meta from "../src/meta.json" with { type: "json" };
const base = new URL(config.siteUrl).pathname;
const server = await preview({
  preview: { host: "127.0.0.1", port: 4176, strictPort: true },
});
const origin = "http://127.0.0.1:4176";
const root = origin + base;
async function resource(file) {
  const r = await fetch(root + file);
  assert.equal(r.status, 200, file);
  assert(!r.headers.get("content-type")?.includes("text/html"), file);
  return Buffer.from(await r.arrayBuffer());
}
try {
  const ico = await resource("favicon.ico");
  assert.equal(ico.readUInt16LE(4), 3);
  for (const [i, n] of [16, 32, 48].entries()) {
    const p = 6 + 16 * i;
    const offset = ico.readUInt32LE(p + 12);
    const { width, height } = await sharp(
      ico.subarray(offset, offset + ico.readUInt32LE(p + 8)),
    ).metadata();
    assert.deepEqual([width, height, ico[p], ico[p + 1]], [n, n, n, n]);
  }
  const manifest = JSON.parse(await resource("site.webmanifest"));
  assert.equal(manifest.scope, base);
  assert.equal(manifest.start_url, base);
  assert.equal(manifest.display, "browser");
  for (const [file, w, h = w] of [
    ["share.jpg", 1200, 630],
    ["apple-touch-icon.png", 180],
    ["favicon-16x16.png", 16],
    ["favicon-32x32.png", 32],
    ...manifest.icons.map((icon) => [
      icon.src.slice(base.length),
      parseInt(icon.sizes),
    ]),
  ]) {
    const m = await sharp(await resource(file)).metadata();
    assert.deepEqual([m.width, m.height], [w, h], file);
    if (w >= 180) assert(!m.hasAlpha, file);
  }
  assert(
    (await resource("robots.txt"))
      .toString()
      .includes(config.siteUrl + "sitemap.xml"),
  );
  const sitemap = (await resource("sitemap.xml")).toString();
  const paths = Object.keys(meta).map((slug) => (slug ? slug + "/" : ""));
  for (const path of paths) {
    const html = fs.readFileSync("dist/" + path + "index.html", "utf8");
    const canonical = config.siteUrl + path;
    assert(sitemap.includes("<loc>" + canonical + "</loc>"));
    for (const name of [
      "og:title",
      "og:description",
      "og:image",
      "twitter:card",
      "twitter:title",
      "twitter:description",
      "twitter:image",
      "theme-color",
    ])
      assert(html.includes('"' + name + '" content="'), name);
    assert(html.includes('rel="canonical" href="' + canonical + '"'));
  }
  for (const [label, engine, device] of [
    ["Chrome", chromium],
    ["Firefox", firefox],
    ["WebKit", webkit],
    ["Android", chromium, "Pixel 7"],
    ["iOS", webkit, "iPhone 13"],
  ]) {
    const browser = await engine.launch(
      engine === chromium ? { channel: "chrome" } : {},
    );
    try {
      const p = await browser.newPage({
        ...devices[device],
        reducedMotion: "reduce",
      });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("response", (r) => {
        if (r.status() >= 400) errors.push(r.url());
      });
      for (const path of paths) {
        const url = root + path;
        assert.equal((await p.goto(url)).status(), 200);
        await p.waitForSelector("h1", { timeout: 12000 });
        const data = await p.evaluate(async () => {
          const content = (selector) =>
            document.querySelector(selector).content;
          const icons = Array.from(
            document.querySelectorAll(
              "link[rel=icon],link[rel=apple-touch-icon]",
            ),
            (el) => el.href,
          );
          await Promise.all(
            icons.map(async (src) => {
              const img = new Image();
              img.src = src;
              await img.decode();
            }),
          );
          return {
            icons,
            manifest: document.querySelector("link[rel=manifest]").href,
            types: JSON.parse(
              document.querySelector('script[type="application/ld+json"]')
                .textContent,
            )["@graph"].map((o) => o["@type"]),
            image: content('[property="og:image"]'),
            twitter: content('[name="twitter:image"]'),
            title: document.title,
            og: content('[property="og:title"]'),
            sw: navigator.serviceWorker
              ? (await navigator.serviceWorker.getRegistrations()).length
              : 0,
          };
        });
        assert.equal(data.icons.length, 5);
        assert(data.icons.every((x) => x.startsWith(root)));
        assert.equal(data.manifest, root + "site.webmanifest");
        assert.deepEqual(data.types, ["WebSite", "VideoGame"]);
        assert.equal(data.image, config.siteUrl + "share.jpg");
        assert.equal(data.twitter, data.image);
        assert.equal(data.og, data.title);
        assert.equal(data.sw, 0);
        await p.click("header .language");
        await p.waitForFunction(
          (old) =>
            document.title !== old &&
            document.querySelector('meta[name="twitter:title"]').content ===
              document.title,
          data.title,
        );
      }
      assert.deepEqual(errors, []);
      console.log(label, browser.version(), "OK");
    } finally {
      await browser.close();
    }
  }
} finally {
  server.httpServer.close();
}
