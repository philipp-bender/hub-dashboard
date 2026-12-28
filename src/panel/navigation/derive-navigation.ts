import type { HassEntity } from "home-assistant-js-websocket";
import type { AreaRegistryEntry, FloorRegistryEntry } from "../ha/types";
import { entityAreaId, isShownAutomatically, Registries, sortByStoredOrder } from "../room-view/derive-room-view";
import { startTopicId, type HubConfig, type NavigationConfig } from "../config/hub-config";
import { DEFAULT_TOPIC_ICON } from "../topic-page/derive-topic-page";
import { computeDomain } from "../ha/common/entity/compute_domain";

/** Shown for a Raum whose HA area has no icon (spec section 6). */
export const DEFAULT_ROOM_ICON = "mdi:home-outline";

export interface NavigationRoom {
  areaId: string;
  name: string;
  icon: string;
  /** Hidden by the user: left out of the Schnellnavigation and the Navigationsmenü. */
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
 * Every Raumansicht in the order of the Schnellnavigation and the
 * Navigationsmenü (spec section 6): floors in Home Assistant's order, Räume
 * within a floor in the order the user stored, otherwise alphabetically;
 * Räume the stored order does not name yet come after it, alphabetically.
 * Räume without a floor, or on a floor HA does not know, come last. Floors
 * without a Raum are left out. Hidden Räume are included and marked.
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

  const hidden = new Set(customization.hidden_rooms);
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
  return [...groups.values()]
    .filter((group) => group.rooms.length > 0)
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
 * The navigation as the Schnellnavigation and the Navigationsmenü show it
 * outside the Bearbeitungsmodus: without hidden Räume, and without floors
 * that have none left.
 */
export function shownNavigation(navigation: NavigationFloor[]): NavigationFloor[] {
  return navigation
    .map((floor) => ({ ...floor, rooms: floor.rooms.filter((room) => !room.hidden) }))
    .filter((floor) => floor.rooms.length > 0);
}

/**
 * The Raumansicht opened while there is no Startseite: the first one the
 * navigation shows, or, with every Raum hidden, the first one at all.
 */
export function firstRoom(navigation: NavigationFloor[]): string | undefined {
  const rooms = navigation.flatMap((floor) => floor.rooms);
  return (rooms.find((room) => !room.hidden) ?? rooms[0])?.areaId;
}

/** A free Themenseite as the navigation lists it. */
export interface NavigationTopicPage {
  id: string;
  title: string;
  icon: string;
  /** Marked as the Startseite. */
  start: boolean;
}

/**
 * The free Themenseiten in the order the user gave them (spec section 6),
 * pages the stored order does not name yet after it, in the order they were
 * made.
 */
export function deriveTopicNavigation(config: HubConfig | undefined): NavigationTopicPage[] {
  const pages = config?.topic_pages ?? [];
  const start = startTopicId(config);
  return sortByStoredOrder(
    pages.map((page) => page.id),
    config?.navigation?.page_order,
  ).map((id) => {
    const page = pages.find((entry) => entry.id === id)!;
    return { id, title: page.title, icon: page.icon || DEFAULT_TOPIC_ICON, start: id === start };
  });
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
