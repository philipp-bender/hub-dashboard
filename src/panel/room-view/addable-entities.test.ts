import { describe, expect, it } from "vitest";
import { addableEntities, filterAddable } from "./addable-entities";
import { deriveRoomView } from "./derive-room-view";
import { house } from "./fixtures/house";

function offered(areaId: string, hidden: string[] = []) {
  const registries = house();
  const view = deriveRoomView(registries, areaId, "de", { hidden })!;
  return addableEntities(registries, view, "de");
}

describe("addableEntities", () => {
  it("groups entities with a card by Raum: this Raum first, then by name, then those without a Raum", () => {
    expect(offered("office").map((group) => group.name ?? "–")).toEqual([
      "Büro",
      "Außen",
      "Bad",
      "Kind 1",
      "Küche & Esszimmer",
      "Wohnzimmer",
      "–",
    ]);
  });

  it("offers what the page does not show: hidden in HA, with an entity category or hidden by the user", () => {
    expect(offered("office", ["light.office_desk"])[0]).toEqual({
      areaId: "office",
      name: "Büro",
      entities: [
        { entity: "switch.office_actuator_channel_2", name: "Kanal 2", section: "lights", automatic: false },
        { entity: "switch.office_actuator_child_lock", name: "Kindersicherung", section: "lights", automatic: false },
        { entity: "light.office_desk", name: "Schreibtisch", section: "lights", automatic: true },
      ],
    });
  });

  it("leaves out entities whose domain has no card and covers that are no shades", () => {
    const entities = offered("office").flatMap((group) => group.entities.map((entity) => entity.entity));
    expect(entities).not.toContain("sensor.basement_humidity");
    expect(entities).not.toContain("cover.garage_door");
    expect(entities).not.toContain("weather.home");
    expect(entities).toContain("cover.terrace_awning");
    expect(entities).toContain("light.unassigned_lamp");
    expect(entities).toContain("switch.no_device");
  });

  it("gives each entity the section of its type", () => {
    const outside = offered("office").find((group) => group.areaId === "outside");
    expect(outside?.entities).toEqual([
      { entity: "lock.front_door", name: "Haustür", section: "locks", automatic: false },
      { entity: "cover.terrace_awning", name: "Markise", section: "covers", automatic: false },
      { entity: "lock.garage_side_door", name: "Nebentür Garage", section: "locks", automatic: false },
    ]);
  });
});

describe("filterAddable", () => {
  it("matches every word in the name, the entity id or the Raum, ignoring case", () => {
    const groups = offered("office");
    expect(filterAddable(groups, "rollo").flatMap((group) => group.entities.map((e) => e.entity))).toEqual([
      "cover.child_1_shade",
      "cover.living_room_shutter_2",
      "cover.living_room_shutter_1",
    ]);
    expect(
      filterAddable(groups, "wohnzimmer terrasse").flatMap((group) => group.entities.map((e) => e.entity)),
    ).toEqual(["cover.living_room_shutter_1"]);
    expect(filterAddable(groups, "SWITCH.NO").map((group) => group.name)).toEqual([undefined]);
  });

  it("returns every group for an empty search", () => {
    const groups = offered("office");
    expect(filterAddable(groups, "  ")).toEqual(groups);
  });
});
