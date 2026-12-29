import type { HassEntity } from "home-assistant-js-websocket";
import type { EntityRegistryDisplayEntry, FloorRegistryEntry } from "../../ha/types";
import type { Registries } from "../derive-room-view";

/**
 * A house modelled on the real installation, without its entity ids, device
 * names or addresses (the repo is public).
 */

type EntitySpec = Omit<EntityRegistryDisplayEntry, "entity_id"> & {
  state?: string;
  attributes?: Record<string, unknown>;
  /** The entity is in the registry but HA has no state for it. */
  noState?: boolean;
};

function state(entity_id: string, value: string, attributes: Record<string, unknown>): HassEntity {
  return {
    entity_id,
    state: value,
    attributes,
    last_changed: "2026-12-27T08:00:00+00:00",
    last_updated: "2026-12-27T08:00:00+00:00",
    context: { id: "ctx", parent_id: null, user_id: null },
  };
}

const areas: Registries["areas"] = {
  living_room: {
    area_id: "living_room",
    name: "Wohnzimmer",
    icon: "mdi:sofa",
    floor_id: "ground_floor",
    temperature_entity_id: "sensor.living_room_climate_temperature",
    humidity_entity_id: "sensor.living_room_climate_humidity",
  },
  office: { area_id: "office", name: "Büro", icon: "mdi:desk", floor_id: "ground_floor" },
  kitchen: { area_id: "kitchen", name: "Küche & Esszimmer", floor_id: "ground_floor" },
  bathroom: { area_id: "bathroom", name: "Bad", floor_id: "first_floor" },
  child_1: { area_id: "child_1", name: "Kind 1", floor_id: "first_floor" },
  basement: { area_id: "basement", name: "Keller", floor_id: "basement" },
  outside: { area_id: "outside", name: "Außen", icon: "mdi:tree", floor_id: null },
};

/** In HA's order, top floor first: neither by level nor by name. */
export const floors: Record<string, FloorRegistryEntry> = {
  first_floor: { floor_id: "first_floor", name: "Obergeschoss", level: 1, icon: null },
  ground_floor: { floor_id: "ground_floor", name: "Erdgeschoss", level: 0, icon: null },
  basement: { floor_id: "basement", name: "Keller", level: -1, icon: null },
};

const devices: Registries["devices"] = {
  dev_living_ceiling: { area_id: "living_room" },
  dev_living_shutter_1: { area_id: "living_room" },
  dev_living_shutter_2: { area_id: "living_room" },
  dev_living_climate: { area_id: "living_room" },
  dev_office_actuator: { area_id: "office" },
  dev_kitchen_actuator: { area_id: "kitchen" },
  dev_bath_fan: { area_id: "bathroom" },
  dev_child_shade: { area_id: "child_1" },
  dev_garage_door: { area_id: "outside" },
  dev_unassigned: { area_id: null },
};

const entities: Record<string, EntitySpec> = {
  // Wohnzimmer: two dimmers on one device, a floor lamp in a group, scenes, shutters,
  // a TV that plays and a speaker that is unavailable.
  "light.living_room_ceiling": {
    device_id: "dev_living_ceiling",
    state: "on",
    attributes: { friendly_name: "Decke", brightness: 180 },
  },
  "light.living_room_spots": {
    device_id: "dev_living_ceiling",
    state: "off",
    attributes: { friendly_name: "Spots" },
  },
  "light.living_room_floor_lamp": {
    // Its device sits elsewhere; the entity's own area wins.
    device_id: "dev_office_actuator",
    area_id: "living_room",
    state: "off",
    attributes: { friendly_name: "Stehlampe" },
  },
  "light.living_room_all": {
    area_id: "living_room",
    platform: "group",
    state: "on",
    attributes: {
      friendly_name: "Alle Lichter Wohnzimmer",
      entity_id: ["light.living_room_ceiling", "light.living_room_spots", "light.living_room_floor_lamp"],
    },
  },
  "switch.living_room_christmas_tree": {
    area_id: "living_room",
    state: "unavailable",
    attributes: { friendly_name: "Weihnachtsbaum", device_class: "outlet" },
  },
  "scene.living_room_movie_night": {
    area_id: "living_room",
    state: "2026-12-26T20:15:00+00:00",
    attributes: { friendly_name: "Fernsehabend" },
  },
  "scene.living_room_cleaning": {
    area_id: "living_room",
    state: "unknown",
    attributes: { friendly_name: "Aufräumen" },
  },
  "cover.living_room_shutter_1": {
    device_id: "dev_living_shutter_1",
    state: "open",
    attributes: { friendly_name: "Rollo Terrasse", device_class: "shutter", current_position: 100 },
  },
  "cover.living_room_shutter_2": {
    device_id: "dev_living_shutter_2",
    state: "closed",
    attributes: { friendly_name: "Rollo Fenster", device_class: "shutter", current_position: 0 },
  },
  "media_player.living_room_tv": {
    area_id: "living_room",
    state: "playing",
    attributes: {
      friendly_name: "Fernseher",
      device_class: "tv",
      media_title: "Tagesschau",
      volume_level: 0.3,
      source: "TV",
      source_list: ["TV", "HDMI 1"],
      // Pause, volume, previous, next, on, off, source and play.
      supported_features: 18869,
    },
  },
  "media_player.living_room_speaker": {
    area_id: "living_room",
    state: "unavailable",
    attributes: { friendly_name: "Lautsprecher" },
  },
  "sensor.living_room_climate_temperature": {
    device_id: "dev_living_climate",
    state: "21.4",
    attributes: { friendly_name: "Temperatur", unit_of_measurement: "°C", device_class: "temperature" },
  },
  "sensor.living_room_climate_humidity": {
    device_id: "dev_living_climate",
    state: "47",
    attributes: { friendly_name: "Luftfeuchte", unit_of_measurement: "%", device_class: "humidity" },
  },
  "sensor.living_room_climate_battery": {
    device_id: "dev_living_climate",
    entity_category: "diagnostic",
    state: "88",
    attributes: { friendly_name: "Batterie" },
  },

  // Büro: a two-channel actuator with a config switch and a hidden channel.
  "light.office_desk": {
    device_id: "dev_office_actuator",
    state: "off",
    attributes: { friendly_name: "Schreibtisch" },
  },
  "switch.office_actuator_child_lock": {
    device_id: "dev_office_actuator",
    entity_category: "config",
    state: "off",
    attributes: { friendly_name: "Kindersicherung" },
  },
  "switch.office_actuator_channel_2": {
    device_id: "dev_office_actuator",
    hidden: true,
    state: "off",
    attributes: { friendly_name: "Kanal 2" },
  },
  "input_boolean.office_presence": {
    area_id: "office",
    state: "on",
    attributes: { friendly_name: "Anwesenheit Büro" },
  },

  // Küche & Esszimmer: a group whose members are hidden in HA, so the group shows.
  "light.kitchen_island_1": {
    device_id: "dev_kitchen_actuator",
    hidden: true,
    state: "on",
    attributes: { friendly_name: "Insel 1" },
  },
  "light.kitchen_island_2": {
    device_id: "dev_kitchen_actuator",
    hidden: true,
    state: "on",
    attributes: { friendly_name: "Insel 2" },
  },
  "light.kitchen_island": {
    area_id: "kitchen",
    platform: "group",
    state: "on",
    attributes: { friendly_name: "Kochinsel", entity_id: ["light.kitchen_island_1", "light.kitchen_island_2"] },
  },
  "light.kitchen_dining_table": {
    area_id: "kitchen",
    state: "off",
    attributes: { friendly_name: "esstisch" },
  },

  // Bad: a fan and a light that HA has not loaded yet.
  "fan.bathroom_fan": {
    device_id: "dev_bath_fan",
    state: "off",
    attributes: { friendly_name: "Lüfter" },
  },
  "light.bathroom_mirror": {
    area_id: "bathroom",
    name: "Spiegel",
    noState: true,
  },

  // Kind 1: a roller shade and a window cover.
  "cover.child_1_shade": {
    device_id: "dev_child_shade",
    state: "open",
    attributes: { friendly_name: "Rollo", device_class: "shade" },
  },
  "cover.child_1_window": {
    area_id: "child_1",
    state: "closed",
    attributes: { friendly_name: "Dachfenster", device_class: "window" },
  },
  "light.child_1_lights_10": {
    area_id: "child_1",
    state: "off",
    attributes: { friendly_name: "Licht 10" },
  },
  "light.child_1_lights_2": {
    area_id: "child_1",
    state: "off",
    attributes: { friendly_name: "Licht 2" },
  },

  // Keller: only sensors, so no section at all.
  "sensor.basement_humidity": {
    area_id: "basement",
    state: "61",
    attributes: { friendly_name: "Luftfeuchte Keller", unit_of_measurement: "%" },
  },

  // Thermostats: one in the Bad that is heating, one in the Büro that is off.
  "climate.bathroom_radiator": {
    area_id: "bathroom",
    state: "heat",
    attributes: {
      friendly_name: "Heizkörper",
      hvac_modes: ["off", "heat"],
      hvac_action: "heating",
      current_temperature: 20.5,
      temperature: 22,
      min_temp: 7,
      max_temp: 30,
      target_temp_step: 0.5,
      // ClimateEntityFeature.TARGET_TEMPERATURE
      supported_features: 1,
    },
  },
  "climate.office_thermostat": {
    area_id: "office",
    state: "off",
    attributes: {
      friendly_name: "Thermostat",
      hvac_modes: ["off", "heat"],
      hvac_action: "off",
      current_temperature: 19,
      temperature: 21,
      min_temp: 7,
      max_temp: 30,
      supported_features: 1,
    },
  },

  // Außen: a garage door, an awning and two locks, one of them unlocked.
  "cover.garage_door": {
    device_id: "dev_garage_door",
    state: "closed",
    attributes: { friendly_name: "Garagentor", device_class: "garage" },
  },
  "cover.terrace_awning": {
    area_id: "outside",
    state: "closed",
    attributes: { friendly_name: "Markise", device_class: "awning" },
  },
  "lock.front_door": {
    area_id: "outside",
    state: "locked",
    // LockEntityFeature.OPEN: the lock has a door opener.
    attributes: { friendly_name: "Haustür", supported_features: 1 },
  },
  "lock.garage_side_door": {
    device_id: "dev_garage_door",
    state: "unlocked",
    attributes: { friendly_name: "Nebentür Garage", supported_features: 0 },
  },
  // A weather service set in the Raum, which still gets no card there.
  "weather.home": {
    area_id: "outside",
    state: "cloudy",
    attributes: {
      friendly_name: "Zuhause",
      temperature: 3.2,
      temperature_unit: "°C",
      humidity: 86,
      wind_speed: 14.4,
      wind_speed_unit: "km/h",
      wind_bearing: 225,
      // Daily and hourly forecasts.
      supported_features: 3,
    },
  },

  // Without a Raum.
  "light.unassigned_lamp": {
    device_id: "dev_unassigned",
    state: "off",
    attributes: { friendly_name: "Leselampe" },
  },
  "switch.no_device": {
    state: "on",
    attributes: { friendly_name: "Schalter ohne Raum" },
  },
};

export function house(): Registries {
  const entityEntries: Registries["entities"] = {};
  const states = new Map<string, HassEntity>();
  for (const [entity_id, spec] of Object.entries(entities)) {
    const { state: value, attributes, noState, ...entry } = spec;
    entityEntries[entity_id] = { entity_id, ...entry };
    if (!noState) states.set(entity_id, state(entity_id, value ?? "off", attributes ?? {}));
  }
  return { areas, devices, entities: entityEntries, states };
}
