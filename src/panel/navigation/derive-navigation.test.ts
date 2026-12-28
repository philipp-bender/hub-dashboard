import { describe, expect, it } from "vitest";
import type { HassEntity } from "home-assistant-js-websocket";
import {
  deriveNavigation,
  deriveTopicNavigation,
  firstRoom,
  lightsOnByArea,
  NO_FLOOR,
  ENERGY_PAGE_ICON,
  shownNavigation,
  shownTopicPages,
} from "./derive-navigation";
import { DEFAULT_TOPIC_ICON } from "../topic-page/derive-topic-page";
import { ConfigUpdate, hideRoom, HubConfig, moveRoom, unhideRoom } from "../config/hub-config";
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

describe("deriveNavigation with the user's changes", () => {
  const { areas } = house();

  /** The navigation after `updates`, the way the panel derives it from the stored configuration. */
  function after(...updates: ConfigUpdate[]) {
    const config = updates.reduce((current, update) => update(current), { revision: 1 } as HubConfig);
    return deriveNavigation(areas, floors, "de", config.navigation);
  }

  it("marks hidden Räume, and leaves them out of what the navigation shows", () => {
    const navigation = after(hideRoom("office"), hideRoom("basement"));
    expect(navigation.flatMap((floor) => floor.rooms.filter((room) => room.hidden).map((room) => room.areaId))).toEqual(
      ["office", "basement"],
    );
    // The Keller floor has no Raum left to show.
    expect(order(shownNavigation(navigation))).toEqual([
      ["first_floor", ["bathroom", "child_1"]],
      ["ground_floor", ["kitchen", "living_room"]],
      [null, ["outside"]],
    ]);
  });

  it("shows a Raum again once it is brought back", () => {
    expect(order(shownNavigation(after(hideRoom("office"), unhideRoom("office"))))).toEqual(
      order(deriveNavigation(areas, floors, "de")),
    );
  });

  it("sorts Räume within their floor and keeps HA's order of the floors", () => {
    const ground = ["office", "kitchen", "living_room"];
    const navigation = after(moveRoom("ground_floor", ground, "living_room", "office"));
    expect(order(navigation)).toEqual([
      ["first_floor", ["bathroom", "child_1"]],
      ["ground_floor", ["living_room", "office", "kitchen"]],
      ["basement", ["basement"]],
      [null, ["outside"]],
    ]);
  });

  it("does not move a Raum to another floor", () => {
    const navigation = after(moveRoom("ground_floor", ["office", "kitchen", "living_room"], "bathroom", "office"));
    expect(order(navigation)).toEqual(order(deriveNavigation(areas, floors, "de")));
  });

  it("sorts the Räume without a floor under their own key", () => {
    const rooms = {
      ...areas,
      garden: { area_id: "garden", name: "Garten", floor_id: null },
    };
    const config: HubConfig = moveRoom(NO_FLOOR, ["outside", "garden"], "garden", "outside")({ revision: 1 });
    expect(config.navigation).toEqual({ room_order: { [NO_FLOOR]: ["garden", "outside"] } });
    expect(order(deriveNavigation(rooms, floors, "de", config.navigation))[3]).toEqual([null, ["garden", "outside"]]);
  });

  it("puts a Raum the stored order does not know yet after the sorted ones, alphabetically", () => {
    const rooms = {
      ...areas,
      hall: { area_id: "hall", name: "Flur", floor_id: "ground_floor" },
      attic: { area_id: "attic", name: "Abstellraum", floor_id: "ground_floor" },
    };
    const navigation = deriveNavigation(rooms, floors, "de", {
      room_order: { ground_floor: ["living_room", "office"] },
    });
    expect(navigation[1].rooms.map((room) => room.areaId)).toEqual([
      "living_room",
      "office",
      "attic",
      "hall",
      "kitchen",
    ]);
  });

  it("keeps the place of a Raum that moved to another floor, so it returns there", () => {
    const config = moveRoom(
      "ground_floor",
      ["office", "kitchen", "living_room"],
      "living_room",
      "office",
    )({
      revision: 1,
      navigation: { room_order: { ground_floor: ["living_room", "office", "kitchen", "hall"] } },
    });
    expect(config.navigation?.room_order?.ground_floor).toEqual(["living_room", "office", "kitchen", "hall"]);
  });
});

describe("hideRoom, unhideRoom and moveRoom", () => {
  it("store only what deviates and leave the given configuration as it is", () => {
    const config: HubConfig = { revision: 1, chips: { hidden: ["covers"] } };
    const hidden = hideRoom("office")(config);
    expect(hidden).toEqual({ revision: 1, chips: { hidden: ["covers"] }, navigation: { hidden_rooms: ["office"] } });
    expect(config).toEqual({ revision: 1, chips: { hidden: ["covers"] } });
    expect(hideRoom("office")(hidden)).toBe(hidden);
    expect(unhideRoom("office")(hidden)).toEqual(config);
    expect(unhideRoom("kitchen")(hidden)).toBe(hidden);
    expect(moveRoom("ground_floor", ["office", "kitchen"], "office", "office")(config)).toBe(config);
  });
});

describe("firstRoom", () => {
  it("is the first Raumansicht of the navigation", () => {
    expect(firstRoom(deriveNavigation(house().areas, floors, "de"))).toBe("bathroom");
    expect(firstRoom([])).toBeUndefined();
  });

  it("skips hidden Räume, unless every Raum is hidden", () => {
    const { areas } = house();
    expect(firstRoom(deriveNavigation(areas, floors, "de", { hidden_rooms: ["bathroom"] }))).toBe("child_1");
    expect(firstRoom(deriveNavigation(areas, floors, "de", { hidden_rooms: Object.keys(areas) }))).toBe("bathroom");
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

describe("deriveTopicNavigation", () => {
  it("lists the free Themenseiten in the stored order, new ones after it, and marks the Startseite", () => {
    expect(
      deriveTopicNavigation({
        revision: 1,
        start_page: "topic:b",
        topic_pages: [
          { id: "a", title: "Automation" },
          { id: "b", title: "Heizung", icon: "mdi:radiator" },
          { id: "c", title: "Lüftung" },
        ],
        navigation: { page_order: ["energy", "b", "a"] },
      }),
    ).toEqual([
      { id: "b", title: "Heizung", icon: "mdi:radiator", start: true, hidden: false },
      { id: "a", title: "Automation", icon: DEFAULT_TOPIC_ICON, start: false, hidden: false },
      { id: "c", title: "Lüftung", icon: DEFAULT_TOPIC_ICON, start: false, hidden: false },
    ]);
    expect(deriveTopicNavigation(undefined)).toEqual([]);
  });

  it("puts the Energie-Themenseite first while the stored order does not name it", () => {
    const config: HubConfig = { revision: 1, topic_pages: [{ id: "a", title: "Automation" }] };
    expect(deriveTopicNavigation(config, "Energie").map((page) => page.id)).toEqual(["energy", "a"]);
    expect(deriveTopicNavigation(config, "Energie")[0]).toEqual({
      id: "energy",
      title: "Energie",
      icon: ENERGY_PAGE_ICON,
      start: false,
      hidden: false,
    });
  });

  it("places the Energie-Themenseite where the user moved it and marks it hidden", () => {
    const config: HubConfig = {
      revision: 1,
      topic_pages: [
        { id: "a", title: "Automation" },
        { id: "b", title: "Heizung" },
      ],
      energy_page: { hidden: true },
      navigation: { page_order: ["a", "energy", "b"] },
    };
    const pages = deriveTopicNavigation(config, "Energie");
    expect(pages.map((page) => [page.id, page.hidden])).toEqual([
      ["a", false],
      ["energy", true],
      ["b", false],
    ]);
    expect(shownTopicPages(pages).map((page) => page.id)).toEqual(["a", "b"]);
  });

  it("leaves the Energie-Themenseite out without energy settings, even where the order names it", () => {
    const config: HubConfig = { revision: 1, navigation: { page_order: ["energy"] } };
    expect(deriveTopicNavigation(config)).toEqual([]);
  });
});
