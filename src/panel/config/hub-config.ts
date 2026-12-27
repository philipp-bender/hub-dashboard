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
