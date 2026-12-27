import { describe, expect, it } from "vitest";
import { roomFromRoute } from "./room-from-route";
import { house } from "./fixtures/house";

describe("roomFromRoute", () => {
  const { areas } = house();

  it("shows the Raum named in the path", () => {
    expect(roomFromRoute("/office", areas)).toBe("office");
    expect(roomFromRoute("/child_1/", areas)).toBe("child_1");
  });

  it("falls back to the first Raum by name without a path or for an unknown area", () => {
    expect(roomFromRoute("", areas, "de")).toBe("outside");
    expect(roomFromRoute(undefined, areas, "de")).toBe("outside");
    expect(roomFromRoute("/attic", areas, "de")).toBe("outside");
  });

  it("is undefined without any Raum", () => {
    expect(roomFromRoute("/office", {})).toBeUndefined();
  });
});
