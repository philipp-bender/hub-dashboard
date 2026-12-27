import { describe, expect, it } from "vitest";
import {
  addCard,
  hasCustomChipOrder,
  hideChip,
  moveChip,
  resetChipOrder,
  unhideChip,
  hasCustomOrder,
  hideCard,
  hideSection,
  HubConfig,
  moveCard,
  moveItem,
  moveSection,
  resetOrder,
  resetPlacement,
  setPlacement,
  cycleCardSize,
  nextCardSize,
  cardSpan,
  removeAddedCard,
  roomViewConfig,
  showCard,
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

describe("setPlacement", () => {
  it("stores size, name and icon for the card in this Raumansicht only", () => {
    expect(
      setPlacement("living_room", "light.a", { size: "2x1", name: "Spots", icon: "mdi:spotlight" })({ revision: 1 }),
    ).toEqual({
      revision: 1,
      room_views: { living_room: { placements: { "light.a": { size: "2x1", name: "Spots", icon: "mdi:spotlight" } } } },
    });
  });

  it("stores only deviations: the default size and empty texts are left out", () => {
    expect(
      roomViewConfig(
        setPlacement("living_room", "light.a", { size: "2x2", name: "  ", icon: "mdi:lamp" })({ revision: 1 }),
        "living_room",
      ),
    ).toEqual({ placements: { "light.a": { icon: "mdi:lamp" } } });
  });

  it("trims the name and the icon", () => {
    expect(
      roomViewConfig(
        setPlacement("living_room", "light.a", { name: " Spots ", icon: " mdi:lamp" })({ revision: 1 }),
        "living_room",
      ).placements,
    ).toEqual({ "light.a": { name: "Spots", icon: "mdi:lamp" } });
  });

  it("removes the entry once nothing deviates, and the Raumansicht with it", () => {
    const config: HubConfig = {
      revision: 1,
      room_views: { living_room: { placements: { "light.a": { size: "1x1" } } } },
    };
    expect(setPlacement("living_room", "light.a", { size: "2x2", name: null })(config)).toEqual({ revision: 1 });
  });

  it("leaves the configuration as it is when nothing changes", () => {
    const config: HubConfig = {
      revision: 1,
      room_views: { living_room: { placements: { "light.a": { size: "1x1" } } } },
    };
    expect(setPlacement("living_room", "light.a", { size: "1x1", name: "" })(config)).toBe(config);
    const empty: HubConfig = { revision: 1 };
    expect(setPlacement("living_room", "light.a", {})(empty)).toBe(empty);
  });
});

describe("cycleCardSize", () => {
  it("steps from the default 2×2 to 1×1 to 2×1 and back, keeping name and icon", () => {
    let config: HubConfig = {
      revision: 1,
      room_views: { living_room: { placements: { "light.a": { name: "Spots" } } } },
    };
    const sizes: unknown[] = [];
    for (let i = 0; i < 3; i++) {
      config = cycleCardSize("living_room", "light.a")(config);
      sizes.push(roomViewConfig(config, "living_room").placements?.["light.a"]);
    }
    expect(sizes).toEqual([{ name: "Spots", size: "1x1" }, { name: "Spots", size: "2x1" }, { name: "Spots" }]);
  });

  it("changes the card in one Raumansicht only", () => {
    const config: HubConfig = { revision: 1, room_views: { office: { placements: { "light.a": { size: "2x1" } } } } };
    expect(cycleCardSize("living_room", "light.a")(config).room_views).toEqual({
      office: { placements: { "light.a": { size: "2x1" } } },
      living_room: { placements: { "light.a": { size: "1x1" } } },
    });
  });
});

describe("resetPlacement", () => {
  it("removes size, name and icon of the card and nothing else", () => {
    const config: HubConfig = {
      revision: 1,
      room_views: {
        living_room: {
          hidden: ["light.c"],
          placements: { "light.a": { size: "2x2", name: "Spots", icon: "mdi:lamp" }, "light.b": { size: "2x1" } },
        },
      },
    };
    expect(roomViewConfig(resetPlacement("living_room", "light.a")(config), "living_room")).toEqual({
      hidden: ["light.c"],
      placements: { "light.b": { size: "2x1" } },
    });
  });
});

describe("nextCardSize and cardSpan", () => {
  it("start at the default 2×2 and give columns by rows", () => {
    expect(cardSpan(undefined)).toEqual({ columns: 2, rows: 2 });
    expect(cardSpan("1x1")).toEqual({ columns: 1, rows: 1 });
    expect(nextCardSize(undefined)).toBe("1x1");
    expect(nextCardSize("2x2")).toBe("1x1");
    expect(nextCardSize("1x1")).toBe("2x1");
    expect(nextCardSize("2x1")).toBe("2x2");
    expect(cardSpan("2x1")).toEqual({ columns: 2, rows: 1 });
    expect(cardSpan("2x2")).toEqual({ columns: 2, rows: 2 });
  });
});

describe("addCard", () => {
  it("stores the entity with the section it lands in", () => {
    expect(addCard("office", "light.a", "lights")({ revision: 1 })).toEqual({
      revision: 1,
      room_views: { office: { added: { "light.a": "lights" } } },
    });
  });

  it("brings back the card and its section if they are hidden", () => {
    const config: HubConfig = {
      revision: 1,
      room_views: { office: { hidden: ["light.a", "light.b"], hidden_sections: ["lights", "covers"] } },
    };
    expect(addCard("office", "light.a", "lights")(config)).toEqual({
      revision: 1,
      room_views: {
        office: { hidden: ["light.b"], hidden_sections: ["covers"], added: { "light.a": "lights" } },
      },
    });
  });

  it("leaves the configuration as it is when the card is added already", () => {
    const config: HubConfig = { revision: 1, room_views: { office: { added: { "light.a": "lights" } } } };
    expect(addCard("office", "light.a", "lights")(config)).toBe(config);
  });
});

describe("showCard", () => {
  it("brings back a hidden card and its section without storing an addition", () => {
    const config: HubConfig = {
      revision: 1,
      room_views: { office: { hidden: ["light.a"], hidden_sections: ["lights"] } },
    };
    expect(showCard("office", "light.a", "lights")(config)).toEqual({ revision: 1 });
  });
});

describe("removeAddedCard", () => {
  it("takes the addition back and keeps the placement", () => {
    const config: HubConfig = {
      revision: 1,
      room_views: {
        office: { added: { "light.a": "lights", "light.b": "lights" }, placements: { "light.a": { name: "A" } } },
      },
    };
    expect(removeAddedCard("office", "light.a")(config)).toEqual({
      revision: 1,
      room_views: { office: { added: { "light.b": "lights" }, placements: { "light.a": { name: "A" } } } },
    });
  });

  it("drops the Raumansicht once nothing is left", () => {
    const config: HubConfig = { revision: 1, room_views: { office: { added: { "light.a": "lights" } } } };
    expect(removeAddedCard("office", "light.a")(config)).toEqual({ revision: 1 });
  });

  it("leaves the configuration as it is for an entity that was not added", () => {
    const config: HubConfig = { revision: 1 };
    expect(removeAddedCard("office", "light.a")(config)).toBe(config);
  });
});

describe("Status-Chips", () => {
  it("hides a chip and brings it back", () => {
    const hidden = hideChip("covers")({ revision: 1 });
    expect(hidden).toEqual({ revision: 1, chips: { hidden: ["covers"] } });
    expect(hideChip("covers")(hidden)).toBe(hidden);
    expect(unhideChip("covers")(hidden)).toEqual({ revision: 1 });
    expect(unhideChip("lights")(hidden)).toBe(hidden);
  });

  it("stores the whole order once a chip is moved", () => {
    const order = ["lights", "openings", "climate", "covers"];
    const moved = moveChip(order, "covers", "lights")({ revision: 1, chips: { hidden: ["climate"] } });
    expect(moved).toEqual({
      revision: 1,
      chips: { hidden: ["climate"], order: ["covers", "lights", "openings", "climate"] },
    });
    expect(hasCustomChipOrder(moved)).toBe(true);
    const config = { revision: 1 };
    expect(moveChip(order, "lights", "lights")(config)).toBe(config);
  });

  it("resets the order and keeps hidden chips hidden", () => {
    const config = { revision: 1, chips: { order: ["covers"], hidden: ["climate"] } };
    expect(resetChipOrder()(config)).toEqual({ revision: 1, chips: { hidden: ["climate"] } });
    expect(resetChipOrder()({ revision: 1, chips: { order: ["covers"] } })).toEqual({ revision: 1 });
    expect(hasCustomChipOrder({ revision: 1 })).toBe(false);
  });
});
