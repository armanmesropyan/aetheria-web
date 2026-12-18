import config from "../config.json";
export type Section = [
  titleEn: string,
  titleRu: string,
  textEn: string,
  textRu: string,
  links?: "stores" | "diagnostics" | "hosting",
];
const { legal } = config;
export function date(value: string, ru: boolean) {
  return value
    ? new Intl.DateTimeFormat(ru ? "ru-RU" : "en-US", {
        dateStyle: "long",
        timeZone: "UTC",
      })
        .format(new Date(value + "T00:00:00Z"))
        .replace(/\.$/, "")
    : ru
      ? "не установлена"
      : "not yet set";
}
export function edition(ru: boolean) {
  const effective = date(legal.effectiveDate, ru),
    updated = date(legal.updated, ru);
  return ru
    ? "Дата вступления в силу — " +
        effective +
        ". Последнее обновление — " +
        updated +
        "."
    : "Effective date — " + effective + ". Last updated — " + updated + ".";
}
export function fill(s: string, ru: boolean) {
  return s
    .replaceAll("{owner}", legal.developer)
    .replaceAll("{location}", legal.location[ru ? "ru" : "en"])
    .replaceAll("{days}", String(legal.retentionDays));
}
