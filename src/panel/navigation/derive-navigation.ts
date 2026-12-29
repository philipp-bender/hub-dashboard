import type { HassEntity } from "home-assistant-js-websocket";
import type { AreaRegistryEntry, FloorRegistryEntry } from "../ha/types";
import { entityAreaId, isShownAutomatically, Registries, sortByStoredOrder } from "../room-view/derive-room-view";
import {
  ENERGY_PAGE_ID,
  quickNavigationKey,
  startTopicId,
  type HubConfig,
  type NavigationConfig,
} from "../config/hub-config";
import { DEFAULT_TOPIC_ICON } from "../topic-page/derive-topic-page";
import { computeDomain } from "../ha/common/entity/compute_domain";

/** Shown for a Raum whose HA area has no icon (spec section 6). */
export const DEFAULT_ROOM_ICON = "mdi:home-outline";

export interface NavigationRoom {
  areaId: string;
  name: string;
  icon: string;
  /** Hidden by the user: left out of the Navigationsmenü. */
  hidden: boolean;
}

/** The Räume of one floor; `floorId` is `null` for the Räume without a floor. */
export interface NavigationFloor {
  floorId: string | null;
  name?: string;
  rooms: NavigationRoom[];
}

/** The key in `room_order` of the Räume without a floor; HA's floor ids are slugs, which never start with `_`. */
export const NO_FLOOR = "_none";

/** The key of a floor in `room_order`. */
export function floorKey(floor: Pick<NavigationFloor, "floorId">): string {
  return floor.floorId ?? NO_FLOOR;
}

/**
 * Every Raumansicht in the order of the Navigationsmenü (spec section 6):
 * floors in the order the user stored, otherwise in Home Assistant's order
 * with the Räume without a floor (or on a floor HA does not know) last; Räume
 * within a floor in the order the user stored, otherwise alphabetically.
 * Floors and Räume the stored order does not name yet come after it, in
 * their default order. Floors without a Raum are left out. Hidden Räume are
 * included and marked.
 */
export function deriveNavigation(
  areas: Record<string, AreaRegistryEntry>,
  floors: Record<string, FloorRegistryEntry>,
  language?: string,
  customization: NavigationConfig = {},
): NavigationFloor[] {
  const groups = new Map<string | null, NavigationFloor>();
  for (const floor of Object.values(floors)) {
    groups.set(floor.floor_id, { floorId: floor.floor_id, name: floor.name, rooms: [] });
  }
  groups.set(null, { floorId: null, rooms: [] });

  const hidden = new Set(customization.menu_hidden_rooms);
  for (const area of Object.values(areas)) {
    const floorId = area.floor_id && groups.has(area.floor_id) ? area.floor_id : null;
    groups.get(floorId)!.rooms.push({
      areaId: area.area_id,
      name: area.name,
      icon: area.icon || DEFAULT_ROOM_ICON,
      hidden: hidden.has(area.area_id),
    });
  }

  const collator = new Intl.Collator(language, { numeric: true, sensitivity: "base" });
  const filled = [...groups.values()].filter((group) => group.rooms.length > 0);
  const byKey = new Map(filled.map((group) => [floorKey(group), group]));
  return sortByStoredOrder(
    filled.map((group) => floorKey(group)),
    customization.floor_order,
  )
    .map((key) => byKey.get(key)!)
    .map((group) => {
      const byId = new Map(group.rooms.map((room) => [room.areaId, room]));
      const alphabetical = group.rooms
        .sort((a, b) => collator.compare(a.name, b.name) || a.areaId.localeCompare(b.areaId))
        .map((room) => room.areaId);
      const order = sortByStoredOrder(alphabetical, customization.room_order?.[floorKey(group)]);
      return { ...group, rooms: order.map((areaId) => byId.get(areaId)!) };
    });
}

/**
 * The Räume as the Navigationsmenü shows them: without hidden ones, and
 * without floors that have none left.
 */
export function shownNavigation(navigation: NavigationFloor[]): NavigationFloor[] {
  return navigation
    .map((floor) => ({ ...floor, rooms: floor.rooms.filter((room) => !room.hidden) }))
    .filter((floor) => floor.rooms.length > 0);
}

/**
 * The Raumansicht opened while there is no Startseite: the first one the
 * Navigationsmenü shows, or, with every Raum hidden, the first one at all.
 */
export function firstRoom(navigation: NavigationFloor[]): string | undefined {
  const rooms = navigation.flatMap((floor) => floor.rooms);
  return (rooms.find((room) => !room.hidden) ?? rooms[0])?.areaId;
}

/** The icon of the Energie-Themenseite. */
export const ENERGY_PAGE_ICON = "mdi:lightning-bolt";

/** A Themenseite as the navigation lists it: a free one, or the built-in Energie-Themenseite with the id `energy`. */
export interface NavigationTopicPage {
  id: string;
  title: string;
  icon: string;
  /** Marked as the Startseite; only a free Themenseite can be. */
  start: boolean;
  /** Hidden by the user, which only the Energie-Themenseite can be. */
  hidden: boolean;
}

export function isEnergyPage(page: Pick<NavigationTopicPage, "id">): boolean {
  return page.id === ENERGY_PAGE_ID;
}

/**
 * The Themenseiten in the order the user gave them (spec section 6), pages
 * the stored order does not name yet after it: the Energie-Themenseite
 * first, if the energy settings are set up (`energyTitle` is its title
 * then), the free ones in the order they were made. A hidden Energie-
 * Themenseite is included and marked.
 */
export function deriveTopicNavigation(config: HubConfig | undefined, energyTitle?: string): NavigationTopicPage[] {
  const pages = config?.topic_pages ?? [];
  const start = startTopicId(config);
  const entries: NavigationTopicPage[] = pages.map((page) => ({
    id: page.id,
    title: page.title,
    icon: page.icon || DEFAULT_TOPIC_ICON,
    start: page.id === start,
    hidden: false,
  }));
  if (energyTitle !== undefined) {
    entries.unshift({
      id: ENERGY_PAGE_ID,
      title: energyTitle,
      icon: ENERGY_PAGE_ICON,
      start: false,
      hidden: !!config?.energy_page?.hidden,
    });
  }
  const byId = new Map(entries.map((entry) => [entry.id, entry]));
  return sortByStoredOrder(
    entries.map((entry) => entry.id),
    config?.navigation?.page_order,
  ).map((id) => byId.get(id)!);
}

/** The Themenseiten the navigation shows: all but a hidden Energie-Themenseite. */
export function shownTopicPages(pages: NavigationTopicPage[]): NavigationTopicPage[] {
  return pages.filter((page) => !page.hidden);
}

/** An entry of the Schnellnavigation: a Raumansicht or a Themenseite. */
export type QuickNavigationEntry = {
  /** How `quick_order` and `quick_hidden` name it. */
  key: string;
  name: string;
  icon: string;
  /** Left out of the Schnellnavigation by the user. */
  hidden: boolean;
} & ({ type: "room"; areaId: string } | { type: "page"; page: NavigationTopicPage });

/** The Schnellnavigation: the Startseite, pinned to the top, and the other entries in order. */
export interface QuickNavigation {
  start?: QuickNavigationEntry;
  /** Hidden entries included and marked. */
  entries: QuickNavigationEntry[];
}

/**
 * The Schnellnavigation (spec section 6), set up apart from the
 * Navigationsmenü: the Startseite, if a free Themenseite is marked as one,
 * stays on top. The other entries, Raumansichten and Themenseiten alike,
 * follow in the order the user gave them; entries the stored order does not
 * name come after it, in the order of the Navigationsmenü, Räume first. A
 * hidden Energie-Themenseite is hidden everywhere, so it is left out.
 *
 * `navigation` and `topicPages` are every Raumansicht and Themenseite in the
 * order of the Navigationsmenü, hidden ones included, as `deriveNavigation`
 * and `deriveTopicNavigation` give them.
 */
export function deriveQuickNavigation(
  navigation: NavigationFloor[],
  topicPages: NavigationTopicPage[],
  customization: NavigationConfig = {},
): QuickNavigation {
  const hidden = new Set(customization.quick_hidden);
  const rooms: QuickNavigationEntry[] = navigation.flatMap((floor) =>
    floor.rooms.map((room) => {
      const key = quickNavigationKey({ type: "room", areaId: room.areaId });
      return {
        key,
        type: "room" as const,
        areaId: room.areaId,
        name: room.name,
        icon: room.icon,
        hidden: hidden.has(key),
      };
    }),
  );
  const pages: QuickNavigationEntry[] = shownTopicPages(topicPages).map((page) => {
    const key = quickNavigationKey({ type: "page", pageId: page.id });
    return { key, type: "page" as const, page, name: page.title, icon: page.icon, hidden: hidden.has(key) };
  });
  const startIndex = pages.findIndex((entry) => entry.type === "page" && entry.page.start);
  // The Startseite is always there.
  const start = startIndex < 0 ? undefined : { ...pages.splice(startIndex, 1)[0], hidden: false };
  const others = [...rooms, ...pages];
  const byKey = new Map(others.map((entry) => [entry.key, entry]));
  const entries = sortByStoredOrder(
    others.map((entry) => entry.key),
    customization.quick_order,
  ).map((key) => byKey.get(key)!);
  return { start, entries };
}

/** The entries the Schnellnavigation shows, the Startseite first. */
export function shownQuickNavigation({ start, entries }: QuickNavigation): QuickNavigationEntry[] {
  return [...(start ? [start] : []), ...entries.filter((entry) => !entry.hidden)];
}

/**
 * Lights that are on, counted per Raum the way its Raumansicht shows them:
 * hidden, config and diagnostic lights do not count, and a light group counts
 * only if none of its members has a card of its own in that Raum.
 *
 * `lightsOn` holds the states of the lights that are on.
 */
export function lightsOnByArea(
  registries: Pick<Registries, "devices" | "entities">,
  lightsOn: Record<string, HassEntity>,
): Record<string, number> {
  const areaOfShownLight = (entityId: string): string | undefined => {
    const entry = registries.entities[entityId];
    if (!entry || computeDomain(entityId) !== "light" || !isShownAutomatically(entry)) return undefined;
    return entityAreaId(entry, registries.devices);
  };

  const counts: Record<string, number> = {};
  for (const [entityId, stateObj] of Object.entries(lightsOn)) {
    const areaId = areaOfShownLight(entityId);
    if (!areaId) continue;
    const members = stateObj.attributes.entity_id;
    if (
      Array.isArray(members) &&
      members.some((member) => member !== entityId && areaOfShownLight(member) === areaId)
    ) {
      continue;
    }
    counts[areaId] = (counts[areaId] ?? 0) + 1;
  }
  return counts;
}
