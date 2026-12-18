import { chromium } from "playwright";
import { preview } from "vite";
import fs from "node:fs";
import assert from "node:assert/strict";
const settings = JSON.parse(fs.readFileSync("src/config.json", "utf8"));
const released =
  settings.releaseStatus === "released" &&
  Boolean(settings.googlePlayUrl || settings.appStoreUrl);
const screens = process.env.SCREEN_DIR || "docs/screens";
const files = fs.readdirSync("dist/art");
for (const row of fs
  .readFileSync("docs/art.csv", "utf8")
  .trim()
  .split("\n")
  .slice(1))
  assert(files.includes(row.split(",")[0] + ".webp"), row);
const server = await preview({
  preview: { host: "127.0.0.1", port: 4173, strictPort: true },
});
const home = "http://127.0.0.1:4173/aetheria-web/";
const browser = await chromium.launch({ channel: "chrome" }),
  p = await browser.newPage({ reducedMotion: "reduce", hasTouch: true });
p.setDefaultTimeout(4500);
let errors = [];
p.on("pageerror", (e) => errors.push(String(e)));
p.on("console", (e) => {
  if (e.type() === "error") errors.push(e.text());
});
p.on("response", (r) => {
  if (r.status() >= 400 || !r.url().startsWith(home)) errors.push(r.url());
});
fs.mkdirSync(screens, { recursive: true });
try {
  await p.addInitScript(() =>
    new PerformanceObserver(
      (list) => (window.lastPaint = list.getEntries().at(-1).startTime),
    ).observe({ type: "largest-contentful-paint", buffered: true }),
  );
  await p.goto(home);
  await p.waitForSelector("h1");
  await p.reload();
  await p.waitForSelector("h1");
  await p.waitForTimeout(800);
  console.log(
    await p.evaluate(() => [
      window.lastPaint,
      performance.getEntriesByType("navigation")[0].domContentLoadedEventEnd,
      performance
        .getEntriesByType("resource")
        .reduce((n, r) => n + r.transferSize, 0),
    ]),
  );
  for (const lang of ["en", "ru"]) {
    if (lang === "ru") await p.click("header .language");
    await p.waitForSelector("html[lang=" + lang + "]");
    assert.match(await p.innerText(".download"), /free|бесплатно/i);
    for (const width of [
      1440, 768, 390, 320, 375, 430, 1024, 1280, 1920, 2560,
    ]) {
      await p.setViewportSize({
        width,
        height: width === 768 ? 1024 : width < 500 ? 844 : 900,
      });
      await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(100);
      if (
        await p.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )
      )
        errors.push("overflow " + lang + width);
      if ([1440, 768, 390].includes(width))
        await p.screenshot({
          path: screens + "/" + lang + width + ".jpg",
          quality: 92,
        });
    }
  }
  await p.setViewportSize({ width: 1440, height: 900 });
  await p.click(".guild summary");
  await p.evaluate(async () => {
    const video = document.querySelector("video");
    await video.play();
    video.pause();
  });
  await p.click(".guild summary");
  for (const selector of [
    "#gameplay",
    "#kingdoms",
    "#hero",
    ".guild",
    ".bosses",
    "#gallery",
  ]) {
    await p.locator(selector).scrollIntoViewIfNeeded();
    await p.waitForTimeout(400);
    await p
      .locator(selector)
      .screenshot({ path: screens + "/" + selector.slice(1) + ".jpg" });
  }
  for (const a of await p
    .locator('nav a[href*="#"],.intro a[href*="#"]')
    .all()) {
    await a.click();
    await p.waitForTimeout(100);
    assert(
      await p.evaluate(
        () =>
          Math.abs(
            document.querySelector(location.hash).getBoundingClientRect().y -
              document.querySelector("header").offsetHeight,
          ) < 3,
      ),
    );
  }
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.setViewportSize({ width: 390, height: 844 });
  await p.click(".mobile");
  await p.click('nav a[href$="#kingdoms"]');
  await p.focus("#kingdoms");
  await p.evaluate(() => {
    const el = document.querySelector("#kingdoms");
    for (const [type, x] of [
      ["touchstart", 230],
      ["touchend", 340],
    ]) {
      const pt = new Touch({
        identifier: 1,
        target: el,
        clientX: x,
        clientY: 300,
      });
      el.dispatchEvent(
        new TouchEvent(type, {
          bubbles: true,
          touches: [pt],
          changedTouches: [pt],
        }),
      );
    }
  });
  await p.waitForSelector(".seals button:nth-child(6)[aria-pressed=true]");
  await p.click("#kingdoms .right");
  await p.keyboard.press("ArrowRight");
  await p.waitForSelector(".seals button:nth-child(2)[aria-pressed=true]");
  await p.click("#kingdoms .left");
  for (const b of await p.locator(".seals button").all()) {
    await b.click();
    await p.waitForTimeout(90);
  }
  for (const b of await p.locator(".systems button").all()) await b.click();
  for (const b of await p.locator(".tabs button").all()) {
    await b.click();
    await p.locator(".thumbs button").first().click();
    await p.keyboard.press("ArrowRight");
    await p.waitForSelector('dialog[open] img[alt*="2 /"]');
    await p.evaluate(() => {
      const el = document.querySelector("dialog");
      for (const [type, x] of [
        ["touchstart", 150],
        ["touchend", 260],
      ]) {
        const pt = new Touch({
          identifier: 1,
          target: el,
          clientX: x,
          clientY: 300,
        });
        el.dispatchEvent(
          new TouchEvent(type, {
            bubbles: true,
            touches: [pt],
            changedTouches: [pt],
          }),
        );
      }
    });
    await p.waitForSelector('dialog img[alt*="1 /"]');
    await p.keyboard.press("Escape");
  }
  for (const lang of ["en", "ru"]) {
    const names = fs
      .readFileSync("docs/art.csv", "utf8")
      .trim()
      .split("\n")
      .slice(1)
      .map((r) => r.split(",")[0])
      .filter((n) => n.startsWith(lang));
    await p.evaluate(async (names) => {
      for (const n of names) {
        const i = new Image();
        i.src = "art/" + n + ".webp";
        await i.decode();
      }
    }, names);
  }
  for (const slug of ["support", "privacy-policy", "terms-of-use"]) {
    await p.goto(home + slug + "/");
    await p.waitForSelector("main h1");
    await p.reload();
    await p.waitForSelector("main h1");
    assert.equal(
      await p.locator("link[rel=canonical]").getAttribute("href"),
      settings.siteUrl + slug + "/",
    );
    const count = slug === "support" ? 0 : 11;
    if (count) {
      assert.equal(await p.locator("#contents li").count(), count);
      const hosts =
        slug === "privacy-policy"
          ? [
              "www.apple.com",
              "policies.google.com",
              "unity.com",
              "docs.github.com",
            ]
          : ["www.apple.com", "play.google.com"];
      for (const host of hosts)
        assert.equal(
          await p
            .locator('article section a[href^="https://' + host + '/"]')
            .count(),
          1,
        );
      assert.equal(await p.locator(".edition").count(), 1);
      assert.equal(await p.locator("article section").count(), count);
      assert(
        await p.evaluate(() =>
          Array.from(document.querySelectorAll("#contents a")).every((a) =>
            document.getElementById(a.hash.slice(1)),
          ),
        ),
      );
      await p.click('#contents a[href$="#section-6"]');
      await p.waitForSelector("#section-6:focus");
      await p.reload();
      await p.waitForSelector("#section-6:focus");
      await p.click("#section-6 .return");
      await p.waitForSelector("#contents:focus");
      await p.evaluate(() => window.scrollTo(0, 0));
    } else
      assert.equal(await p.locator(".info details").count(), released ? 10 : 4);
    for (const width of [
      320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560,
    ]) {
      await p.setViewportSize({ width, height: 844 });
      for (const lang of ["ru", "en"]) {
        await p.waitForSelector("html[lang=" + lang + "] h1");
        if (
          await p.evaluate(
            () => document.documentElement.scrollWidth > innerWidth,
          )
        )
          errors.push(slug + lang + width);
        const body = await p.innerText("article");
        assert(
          await p
            .locator("article a[href^='mailto:']")
            .evaluateAll(
              (links, email) =>
                links.length > 0 &&
                links.every((a) => a.href.split("?")[0] === "mailto:" + email),
              settings.supportEmail,
            ),
        );
        if (count) {
          assert(
            await p.evaluate(() =>
              Array.from(document.querySelectorAll("#contents a")).every(
                (a) =>
                  document
                    .querySelector(a.hash + " h2")
                    ?.textContent.endsWith(a.textContent) &&
                  document.querySelector(a.hash + " .return")?.hash ===
                    "#contents",
              ),
            ),
          );
        }
        const fullCopy = await p.locator("article").textContent();
        if (settings.approved)
          assert.doesNotMatch(
            fullCopy,
            /\b(?:TODO|Draft|FIXME)\b|проект для согласования/i,
          );
        assert.match(fullCopy, /free|бесплат/i);
        assert.doesNotMatch(
          fullCopy,
          /refund|one.time payment|restore a purchase|before purchasing|оплата и возвраты|разов.{2,4} оплат|перед покупкой|восстановить покупку/i,
        );
        if (slug === "privacy-policy") {
          assert.equal(body.match(/github/gi)?.length, 1);
          assert.doesNotMatch(body, /1\.0\.0/);
          assert.equal(
            await p.locator('article a[href*="github.com"]').count(),
            1,
          );
          assert(
            body.includes(
              lang === "ru" ? "Официальный сайт" : "Official website",
            ),
          );
          assert(
            body.includes(lang === "ru" ? "Передача данных" : "Data sharing"),
          );
        }
        assert(!/\{(email|owner|days|location)\}/.test(body));
        if (!released && !count) {
          const faq = await p.locator("article").textContent();
          assert(
            faq.includes(
              lang === "ru"
                ? "Скачать игру пока нельзя"
                : "isn’t available to download yet",
            ),
          );
          assert(!/покупк|purchase|установить|install |1\.0\.0/i.test(faq));
          assert(
            !/purchase|покупк/i.test(
              await p
                .locator('meta[name="description"]')
                .getAttribute("content"),
            ),
          );
        }
        if (count && settings.approved) {
          assert(body.includes(settings.legal.location[lang]));
          assert(
            !/draft for review|проект для согласования|not yet set|не установлена/i.test(
              body,
            ),
          );
          assert.equal(
            await p.locator('meta[name="robots"][content="noindex"]').count(),
            0,
          );
          assert(
            (await p.innerText("footer")).includes(
              "© " +
                settings.legal.updated.slice(0, 4) +
                " " +
                settings.legal.developer,
            ),
          );
        }
        if (lang === "en") assert(!/[а-яё]/i.test(body));
        if ([320, 768, 1440].includes(width)) {
          await p.evaluate(() => document.fonts.ready);
          await p.screenshot({
            path: screens + "/" + slug + "-" + lang + width + ".jpg",
            quality: 88,
          });
        }
        await p.click("header .language");
      }
    }
    await p.waitForSelector("html[lang=ru] h1");
    assert(await p.locator('main a[href^="mailto:"]').count());
    await p.click("header .language");
    await p.waitForSelector("html[lang=en]");
    await p.click("header .language");
  }
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await p.setViewportSize({ width: 1280, height: 800 });
  await p.goto(home + "#kingdoms");
  await p.waitForSelector(".seals button");
  await p.waitForTimeout(1300);
  await p.click("#kingdoms .right");
  await p.waitForSelector(".seals button:nth-child(2)[aria-pressed=true]");
  await p.waitForTimeout(700);
  assert.equal(await p.locator(".land").count(), 1);
  const atSection = async (id) =>
    p.waitForFunction(
      (id) =>
        Math.abs(
          document.getElementById(id).getBoundingClientRect().top -
            document.querySelector("header").offsetHeight,
        ) < 3,
      id,
    );
  await atSection("kingdoms");
  const timeOrigin = await p.evaluate(() => performance.timeOrigin);
  const position = await p.evaluate(() => scrollY);
  await p.click('nav a[href$="support/"]');
  await p.waitForSelector(".info details");
  await p.waitForTimeout(450);
  assert.equal(await p.evaluate(() => scrollY), 0);
  await p.goBack();
  await p.waitForSelector("#kingdoms");
  await p.waitForTimeout(500);
  assert(
    Math.abs((await p.evaluate(() => scrollY)) - position) < 3,
    "back scroll position",
  );
  await p.goForward();
  await p.waitForSelector(".info details");
  for (const slug of ["privacy-policy", "terms-of-use"]) {
    await p.click('footer a[href$="' + slug + '/"]');
    await p.waitForSelector('link[rel=canonical][href$="' + slug + '/"]', {
      state: "attached",
    });
    assert.equal(
      await p.locator("meta[name=robots][content=noindex]").count(),
      settings.approved ? 0 : 1,
    );
  }
  await p.click('nav a[href$="#gallery"]');
  await p.waitForSelector("#gallery");
  await p.waitForTimeout(600);
  await atSection("gallery");
  assert.equal(await p.locator("meta[name=robots]").count(), 0);
  await p.click('nav a[href$="#about"]');
  await p.click('nav a[href$="#hero"]');
  await atSection("hero");
  assert.equal(await p.evaluate(() => performance.timeOrigin), timeOrigin);
  await p.setViewportSize({ width: 390, height: 844 });
  await p.click(".mobile");
  await p.click('nav a[href$="support/"]');
  await p.waitForSelector(".info details");
  await p.waitForFunction(() =>
    document.getAnimations().some((a) => a.animationName === "depart"),
  );
  await p.click(".mobile");
  await p.click('nav a[href$="#gallery"]');
  await p.waitForSelector("#gallery");
  await p.waitForTimeout(800);
  await atSection("gallery");
  assert.equal(await p.evaluate(() => performance.timeOrigin), timeOrigin);
  assert.deepEqual(await p.context().cookies(), []);
  assert.deepEqual(await p.evaluate(() => Object.keys(localStorage)), [
    "language",
  ]);
  console.log(errors);
  assert.equal(errors.length, 0);
} finally {
  await browser.close();
  server.httpServer.close();
}
