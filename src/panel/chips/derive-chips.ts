import type { HassEntityState as HassEntity } from "home-assistant-js-websocket";
import { computeDomain } from "../ha/common/entity/compute_domain";
import { isActive } from "../ha/data/entity";
import { cardFor, isShownAutomatically, type Registries } from "../room-view/derive-room-view";

/** Chip ids, also the keys stored in the configuration (spec section 10). */
export type ChipId = "lights" | "openings" | "climate" | "covers" | "locks" | "media" | "weather";

/** The order of the chips the user did not sort (spec section 7). */
export const CHIP_ORDER: readonly ChipId[] = ["lights", "openings", "climate", "covers", "locks", "media", "weather"];

/** Device classes of binary sensors the Offen chip counts. */
const OPENING_CLASSES = ["door", "window", "opening", "garage_door"];

/** An entity the modal of a chip shows as a card. */
export interface ChipEntity {
  entity: string;
  /** Shown instead of the entity's name, such as the Raum of a temperature sensor. */
  label?: string;
}

interface ChipBase {
  /** Whether the chip has something to say; one without is hidden, except Klima and Wetter. */
  reports: boolean;
  /** The affected entities, as the modal shows them. */
  entities: ChipEntity[];
}

export interface LightsChip extends ChipBase {
  id: "lights";
  /** Lights that are on. */
  count: number;
}

export interface OpeningsChip extends ChipBase {
  id: "openings";
  /** Windows and doors that are open. */
  count: number;
}

export interface ClimateChip extends ChipBase {
  id: "climate";
  /** Climate entities that are heating right now. */
  heating: number;
  /** The span of the room temperatures, if any is known. */
  temperatures?: { min: number; max: number; unit: string };
}

export interface CoversChip extends ChipBase {
  id: "covers";
  open: number;
  total: number;
}

export interface LocksChip extends ChipBase {
  id: "locks";
  /** Locks that are not locked. */
  count: number;
}

export interface MediaChip extends ChipBase {
  id: "media";
  /** Media players that are playing. */
  count: number;
  /** What the only playing player plays: its title, otherwise its app or its name. */
  nowPlaying?: string;
}

export interface WeatherChip extends ChipBase {
  id: "weather";
  /** The weather entity the chip shows. */
  entity: string;
  /** Its state: the condition, such as `sunny`, or `unavailable`. */
  condition: string;
  /** The current temperature, if the entity reports one. */
  temperature?: { value: number; unit: string };
}

export type StatusChip = LightsChip | OpeningsChip | ClimateChip | CoversChip | LocksChip | MediaChip | WeatherChip;

export interface StatusChips {
  /** Chips with matching entities that the user did not hide, in order. */
  shown: StatusChip[];
  /** Chips with matching entities that the user hid, in order. */
  hidden: StatusChip[];
  /** Every chip id in order, those without entities or hidden included. */
  order: ChipId[];
}

/**
 * The states the chips count (spec section 7): every entity HA has a state
 * for, except those hidden in HA and config or diagnostic entities. What the
 * dashboard hides does not matter.
 */
function countedStates(registries: Registries): HassEntity[] {
  return [...registries.states.values()].filter((stateObj) => {
    const entry = registries.entities[stateObj.entity_id];
    return !entry || isShownAutomatically(entry);
  });
}

/**
 * `states` without group helpers whose members are among them, so a group
 * and its members are not counted twice.
 */
function withoutGroups(states: HassEntity[]): HassEntity[] {
  const ids = new Set(states.map((stateObj) => stateObj.entity_id));
  return states.filter((stateObj) => {
    const members = stateObj.attributes.entity_id;
    return !Array.isArray(members) || !members.some((member) => member !== stateObj.entity_id && ids.has(member));
  });
}

function ofDomain(states: HassEntity[], domain: string): HassEntity[] {
  return states.filter((stateObj) => computeDomain(stateObj.entity_id) === domain);
}

const toChipEntity = (stateObj: HassEntity): ChipEntity => ({ entity: stateObj.entity_id });

function lightsChip(states: HassEntity[]): LightsChip | undefined {
  const lights = withoutGroups(ofDomain(states, "light"));
  if (!lights.length) return undefined;
  const on = lights.filter((stateObj) => stateObj.state === "on");
  return { id: "lights", count: on.length, reports: on.length > 0, entities: on.map(toChipEntity) };
}

function openingsChip(states: HassEntity[]): OpeningsChip | undefined {
  const openings = withoutGroups(
    ofDomain(states, "binary_sensor").filter((stateObj) =>
      OPENING_CLASSES.includes(stateObj.attributes.device_class ?? ""),
    ),
  );
  if (!openings.length) return undefined;
  const open = openings.filter((stateObj) => stateObj.state === "on");
  return { id: "openings", count: open.length, reports: open.length > 0, entities: open.map(toChipEntity) };
}

function temperatureOf(stateObj: HassEntity | undefined, attribute?: string): number | undefined {
  if (!stateObj) return undefined;
  const value = attribute ? stateObj.attributes[attribute] : stateObj.state;
  if (value === null || value === undefined || value === "") return undefined;
  const number = Number(value);
  return Number.isFinite(number) ? number : undefined;
}

/**
 * The room temperatures: those of the temperature entities set in the area
 * settings in HA, as the header of a Raumansicht shows them. Without any,
 * the current temperatures of the climate entities.
 */
function roomTemperatures(
  registries: Registries,
  climates: HassEntity[],
): { entities: ChipEntity[]; values: number[]; unit: string } {
  const rooms = Object.values(registries.areas)
    .map((area) => ({ area, stateObj: registries.states.get(area.temperature_entity_id ?? "") }))
    .filter(({ stateObj }) => temperatureOf(stateObj) !== undefined);
  if (rooms.length) {
    const unit = rooms[0].stateObj!.attributes.unit_of_measurement ?? "";
    const sameUnit = rooms.filter(({ stateObj }) => (stateObj!.attributes.unit_of_measurement ?? "") === unit);
    return {
      entities: sameUnit.map(({ area, stateObj }) => ({ entity: stateObj!.entity_id, label: area.name })),
      values: sameUnit.map(({ stateObj }) => temperatureOf(stateObj)!),
      unit,
    };
  }
  const withTemperature = climates.filter((stateObj) => temperatureOf(stateObj, "current_temperature") !== undefined);
  return {
    entities: withTemperature.map(toChipEntity),
    values: withTemperature.map((stateObj) => temperatureOf(stateObj, "current_temperature")!),
    unit: "",
  };
}

function climateChip(registries: Registries, states: HassEntity[]): ClimateChip | undefined {
  const climates = withoutGroups(ofDomain(states, "climate"));
  const temperatures = roomTemperatures(registries, climates);
  if (!climates.length && !temperatures.values.length) return undefined;
  const heating = climates.filter((stateObj) => stateObj.attributes.hvac_action === "heating");
  return {
    id: "climate",
    heating: heating.length,
    ...(temperatures.values.length
      ? {
          temperatures: {
            min: Math.min(...temperatures.values),
            max: Math.max(...temperatures.values),
            unit: temperatures.unit,
          },
        }
      : {}),
    reports: true,
    entities: heating.length ? heating.map(toChipEntity) : temperatures.entities,
  };
}

/** Covers that get a Rollo card: roller shades, blinds and the like, not doors, gates or windows. */
function coversChip(states: HassEntity[]): CoversChip | undefined {
  const covers = withoutGroups(
    ofDomain(states, "cover").filter((stateObj) => cardFor(stateObj.entity_id, stateObj)?.card === "cover"),
  );
  if (!covers.length) return undefined;
  const open = covers.filter((stateObj) => isActive(stateObj));
  return {
    id: "covers",
    open: open.length,
    total: covers.length,
    reports: open.length > 0,
    entities: open.map(toChipEntity),
  };
}

/**
 * States of a lock that count as unlocked: every state but locked and locking,
 * jammed included. Unknown and unavailable locks say nothing either way.
 */
const UNLOCKED_STATES = ["unlocked", "unlocking", "open", "opening", "jammed"];

function locksChip(states: HassEntity[]): LocksChip | undefined {
  const locks = withoutGroups(ofDomain(states, "lock"));
  if (!locks.length) return undefined;
  const unlocked = locks.filter((stateObj) => UNLOCKED_STATES.includes(stateObj.state));
  return { id: "locks", count: unlocked.length, reports: unlocked.length > 0, entities: unlocked.map(toChipEntity) };
}

/** What a media player plays, in a few words: the title, otherwise the app, otherwise the player's name. */
function nowPlaying(stateObj: HassEntity): string {
  const { media_title, app_name, friendly_name } = stateObj.attributes;
  return media_title || app_name || friendly_name || stateObj.entity_id;
}

function mediaChip(states: HassEntity[]): MediaChip | undefined {
  const players = withoutGroups(ofDomain(states, "media_player"));
  if (!players.length) return undefined;
  const playing = players.filter((stateObj) => stateObj.state === "playing");
  return {
    id: "media",
    count: playing.length,
    ...(playing.length === 1 ? { nowPlaying: nowPlaying(playing[0]) } : {}),
    reports: playing.length > 0,
    entities: playing.map(toChipEntity),
  };
}

/** States of a weather entity that tell nothing about the weather. */
const NO_WEATHER_STATES = ["unavailable", "unknown"];

/**
 * The weather entity the chip shows: of several, the first by entity id that
 * reports the weather, otherwise the first by entity id. It always shows.
 */
function weatherChip(states: HassEntity[]): WeatherChip | undefined {
  const entities = ofDomain(states, "weather").sort((a, b) => a.entity_id.localeCompare(b.entity_id));
  const stateObj = entities.find((candidate) => !NO_WEATHER_STATES.includes(candidate.state)) ?? entities[0];
  if (!stateObj) return undefined;
  const value = NO_WEATHER_STATES.includes(stateObj.state) ? undefined : temperatureOf(stateObj, "temperature");
  return {
    id: "weather",
    entity: stateObj.entity_id,
    condition: stateObj.state,
    ...(value !== undefined ? { temperature: { value, unit: stateObj.attributes.temperature_unit ?? "" } } : {}),
    reports: true,
    entities: [toChipEntity(stateObj)],
  };
}

/** `CHIP_ORDER` in the stored order: the ids it names first, then the rest. Unknown ids are skipped. */
export function chipOrder(stored: readonly string[] = []): ChipId[] {
  const named = stored.filter((id): id is ChipId => (CHIP_ORDER as readonly string[]).includes(id));
  return [...new Set([...named, ...CHIP_ORDER])];
}

/**
 * Derives the Status-Chips of the whole house (spec section 7).
 *
 * - Licht: lights that are on.
 * - Offen: binary sensors of the classes door, window, opening and
 *   garage_door that are on.
 * - Klima: climate entities that are heating, otherwise the span of the
 *   room temperatures.
 * - Rollos: open covers of all those that get a Rollo card.
 * - Schloss: locks that are not locked.
 * - Medien: media players that are playing, and what plays if it is one.
 * - Wetter: the current temperature and condition of a weather entity.
 *
 * A chip exists only if there are matching entities. A group helper is not
 * counted when its members are. `stored` holds the user's order and hidden
 * chips.
 */
export function deriveChips(registries: Registries, stored: { order?: string[]; hidden?: string[] } = {}): StatusChips {
  const states = countedStates(registries);
  const chips: Record<ChipId, StatusChip | undefined> = {
    lights: lightsChip(states),
    openings: openingsChip(states),
    climate: climateChip(registries, states),
    covers: coversChip(states),
    locks: locksChip(states),
    media: mediaChip(states),
    weather: weatherChip(states),
  };
  const order = chipOrder(stored.order);
  const existing = order.map((id) => chips[id]).filter((chip): chip is StatusChip => !!chip);
  const hidden = new Set(stored.hidden ?? []);
  return {
    shown: existing.filter((chip) => !hidden.has(chip.id)),
    hidden: existing.filter((chip) => hidden.has(chip.id)),
    order,
  };
}

/** A temperature span such as „19,5–22 °C“; one value alone when both ends match. */
export function formatTemperatureRange(
  { min, max, unit }: { min: number; max: number; unit: string },
  language?: string,
): string {
  const format = new Intl.NumberFormat(language, { maximumFractionDigits: 1 });
  const span =
    format.format(min) === format.format(max) ? format.format(min) : `${format.format(min)}–${format.format(max)}`;
  return unit ? `${span} ${unit}` : span;
}

/** Domains whose states the chips read; a change to any other entity leaves them as they are. */
export const CHIP_DOMAINS = ["light", "binary_sensor", "climate", "cover", "lock", "media_player", "sensor", "weather"];
