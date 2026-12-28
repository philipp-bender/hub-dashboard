import { describe, expect, it } from "vitest";
import { cardSizes, nearestSize, offeredSize } from "./card-sizes";
import { DEFAULT_CARD_SIZE } from "../config/hub-config";
import type { CardType } from "../room-view/derive-room-view";

const CARDS: CardType[] = ["scene", "light", "switch", "cover", "media", "lock", "weather"];

describe("cardSizes", () => {
  it("gives every card the default size", () => {
    for (const card of CARDS) expect(cardSizes(card)).toContain(DEFAULT_CARD_SIZE);
  });

  it("lets the Wetter-Card grow to four cells wide or high", () => {
    expect(cardSizes("light")).toEqual(["1x1", "2x1", "2x2"]);
    expect(cardSizes("weather")).toEqual(["1x1", "2x1", "2x2", "4x2", "2x4", "4x4"]);
  });
});

describe("offeredSize", () => {
  it("keeps a size the card offers and drops any other", () => {
    expect(offeredSize("weather", "4x2")).toBe("4x2");
    expect(offeredSize("light", "4x2")).toBeUndefined();
    expect(offeredSize("light", undefined)).toBeUndefined();
  });
});

describe("nearestSize", () => {
  const weather = cardSizes("weather");

  it("snaps a dragged size to the closest size the card offers", () => {
    expect(nearestSize(weather, 1, 1)).toBe("1x1");
    expect(nearestSize(weather, 3.6, 2.2)).toBe("4x2");
    expect(nearestSize(weather, 2.1, 3.4)).toBe("2x4");
    expect(nearestSize(weather, 6, 6)).toBe("4x4");
    expect(nearestSize(cardSizes("light"), 4, 4)).toBe("2x2");
  });

  it("takes the smaller size when two are as close", () => {
    expect(nearestSize(weather, 3, 3)).toBe("2x2");
  });
});
