import { describe, expect, it } from "vitest";
import type { HassEntity } from "home-assistant-js-websocket";
import type { EntityRegistryDisplayEntry } from "../ha/types";
import type { Registries } from "../room-view/derive-room-view";
import { house } from "../room-view/fixtures/house";
import { chipOrder, deriveChips, formatTemperatureRange, StatusChip } from "./derive-chips";

type Extra = {
  state: string;
  attributes?: Record<string, unknown>;
  /** Registry entry; left out for an entity HA has a state for but no registry entry. */
  entry?: Omit<EntityRegistryDisplayEntry, "entity_id">;
};

/** The house with further entities. */
function houseWith(extra: Record<string, Extra>, change?: (registries: Registries) => void): Registries {
  const registries = house();
  const states = new Map(registries.states);
  for (const [entity_id, { state, attributes = {}, entry }] of Object.entries(extra)) {
    states.set(entity_id, {
      entity_id,
      state,
      attributes,
      last_changed: "2026-12-27T08:00:00+00:00",
      last_updated: "2026-12-27T08:00:00+00:00",
      context: { id: "ctx", parent_id: null, user_id: null },
    } as HassEntity);
    if (entry) registries.entities[entity_id] = { entity_id, ...entry };
  }
  // The fixture shares its areas between calls, so a test changes a copy.
  const result = { ...registries, areas: { ...registries.areas }, states };
  change?.(result);
  return result;
}

/** The house with further entities, but without its own thermostats, so a test sets them. */
function thermostatHouseWith(extra: Record<string, Extra>, change?: (registries: Registries) => void): Registries {
  return houseWith(extra, (registries) => {
    for (const entityId of ["climate.bathroom_radiator", "climate.office_thermostat"]) {
      (registries.states as Map<string, HassEntity>).delete(entityId);
      delete registries.entities[entityId];
    }
    change?.(registries);
  });
}

function chip<T extends StatusChip["id"]>(registries: Registries, id: T) {
  const chips = deriveChips(registries);
  return [...chips.shown, ...chips.hidden].find((candidate) => candidate.id === id) as
    | Extract<StatusChip, { id: T }>
    | undefined;
}

describe("deriveChips", () => {
  it("derives the chips of the whole house in the default order", () => {
    const chips = deriveChips(house());
    expect(chips.shown.map((c) => c.id)).toEqual(["lights", "climate", "covers", "locks", "media", "weather"]);
    expect(chips.hidden).toEqual([]);
    expect(chips.order).toEqual(["lights", "openings", "climate", "covers", "locks", "media", "weather"]);
  });

  describe("Licht", () => {
    it("counts the lights that are on, each group once", () => {
      // The Wohnzimmer group is left out for its members; the kitchen group counts,
      // because its members are hidden in HA.
      expect(chip(house(), "lights")).toEqual({
        id: "lights",
        count: 2,
        reports: true,
        entities: [{ entity: "light.living_room_ceiling" }, { entity: "light.kitchen_island" }],
      });
    });

    it("leaves out config and diagnostic entities, but counts entities without a registry entry", () => {
      const lights = chip(
        houseWith({
          "light.status_led": { state: "on", entry: { entity_category: "config" } },
          "light.yaml_lamp": { state: "on" },
        }),
        "lights",
      );
      expect(lights?.entities.map((e) => e.entity)).toEqual([
        "light.living_room_ceiling",
        "light.kitchen_island",
        "light.yaml_lamp",
      ]);
    });

    it("has nothing to report when every light is off, and exists only with lights", () => {
      const off = houseWith({}, (registries) => {
        for (const [id, stateObj] of registries.states) {
          if (id.startsWith("light."))
            (registries.states as Map<string, HassEntity>).set(id, { ...stateObj, state: "off" });
        }
      });
      expect(chip(off, "lights")).toMatchObject({ count: 0, reports: false, entities: [] });

      const none = houseWith({}, (registries) => {
        for (const id of [...registries.states.keys()]) {
          if (id.startsWith("light.")) (registries.states as Map<string, HassEntity>).delete(id);
        }
      });
      expect(chip(none, "lights")).toBeUndefined();
    });

    it("counts what the dashboard hides", () => {
      const chips = deriveChips(house(), { hidden: [] });
      expect(chips.shown.find((c) => c.id === "lights")).toMatchObject({ count: 2 });
    });
  });

  describe("Offen", () => {
    it("counts open windows and doors of the four device classes", () => {
      const openings = chip(
        houseWith({
          "binary_sensor.front_door": { state: "on", attributes: { device_class: "door" } },
          "binary_sensor.bath_window": { state: "off", attributes: { device_class: "window" } },
          "binary_sensor.skylight": { state: "on", attributes: { device_class: "opening" } },
          "binary_sensor.garage": { state: "on", attributes: { device_class: "garage_door" } },
          "binary_sensor.hallway_motion": { state: "on", attributes: { device_class: "motion" } },
          "binary_sensor.hidden_door": {
            state: "on",
            attributes: { device_class: "door" },
            entry: { hidden: true },
          },
        }),
        "openings",
      );
      expect(openings).toEqual({
        id: "openings",
        count: 3,
        reports: true,
        entities: [
          { entity: "binary_sensor.front_door" },
          { entity: "binary_sensor.skylight" },
          { entity: "binary_sensor.garage" },
        ],
      });
    });

    it("exists without anything open, with nothing to report", () => {
      const openings = chip(
        houseWith({ "binary_sensor.front_door": { state: "off", attributes: { device_class: "door" } } }),
        "openings",
      );
      expect(openings).toMatchObject({ count: 0, reports: false });
    });

    it("does not exist without windows or doors", () => {
      expect(chip(house(), "openings")).toBeUndefined();
    });
  });

  describe("Klima", () => {
    it("counts the climate entities that are heating", () => {
      const climate = chip(
        thermostatHouseWith({
          "climate.living_room": { state: "heat", attributes: { hvac_action: "heating", current_temperature: 20 } },
          "climate.office": { state: "heat", attributes: { hvac_action: "idle", current_temperature: 22 } },
          "climate.bathroom": { state: "heat", attributes: { hvac_action: "heating" } },
        }),
        "climate",
      );
      expect(climate).toMatchObject({
        heating: 2,
        reports: true,
        entities: [{ entity: "climate.living_room" }, { entity: "climate.bathroom" }],
      });
    });

    it("shows the span of the room temperatures from the area settings, while nothing heats", () => {
      const registries = thermostatHouseWith(
        {
          "sensor.office_temperature": { state: "19.5", attributes: { unit_of_measurement: "°C" } },
          "sensor.bath_temperature": { state: "unavailable", attributes: { unit_of_measurement: "°C" } },
          "climate.office": { state: "heat", attributes: { hvac_action: "idle", current_temperature: 30 } },
        },
        (r) => {
          r.areas.office = { ...r.areas.office, temperature_entity_id: "sensor.office_temperature" };
          r.areas.bathroom = { ...r.areas.bathroom, temperature_entity_id: "sensor.bath_temperature" };
        },
      );
      expect(chip(registries, "climate")).toEqual({
        id: "climate",
        heating: 0,
        temperatures: { min: 19.5, max: 21.4, unit: "°C" },
        reports: true,
        entities: [
          { entity: "sensor.living_room_climate_temperature", label: "Wohnzimmer" },
          { entity: "sensor.office_temperature", label: "Büro" },
        ],
      });
    });

    it("falls back to the temperatures of the climate entities", () => {
      const registries = thermostatHouseWith(
        {
          "climate.office": { state: "heat", attributes: { hvac_action: "idle", current_temperature: 22 } },
          "climate.bathroom": { state: "off", attributes: { current_temperature: 18.5 } },
        },
        (r) => {
          r.areas.living_room = { ...r.areas.living_room, temperature_entity_id: null };
        },
      );
      expect(chip(registries, "climate")?.temperatures).toEqual({ min: 18.5, max: 22, unit: "" });
    });

    it("is always there with climate entities or room temperatures, even with nothing to say", () => {
      const registries = thermostatHouseWith({}, (r) => {
        r.areas.living_room = { ...r.areas.living_room, temperature_entity_id: null };
      });
      expect(chip(registries, "climate")).toBeUndefined();
      expect(
        chip(
          thermostatHouseWith({ "climate.office": { state: "off" } }, (r) => {
            r.areas.living_room = { ...r.areas.living_room, temperature_entity_id: null };
          }),
          "climate",
        ),
      ).toEqual({ id: "climate", heating: 0, reports: true, entities: [] });
    });
  });

  describe("Rollos", () => {
    it("counts the open covers of all that get a Rollo card", () => {
      // Window and garage door covers get no Rollo card; the awning does.
      expect(chip(house(), "covers")).toEqual({
        id: "covers",
        open: 2,
        total: 4,
        reports: true,
        entities: [{ entity: "cover.living_room_shutter_1" }, { entity: "cover.child_1_shade" }],
      });
    });

    it("has nothing to report when all are closed", () => {
      const registries = houseWith({
        "cover.living_room_shutter_1": { state: "closed", attributes: { device_class: "shutter" } },
        "cover.child_1_shade": { state: "closed", attributes: { device_class: "shade" } },
      });
      expect(chip(registries, "covers")).toMatchObject({ open: 0, total: 4, reports: false });
    });
  });

  describe("Schloss", () => {
    it("counts the locks that are not locked", () => {
      expect(chip(house(), "locks")).toEqual({
        id: "locks",
        count: 1,
        reports: true,
        entities: [{ entity: "lock.garage_side_door" }],
      });
    });

    it("counts jammed and opening locks, but not locking, unknown or unavailable ones", () => {
      const registries = houseWith({
        "lock.jammed": { state: "jammed" },
        "lock.opening": { state: "opening" },
        "lock.locking": { state: "locking" },
        "lock.unknown": { state: "unknown" },
        "lock.unavailable": { state: "unavailable" },
      });
      expect(chip(registries, "locks")?.entities.map((e) => e.entity)).toEqual([
        "lock.garage_side_door",
        "lock.jammed",
        "lock.opening",
      ]);
    });

    it("has nothing to report when all are locked, and exists only with locks", () => {
      const locked = houseWith({ "lock.garage_side_door": { state: "locked" } });
      expect(chip(locked, "locks")).toMatchObject({ count: 0, reports: false, entities: [] });

      const none = houseWith({}, (registries) => {
        const states = registries.states as Map<string, HassEntity>;
        for (const id of [...states.keys()]) if (id.startsWith("lock.")) states.delete(id);
      });
      expect(chip(none, "locks")).toBeUndefined();
    });
  });

  describe("Medien", () => {
    it("names what the only playing player plays", () => {
      expect(chip(house(), "media")).toEqual({
        id: "media",
        count: 1,
        nowPlaying: "Tagesschau",
        reports: true,
        entities: [{ entity: "media_player.living_room_tv" }],
      });
    });

    it("falls back to the app and then the name of the player", () => {
      const app = houseWith({}, (registries) => {
        const states = registries.states as Map<string, HassEntity>;
        const tv = states.get("media_player.living_room_tv")!;
        states.set(tv.entity_id, { ...tv, attributes: { friendly_name: "Fernseher", app_name: "Netflix" } });
      });
      expect(chip(app, "media")?.nowPlaying).toBe("Netflix");

      const named = houseWith({}, (registries) => {
        const states = registries.states as Map<string, HassEntity>;
        const tv = states.get("media_player.living_room_tv")!;
        states.set(tv.entity_id, { ...tv, attributes: { friendly_name: "Fernseher" } });
      });
      expect(chip(named, "media")?.nowPlaying).toBe("Fernseher");
    });

    it("counts several playing players without naming what they play, and not paused ones", () => {
      const registries = houseWith({
        "media_player.radio": { state: "playing", attributes: { media_title: "Nachrichten" } },
        "media_player.paused": { state: "paused", attributes: { media_title: "Hörbuch" } },
      });
      const media = chip(registries, "media");
      expect(media).toMatchObject({ count: 2, reports: true });
      expect(media?.nowPlaying).toBeUndefined();
      expect(media?.entities.map((e) => e.entity)).toEqual(["media_player.living_room_tv", "media_player.radio"]);
    });

    it("has nothing to report while nothing plays, and exists only with media players", () => {
      const paused = houseWith({}, (registries) => {
        const states = registries.states as Map<string, HassEntity>;
        const tv = states.get("media_player.living_room_tv")!;
        states.set(tv.entity_id, { ...tv, state: "paused" });
      });
      expect(chip(paused, "media")).toMatchObject({ count: 0, reports: false, entities: [] });

      const none = houseWith({}, (registries) => {
        const states = registries.states as Map<string, HassEntity>;
        for (const id of [...states.keys()]) if (id.startsWith("media_player.")) states.delete(id);
      });
      expect(chip(none, "media")).toBeUndefined();
    });
  });

  describe("Wetter", () => {
    it("shows the current temperature and condition of the weather entity", () => {
      expect(chip(house(), "weather")).toEqual({
        id: "weather",
        entity: "weather.home",
        condition: "cloudy",
        temperature: { value: 3.2, unit: "°C" },
        reports: true,
        entities: [{ entity: "weather.home" }],
      });
    });

    it("takes the first weather entity that reports the weather", () => {
      const registries = houseWith({
        "weather.a_offline": { state: "unavailable", attributes: { temperature: 5 } },
        "weather.b_forecast": { state: "sunny", attributes: { temperature: 7, temperature_unit: "°C" } },
      });
      expect(chip(registries, "weather")).toMatchObject({ entity: "weather.b_forecast", condition: "sunny" });
    });

    it("still shows while the entity is unavailable, without a temperature", () => {
      const registries = houseWith({}, (result) => {
        const states = result.states as Map<string, HassEntity>;
        const home = states.get("weather.home")!;
        states.set(home.entity_id, { ...home, state: "unavailable" });
      });
      const weather = chip(registries, "weather");
      expect(weather).toMatchObject({ condition: "unavailable", reports: true });
      expect(weather?.temperature).toBeUndefined();
    });

    it("exists only with a weather entity", () => {
      const none = houseWith({}, (registries) => (registries.states as Map<string, HassEntity>).delete("weather.home"));
      expect(chip(none, "weather")).toBeUndefined();
    });
  });

  it("follows the stored order and moves hidden chips aside", () => {
    const chips = deriveChips(house(), { order: ["covers", "lights"], hidden: ["climate"] });
    expect(chips.order).toEqual(["covers", "lights", "openings", "climate", "locks", "media", "weather"]);
    expect(chips.shown.map((c) => c.id)).toEqual(["covers", "lights", "locks", "media", "weather"]);
    expect(chips.hidden.map((c) => c.id)).toEqual(["climate"]);
  });
});

describe("chipOrder", () => {
  it("puts the stored ids first and skips unknown ones", () => {
    expect(chipOrder(["climate", "energy", "climate"])).toEqual([
      "climate",
      "lights",
      "openings",
      "covers",
      "locks",
      "media",
      "weather",
    ]);
  });
});

describe("formatTemperatureRange", () => {
  it("formats the span in the user's language", () => {
    expect(formatTemperatureRange({ min: 19.5, max: 22, unit: "°C" }, "de")).toBe("19,5–22 °C");
    expect(formatTemperatureRange({ min: 21.44, max: 21.4, unit: "°C" }, "en")).toBe("21.4 °C");
    expect(formatTemperatureRange({ min: 18, max: 20, unit: "" }, "en")).toBe("18–20");
  });
});
