/**
 * The stored configuration (spec section 10). It holds only deviations from
 * the automatically derived dashboard; every key is optional.
 */

/**
 * A card size in grid cells, wide by high. Which sizes a card offers depends
 * on its kind (`cardSizes`); every card offers the default size 2×2.
 */
export type CardSize = "1x1" | "2x1" | "2x2" | "4x2" | "2x4" | "4x4";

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

/** A card on a free Themenseite, with its size, name and icon on that page. */
export interface TopicItem extends Placement {
  entity: string;
}

/** A section of a free Themenseite, named by the user. */
export interface TopicSection {
  id: string;
  title: string;
  items?: TopicItem[];
}

/** A free Themenseite (spec section 5): put together by the user, card by card. */
export interface TopicPage {
  id: string;
  title: string;
  icon?: string | null;
  sections?: TopicSection[];
}

/**
 * The user's changes to the navigation (spec section 6). The Navigationsmenü
 * and the Schnellnavigation are set up apart from each other.
 */
export interface NavigationConfig {
  /** Area ids of the Raumansichten left out of the Navigationsmenü. */
  menu_hidden_rooms?: string[];
  /** The Navigationsmenü's floors in the order the user gave them, as `floorKey` names them; `_none` for the Räume without a floor. */
  floor_order?: string[];
  /** The Navigationsmenü's area ids per floor, keyed by floor id, `_none` for the Räume without a floor. */
  room_order?: Record<string, string[]>;
  /** The Navigationsmenü's ids of the Themenseiten in the order the user gave them; `energy` stands for the built-in one. */
  page_order?: string[];
  /** Entries of the Schnellnavigation in the order the user gave them, as `quickNavigationKey` names them. */
  quick_order?: string[];
  /** Entries left out of the Schnellnavigation, as `quickNavigationKey` names them. */
  quick_hidden?: string[];
}

/** The id of the Energie-Themenseite in `NavigationConfig.page_order`; ids of free Themenseiten are hex and never clash. */
export const ENERGY_PAGE_ID = "energy";

export interface HubConfig {
  /** Raised by the backend on every save; a save must name the revision it is based on. */
  revision: number;
  /** The Startseite as `topic:<id>`; without one the first Raumansicht opens first. */
  start_page?: string | null;
  room_views?: Record<string, RoomViewConfig>;
  topic_pages?: TopicPage[];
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

/** The size of a card the user did not resize; every card offers it. */
export const DEFAULT_CARD_SIZE: CardSize = "2x2";

/** Columns and rows a card of `size` takes in its section. */
export function cardSpan(size: CardSize = DEFAULT_CARD_SIZE): { columns: number; rows: number } {
  const [columns, rows] = size.split("x").map(Number);
  return { columns, rows };
}

/**
 * The size after `size` that ⤡ switches to among the sizes the card offers,
 * starting over after the last (2×2 → 1×1 → 2×1 → 2×2). A size the card does
 * not offer goes to the first.
 */
export function nextCardSize(size: CardSize = DEFAULT_CARD_SIZE, sizes: readonly CardSize[]): CardSize {
  return sizes[(sizes.indexOf(size) + 1) % sizes.length];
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

/** Gives a card another size; name and icon stay. */
export function resizeCard(areaId: string, entityId: string, size: CardSize): ConfigUpdate {
  return (config) => {
    const placement = roomViewConfig(config, areaId).placements?.[entityId] ?? {};
    return setPlacement(areaId, entityId, { ...placement, size })(config);
  };
}

/** Switches a card to the next of the sizes it offers; name and icon stay. */
export function cycleCardSize(areaId: string, entityId: string, sizes: readonly CardSize[]): ConfigUpdate {
  return (config) => {
    const placement = roomViewConfig(config, areaId).placements?.[entityId] ?? {};
    return resizeCard(areaId, entityId, nextCardSize(placement.size, sizes))(config);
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

/** Leaves a Raumansicht out of the Navigationsmenü; the Schnellnavigation is set up apart. */
export function hideMenuRoom(areaId: string): ConfigUpdate {
  return (config) => {
    const navigation = config.navigation ?? {};
    if (navigation.menu_hidden_rooms?.includes(areaId)) return config;
    return setNavigation(config, {
      ...navigation,
      menu_hidden_rooms: [...(navigation.menu_hidden_rooms ?? []), areaId],
    });
  };
}

/** Brings a hidden Raumansicht back into the Navigationsmenü. */
export function unhideMenuRoom(areaId: string): ConfigUpdate {
  return (config) => {
    const navigation = config.navigation ?? {};
    if (!navigation.menu_hidden_rooms?.includes(areaId)) return config;
    return setNavigation(config, {
      ...navigation,
      menu_hidden_rooms: navigation.menu_hidden_rooms.filter((id) => id !== areaId),
    });
  };
}

/**
 * How `quick_order` and `quick_hidden` name an entry of the Schnellnavigation:
 * `room:<area_id>` for a Raumansicht, `page:<id>` for a Themenseite, the
 * Energie-Themenseite `page:energy`. The prefix keeps an area named like a
 * Themenseite apart from it.
 */
export function quickNavigationKey(entry: { type: "room"; areaId: string } | { type: "page"; pageId: string }): string {
  return entry.type === "room" ? `room:${entry.areaId}` : `page:${entry.pageId}`;
}

/** Leaves an entry out of the Schnellnavigation; the Navigationsmenü still lists it. */
export function hideQuickEntry(key: string): ConfigUpdate {
  return (config) => {
    const navigation = config.navigation ?? {};
    if (navigation.quick_hidden?.includes(key)) return config;
    return setNavigation(config, { ...navigation, quick_hidden: [...(navigation.quick_hidden ?? []), key] });
  };
}

/** Brings an entry back into the Schnellnavigation. */
export function unhideQuickEntry(key: string): ConfigUpdate {
  return (config) => {
    const navigation = config.navigation ?? {};
    if (!navigation.quick_hidden?.includes(key)) return config;
    return setNavigation(config, { ...navigation, quick_hidden: navigation.quick_hidden.filter((id) => id !== key) });
  };
}

/**
 * Moves an entry of the Schnellnavigation to the place of another one.
 *
 * `order` is the current order of its entries, hidden ones included and the
 * Startseite left out, as `deriveQuickNavigation` gives it. Entries it does
 * not name, such as a Raum that is gone for now, are kept.
 */
export function moveQuickEntry(order: readonly string[], key: string, targetKey: string): ConfigUpdate {
  return (config) => {
    const moved = moveItem(order, key, targetKey);
    if (moved === order) return config;
    const navigation = config.navigation ?? {};
    return setNavigation(config, { ...navigation, quick_order: keepAbsent(moved, navigation.quick_order) });
  };
}

/** Whether the Schnellnavigation has an order of its own that „Standard-Reihenfolge“ would reset. */
export function hasCustomQuickOrder(config: HubConfig | undefined): boolean {
  return !!config?.navigation?.quick_order?.length;
}

/** Restores the default order of the Schnellnavigation, that of the Navigationsmenü; hidden entries stay hidden. */
export function resetQuickOrder(): ConfigUpdate {
  return (config) => {
    if (!hasCustomQuickOrder(config)) return config;
    return setNavigation(config, { ...config.navigation, quick_order: undefined });
  };
}

/**
 * Moves a floor of the Navigationsmenü to the place of another one.
 *
 * `order` is the current order of the floors, as `floorKey` names them and
 * `deriveNavigation` gives them. Stored floors it does not name, such as one
 * without a Raum for now, are kept.
 */
export function moveFloor(order: readonly string[], key: string, targetKey: string): ConfigUpdate {
  return (config) => {
    const moved = moveItem(order, key, targetKey);
    if (moved === order) return config;
    const navigation = config.navigation ?? {};
    return setNavigation(config, { ...navigation, floor_order: keepAbsent(moved, navigation.floor_order) });
  };
}

/**
 * Moves a Raumansicht to the place of another one of the same floor; the
 * floors are sorted by `moveFloor`.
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

/** How `start_page` names a free Themenseite. */
const TOPIC_START_PREFIX = "topic:";

/** The id of the free Themenseite marked as Startseite, if there is one. */
export function startTopicId(config: HubConfig | undefined): string | undefined {
  const start = config?.start_page;
  return start?.startsWith(TOPIC_START_PREFIX) ? start.slice(TOPIC_START_PREFIX.length) : undefined;
}

/**
 * A new id, unlike every id in `taken`. `crypto.randomUUID` needs a secure
 * context, which a Home Assistant reached over plain HTTP is not.
 */
export function newId(taken: Iterable<string> = []): string {
  const used = new Set(taken);
  for (;;) {
    const bytes = crypto.getRandomValues(new Uint8Array(4));
    const id = [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
    if (!used.has(id)) return id;
  }
}

export function topicPage(config: HubConfig | undefined, pageId: string): TopicPage | undefined {
  return config?.topic_pages?.find((page) => page.id === pageId);
}

/** Replaces the free Themenseiten; without any, the key is left out. */
function setTopicPages(config: HubConfig, pages: TopicPage[]): HubConfig {
  return withoutEmpty({ ...config, topic_pages: pages }) as HubConfig;
}

/** Changes one free Themenseite; an unknown page leaves the configuration as it is. */
function updateTopicPage(config: HubConfig, pageId: string, change: (page: TopicPage) => TopicPage): HubConfig {
  const page = topicPage(config, pageId);
  if (!page) return config;
  const changed = change(page);
  if (changed === page) return config;
  return setTopicPages(
    config,
    config.topic_pages!.map((entry) => (entry.id === pageId ? (withoutEmpty(changed) as TopicPage) : entry)),
  );
}

/** Name and icon of a free Themenseite; an empty icon is left out. */
export interface TopicPageInfo {
  title: string;
  icon?: string | null;
}

function normalizeInfo({ title, icon }: TopicPageInfo): TopicPageInfo {
  return withoutEmpty({ title: title.trim(), icon: icon?.trim() || undefined }) as TopicPageInfo;
}

/** Creates a free Themenseite without sections, after the others. */
export function addTopicPage(pageId: string, info: TopicPageInfo): ConfigUpdate {
  return (config) => {
    if (topicPage(config, pageId)) return config;
    return setTopicPages(config, [...(config.topic_pages ?? []), { id: pageId, ...normalizeInfo(info) }]);
  };
}

/** Renames a free Themenseite and gives it another icon. */
export function setTopicPageInfo(pageId: string, info: TopicPageInfo): ConfigUpdate {
  return (config) =>
    updateTopicPage(config, pageId, (page) => {
      const { title, icon } = normalizeInfo(info);
      if (page.title === title && (page.icon ?? undefined) === icon) return page;
      return { ...page, title, icon };
    });
}

/**
 * Deletes a free Themenseite with its sections and cards. It leaves the
 * order of the Themenseiten and the Schnellnavigation, and if it was the
 * Startseite, the first Raumansicht opens first again.
 */
export function deleteTopicPage(pageId: string): ConfigUpdate {
  return (config) => {
    if (!topicPage(config, pageId)) return config;
    const pages = setTopicPages(
      config,
      config.topic_pages!.filter((page) => page.id !== pageId),
    );
    const navigation = config.navigation ?? {};
    const key = quickNavigationKey({ type: "page", pageId });
    const withoutOrder = setNavigation(pages, {
      ...navigation,
      page_order: navigation.page_order?.filter((id) => id !== pageId),
      quick_order: navigation.quick_order?.filter((entry) => entry !== key),
      quick_hidden: navigation.quick_hidden?.filter((entry) => entry !== key),
    });
    return startTopicId(config) === pageId ? setStartPage(undefined)(withoutOrder) : withoutOrder;
  };
}

/** Marks a free Themenseite as Startseite, or, with `undefined`, none. */
export function setStartPage(pageId: string | undefined): ConfigUpdate {
  return (config) => {
    if (startTopicId(config) === pageId && (pageId || !config.start_page)) return config;
    if (pageId && !topicPage(config, pageId)) return config;
    return withoutEmpty({
      ...config,
      start_page: pageId ? `${TOPIC_START_PREFIX}${pageId}` : undefined,
    }) as HubConfig;
  };
}

/**
 * Hides the Energie-Themenseite, or brings it back (spec section 6). Shown
 * is the default, so it is not stored.
 */
export function setEnergyPageHidden(hidden: boolean): ConfigUpdate {
  return (config) => {
    if (!!config.energy_page?.hidden === hidden) return config;
    return withoutEmpty({ ...config, energy_page: hidden ? { hidden: true } : undefined }) as HubConfig;
  };
}

/**
 * Moves a Themenseite to the place of another one in the Navigationsmenü.
 *
 * `order` is the current order of the Themenseiten, as `NavigationTopicPage`
 * lists give it. Ids it does not name, such as that of a page that is not
 * there right now, are kept.
 */
export function moveTopicPage(order: readonly string[], pageId: string, targetId: string): ConfigUpdate {
  return (config) => {
    const moved = moveItem(order, pageId, targetId);
    if (moved === order) return config;
    const navigation = config.navigation ?? {};
    return setNavigation(config, { ...navigation, page_order: keepAbsent(moved, navigation.page_order) });
  };
}

/** Changes the sections of a free Themenseite; sections without cards stay. */
function updateSections(
  config: HubConfig,
  pageId: string,
  change: (sections: TopicSection[]) => TopicSection[],
): HubConfig {
  return updateTopicPage(config, pageId, (page) => {
    const sections = page.sections ?? [];
    const changed = change(sections);
    return changed === sections ? page : { ...page, sections: changed };
  });
}

/** Adds a named section at the end of a free Themenseite. */
export function addTopicSection(pageId: string, sectionId: string, title: string): ConfigUpdate {
  return (config) =>
    updateSections(config, pageId, (sections) =>
      sections.some((section) => section.id === sectionId)
        ? sections
        : [...sections, { id: sectionId, title: title.trim() }],
    );
}

export function renameTopicSection(pageId: string, sectionId: string, title: string): ConfigUpdate {
  return (config) =>
    updateSections(config, pageId, (sections) => {
      const trimmed = title.trim();
      const section = sections.find((entry) => entry.id === sectionId);
      if (!section || section.title === trimmed) return sections;
      return sections.map((entry) => (entry.id === sectionId ? { ...entry, title: trimmed } : entry));
    });
}

/** Deletes a section of a free Themenseite with its cards. */
export function deleteTopicSection(pageId: string, sectionId: string): ConfigUpdate {
  return (config) =>
    updateSections(config, pageId, (sections) =>
      sections.some((section) => section.id === sectionId)
        ? sections.filter((section) => section.id !== sectionId)
        : sections,
    );
}

/** Moves a section of a free Themenseite to the place of another one. */
export function moveTopicSection(pageId: string, sectionId: string, targetId: string): ConfigUpdate {
  return (config) =>
    updateSections(config, pageId, (sections) => {
      const ids = sections.map((section) => section.id);
      const moved = moveItem(ids, sectionId, targetId);
      if (moved === ids) return sections;
      return moved.map((id) => sections.find((section) => section.id === id)!);
    });
}

/** Changes the cards of one section of a free Themenseite; a section without cards keeps no `items`. */
function updateItems(
  config: HubConfig,
  pageId: string,
  sectionId: string,
  change: (items: TopicItem[]) => TopicItem[],
): HubConfig {
  return updateSections(config, pageId, (sections) => {
    const section = sections.find((entry) => entry.id === sectionId);
    if (!section) return sections;
    const items = section.items ?? [];
    const changed = change(items);
    if (changed === items) return sections;
    return sections.map((entry) =>
      entry.id === sectionId ? (withoutEmpty({ ...entry, items: changed }) as TopicSection) : entry,
    );
  });
}

/** The section of a free Themenseite that holds an entity's card. */
function sectionOf(config: HubConfig, pageId: string, entityId: string): TopicSection | undefined {
  return topicPage(config, pageId)?.sections?.find((section) =>
    section.items?.some((item) => item.entity === entityId),
  );
}

/**
 * Adds an entity's card at the end of a section of a free Themenseite. An
 * entity has one card per page (spec section 4: size, name and icon hold per
 * page and entity), so an entity the page shows already is left where it is.
 */
export function addTopicItem(pageId: string, sectionId: string, entityId: string): ConfigUpdate {
  return (config) => {
    if (sectionOf(config, pageId, entityId)) return config;
    return updateItems(config, pageId, sectionId, (items) => [...items, { entity: entityId }]);
  };
}

/** Takes an entity's card off a free Themenseite, with its size, name and icon. */
export function removeTopicItem(pageId: string, entityId: string): ConfigUpdate {
  return (config) => {
    const section = sectionOf(config, pageId, entityId);
    if (!section) return config;
    return updateItems(config, pageId, section.id, (items) => items.filter((item) => item.entity !== entityId));
  };
}

/**
 * Moves a card of a free Themenseite to the place of another card of its
 * section.
 */
export function moveTopicItem(pageId: string, entityId: string, targetId: string): ConfigUpdate {
  return (config) => {
    const section = sectionOf(config, pageId, entityId);
    if (!section) return config;
    return updateItems(config, pageId, section.id, (items) => {
      const ids = items.map((item) => item.entity);
      const moved = moveItem(ids, entityId, targetId);
      if (moved === ids) return items;
      return moved.map((id) => items.find((item) => item.entity === id)!);
    });
  };
}

/** The stored size, name and icon of a card on a free Themenseite. */
export function topicPlacement(config: HubConfig | undefined, pageId: string, entityId: string): Placement {
  const item = config && sectionOf(config, pageId, entityId)?.items?.find((entry) => entry.entity === entityId);
  if (!item) return {};
  const { entity: _entity, ...placement } = item;
  return placement;
}

/** Replaces size, name and icon of a card on a free Themenseite; only deviations are stored. */
export function setTopicPlacement(pageId: string, entityId: string, placement: Placement): ConfigUpdate {
  return (config) => {
    const section = sectionOf(config, pageId, entityId);
    if (!section) return config;
    const normalized = normalizePlacement(placement);
    if (JSON.stringify(normalized) === JSON.stringify(normalizePlacement(topicPlacement(config, pageId, entityId)))) {
      return config;
    }
    return updateItems(config, pageId, section.id, (items) =>
      items.map((item) => (item.entity === entityId ? { entity: entityId, ...normalized } : item)),
    );
  };
}

/** Gives a card of a free Themenseite another size; name and icon stay. */
export function resizeTopicCard(pageId: string, entityId: string, size: CardSize): ConfigUpdate {
  return (config) => setTopicPlacement(pageId, entityId, { ...topicPlacement(config, pageId, entityId), size })(config);
}

/** Switches a card of a free Themenseite to the next of the sizes it offers; name and icon stay. */
export function cycleTopicCardSize(pageId: string, entityId: string, sizes: readonly CardSize[]): ConfigUpdate {
  return (config) => {
    const placement = topicPlacement(config, pageId, entityId);
    return resizeTopicCard(pageId, entityId, nextCardSize(placement.size, sizes))(config);
  };
}
