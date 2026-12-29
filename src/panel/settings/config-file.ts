import type { HubConfig } from "../config/hub-config";
import type { LocalizeFunc } from "../localize";

/**
 * An exported configuration (spec section 9): the stored document, without
 * its revision, marked with the format and the schema version it follows.
 * The backend builds and checks it; the panel only passes it on.
 */
export interface ConfigFile {
  format: string;
  version: number;
  config: Omit<HubConfig, "revision">;
}

/** What an import would bring, as the question before it sums it up. */
export interface ImportSummary {
  topicPages: number;
  /** Raumansichten with changes of their own. */
  roomViews: number;
}

export function importSummary(config: Partial<HubConfig>): ImportSummary {
  return {
    topicPages: config.topic_pages?.length ?? 0,
    roomViews: Object.keys(config.room_views ?? {}).length,
  };
}

/** The summary in words, such as „3 Themenseiten, Anpassungen in 11 Räumen“. */
export function formatImportSummary({ topicPages, roomViews }: ImportSummary, localize: LocalizeFunc): string {
  const plural = (key: string, count: number) =>
    localize(`settings.${key}_${count === 1 ? "one" : "other"}`, { count });
  return `${plural("summary_pages", topicPages)}, ${plural("summary_rooms", roomViews)}`;
}

/** The name of an exported file, such as `hub-dashboard-2026-12-29.json`. */
export function exportFileName(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `hub-dashboard-${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}.json`;
}

/**
 * Reads the text of a file as JSON; `undefined` for anything but an object,
 * which the backend would reject as not an export anyway.
 */
export function parseConfigFile(text: string): Record<string, unknown> | undefined {
  try {
    const parsed: unknown = JSON.parse(text);
    return typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : undefined;
  } catch {
    return undefined;
  }
}

/** Error codes of `hub_dashboard/config/import` the panel has words for. */
const IMPORT_ERRORS = ["invalid_format", "unsupported_version"];

/** Why an import failed, in words: from the backend's error code, or a general one. */
export function importErrorText(err: unknown, localize: LocalizeFunc): string {
  const code = typeof err === "object" && err !== null && "code" in err ? String(err.code) : "";
  return localize(`settings.import_error.${IMPORT_ERRORS.includes(code) ? code : "other"}`);
}
