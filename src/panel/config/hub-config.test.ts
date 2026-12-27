import { describe, expect, it } from "vitest";
import {
  hasCustomOrder,
  hideCard,
  hideSection,
  HubConfig,
  moveCard,
  moveItem,
  moveSection,
  resetOrder,
  roomViewConfig,
  unhideCard,
  unhideSection,
} from "./hub-config";

describe("hideCard", () => {
  it("adds the entity to the hidden cards of its Raumansicht", () => {
    expect(hideCard("living_room", "light.a")({ revision: 3 })).toEqual({
      revision: 3,
      room_views: { living_room: { hidden: ["light.a"] } },
    });
  });

  it("keeps the other changes and leaves the given configuration as it is", () => {
    const config: HubConfig = {
      revision: 1,
      room_views: { living_room: { hidden: ["light.a"], section_order: ["covers"] }, office: { hidden: ["light.b"] } },
    };
    expect(hideCard("living_room", "light.c")(config)).toEqual({
      revision: 1,
      room_views: {
        living_room: { hidden: ["light.a", "light.c"], section_order: ["covers"] },
        office: { hidden: ["light.b"] },
      },
    });
    expect(config.room_views?.living_room.hidden).toEqual(["light.a"]);
  });

  it("does not hide a card twice", () => {
    const config: HubConfig = { revision: 1, room_views: { living_room: { hidden: ["light.a"] } } };
    expect(hideCard("living_room", "light.a")(config)).toBe(config);
  });
});

describe("unhideCard", () => {
  it("drops what becomes empty, so only deviations stay", () => {
    const config: HubConfig = { revision: 2, room_views: { living_room: { hidden: ["light.a"] } } };
    expect(unhideCard("living_room", "light.a")(config)).toEqual({ revision: 2 });
  });

  it("keeps the other hidden cards", () => {
    const config: HubConfig = { revision: 2, room_views: { living_room: { hidden: ["light.a", "light.b"] } } };
    expect(roomViewConfig(unhideCard("living_room", "light.a")(config), "living_room")).toEqual({
      hidden: ["light.b"],
    });
  });
});

describe("moveItem", () => {
  it("moves an item to the place of the target, in both directions", () => {
    expect(moveItem(["a", "b", "c", "d"], "a", "c")).toEqual(["b", "c", "a", "d"]);
    expect(moveItem(["a", "b", "c", "d"], "d", "b")).toEqual(["a", "d", "b", "c"]);
    expect(moveItem(["a", "b"], "a", "b")).toEqual(["b", "a"]);
  });

  it("returns the order itself when there is nothing to move", () => {
    const order = ["a", "b"];
    expect(moveItem(order, "a", "a")).toBe(order);
    expect(moveItem(order, "x", "a")).toBe(order);
    expect(moveItem(order, "a", "x")).toBe(order);
  });
});

describe("moveCard", () => {
  it("stores the whole order of the section", () => {
    expect(
      moveCard("living_room", "lights", ["light.a", "light.b", "light.c"], "light.c", "light.a")({ revision: 1 }),
    ).toEqual({
      revision: 1,
      room_views: { living_room: { order: { lights: ["light.c", "light.a", "light.b"] } } },
    });
  });

  it("keeps stored entries of entities that are not in the Raum right now", () => {
    const config: HubConfig = {
      revision: 1,
      room_views: { living_room: { order: { lights: ["light.away", "light.b", "light.a"], covers: ["cover.a"] } } },
    };
    expect(
      roomViewConfig(
        moveCard("living_room", "lights", ["light.b", "light.a"], "light.a", "light.b")(config),
        "living_room",
      ),
    ).toEqual({
      order: { lights: ["light.a", "light.b", "light.away"], covers: ["cover.a"] },
    });
  });

  it("leaves the configuration as it is when a card is dropped on itself", () => {
    const config: HubConfig = { revision: 1 };
    expect(moveCard("living_room", "lights", ["light.a"], "light.a", "light.a")(config)).toBe(config);
  });
});

describe("moveSection", () => {
  it("stores the order of every section", () => {
    expect(moveSection("living_room", ["lights", "covers", "climate"], "climate", "covers")({ revision: 1 })).toEqual({
      revision: 1,
      room_views: { living_room: { section_order: ["lights", "climate", "covers"] } },
    });
  });
});

describe("resetOrder", () => {
  it("drops the order only, hidden and added cards stay", () => {
    const config: HubConfig = {
      revision: 4,
      room_views: {
        living_room: {
          section_order: ["covers", "lights"],
          order: { lights: ["light.b", "light.a"] },
          hidden: ["light.c"],
          hidden_sections: ["scenes"],
          added: { "sensor.dew_point": "climate" },
        },
      },
    };
    expect(resetOrder("living_room")(config)).toEqual({
      revision: 4,
      room_views: {
        living_room: { hidden: ["light.c"], hidden_sections: ["scenes"], added: { "sensor.dew_point": "climate" } },
      },
    });
  });

  it("leaves a Raumansicht without an order of its own as it is", () => {
    const config: HubConfig = { revision: 4, room_views: { living_room: { hidden: ["light.c"] } } };
    expect(resetOrder("living_room")(config)).toBe(config);
  });
});

describe("hasCustomOrder", () => {
  it("is true once sections or cards are sorted by hand", () => {
    expect(hasCustomOrder({})).toBe(false);
    expect(hasCustomOrder({ hidden: ["light.a"] })).toBe(false);
    expect(hasCustomOrder({ section_order: ["covers"] })).toBe(true);
    expect(hasCustomOrder({ order: { lights: ["light.a"] } })).toBe(true);
  });
});

describe("hideSection and unhideSection", () => {
  it("hide a section and bring it back", () => {
    const hidden = hideSection("living_room", "covers")({ revision: 1 });
    expect(hidden).toEqual({ revision: 1, room_views: { living_room: { hidden_sections: ["covers"] } } });
    expect(hideSection("living_room", "covers")(hidden)).toBe(hidden);
    expect(unhideSection("living_room", "covers")(hidden)).toEqual({ revision: 1 });
  });
});
