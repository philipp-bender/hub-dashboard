import { describe, expect, it } from "vitest";
import { roomFromRoute, roomPath } from "./room-from-route";
import { deriveNavigation } from "../navigation/derive-navigation";
import { floors, house } from "./fixtures/house";

describe("roomFromRoute", () => {
  const navigation = deriveNavigation(house().areas, floors, "de");

  it("shows the Raum named in the path", () => {
    expect(roomFromRoute("/office", navigation)).toBe("office");
    expect(roomFromRoute("/child_1/", navigation)).toBe("child_1");
  });

  it("falls back to the first Raumansicht of the navigation without a path or for an unknown area", () => {
    expect(roomFromRoute("", navigation)).toBe("bathroom");
    expect(roomFromRoute(undefined, navigation)).toBe("bathroom");
    expect(roomFromRoute("/attic", navigation)).toBe("bathroom");
  });

  it("still shows a hidden Raum named in the path, but does not fall back to one", () => {
    const withHidden = deriveNavigation(house().areas, floors, "de", { hidden_rooms: ["bathroom"] });
    expect(roomFromRoute("/bathroom", withHidden)).toBe("bathroom");
    expect(roomFromRoute("", withHidden)).toBe("child_1");
  });

  it("is undefined without any Raum", () => {
    expect(roomFromRoute("/office", [])).toBeUndefined();
  });
});

describe("roomPath", () => {
  it("puts the Raum below the panel route", () => {
    expect(roomPath("/hub-dashboard", "office")).toBe("/hub-dashboard/office");
    expect(roomPath("/hub-dashboard/", "küche")).toBe("/hub-dashboard/k%C3%BCche");
  });
});
