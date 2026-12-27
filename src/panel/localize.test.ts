import { describe, expect, it } from "vitest";
import de from "./translations/de.json";
import en from "./translations/en.json";
import { createLocalize } from "./localize";

function keys(node: object, prefix = ""): string[] {
  return Object.entries(node).flatMap(([key, value]) =>
    typeof value === "object" ? keys(value, `${prefix}${key}.`) : [`${prefix}${key}`],
  );
}

describe("createLocalize", () => {
  it("translates into the user's language", () => {
    expect(createLocalize("de")("state.on")).toBe("An");
    expect(createLocalize("en")("state.on")).toBe("On");
  });

  it("falls back from a regional language to its base language", () => {
    expect(createLocalize("de-CH")("layout.menu")).toBe("Menü");
  });

  it("falls back to English for other languages and without a language", () => {
    expect(createLocalize("fr")("layout.menu")).toBe("Menu");
    expect(createLocalize(undefined)("layout.menu")).toBe("Menu");
  });

  it("returns the key when no language has it", () => {
    expect(createLocalize("de")("does.not.exist")).toBe("does.not.exist");
    expect(createLocalize("de")("card")).toBe("card");
  });

  it("fills in placeholders", () => {
    expect(createLocalize("de")("chip.lights.count_other", { count: 3 })).toBe("3 Lichter an");
    expect(createLocalize("en")("card.cover.closed", { position: 40 })).toBe("Closed - 40%");
  });
});

describe("translation files", () => {
  it("have the same keys in German and English", () => {
    expect(keys(de).sort()).toEqual(keys(en).sort());
  });
});
