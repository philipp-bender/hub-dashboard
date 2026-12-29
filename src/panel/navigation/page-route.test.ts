import { describe, expect, it } from "vitest";
import { isSamePage, pageFromRoute, pagePath } from "./page-route";
import { deriveNavigation, type NavigationTopicPage } from "./derive-navigation";
import { floors, house } from "../room-view/fixtures/house";

const room = (areaId: string) => ({ type: "room", areaId });
const topic = (pageId: string) => ({ type: "topic", pageId });

describe("pageFromRoute", () => {
  const navigation = deriveNavigation(house().areas, floors, "de");
  const pages: NavigationTopicPage[] = [
    { id: "abc", title: "Automation", icon: "mdi:robot", start: false, hidden: false },
    { id: "topic", title: "Heizung", icon: "mdi:radiator", start: false, hidden: false },
  ];
  const energy: NavigationTopicPage = { id: "energy", title: "Energie", icon: "mdi:flash", start: false, hidden: true };

  it("shows the Raum named in the path", () => {
    expect(pageFromRoute("/office", navigation)).toEqual(room("office"));
    expect(pageFromRoute("/child_1/", navigation)).toEqual(room("child_1"));
  });

  it("shows the free Themenseite named in the path", () => {
    expect(pageFromRoute("/topic/abc", navigation, pages)).toEqual(topic("abc"));
    expect(pageFromRoute("/topic/topic", navigation, pages)).toEqual(topic("topic"));
  });

  it("shows the Energie-Themenseite named in the path while there is one, even hidden", () => {
    expect(pageFromRoute("/topic/energy", navigation, [...pages, energy])).toEqual({ type: "energy" });
    expect(pageFromRoute("/topic/energy", navigation, pages)).toEqual(room("bathroom"));
  });

  it("falls back to the first Raumansicht of the navigation without a path or for an unknown page", () => {
    expect(pageFromRoute("", navigation)).toEqual(room("bathroom"));
    expect(pageFromRoute(undefined, navigation)).toEqual(room("bathroom"));
    expect(pageFromRoute("/attic", navigation)).toEqual(room("bathroom"));
    expect(pageFromRoute("/topic/gone", navigation, pages)).toEqual(room("bathroom"));
  });

  it("falls back to the Startseite once there is one", () => {
    const withStart = pages.map((page) => ({ ...page, start: page.id === "topic" }));
    expect(pageFromRoute("", navigation, withStart)).toEqual(topic("topic"));
    expect(pageFromRoute("/topic/gone", navigation, withStart)).toEqual(topic("topic"));
    expect(pageFromRoute("/office", navigation, withStart)).toEqual(room("office"));
  });

  it("still shows a hidden Raum named in the path, but does not fall back to one", () => {
    const withHidden = deriveNavigation(house().areas, floors, "de", { menu_hidden_rooms: ["bathroom"] });
    expect(pageFromRoute("/bathroom", withHidden)).toEqual(room("bathroom"));
    expect(pageFromRoute("", withHidden)).toEqual(room("child_1"));
  });

  it("is undefined without any page", () => {
    expect(pageFromRoute("/office", [])).toBeUndefined();
  });
});

describe("pagePath", () => {
  it("puts the page below the panel route", () => {
    expect(pagePath("/hub-dashboard", { type: "room", areaId: "office" })).toBe("/hub-dashboard/office");
    expect(pagePath("/hub-dashboard/", { type: "room", areaId: "küche" })).toBe("/hub-dashboard/k%C3%BCche");
    expect(pagePath("/hub-dashboard", { type: "topic", pageId: "abc" })).toBe("/hub-dashboard/topic/abc");
    expect(pagePath("/hub-dashboard", { type: "energy" })).toBe("/hub-dashboard/topic/energy");
  });
});

describe("isSamePage", () => {
  it("compares kind and id", () => {
    expect(isSamePage({ type: "room", areaId: "a" }, { type: "room", areaId: "a" })).toBe(true);
    expect(isSamePage({ type: "room", areaId: "a" }, { type: "topic", pageId: "a" })).toBe(false);
    expect(isSamePage({ type: "topic", pageId: "a" }, undefined)).toBe(false);
    expect(isSamePage({ type: "energy" }, { type: "energy" })).toBe(true);
    expect(isSamePage({ type: "energy" }, { type: "topic", pageId: "energy" })).toBe(false);
  });
});
