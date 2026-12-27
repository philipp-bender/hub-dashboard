import { firstRoom, NavigationFloor } from "../navigation/derive-navigation";

/**
 * The Raum a panel route shows: `/hub-dashboard/<area_id>` shows that Raum.
 * Without one, or for an unknown area, it is the first Raumansicht of the
 * navigation, as long as there is no Startseite. `undefined` without any Raum.
 */
export function roomFromRoute(path: string | undefined, navigation: NavigationFloor[]): string | undefined {
  const segment = path?.split("/").filter(Boolean)[0];
  const requested = segment ? decodeURIComponent(segment) : undefined;
  const known = navigation.some((floor) => floor.rooms.some((room) => room.areaId === requested));
  return known ? requested : firstRoom(navigation);
}

/** The panel path of a Raumansicht, below the panel's own route prefix. */
export function roomPath(prefix: string, areaId: string): string {
  return `${prefix.replace(/\/$/, "")}/${encodeURIComponent(areaId)}`;
}
