import { ENERGY_PAGE_ID } from "../config/hub-config";
import { firstRoom, isEnergyPage, type NavigationFloor, type NavigationTopicPage } from "./derive-navigation";

/** A page of the dashboard: a Raumansicht, a free Themenseite or the Energie-Themenseite. */
export type PageRef = { type: "room"; areaId: string } | { type: "topic"; pageId: string } | { type: "energy" };

/** The page a Themenseite of the navigation opens. */
export function topicPageRef(page: Pick<NavigationTopicPage, "id">): PageRef {
  return isEnergyPage(page) ? { type: "energy" } : { type: "topic", pageId: page.id };
}

/** The path segment that a free Themenseite's id follows. Area ids are one segment, so they never clash. */
const TOPIC_SEGMENT = "topic";

/**
 * The page a panel route shows: `/hub-dashboard/<area_id>` a Raumansicht,
 * `/hub-dashboard/topic/<id>` a Themenseite, `topic/energy` the Energie-
 * Themenseite, while the energy settings are set up. Without one, or for an
 * unknown page, it is the Startseite (spec section 5): the free Themenseite
 * marked as such, otherwise the first Raumansicht of the navigation.
 * `undefined` without any page.
 */
export function pageFromRoute(
  path: string | undefined,
  navigation: NavigationFloor[],
  topicPages: NavigationTopicPage[] = [],
): PageRef | undefined {
  const segments = (path ?? "").split("/").filter(Boolean).map(decodeURIComponent);
  if (segments.length === 2 && segments[0] === TOPIC_SEGMENT && topicPages.some((page) => page.id === segments[1])) {
    return topicPageRef({ id: segments[1] });
  }
  if (segments.length === 1 && navigation.some((floor) => floor.rooms.some((room) => room.areaId === segments[0]))) {
    return { type: "room", areaId: segments[0] };
  }
  return startPage(navigation, topicPages);
}

/** The page that opens first: the Startseite, otherwise the first Raumansicht. */
export function startPage(navigation: NavigationFloor[], topicPages: NavigationTopicPage[] = []): PageRef | undefined {
  const start = topicPages.find((page) => page.start);
  if (start) return { type: "topic", pageId: start.id };
  const areaId = firstRoom(navigation);
  return areaId ? { type: "room", areaId } : undefined;
}

/** The panel path of a page, below the panel's own route prefix. */
export function pagePath(prefix: string, page: PageRef): string {
  const base = prefix.replace(/\/$/, "");
  switch (page.type) {
    case "room":
      return `${base}/${encodeURIComponent(page.areaId)}`;
    case "topic":
      return `${base}/${TOPIC_SEGMENT}/${encodeURIComponent(page.pageId)}`;
    case "energy":
      return `${base}/${TOPIC_SEGMENT}/${ENERGY_PAGE_ID}`;
  }
}

export function isSamePage(a: PageRef | undefined, b: PageRef | undefined): boolean {
  if (!a || !b || a.type !== b.type) return false;
  switch (a.type) {
    case "room":
      return a.areaId === (b as typeof a).areaId;
    case "topic":
      return a.pageId === (b as typeof a).pageId;
    case "energy":
      return true;
  }
}
