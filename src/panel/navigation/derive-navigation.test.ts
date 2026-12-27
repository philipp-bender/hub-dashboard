import { describe, expect, it } from "vitest";
import type { HassEntity } from "home-assistant-js-websocket";
import { deriveNavigation, firstRoom, lightsOnByArea } from "./derive-navigation";
import { floors, house } from "../room-view/fixtures/house";

function order(navigation: ReturnType<typeof deriveNavigation>) {
  return navigation.map((floor) => [floor.floorId, floor.rooms.map((room) => room.areaId)]);
}

describe("deriveNavigation", () => {
  const { areas } = house();

  it("sorts floors in HA's order and Räume alphabetically within a floor, Räume without a floor last", () => {
    expect(order(deriveNavigation(areas, floors, "de"))).toEqual([
      ["first_floor", ["bathroom", "child_1"]],
      ["ground_floor", ["office", "kitchen", "living_room"]],
      ["basement", ["basement"]],
      [null, ["outside"]],
    ]);
  });

  it("keeps HA's floor order instead of sorting by level or name", () => {
    const reordered = { basement: floors.basement, first_floor: floors.first_floor, ground_floor: floors.ground_floor };
    expect(deriveNavigation(areas, reordered, "de").map((floor) => floor.floorId)).toEqual([
      "basement",
      "first_floor",
      "ground_floor",
      null,
    ]);
  });

  it("sorts numbers in names naturally", () => {
    const rooms = {
      child_10: { area_id: "child_10", name: "Kind 10", floor_id: "first_floor" },
      child_2: { area_id: "child_2", name: "Kind 2", floor_id: "first_floor" },
    };
    expect(order(deriveNavigation(rooms, floors, "de"))).toEqual([["first_floor", ["child_2", "child_10"]]]);
  });

  it("leaves out floors without a Raum and puts Räume on an unknown floor with those without one", () => {
    const rooms = {
      attic: { area_id: "attic", name: "Dachboden", floor_id: "attic_floor" },
      hall: { area_id: "hall", name: "Flur", floor_id: "ground_floor" },
    };
    expect(order(deriveNavigation(rooms, floors, "de"))).toEqual([
      ["ground_floor", ["hall"]],
      [null, ["attic"]],
    ]);
  });

  it("names floors and takes the Raum icon from the area, otherwise mdi:home-outline", () => {
    const navigation = deriveNavigation(areas, floors, "de");
    expect(navigation[0].name).toBe("Obergeschoss");
    expect(navigation[3].name).toBeUndefined();
    const rooms = navigation.flatMap((floor) => floor.rooms);
    expect(rooms.find((room) => room.areaId === "office")?.icon).toBe("mdi:desk");
    expect(rooms.find((room) => room.areaId === "bathroom")?.icon).toBe("mdi:home-outline");
  });

  it("is empty without any Raum", () => {
    expect(deriveNavigation({}, floors)).toEqual([]);
  });
});

describe("firstRoom", () => {
  it("is the first Raumansicht of the navigation", () => {
    expect(firstRoom(deriveNavigation(house().areas, floors, "de"))).toBe("bathroom");
    expect(firstRoom([])).toBeUndefined();
  });
});

describe("lightsOnByArea", () => {
  function lightsOn(states: ReadonlyMap<string, HassEntity>) {
    return Object.fromEntries(
      [...states].filter(([id, stateObj]) => id.startsWith("light.") && stateObj.state === "on"),
    );
  }

  it("counts the lights on per Raum like the Raumansicht shows them", () => {
    const registries = house();
    // Wohnzimmer: the ceiling light, not the group of its lights.
    // Küche: the group, because its members are hidden in HA.
    expect(lightsOnByArea(registries, lightsOn(registries.states))).toEqual({ living_room: 1, kitchen: 1 });
  });
});
