import { describe, expect, it } from "vitest";
import { createLocalize } from "../localize";
import { exportFileName, formatImportSummary, importErrorText, importSummary, parseConfigFile } from "./config-file";

const localize = createLocalize("de");

describe("importSummary and formatImportSummary", () => {
  it("count the Themenseiten and the Raumansichten with changes", () => {
    const summary = importSummary({
      topic_pages: [
        { id: "a", title: "A" },
        { id: "b", title: "B" },
        { id: "c", title: "C" },
      ],
      room_views: { kitchen: { hidden: ["light.a"] } },
    });
    expect(summary).toEqual({ topicPages: 3, roomViews: 1 });
    expect(formatImportSummary(summary, localize)).toBe("3 Themenseiten, Anpassungen in 1 Raum");
    expect(formatImportSummary(importSummary({}), localize)).toBe("0 Themenseiten, Anpassungen in 0 Räumen");
  });
});

describe("exportFileName", () => {
  it("names the file after the day", () => {
    expect(exportFileName(new Date(2026, 0, 5, 23, 59))).toBe("hub-dashboard-2026-01-05.json");
  });
});

describe("parseConfigFile", () => {
  it("reads an object and nothing else", () => {
    expect(parseConfigFile('{"format":"hub_dashboard"}')).toEqual({ format: "hub_dashboard" });
    expect(parseConfigFile("[1]")).toBeUndefined();
    expect(parseConfigFile("null")).toBeUndefined();
    expect(parseConfigFile("not json")).toBeUndefined();
  });
});

describe("importErrorText", () => {
  it("words the backend's error codes, and anything else in general", () => {
    expect(importErrorText({ code: "unsupported_version" }, localize)).toBe(
      localize("settings.import_error.unsupported_version"),
    );
    expect(importErrorText({ code: "invalid_format" }, localize)).toBe(
      localize("settings.import_error.invalid_format"),
    );
    expect(importErrorText(new Error("boom"), localize)).toBe(localize("settings.import_error.other"));
    expect(localize("settings.import_error.other")).not.toBe("settings.import_error.other");
  });
});
