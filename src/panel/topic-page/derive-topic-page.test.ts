import { describe, expect, it } from "vitest";
import { deriveTopicPage, DEFAULT_TOPIC_ICON, topicCardFor, topicEntities } from "./derive-topic-page";
import { addableTopicEntities } from "../room-view/addable-entities";
import { house } from "../room-view/fixtures/house";

describe("topicCardFor", () => {
  it("gives the card of the domain, and the Wetter-Card that no Raumansicht shows", () => {
    const { states } = house();
    expect(topicCardFor("light.office_desk", states.get("light.office_desk"))).toBe("light");
    expect(topicCardFor("weather.home", states.get("weather.home"))).toBe("weather");
    expect(topicCardFor("sensor.basement_humidity", states.get("sensor.basement_humidity"))).toBeUndefined();
    expect(topicCardFor("cover.garage_door", states.get("cover.garage_door"))).toBeUndefined();
  });
});

describe("deriveTopicPage", () => {
  it("shows the stored sections in order, with the cards of their entities as added cards", () => {
    const view = deriveTopicPage(house(), {
      id: "p1",
      title: "Beschattung",
      icon: "mdi:blinds",
      sections: [
        { id: "s2", title: "Wetter", items: [{ entity: "weather.home", size: "2x1" }] },
        {
          id: "s1",
          title: "Rollos",
          items: [
            { entity: "cover.child_1_shade", name: "Kinderzimmer", icon: null },
            { entity: "cover.living_room_shutter_1" },
          ],
        },
        { id: "s3", title: "Leer" },
      ],
    });
    expect(view).toEqual({
      id: "p1",
      title: "Beschattung",
      icon: "mdi:blinds",
      sections: [
        { id: "s2", title: "Wetter", cards: [{ entity: "weather.home", card: "weather", size: "2x1", added: true }] },
        {
          id: "s1",
          title: "Rollos",
          cards: [
            { entity: "cover.child_1_shade", card: "cover", name: "Kinderzimmer", added: true },
            { entity: "cover.living_room_shutter_1", card: "cover", added: true },
          ],
        },
        { id: "s3", title: "Leer", cards: [] },
      ],
    });
    expect(topicEntities(view)).toEqual(
      new Set(["weather.home", "cover.child_1_shade", "cover.living_room_shutter_1"]),
    );
  });

  it("leaves out entities that are gone or have no card, and unavailable media players", () => {
    const view = deriveTopicPage(house(), {
      id: "p1",
      title: "Alles",
      sections: [
        {
          id: "s1",
          title: "A",
          items: [
            { entity: "light.gone" },
            { entity: "sensor.basement_humidity" },
            { entity: "media_player.living_room_speaker" },
            { entity: "switch.no_device" },
          ],
        },
      ],
    });
    expect(view.icon).toBe(DEFAULT_TOPIC_ICON);
    expect(view.sections[0].cards.map((card) => card.entity)).toEqual(["switch.no_device"]);
  });
});

describe("addableTopicEntities", () => {
  it("offers every entity with a card there, the weather included, that the page does not show yet", () => {
    const groups = addableTopicEntities(house(), new Set(["light.office_desk"]), "de");
    expect(groups.map((group) => group.name ?? "–")).toEqual([
      "Außen",
      "Bad",
      "Büro",
      "Kind 1",
      "Küche & Esszimmer",
      "Wohnzimmer",
      "–",
    ]);
    const entities = groups.flatMap((group) => group.entities.map((entity) => entity.entity));
    expect(entities).toContain("weather.home");
    expect(entities).not.toContain("light.office_desk");
    expect(entities).not.toContain("sensor.basement_humidity");
    expect(groups.find((group) => group.areaId === "office")?.entities[0]).toEqual({
      entity: "input_boolean.office_presence",
      name: expect.any(String),
    });
  });
});

describe("deriveTopicPage sizes", () => {
  it("keeps the sizes a card offers and drops the others", () => {
    const view = deriveTopicPage(house(), {
      id: "p1",
      title: "Wetter",
      sections: [
        {
          id: "s1",
          title: "A",
          items: [
            { entity: "weather.home", size: "4x4" },
            { entity: "light.office_desk", size: "4x2" },
          ],
        },
      ],
    });
    expect(view.sections[0].cards.map((card) => card.size)).toEqual(["4x4", undefined]);
  });
});
