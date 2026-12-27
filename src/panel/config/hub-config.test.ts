import { describe, expect, it } from "vitest";
import { hideCard, HubConfig, roomViewConfig, unhideCard } from "./hub-config";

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
