import { describe, expect, it } from "vitest";
import { affectsRoomView, deriveRoomView, displayName, entityAreaId, RoomView } from "./derive-room-view";
import { house } from "./fixtures/house";

function cards(view: RoomView | undefined) {
  return Object.fromEntries(view?.sections.map((s) => [s.id, s.cards.map((c) => c.entity)]) ?? []);
}

describe("deriveRoomView", () => {
  it("builds the Raumansicht of a Raum from the registries", () => {
    expect(deriveRoomView(house(), "living_room", "de")).toEqual({
      areaId: "living_room",
      name: "Wohnzimmer",
      icon: "mdi:sofa",
      temperatureEntity: "sensor.living_room_climate_temperature",
      humidityEntity: "sensor.living_room_climate_humidity",
      sections: [
        {
          id: "scenes",
          cards: [
            { entity: "scene.living_room_cleaning", card: "scene" },
            { entity: "scene.living_room_movie_night", card: "scene" },
          ],
          order: ["scene.living_room_cleaning", "scene.living_room_movie_night"],
        },
        {
          id: "lights",
          cards: [
            { entity: "light.living_room_ceiling", card: "light" },
            { entity: "light.living_room_spots", card: "light" },
            { entity: "light.living_room_floor_lamp", card: "light" },
            { entity: "switch.living_room_christmas_tree", card: "switch" },
          ],
          order: [
            "light.living_room_ceiling",
            "light.living_room_spots",
            "light.living_room_floor_lamp",
            "switch.living_room_christmas_tree",
          ],
        },
        {
          id: "covers",
          cards: [
            { entity: "cover.living_room_shutter_2", card: "cover" },
            { entity: "cover.living_room_shutter_1", card: "cover" },
          ],
          order: ["cover.living_room_shutter_2", "cover.living_room_shutter_1"],
        },
        {
          id: "media",
          cards: [{ entity: "media_player.living_room_tv", card: "media" }],
          order: ["media_player.living_room_tv"],
        },
      ],
      sectionOrder: ["scenes", "lights", "covers", "climate", "media", "locks"],
      hiddenSections: [],
      hidden: [],
    });
  });

  it("puts the scenes of a Raum into the section Szenen, first by default", () => {
    const view = deriveRoomView(house(), "living_room", "de");
    expect(view?.sections[0]).toEqual({
      id: "scenes",
      cards: [
        { entity: "scene.living_room_cleaning", card: "scene" },
        { entity: "scene.living_room_movie_night", card: "scene" },
      ],
      order: ["scene.living_room_cleaning", "scene.living_room_movie_night"],
    });
  });

  it("moves cards the user hid out of their section", () => {
    const view = deriveRoomView(house(), "living_room", "de", {
      hidden: ["switch.living_room_christmas_tree", "light.living_room_ceiling"],
    });
    expect(cards(view).lights).toEqual(["light.living_room_spots", "light.living_room_floor_lamp"]);
    expect(view?.hidden).toEqual([
      { entity: "light.living_room_ceiling", card: "light" },
      { entity: "switch.living_room_christmas_tree", card: "switch" },
    ]);
  });

  it("leaves out a section whose cards are all hidden", () => {
    const view = deriveRoomView(house(), "living_room", "de", {
      hidden: ["cover.living_room_shutter_1", "cover.living_room_shutter_2"],
    });
    expect(view?.sections.map((section) => section.id)).toEqual(["scenes", "lights", "media"]);
    expect(view?.hidden.map((card) => card.entity)).toEqual([
      "cover.living_room_shutter_2",
      "cover.living_room_shutter_1",
    ]);
  });

  it("ignores hidden entries for entities that are not in the Raum", () => {
    const view = deriveRoomView(house(), "kitchen", "de", { hidden: ["light.living_room_spots"] });
    expect(view?.hidden).toEqual([]);
    expect(cards(view)).toEqual({ lights: ["light.kitchen_dining_table", "light.kitchen_island"] });
  });

  it("keeps the order of a section the user sorted by hand", () => {
    const view = deriveRoomView(house(), "living_room", "de", {
      order: {
        lights: [
          "switch.living_room_christmas_tree",
          "light.living_room_floor_lamp",
          "light.living_room_spots",
          "light.living_room_ceiling",
        ],
      },
    });
    expect(cards(view)).toEqual({
      scenes: ["scene.living_room_cleaning", "scene.living_room_movie_night"],
      lights: [
        "switch.living_room_christmas_tree",
        "light.living_room_floor_lamp",
        "light.living_room_spots",
        "light.living_room_ceiling",
      ],
      covers: ["cover.living_room_shutter_2", "cover.living_room_shutter_1"],
      media: ["media_player.living_room_tv"],
    });
  });

  it("puts new devices at the end of a section sorted by hand, by name among themselves", () => {
    const view = deriveRoomView(house(), "living_room", "de", {
      order: { lights: ["light.living_room_spots", "light.living_room_ceiling"] },
    });
    expect(cards(view).lights).toEqual([
      "light.living_room_spots",
      "light.living_room_ceiling",
      "light.living_room_floor_lamp",
      "switch.living_room_christmas_tree",
    ]);
  });

  it("sorts new devices in by name while a section is not sorted by hand", () => {
    const view = deriveRoomView(house(), "living_room", "de", {
      order: { covers: ["cover.living_room_shutter_1", "cover.living_room_shutter_2"] },
    });
    expect(cards(view).lights).toEqual([
      "light.living_room_ceiling",
      "light.living_room_spots",
      "light.living_room_floor_lamp",
      "switch.living_room_christmas_tree",
    ]);
  });

  it("skips stored entries of entities that are not in the Raum", () => {
    const view = deriveRoomView(house(), "kitchen", "de", {
      order: { lights: ["light.living_room_spots", "light.kitchen_island", "light.gone"] },
    });
    expect(cards(view).lights).toEqual(["light.kitchen_island", "light.kitchen_dining_table"]);
  });

  it("keeps the place of hidden cards in the order of their section", () => {
    const view = deriveRoomView(house(), "living_room", "de", {
      order: { covers: ["cover.living_room_shutter_1", "cover.living_room_shutter_2"] },
      hidden: ["cover.living_room_shutter_1"],
    });
    const covers = view?.sections.find((section) => section.id === "covers");
    expect(covers?.cards.map((card) => card.entity)).toEqual(["cover.living_room_shutter_2"]);
    expect(covers?.order).toEqual(["cover.living_room_shutter_1", "cover.living_room_shutter_2"]);
  });

  it("orders sections as the user sorted them", () => {
    const view = deriveRoomView(house(), "living_room", "de", { section_order: ["covers", "lights", "scenes"] });
    expect(view?.sections.map((section) => section.id)).toEqual(["covers", "lights", "scenes", "media"]);
    expect(view?.sectionOrder).toEqual(["covers", "lights", "scenes", "climate", "media", "locks"]);
  });

  it("puts sections the stored order does not name after the named ones", () => {
    const view = deriveRoomView(house(), "living_room", "de", { section_order: ["covers"] });
    expect(view?.sectionOrder).toEqual(["covers", "scenes", "lights", "climate", "media", "locks"]);
  });

  it("moves hidden sections out of the Raumansicht, with their hidden cards", () => {
    const view = deriveRoomView(house(), "living_room", "de", {
      hidden_sections: ["lights", "scenes"],
      hidden: ["light.living_room_spots", "cover.living_room_shutter_1"],
    });
    expect(view?.sections.map((section) => section.id)).toEqual(["covers", "media"]);
    expect(view?.hiddenSections).toEqual(["scenes", "lights"]);
    expect(view?.hidden.map((card) => card.entity)).toEqual(["cover.living_room_shutter_1"]);
  });

  it("leaves hidden sections without cards out of the hidden ones", () => {
    const view = deriveRoomView(house(), "kitchen", "de", { hidden_sections: ["scenes", "covers"] });
    expect(view?.sections.map((section) => section.id)).toEqual(["lights"]);
    expect(view?.hiddenSections).toEqual([]);
  });

  it("gives cards the size, name and icon stored for their placement", () => {
    const view = deriveRoomView(house(), "living_room", "de", {
      placements: {
        "light.living_room_spots": { size: "2x2", name: "Strahler", icon: "mdi:spotlight" },
        "cover.living_room_shutter_1": { size: "2x1", name: null },
      },
    });
    const all = view?.sections.flatMap((section) => section.cards);
    expect(all?.find((card) => card.entity === "light.living_room_spots")).toEqual({
      entity: "light.living_room_spots",
      card: "light",
      size: "2x2",
      name: "Strahler",
      icon: "mdi:spotlight",
    });
    expect(all?.find((card) => card.entity === "cover.living_room_shutter_1")).toEqual({
      entity: "cover.living_room_shutter_1",
      card: "cover",
      size: "2x1",
    });
  });

  it("applies placements of another Raumansicht nowhere else", () => {
    const view = deriveRoomView(house(), "kitchen", "de", {
      placements: { "light.living_room_spots": { size: "2x2" } },
    });
    expect(view?.sections.flatMap((section) => section.cards).some((card) => card.size)).toBe(false);
  });

  it("sorts a card by the name the user gave it", () => {
    const view = deriveRoomView(house(), "living_room", "de", {
      placements: { "switch.living_room_christmas_tree": { name: "Adventsbaum" } },
    });
    expect(cards(view).lights[0]).toBe("switch.living_room_christmas_tree");
  });

  it("keeps the placement of a hidden card", () => {
    const view = deriveRoomView(house(), "living_room", "de", {
      hidden: ["light.living_room_spots"],
      placements: { "light.living_room_spots": { icon: "mdi:spotlight" } },
    });
    expect(view?.hidden).toEqual([{ entity: "light.living_room_spots", card: "light", icon: "mdi:spotlight" }]);
  });

  it("shows cards the user added from another Raum or without one, in the section of their type", () => {
    const view = deriveRoomView(house(), "office", "de", {
      added: { "cover.living_room_shutter_1": "covers", "light.unassigned_lamp": "lights" },
    });
    expect(cards(view)).toEqual({
      lights: ["input_boolean.office_presence", "light.unassigned_lamp", "light.office_desk"],
      covers: ["cover.living_room_shutter_1"],
      climate: ["climate.office_thermostat"],
    });
    expect(view?.sections[1].cards).toEqual([{ entity: "cover.living_room_shutter_1", card: "cover", added: true }]);
  });

  it("shows added entities that are hidden in HA or have an entity category", () => {
    const view = deriveRoomView(house(), "office", "de", {
      added: { "switch.office_actuator_channel_2": "lights", "switch.office_actuator_child_lock": "lights" },
    });
    expect(cards(view).lights).toEqual([
      "input_boolean.office_presence",
      "switch.office_actuator_channel_2",
      "switch.office_actuator_child_lock",
      "light.office_desk",
    ]);
  });

  it("keeps an added card when its entity moves to another Raum", () => {
    const registries = house();
    registries.entities["light.office_desk"] = { ...registries.entities["light.office_desk"], area_id: "kitchen" };
    const view = deriveRoomView(registries, "office", "de", { added: { "light.office_desk": "lights" } });
    expect(view?.sections[0].cards).toContainEqual({ entity: "light.office_desk", card: "light", added: true });
  });

  it("does not mark an added card the Raum shows anyway", () => {
    const view = deriveRoomView(house(), "office", "de", { added: { "light.office_desk": "lights" } });
    expect(view?.sections[0].cards).toContainEqual({ entity: "light.office_desk", card: "light" });
  });

  it("skips added entries of entities that are gone or have no card", () => {
    const view = deriveRoomView(house(), "basement", "de", {
      added: { "light.removed": "lights", "sensor.basement_humidity": "lights", "cover.garage_door": "covers" },
    });
    expect(view?.sections).toEqual([]);
  });

  it("keeps an added group helper next to its members", () => {
    const view = deriveRoomView(house(), "living_room", "de", { added: { "light.living_room_all": "lights" } });
    expect(cards(view).lights).toContain("light.living_room_all");
    expect(cards(view).lights).toContain("light.living_room_ceiling");
  });

  it("returns undefined for an unknown area", () => {
    expect(deriveRoomView(house(), "attic")).toBeUndefined();
  });

  it("assigns an entity by its own area before its device's area", () => {
    expect(cards(deriveRoomView(house(), "office")).lights).not.toContain("light.living_room_floor_lamp");
    expect(cards(deriveRoomView(house(), "living_room")).lights).toContain("light.living_room_floor_lamp");
  });

  it("never shows entities hidden in HA or with an entity category", () => {
    expect(cards(deriveRoomView(house(), "office"))).toEqual({
      lights: ["input_boolean.office_presence", "light.office_desk"],
      climate: ["climate.office_thermostat"],
    });
  });

  it("shows the members of a group helper instead of the group", () => {
    expect(cards(deriveRoomView(house(), "living_room")).lights).not.toContain("light.living_room_all");
  });

  it("shows a group helper when none of its members appears in the Raum", () => {
    expect(cards(deriveRoomView(house(), "kitchen"))).toEqual({
      lights: ["light.kitchen_dining_table", "light.kitchen_island"],
    });
  });

  it("puts lights, switches, input booleans and fans together, each with its card", () => {
    const office = deriveRoomView(house(), "office");
    expect(office?.sections[0].cards).toEqual([
      { entity: "input_boolean.office_presence", card: "switch" },
      { entity: "light.office_desk", card: "light" },
    ]);
    expect(deriveRoomView(house(), "bathroom")?.sections[0].cards).toContainEqual({
      entity: "fan.bathroom_fan",
      card: "switch",
    });
  });

  it("shows only roller shades and blinds among covers", () => {
    expect(cards(deriveRoomView(house(), "child_1")).covers).toEqual(["cover.child_1_shade"]);
    expect(cards(deriveRoomView(house(), "outside")).covers).toEqual(["cover.terrace_awning"]);
  });

  it("puts the locks of a Raum into the section Schloss, last by default", () => {
    const view = deriveRoomView(house(), "outside", "de");
    expect(view?.sections.map((section) => section.id)).toEqual(["covers", "locks"]);
    expect(view?.sections[1]).toEqual({
      id: "locks",
      cards: [
        { entity: "lock.front_door", card: "lock" },
        { entity: "lock.garage_side_door", card: "lock" },
      ],
      order: ["lock.front_door", "lock.garage_side_door"],
    });
  });

  it("puts thermostats into the section Klima, between Rollos and Medien", () => {
    const office = deriveRoomView(house(), "office", "de");
    expect(office?.sections.map((section) => section.id)).toEqual(["lights", "climate"]);
    expect(office?.sections[1]).toEqual({
      id: "climate",
      cards: [{ entity: "climate.office_thermostat", card: "climate" }],
      order: ["climate.office_thermostat"],
    });
    expect(office?.sectionOrder).toEqual(["scenes", "lights", "covers", "climate", "media", "locks"]);
  });

  it("leaves out media players that are unavailable or have no state, even added ones", () => {
    const registries = house();
    registries.entities["media_player.gone"] = { entity_id: "media_player.gone", area_id: "living_room" };
    const view = deriveRoomView(registries, "office", "de", {
      added: { "media_player.living_room_speaker": "media", "media_player.gone": "media" },
    });
    expect(cards(view).media).toBeUndefined();
    expect(cards(deriveRoomView(registries, "living_room")).media).toEqual(["media_player.living_room_tv"]);
  });

  it("gives weather entities no card, not even in the Raum they are set in", () => {
    const view = deriveRoomView(house(), "outside");
    expect(view?.sections.flatMap((section) => section.cards.map((card) => card.entity))).not.toContain("weather.home");
  });

  it("keeps unavailable entities and entities without a state", () => {
    expect(cards(deriveRoomView(house(), "living_room")).lights).toContain("switch.living_room_christmas_tree");
    expect(cards(deriveRoomView(house(), "bathroom")).lights).toContain("light.bathroom_mirror");
  });

  it("sorts by name, ignoring case and comparing numbers by value", () => {
    expect(cards(deriveRoomView(house(), "child_1")).lights).toEqual([
      "light.child_1_lights_2",
      "light.child_1_lights_10",
    ]);
    expect(cards(deriveRoomView(house(), "kitchen")).lights[0]).toBe("light.kitchen_dining_table");
  });

  it("leaves out empty sections", () => {
    expect(deriveRoomView(house(), "basement")?.sections).toEqual([]);
    expect(Object.keys(cards(deriveRoomView(house(), "office")))).toEqual(["lights", "climate"]);
  });

  it("has no temperature or humidity when the area settings have none", () => {
    const office = deriveRoomView(house(), "office");
    expect(office?.temperatureEntity).toBeUndefined();
    expect(office?.humidityEntity).toBeUndefined();
  });

  it("does not show entities without a Raum anywhere", () => {
    const registries = house();
    const shown = Object.keys(registries.areas).flatMap((areaId) =>
      Object.values(cards(deriveRoomView(registries, areaId))).flat(),
    );
    expect(shown).not.toContain("light.unassigned_lamp");
    expect(shown).not.toContain("switch.no_device");
  });
});

describe("entityAreaId", () => {
  it("falls back to the device's area and is undefined without one", () => {
    const { entities, devices } = house();
    expect(entityAreaId(entities["light.office_desk"], devices)).toBe("office");
    expect(entityAreaId(entities["light.unassigned_lamp"], devices)).toBeUndefined();
    expect(entityAreaId(entities["switch.no_device"], devices)).toBeUndefined();
  });
});

describe("displayName", () => {
  it("uses the friendly name, then the registry name, then the entity id", () => {
    const registries = house();
    expect(displayName("light.office_desk", registries)).toBe("Schreibtisch");
    expect(displayName("light.bathroom_mirror", registries)).toBe("Spiegel");
    expect(displayName("light.missing", registries)).toBe("light.missing");
  });
});

describe("affectsRoomView", () => {
  const lamp = house().states.get("light.office_desk")!;

  it("ignores changes of state and other attributes", () => {
    expect(affectsRoomView(lamp, { ...lamp, state: "on", attributes: { ...lamp.attributes, brightness: 9 } })).toBe(
      false,
    );
  });

  it("reacts to added and removed entities and to renamed entities", () => {
    expect(affectsRoomView(undefined, lamp)).toBe(true);
    expect(affectsRoomView(lamp, undefined)).toBe(true);
    expect(affectsRoomView(lamp, { ...lamp, attributes: { ...lamp.attributes, friendly_name: "Neu" } })).toBe(true);
  });

  it("reacts to a media player that goes away or comes back, not to what it plays", () => {
    const tv = house().states.get("media_player.living_room_tv")!;
    expect(affectsRoomView(tv, { ...tv, state: "unavailable" })).toBe(true);
    expect(affectsRoomView({ ...tv, state: "unavailable" }, tv)).toBe(true);
    expect(affectsRoomView(tv, { ...tv, state: "paused" })).toBe(false);
    expect(affectsRoomView(tv, { ...tv, attributes: { ...tv.attributes, media_title: "Krimi" } })).toBe(false);
  });

  it("reacts to changed group members", () => {
    const group = house().states.get("light.kitchen_island")!;
    expect(affectsRoomView(group, { ...group, attributes: { ...group.attributes, entity_id: [] } })).toBe(true);
  });
});
