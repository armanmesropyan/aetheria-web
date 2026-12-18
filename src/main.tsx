import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/cormorant-garamond/cyrillic-600.css";
import "@fontsource-variable/commissioner/wght.css";
import "./style.css";
import { art, Language, Stores, useText, mail } from "./shared";
import meta from "./meta.json";
import config from "./config.json";
import { createBrowserRouter, Outlet } from "react-router";
import { RouterProvider } from "react-router/dom";
import { SiteLink, useRouteScroll, usePage } from "./navigation";

const info = async () => ({ Component: (await import("./Info")).default });
const router = createBrowserRouter(
  [
    {
      path: "/",
      Component: App,
      HydrateFallback: () => (
        <div className="loading" aria-busy="true">
          <img src={art("Logo")} alt="Aetheria" />
        </div>
      ),
      children: [
        {
          index: true,
          lazy: async () => ({ Component: (await import("./Home")).default }),
        },
        ...Object.keys(meta)
          .filter(Boolean)
          .map((path) => ({ path, lazy: info })),
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
);

function App() {
  const page = usePage();
  useRouteScroll();
  const [menu, open] = useState(false);
  const { l, lang, nav, ru } = useText();
  useEffect(() => {
    document.documentElement.lang = lang;
    const m = meta[page],
      title = m[+ru] + (page ? " · Aetheria" : "");
    document.title = title;
    document
      .querySelectorAll(
        'meta[name=description],meta[property="og:description"]',
      )
      .forEach((el) => el.setAttribute("content", m[2 + +ru]));
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", title);
    const canonical = config.siteUrl + (page ? page + "/" : "");
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", canonical);
    document
      .querySelector('meta[property="og:url"]')
      ?.setAttribute("content", canonical);
    const schema = document.querySelector('script[type="application/ld+json"]');
    if (page) schema?.remove();
    else if (!schema) {
      const tag = document.createElement("script");
      tag.type = "application/ld+json";
      tag.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "VideoGame",
        name: config.name,
        url: canonical,
        image: canonical + "share.jpg",
        gamePlatform: ["Android", "iOS"],
        inLanguage: ["en", "ru"],
        genre: ["Match-3", "RPG"],
      });
      document.head.append(tag);
    }
    const robots = document.querySelector('meta[name="robots"]');
    if (
      !config.approved &&
      (page === "privacy-policy" || page === "terms-of-use")
    ) {
      if (!robots) {
        const tag = document.createElement("meta");
        tag.name = "robots";
        tag.content = "noindex";
        document.head.append(tag);
      }
    } else robots?.remove();
  }, [lang, ru, page]);
  const logo = (
    <SiteLink to="/" onClick={() => open(false)}>
      <img width="154" height="51" src={art("Logo")} alt="Aetheria" />
    </SiteLink>
  );
  return (
    <MotionConfig reducedMotion="user">
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") open(false);
        }}
      >
        {logo}
        <nav className={menu ? "open" : ""}>
          {nav.map((label, i) => (
            <SiteLink
              onClick={() => open(false)}
              key={i}
              to={
                "/" +
                [
                  "#about",
                  "#gameplay",
                  "#kingdoms",
                  "#hero",
                  "#gallery",
                  "support/",
                ][i]
              }
            >
              {label}
            </SiteLink>
          ))}
        </nav>
        <Language />
        <button
          className="mobile"
          aria-expanded={menu}
          aria-label={l("Menu", "Меню")}
          onClick={() => open(!menu)}
        >
          {menu ? "×" : "☰"}
        </button>
      </header>
      <Outlet />
      <footer>
        {logo}
        <div className="flex flex-wrap justify-center gap-x-6">
          {(["privacy-policy", "terms-of-use", "support"] as const).map((k) => (
            <SiteLink key={k} to={"/" + k + "/"}>
              {meta[k][+ru]}
            </SiteLink>
          ))}
          <a href={mail}>{l("Contact", "Написать")}</a>
        </div>
        <Language />
        <Stores />
      </footer>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);
