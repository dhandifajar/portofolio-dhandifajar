export type Locale = "en" | "id";

export function pickLocalized<T>(locale: Locale, enValue: T, idValue: T | null | undefined): T {
  if (locale === "id" && idValue !== null && idValue !== undefined && idValue !== "") {
    return idValue;
  }
  return enValue;
}
