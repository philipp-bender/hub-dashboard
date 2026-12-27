/**
 * The stored configuration (spec section 10). It holds only deviations from
 * the automatically derived dashboard; every key is optional.
 */

export type CardSize = "1x1" | "2x1" | "2x2";

export interface Placement {
  size?: CardSize;
  name?: string | null;
  icon?: string | null;
}

/** The user's changes to one Raumansicht, keyed by `area_id` in `HubConfig.room_views`. */
export interface RoomViewConfig {
  section_order?: string[];
  hidden_sections?: string[];
  order?: Record<string, string[]>;
  /** Entity ids of hidden cards. */
  hidden?: string[];
  added?: Record<string, string>;
  placements?: Record<string, Placement>;
}

export interface HubConfig {
  /** Raised by the backend on every save; a save must name the revision it is based on. */
  revision: number;
  start_page?: string | null;
  room_views?: Record<string, RoomViewConfig>;
  topic_pages?: unknown[];
  energy_page?: { hidden?: boolean };
  navigation?: { hidden_rooms?: string[]; room_order?: Record<string, string[]>; page_order?: string[] };
  chips?: { order?: string[]; hidden?: string[] };
}

/** Changes a configuration without touching the one it is given. */
export type ConfigUpdate = (config: HubConfig) => HubConfig;

function withoutEmpty<T extends object>(value: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(value).filter(
      ([, entry]) =>
        entry !== undefined &&
        !(Array.isArray(entry) && entry.length === 0) &&
        !(isPlainObject(entry) && !Object.keys(entry).length),
    ),
  ) as Partial<T>;
}

function isPlainObject(value: unknown): value is object {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Replaces the changes to one Raumansicht; a Raumansicht without changes is left out. */
function setRoomView(config: HubConfig, areaId: string, view: RoomViewConfig): HubConfig {
  const room_views = { ...config.room_views, [areaId]: withoutEmpty(view) };
  if (!Object.keys(room_views[areaId]).length) delete room_views[areaId];
  return withoutEmpty({ ...config, room_views }) as HubConfig;
}

export function roomViewConfig(config: HubConfig | undefined, areaId: string): RoomViewConfig {
  return config?.room_views?.[areaId] ?? {};
}

/** Hides a card in a Raumansicht. */
export function hideCard(areaId: string, entityId: string): ConfigUpdate {
  return (config) => {
    const view = roomViewConfig(config, areaId);
    if (view.hidden?.includes(entityId)) return config;
    return setRoomView(config, areaId, { ...view, hidden: [...(view.hidden ?? []), entityId] });
  };
}

/** Brings a hidden card back. */
export function unhideCard(areaId: string, entityId: string): ConfigUpdate {
  return (config) => {
    const view = roomViewConfig(config, areaId);
    if (!view.hidden?.includes(entityId)) return config;
    return setRoomView(config, areaId, { ...view, hidden: view.hidden.filter((id) => id !== entityId) });
  };
}

/**
 * `order` with `item` moved to the place of `target`, so it lands right
 * before a target further ahead and right after one further back. Returns
 * `order` itself when there is nothing to move.
 */
export function moveItem<T>(order: readonly T[], item: T, target: T): readonly T[] {
  const from = order.indexOf(item);
  const to = order.indexOf(target);
  if (from < 0 || to < 0 || from === to) return order;
  const moved = order.filter((entry) => entry !== item);
  moved.splice(to, 0, item);
  return moved;
}

/** `order`, followed by the stored entries it does not name, so entries of entities that moved away are kept. */
function keepAbsent(order: readonly string[], stored: readonly string[] = []): string[] {
  return [...order, ...stored.filter((entry) => !order.includes(entry))];
}

/**
 * Moves a card to the place of another card of the same section.
 *
 * `order` is the section's current order, hidden cards included, as
 * `RoomViewSection.order` gives it. The whole order is stored, so the
 * section counts as sorted by hand from then on.
 */
export function moveCard(
  areaId: string,
  sectionId: string,
  order: readonly string[],
  entityId: string,
  targetId: string,
): ConfigUpdate {
  return (config) => {
    const moved = moveItem(order, entityId, targetId);
    if (moved === order) return config;
    const view = roomViewConfig(config, areaId);
    return setRoomView(config, areaId, {
      ...view,
      order: { ...view.order, [sectionId]: keepAbsent(moved, view.order?.[sectionId]) },
    });
  };
}

/**
 * Moves a section to the place of another section.
 *
 * `order` is the current order of every section, as `RoomView.sectionOrder`
 * gives it.
 */
export function moveSection(
  areaId: string,
  order: readonly string[],
  sectionId: string,
  targetId: string,
): ConfigUpdate {
  return (config) => {
    const moved = moveItem(order, sectionId, targetId);
    if (moved === order) return config;
    const view = roomViewConfig(config, areaId);
    return setRoomView(config, areaId, { ...view, section_order: keepAbsent(moved, view.section_order) });
  };
}

/** Whether a Raumansicht has an order of its own that „Standard-Reihenfolge“ would reset. */
export function hasCustomOrder(view: RoomViewConfig): boolean {
  return !!view.section_order?.length || Object.values(view.order ?? {}).some((order) => order.length > 0);
}

/** Restores the automatic order of sections and cards; hidden and added cards stay. */
export function resetOrder(areaId: string): ConfigUpdate {
  return (config) => {
    const view = roomViewConfig(config, areaId);
    if (!hasCustomOrder(view)) return config;
    return setRoomView(config, areaId, { ...view, section_order: undefined, order: undefined });
  };
}

/** Hides a whole section of a Raumansicht. */
export function hideSection(areaId: string, sectionId: string): ConfigUpdate {
  return (config) => {
    const view = roomViewConfig(config, areaId);
    if (view.hidden_sections?.includes(sectionId)) return config;
    return setRoomView(config, areaId, { ...view, hidden_sections: [...(view.hidden_sections ?? []), sectionId] });
  };
}

/** Brings a hidden section back. */
export function unhideSection(areaId: string, sectionId: string): ConfigUpdate {
  return (config) => {
    const view = roomViewConfig(config, areaId);
    if (!view.hidden_sections?.includes(sectionId)) return config;
    return setRoomView(config, areaId, {
      ...view,
      hidden_sections: view.hidden_sections.filter((id) => id !== sectionId),
    });
  };
}
