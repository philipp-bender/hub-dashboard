import type { HassEntity } from "home-assistant-js-websocket";
import type { AreaRegistryEntry, FloorRegistryEntry } from "../ha/types";
import { entityAreaId, isShownAutomatically, Registries } from "../room-view/derive-room-view";
import { computeDomain } from "../ha/common/entity/compute_domain";

/** Shown for a Raum whose HA area has no icon (spec section 6). */
export const DEFAULT_ROOM_ICON = "mdi:home-outline";

export interface NavigationRoom {
  areaId: string;
  name: string;
  icon: string;
}

/** The Räume of one floor; `floorId` is `null` for the Räume without a floor. */
export interface NavigationFloor {
  floorId: string | null;
  name?: string;
  rooms: NavigationRoom[];
}

/**
 * The Raumansichten in the order of the Schnellnavigation and the
 * Navigationsmenü (spec section 6): floors in Home Assistant's order, Räume
 * alphabetically within a floor. Räume without a floor, or on a floor HA does
 * not know, come last. Floors without a Raum are left out.
 */
export function deriveNavigation(
  areas: Record<string, AreaRegistryEntry>,
  floors: Record<string, FloorRegistryEntry>,
  language?: string,
): NavigationFloor[] {
  const groups = new Map<string | null, NavigationFloor>();
  for (const floor of Object.values(floors)) {
    groups.set(floor.floor_id, { floorId: floor.floor_id, name: floor.name, rooms: [] });
  }
  groups.set(null, { floorId: null, rooms: [] });

  for (const area of Object.values(areas)) {
    const floorId = area.floor_id && groups.has(area.floor_id) ? area.floor_id : null;
    groups.get(floorId)!.rooms.push({
      areaId: area.area_id,
      name: area.name,
      icon: area.icon || DEFAULT_ROOM_ICON,
    });
  }

  const collator = new Intl.Collator(language, { numeric: true, sensitivity: "base" });
  return [...groups.values()]
    .filter((group) => group.rooms.length > 0)
    .map((group) => ({
      ...group,
      rooms: group.rooms.sort((a, b) => collator.compare(a.name, b.name) || a.areaId.localeCompare(b.areaId)),
    }));
}

/** The first Raumansicht of the navigation, opened while there is no Startseite. */
export function firstRoom(navigation: NavigationFloor[]): string | undefined {
  return navigation[0]?.rooms[0]?.areaId;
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
