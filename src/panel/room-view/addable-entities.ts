import {
  automaticCards,
  cardFor,
  displayName,
  entityAreaId,
  type Registries,
  type RoomView,
  type SectionId,
} from "./derive-room-view";
import { topicCardFor } from "../topic-page/derive-topic-page";

/** An entity the ＋ dialog offers. */
export interface AddableEntity {
  entity: string;
  name: string;
  /** In a Raumansicht: the section of its type, which the card lands in. */
  section?: SectionId;
  /** In a Raumansicht: the page has the card anyway, hidden by the user, so adding only brings it back. */
  automatic?: boolean;
}

/** The entities of one Raum, or of none when `areaId` is left out. */
export interface AddableGroup {
  areaId?: string;
  /** The Raum's name; left out for entities without a Raum. */
  name?: string;
  entities: AddableEntity[];
}

/**
 * What the ＋ dialog offers for a Raumansicht, grouped by Raum (spec section
 * 9): every entity whose domain has a card and that the page does not show
 * right now, hidden in HA or with an entity category included (spec section
 * 4: the explicit change wins).
 *
 * The Raum of the page comes first, then the other Räume by name, then the
 * entities without a Raum. Within a group, entities are sorted by name.
 */
export function addableEntities(registries: Registries, view: RoomView, language?: string): AddableGroup[] {
  const shown = new Set(view.sections.flatMap((section) => section.cards.map((card) => card.entity)));
  const automatic = automaticCards(registries, view.areaId);
  const candidates: AddableEntity[] = [];
  for (const entry of Object.values(registries.entities)) {
    if (shown.has(entry.entity_id)) continue;
    const target = cardFor(entry.entity_id, registries.states.get(entry.entity_id));
    if (!target) continue;
    candidates.push({
      entity: entry.entity_id,
      name: displayName(entry.entity_id, registries),
      section: target.section,
      automatic: automatic.has(entry.entity_id),
    });
  }
  return groupByRoom(registries, candidates, language, view.areaId);
}

/**
 * What the ＋ dialog offers for a section of a free Themenseite (spec
 * section 5): every entity with a card there, the Wetter-Card included, that
 * the page does not show yet, grouped by Raum as for a Raumansicht.
 */
export function addableTopicEntities(
  registries: Registries,
  shown: ReadonlySet<string>,
  language?: string,
): AddableGroup[] {
  const candidates: AddableEntity[] = [];
  for (const entry of Object.values(registries.entities)) {
    if (shown.has(entry.entity_id)) continue;
    if (!topicCardFor(entry.entity_id, registries.states.get(entry.entity_id))) continue;
    candidates.push({ entity: entry.entity_id, name: displayName(entry.entity_id, registries) });
  }
  return groupByRoom(registries, candidates, language);
}

/**
 * Entities grouped by their Raum: `firstAreaId` first, then the other Räume
 * by name, then the entities without a Raum. Within a group, entities are
 * sorted by name.
 */
function groupByRoom(
  registries: Registries,
  candidates: readonly AddableEntity[],
  language: string | undefined,
  firstAreaId?: string,
): AddableGroup[] {
  const collator = new Intl.Collator(language, { numeric: true, sensitivity: "base" });
  const groups = new Map<string | undefined, AddableEntity[]>();
  for (const candidate of candidates) {
    const entry = registries.entities[candidate.entity];
    const areaId = entry ? entityAreaId(entry, registries.devices) : undefined;
    const key = areaId && registries.areas[areaId] ? areaId : undefined;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(candidate);
  }

  const rank = (areaId: string | undefined) => (areaId && areaId === firstAreaId ? 0 : areaId ? 1 : 2);
  return [...groups]
    .map(([areaId, entities]) => ({
      ...(areaId ? { areaId, name: registries.areas[areaId].name } : {}),
      entities: entities.sort((a, b) => collator.compare(a.name, b.name) || a.entity.localeCompare(b.entity)),
    }))
    .sort(
      (a, b) =>
        rank(a.areaId) - rank(b.areaId) ||
        collator.compare(a.name ?? "", b.name ?? "") ||
        (a.areaId ?? "").localeCompare(b.areaId ?? ""),
    );
}

/**
 * The groups narrowed to what matches a search: an entity matches by its
 * name, its entity id or the name of its Raum, ignoring case. Groups left
 * without entities are dropped.
 */
export function filterAddable(groups: readonly AddableGroup[], search: string): AddableGroup[] {
  const words = search.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [...groups];
  return groups
    .map((group) => ({
      ...group,
      entities: group.entities.filter((entity) => {
        const text = `${entity.name} ${entity.entity} ${group.name ?? ""}`.toLocaleLowerCase();
        return words.every((word) => text.includes(word));
      }),
    }))
    .filter((group) => group.entities.length > 0);
}
