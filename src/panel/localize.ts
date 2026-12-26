import de from "./translations/de.json";
import en from "./translations/en.json";

type Translations = { [key: string]: string | Translations };

const TRANSLATIONS: Record<string, Translations> = { de, en };

export const FALLBACK_LANGUAGE = "en";

export type LocalizeParams = Record<string, string | number>;
export type LocalizeFunc = (key: string, params?: LocalizeParams) => string;

function lookup(translations: Translations | undefined, key: string): string | undefined {
  let node: string | Translations | undefined = translations;
  for (const part of key.split(".")) {
    if (typeof node !== "object") return undefined;
    node = node[part];
  }
  return typeof node === "string" ? node : undefined;
}

/**
 * Returns a function that translates a dotted key, like `card.cover.open`,
 * into `language`. A regional language such as `de-CH` falls back to `de`,
 * then to English; a key missing everywhere is returned as it is.
 * `{name}` placeholders are replaced with `params.name`.
 */
export function createLocalize(language: string | undefined): LocalizeFunc {
  const languages = [language, language?.split("-")[0], FALLBACK_LANGUAGE].filter(
    (lang): lang is string => !!lang,
  );

  return (key, params) => {
    let text = key;
    for (const lang of languages) {
      const found = lookup(TRANSLATIONS[lang], key);
      if (found !== undefined) {
        text = found;
        break;
      }
    }
    if (!params) return text;
    return text.replace(/\{(\w+)\}/g, (match, name: string) =>
      name in params ? String(params[name]) : match,
    );
  };
}

/** `createLocalize` for the user's language in Home Assistant. */
export function setupLocalize(hass?: { locale?: { language?: string } }): LocalizeFunc {
  return createLocalize(hass?.locale?.language);
}
