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
  /** Entities the user added by hand, with the section they landed in. */
  added?: Record<string, string>;
  placements?: Record<string, Placement>;
}

/** The user's changes to the navigation (spec section 6). */
export interface NavigationConfig {
  /** Area ids of the Raumansichten left out of the Schnellnavigation and the Navigationsmenü. */
  hidden_rooms?: string[];
  /** Area ids per floor, keyed by floor id, `_none` for the Räume without a floor. */
  room_order?: Record<string, string[]>;
  page_order?: string[];
}

export interface HubConfig {
  /** Raised by the backend on every save; a save must name the revision it is based on. */
  revision: number;
  start_page?: string | null;
  room_views?: Record<string, RoomViewConfig>;
  topic_pages?: unknown[];
  energy_page?: { hidden?: boolean };
  navigation?: NavigationConfig;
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
 * Makes sure a card the Raumansicht has anyway is shown: brings the card
 * back if it is hidden, and its section too.
 */
export function showCard(areaId: string, entityId: string, sectionId: string): ConfigUpdate {
  return (config) => unhideSection(areaId, sectionId)(unhideCard(areaId, entityId)(config));
}

/**
 * Adds an entity to a Raumansicht by hand (spec section 4), from another
 * Raum, without a Raum or hidden in HA. It stays when the entity moves to
 * another Raum. A hidden card or section it lands in comes back with it.
 */
export function addCard(areaId: string, entityId: string, sectionId: string): ConfigUpdate {
  return (config) => {
    const shown = showCard(areaId, entityId, sectionId)(config);
    const view = roomViewConfig(shown, areaId);
    if (view.added?.[entityId] === sectionId) return shown;
    return setRoomView(shown, areaId, { ...view, added: { ...view.added, [entityId]: sectionId } });
  };
}

/** Takes an addition back: the card leaves the Raumansicht; its size, name and icon stay stored. */
export function removeAddedCard(areaId: string, entityId: string): ConfigUpdate {
  return (config) => {
    const view = roomViewConfig(config, areaId);
    if (!view.added || !(entityId in view.added)) return config;
    const { [entityId]: _removed, ...added } = view.added;
    return setRoomView(config, areaId, { ...view, added });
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

/**
 * Card sizes in grid cells, wide by high, in the order ⤡ steps through them.
 * A 1×1 card has room for its icon only.
 */
export const CARD_SIZES: readonly CardSize[] = ["1x1", "2x1", "2x2"];

/** The size of a card the user did not resize. */
export const DEFAULT_CARD_SIZE: CardSize = "2x2";

/** Columns and rows a card of `size` takes in its section. */
export function cardSpan(size: CardSize = DEFAULT_CARD_SIZE): { columns: number; rows: number } {
  const [columns, rows] = size.split("x").map(Number);
  return { columns, rows };
}

/** The size after `size` that ⤡ switches to, starting over after the last (2×2 → 1×1 → 2×1 → 2×2). */
export function nextCardSize(size: CardSize = DEFAULT_CARD_SIZE): CardSize {
  return CARD_SIZES[(CARD_SIZES.indexOf(size) + 1) % CARD_SIZES.length];
}

/** Only the deviations of a placement: the default size, an empty name and an empty icon are left out. */
function normalizePlacement(placement: Placement): Placement {
  const name = placement.name?.trim();
  const icon = placement.icon?.trim();
  return withoutEmpty({
    size: placement.size && placement.size !== DEFAULT_CARD_SIZE ? placement.size : undefined,
    name: name || undefined,
    icon: icon || undefined,
  });
}

/**
 * Replaces size, name and icon of a card in one Raumansicht (spec section 4:
 * they hold per placement, page and entity, not for the whole house). What
 * matches the automatic card is not stored, so an empty placement removes
 * the entry.
 */
export function setPlacement(areaId: string, entityId: string, placement: Placement): ConfigUpdate {
  return (config) => {
    const view = roomViewConfig(config, areaId);
    const normalized = normalizePlacement(placement);
    const current = view.placements?.[entityId] ?? {};
    if (JSON.stringify(normalized) === JSON.stringify(normalizePlacement(current))) return config;
    const placements = { ...view.placements, [entityId]: normalized };
    if (!Object.keys(normalized).length) delete placements[entityId];
    return setRoomView(config, areaId, { ...view, placements });
  };
}

/** Switches a card to the next size (2×2 → 1×1 → 2×1 → 2×2); name and icon stay. */
export function cycleCardSize(areaId: string, entityId: string): ConfigUpdate {
  return (config) => {
    const placement = roomViewConfig(config, areaId).placements?.[entityId] ?? {};
    return setPlacement(areaId, entityId, { ...placement, size: nextCardSize(placement.size) })(config);
  };
}

/** Removes every deviation of a card's placement: size, name and icon. */
export function resetPlacement(areaId: string, entityId: string): ConfigUpdate {
  return setPlacement(areaId, entityId, {});
}

/** Replaces the stored state of the Status-Chips; empty lists are left out. */
function setChips(config: HubConfig, chips: NonNullable<HubConfig["chips"]>): HubConfig {
  return withoutEmpty({ ...config, chips: withoutEmpty(chips) }) as HubConfig;
}

/** Hides a Status-Chip on every page. */
export function hideChip(chipId: string): ConfigUpdate {
  return (config) => {
    const chips = config.chips ?? {};
    if (chips.hidden?.includes(chipId)) return config;
    return setChips(config, { ...chips, hidden: [...(chips.hidden ?? []), chipId] });
  };
}

/** Brings a hidden Status-Chip back. */
export function unhideChip(chipId: string): ConfigUpdate {
  return (config) => {
    const chips = config.chips ?? {};
    if (!chips.hidden?.includes(chipId)) return config;
    return setChips(config, { ...chips, hidden: chips.hidden.filter((id) => id !== chipId) });
  };
}

/**
 * Moves a Status-Chip to the place of another one.
 *
 * `order` is the current order of every chip, as `StatusChips.order` gives it.
 */
export function moveChip(order: readonly string[], chipId: string, targetId: string): ConfigUpdate {
  return (config) => {
    const moved = moveItem(order, chipId, targetId);
    if (moved === order) return config;
    const chips = config.chips ?? {};
    return setChips(config, { ...chips, order: keepAbsent(moved, chips.order) });
  };
}

/** Whether the Status-Chips have an order of their own that „Standard-Reihenfolge“ would reset. */
export function hasCustomChipOrder(config: HubConfig | undefined): boolean {
  return !!config?.chips?.order?.length;
}

/** Restores the default order of the Status-Chips; hidden chips stay hidden. */
export function resetChipOrder(): ConfigUpdate {
  return (config) => {
    if (!hasCustomChipOrder(config)) return config;
    return setChips(config, { ...config.chips, order: undefined });
  };
}

/** Replaces the stored changes to the navigation; empty entries are left out. */
function setNavigation(config: HubConfig, navigation: NavigationConfig): HubConfig {
  const room_order = withoutEmpty(navigation.room_order ?? {}) as Record<string, string[]>;
  return withoutEmpty({ ...config, navigation: withoutEmpty({ ...navigation, room_order }) }) as HubConfig;
}

/** Leaves a Raumansicht out of the Schnellnavigation and the Navigationsmenü. */
export function hideRoom(areaId: string): ConfigUpdate {
  return (config) => {
    const navigation = config.navigation ?? {};
    if (navigation.hidden_rooms?.includes(areaId)) return config;
    return setNavigation(config, { ...navigation, hidden_rooms: [...(navigation.hidden_rooms ?? []), areaId] });
  };
}

/** Brings a hidden Raumansicht back into the navigation. */
export function unhideRoom(areaId: string): ConfigUpdate {
  return (config) => {
    const navigation = config.navigation ?? {};
    if (!navigation.hidden_rooms?.includes(areaId)) return config;
    return setNavigation(config, {
      ...navigation,
      hidden_rooms: navigation.hidden_rooms.filter((id) => id !== areaId),
    });
  };
}

/**
 * Moves a Raumansicht to the place of another one of the same floor; the
 * order of the floors comes from HA.
 *
 * `floor` is the key of the floor, as `floorKey` gives it, and `order` the
 * floor's current order, hidden Räume included, as `NavigationFloor.rooms`
 * gives it. Stored Räume that moved to another floor are kept, so they are
 * back in place when they return.
 */
export function moveRoom(floor: string, order: readonly string[], areaId: string, targetId: string): ConfigUpdate {
  return (config) => {
    const moved = moveItem(order, areaId, targetId);
    if (moved === order) return config;
    const navigation = config.navigation ?? {};
    return setNavigation(config, {
      ...navigation,
      room_order: { ...navigation.room_order, [floor]: keepAbsent(moved, navigation.room_order?.[floor]) },
    });
  };
}
