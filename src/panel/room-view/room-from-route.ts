import type { AreaRegistryEntry } from "../ha/types";

/**
 * The Raum a panel route shows: `/hub-dashboard/<area_id>` shows that Raum.
 * Without one, or for an unknown area, it is the first Raum by name, until
 * the navigation decides the Startseite (#21). `undefined` without any Raum.
 */
export function roomFromRoute(
  path: string | undefined,
  areas: Record<string, AreaRegistryEntry>,
  language?: string,
): string | undefined {
  const requested = path?.split("/").filter(Boolean)[0];
  if (requested && areas[decodeURIComponent(requested)]) return decodeURIComponent(requested);

  const collator = new Intl.Collator(language, { numeric: true, sensitivity: "base" });
  return Object.values(areas).sort((a, b) => collator.compare(a.name, b.name))[0]?.area_id;
}
