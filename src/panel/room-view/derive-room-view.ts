import type { HassEntityState as HassEntity } from "home-assistant-js-websocket";
import type { AreaRegistryEntry, DeviceRegistryEntry, EntityRegistryDisplayEntry } from "../ha/types";
import { computeDomain } from "../ha/common/entity/compute_domain";
import type { CardSize, RoomViewConfig } from "../config/hub-config";
import { offeredSize } from "../cards/card-sizes";

/** The parts of `hass` a Raumansicht is derived from. */
export interface Registries {
  areas: Record<string, AreaRegistryEntry>;
  devices: Record<string, Pick<DeviceRegistryEntry, "area_id">>;
  entities: Record<string, EntityRegistryDisplayEntry>;
  /** Entity states, as the frontend SDK gives them. */
  states: ReadonlyMap<string, HassEntity>;
}

/** Section ids, also the keys stored in the configuration (spec section 10). */
export type SectionId = "scenes" | "lights" | "covers" | "climate" | "media" | "locks";

/** The cards there are; `weather` only on free Themenseiten (spec section 8). */
export type CardType = "scene" | "light" | "switch" | "cover" | "climate" | "media" | "lock" | "weather";

/** A card in a section of a Raumansicht or a free Themenseite. */
export interface PageCard {
  entity: string;
  card: CardType;
  /** Size, name and icon the user set for this placement; left out while they match the automatic card. */
  size?: CardSize;
  name?: string;
  icon?: string;
  /** Set when the card is there only because the user added it; ✕ then takes the addition back. */
  added?: true;
}

export interface RoomViewSection {
  id: SectionId;
  /** The visible cards, in order. */
  cards: PageCard[];
  /** Entity ids of every card of the section, hidden ones included, in order. */
  order: string[];
}

export interface RoomView {
  areaId: string;
  name: string;
  icon?: string;
  /** Temperature and humidity entities from the area settings in HA. */
  temperatureEntity?: string;
  humidityEntity?: string;
  /** Sections the user did not hide that have at least one visible card, in order. */
  sections: RoomViewSection[];
  /** Every section id in order, those without cards or hidden included. */
  sectionOrder: SectionId[];
  /** Sections with cards that the user hid, in order. */
  hiddenSections: SectionId[];
  /** Cards the user hid in the sections that are shown, in the order they would appear. */
  hidden: PageCard[];
}

const SECTION_ORDER: SectionId[] = ["scenes", "lights", "covers", "climate", "media", "locks"];

type CardTarget = { section: SectionId; card: CardType };

const CARD_BY_DOMAIN: Record<string, CardTarget> = {
  scene: { section: "scenes", card: "scene" },
  light: { section: "lights", card: "light" },
  switch: { section: "lights", card: "switch" },
  input_boolean: { section: "lights", card: "switch" },
  fan: { section: "lights", card: "switch" },
  cover: { section: "covers", card: "cover" },
  climate: { section: "climate", card: "climate" },
  media_player: { section: "media", card: "media" },
  lock: { section: "locks", card: "lock" },
};

/**
 * A media player that is unavailable, or that HA has no state for: its card is
 * left out until it is back (spec section 3), where other cards are greyed out.
 */
export function isAbsentMediaPlayer(entityId: string, stateObj: HassEntity | undefined): boolean {
  return computeDomain(entityId) === "media_player" && (!stateObj || stateObj.state === "unavailable");
}

/** Covers that are not roller shades or blinds get no automatic card. */
const NON_SHADE_COVER_CLASSES = ["damper", "door", "garage", "gate", "window"];

/**
 * `items` in the stored order: the ones it names first, in that order, then
 * the rest in their given order. Stored entries that name no item are skipped.
 */
export function sortByStoredOrder<T extends string>(items: readonly T[], stored: readonly string[] = []): T[] {
  const position = new Map(stored.map((entry, index) => [entry, index]));
  const named = items.filter((item) => position.has(item)).sort((a, b) => position.get(a)! - position.get(b)!);
  return [...named, ...items.filter((item) => !position.has(item))];
}

/**
 * Cards sorted by the name they show; once the user sorted the section by hand, in that
 * order, with cards it does not know yet, such as a new device, at the end.
 */
function sortCards(
  cards: (PageCard & { sortName: string })[],
  collator: Intl.Collator,
  stored: readonly string[] | undefined,
): PageCard[] {
  const byName = [...cards].sort(
    (a, b) => collator.compare(a.sortName, b.sortName) || a.entity.localeCompare(b.entity),
  );
  const order = sortByStoredOrder(
    byName.map((card) => card.entity),
    stored,
  );
  return order.map((entity) => {
    const { sortName, ...card } = byName.find((candidate) => candidate.entity === entity)!;
    return card;
  });
}

/** The stored size, name and icon of a card, only those that are set. */
function placementOf(customization: RoomViewConfig, entityId: string): Pick<PageCard, "size" | "name" | "icon"> {
  const { size, name, icon } = customization.placements?.[entityId] ?? {};
  return {
    ...(size ? { size } : {}),
    ...(name ? { name } : {}),
    ...(icon ? { icon } : {}),
  };
}

/** The Raum of an entity: its own area, otherwise the area of its device. */
export function entityAreaId(entry: EntityRegistryDisplayEntry, devices: Registries["devices"]): string | undefined {
  if (entry.area_id) return entry.area_id;
  if (!entry.device_id) return undefined;
  return devices[entry.device_id]?.area_id ?? undefined;
}

/** Shown automatically at all: neither hidden in HA nor a config or diagnostic entity. */
export function isShownAutomatically(entry: EntityRegistryDisplayEntry): boolean {
  return !entry.hidden && !entry.entity_category;
}

/** The card an entity gets and the section of its type, or `undefined` if its domain has no card. */
export function cardFor(entityId: string, stateObj: HassEntity | undefined): CardTarget | undefined {
  const domain = computeDomain(entityId);
  const target = CARD_BY_DOMAIN[domain];
  if (!target) return undefined;
  if (domain === "cover" && NON_SHADE_COVER_CLASSES.includes(stateObj?.attributes.device_class ?? "")) {
    return undefined;
  }
  return target;
}

/** Members of a group helper, or `undefined` if the entity is no group. */
function groupMembers(stateObj: HassEntity | undefined): string[] | undefined {
  const members = stateObj?.attributes.entity_id;
  return Array.isArray(members) ? members : undefined;
}

/** The name the user sees: HA's friendly name, otherwise the registry name, otherwise the id. */
export function displayName(entityId: string, registries: Pick<Registries, "entities" | "states">): string {
  return registries.states.get(entityId)?.attributes.friendly_name || registries.entities[entityId]?.name || entityId;
}

/**
 * The cards a Raum gets by itself (spec section 3), by entity id:
 * - An entity belongs to the Raum of its own area, otherwise of its device.
 * - Entities hidden in HA and config or diagnostic entities never appear.
 * - A group helper is replaced by its members: it appears only if none of
 *   its members appears in this Raum.
 */
export function automaticCards(registries: Registries, areaId: string): Map<string, CardTarget> {
  const candidates = new Map<string, CardTarget>();
  for (const entry of Object.values(registries.entities)) {
    if (!isShownAutomatically(entry)) continue;
    if (entityAreaId(entry, registries.devices) !== areaId) continue;
    const target = cardFor(entry.entity_id, registries.states.get(entry.entity_id));
    if (target) candidates.set(entry.entity_id, target);
  }

  for (const entityId of [...candidates.keys()]) {
    const members = groupMembers(registries.states.get(entityId));
    if (members?.some((member) => member !== entityId && candidates.has(member))) {
      candidates.delete(entityId);
    }
  }
  return candidates;
}

/**
 * The cards the user added to a Raumansicht by hand, wherever their entity
 * is, hidden in HA or not (spec section 4: the explicit change wins).
 * Entries of entities that are gone or whose domain has no card are skipped.
 * A card lands in the section of its type.
 */
function addedCards(registries: Registries, customization: RoomViewConfig): Map<string, CardTarget> {
  const added = new Map<string, CardTarget>();
  for (const entityId of Object.keys(customization.added ?? {})) {
    if (!registries.entities[entityId]) continue;
    const target = cardFor(entityId, registries.states.get(entityId));
    if (target) added.set(entityId, target);
  }
  return added;
}

/**
 * Derives the Raumansicht of one Raum from Home Assistant's registries
 * (spec section 3). Returns `undefined` for an unknown area.
 *
 * - The cards are those of `automaticCards`, plus those the user added.
 * - Unavailable entities stay; the cards grey them out. Unavailable media
 *   players are left out until they are back.
 * - Cards are sorted by name within a section, empty sections are left out.
 *
 * `customization` holds the user's stored changes to this Raumansicht (spec
 * section 4):
 * - Sections and cards follow the stored order. Cards the stored order does
 *   not name yet, such as new devices, go to the end of their section.
 * - Hidden cards move from their section to `hidden`, hidden sections to
 *   `hiddenSections`. Hidden cards of a hidden section stay out of `hidden`:
 *   they come back with their section.
 * - Cards carry the size, name and icon stored for their placement; a size
 *   the card does not offer is left out.
 * - Cards the user added stay when their entity moves to another Raum; they
 *   are marked `added` unless the Raum would show them anyway.
 */
export function deriveRoomView(
  registries: Registries,
  areaId: string,
  language?: string,
  customization: RoomViewConfig = {},
): RoomView | undefined {
  const area = registries.areas[areaId];
  if (!area) return undefined;

  const candidates: Map<string, CardTarget & { added?: true }> = automaticCards(registries, areaId);
  for (const [entityId, target] of addedCards(registries, customization)) {
    if (!candidates.has(entityId)) candidates.set(entityId, { ...target, added: true });
  }
  for (const entityId of [...candidates.keys()]) {
    if (isAbsentMediaPlayer(entityId, registries.states.get(entityId))) candidates.delete(entityId);
  }

  const collator = new Intl.Collator(language, { numeric: true, sensitivity: "base" });
  const allSections = SECTION_ORDER.map((id) => {
    const cards = sortCards(
      [...candidates]
        .filter(([, target]) => target.section === id)
        .map(([entity, target]) => {
          const { size, ...placement } = placementOf(customization, entity);
          const offered = offeredSize(target.card, size);
          return {
            entity,
            card: target.card,
            ...(offered ? { size: offered } : {}),
            ...placement,
            ...(target.added ? { added: true as const } : {}),
            sortName: placement.name ?? displayName(entity, registries),
          };
        }),
      collator,
      customization.order?.[id],
    );
    return { id, cards, order: cards.map((card) => card.entity) };
  });

  const sectionOrder = sortByStoredOrder(SECTION_ORDER, customization.section_order);
  const hiddenSectionIds = new Set(customization.hidden_sections ?? []);
  const hiddenIds = new Set(customization.hidden ?? []);
  const isHidden = (card: PageCard) => hiddenIds.has(card.entity);
  const withCards = sectionOrder
    .map((id) => allSections.find((section) => section.id === id)!)
    .filter((section) => section.cards.length > 0);
  const shown = withCards.filter((section) => !hiddenSectionIds.has(section.id));
  const sections = shown
    .map((section) => ({ ...section, cards: section.cards.filter((card) => !isHidden(card)) }))
    .filter((section) => section.cards.length > 0);
  const hidden = shown.flatMap((section) => section.cards.filter(isHidden));

  return {
    areaId,
    name: area.name,
    icon: area.icon ?? undefined,
    temperatureEntity: area.temperature_entity_id ?? undefined,
    humidityEntity: area.humidity_entity_id ?? undefined,
    sections,
    sectionOrder,
    hiddenSections: withCards.filter((section) => hiddenSectionIds.has(section.id)).map((section) => section.id),
    hidden,
  };
}

/** State attributes the derivation reads; a change to any other part of a state leaves the Raumansicht as it is. */
const DERIVATION_ATTRIBUTES = ["friendly_name", "device_class", "entity_id"];

/**
 * Whether a state change can change a Raumansicht: the entity was added or
 * removed, its name, device class or group members changed, or a media player
 * went away or came back.
 */
export function affectsRoomView(previous: HassEntity | undefined, current: HassEntity | undefined): boolean {
  if (!previous || !current) return previous !== current;
  if (isAbsentMediaPlayer(current.entity_id, previous) !== isAbsentMediaPlayer(current.entity_id, current)) {
    return true;
  }
  return DERIVATION_ATTRIBUTES.some(
    (attribute) => JSON.stringify(previous.attributes[attribute]) !== JSON.stringify(current.attributes[attribute]),
  );
}
