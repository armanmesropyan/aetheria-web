import i18n from "i18next";
import { initReactI18next, useTranslation } from "react-i18next";

import config from "./config.json";
export const released =
  config.releaseStatus === "released" &&
  Boolean(config.googlePlayUrl || config.appStoreUrl);
export const base = import.meta.env.BASE_URL;
export const art = (name: string) => base + "art/" + name + ".webp";
export const mail = "mailto:" + config.supportEmail;
let lng = "en";
try {
  if (localStorage.getItem("language") === "ru") lng = "ru";
} catch {
  /* Private browsing */
}
i18n.use(initReactI18next).init({
  lng,
  fallbackLng: "en",
  resources: {
    en: {
      translation: {
        nav: "About|Gameplay|Kingdoms|Hero|Gallery|Support",
        soon: "Coming soon",
        prev: "Previous",
        next: "Next",
      },
    },
    ru: {
      translation: {
        nav: "Об игре|Геймплей|Королевства|Герой|Галерея|Поддержка",
        soon: "Скоро",
        prev: "Назад",
        next: "Вперёд",
      },
    },
  },
});
export function useText() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language,
    ru = lang === "ru";
  return {
    t,
    lang,
    ru,
    l: (en: string, rus: string) => (ru ? rus : en),
    nav: t("nav").split("|"),
  };
}
export function Language() {
  const { ru } = useText();
  return (
    <button
      className="language"
      aria-label={ru ? "Switch to English" : "Перейти на русский"}
      onClick={() => {
        const next = ru ? "en" : "ru";
        i18n.changeLanguage(next);
        try {
          localStorage.setItem("language", next);
        } catch {
          /* Optional persistence */
        }
      }}
    >
      <b className={ru ? "" : "active"}>EN</b> /{" "}
      <b className={ru ? "active" : ""}>RU</b>
    </button>
  );
}
export function Stores() {
  const { t, l } = useText();
  return (
    <div className="stores">
      {[config.googlePlayUrl, config.appStoreUrl].map((url, i) => {
        const live = released && url;
        const content = (
          <>
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
              {i ? (
                <path d="M17 1c0 3-2 5-5 5 0-3 2-5 5-5ZM21 8c-4 3-3 8 1 9-2 4-4 7-7 6-3-1-3-1-6 0C3 24-2 7 7 6c2 0 4 1 5 1s5-3 9 1" />
              ) : (
                <path d="M3 2v20l10-10ZM4 1l10 10 3-3ZM4 23l13-7-3-3ZM15 12l3-3 5 3-5 3Z" />
              )}
            </svg>
            <span>
              <small>{live ? l("Get it on", "Скачать в") : t("soon")}</small>
              {i ? "App Store" : "Google Play"}
            </span>
          </>
        );
        return live ? (
          <a key={i} href={url}>
            {content}
          </a>
        ) : (
          <div key={i}>{content}</div>
        );
      })}
    </div>
  );
}
