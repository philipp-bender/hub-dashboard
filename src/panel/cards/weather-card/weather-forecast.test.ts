import { describe, expect, it } from "vitest";
import type { HassEntity } from "home-assistant-js-websocket";
import type { ForecastAttribute } from "../../ha/data/weather";
import { forecastTypes, nextDays, nextHours, weatherExtras } from "./weather-forecast";

function weather(supported_features: number): HassEntity {
  return {
    entity_id: "weather.home",
    state: "sunny",
    attributes: { supported_features },
    last_changed: "",
    last_updated: "",
    context: { id: "", parent_id: null, user_id: null },
  };
}

/** A local time on 28 December 2026, so the tests hold in any time zone. */
const at = (day: number, hour: number, minute = 0) => new Date(2026, 11, day, hour, minute);

const step = (date: Date, extra: Partial<ForecastAttribute> = {}): ForecastAttribute => ({
  datetime: date.toISOString(),
  condition: "cloudy",
  temperature: 3,
  ...extra,
});

describe("forecastTypes", () => {
  it("takes the hourly and the daily forecast", () => {
    expect(forecastTypes(weather(1 | 2))).toEqual({ hours: "hourly", days: "daily" });
  });

  it("falls back to the twice-daily forecast for the days", () => {
    expect(forecastTypes(weather(4 | 2))).toEqual({ hours: "hourly", days: "twice_daily" });
    expect(forecastTypes(weather(1 | 4))).toEqual({ days: "daily" });
  });

  it("has none for an entity without forecasts", () => {
    expect(forecastTypes(weather(0))).toEqual({});
  });
});

describe("nextHours", () => {
  it("starts with the hour under way and takes twelve", () => {
    const forecast = Array.from({ length: 24 }, (_, hour) => step(at(28, hour)));
    const hours = nextHours(forecast, at(28, 9, 30));
    expect(hours).toHaveLength(12);
    expect(hours[0].datetime).toBe(at(28, 9).toISOString());
    expect(hours[11].datetime).toBe(at(28, 20).toISOString());
  });

  it("takes what there is when the forecast is shorter", () => {
    const forecast = [step(at(28, 22)), step(at(28, 23))];
    expect(nextHours(forecast, at(28, 22, 10))).toHaveLength(2);
  });
});

describe("nextDays", () => {
  it("starts with today and takes five", () => {
    const forecast = Array.from({ length: 8 }, (_, day) => step(at(27 + day, 12)));
    const days = nextDays(forecast, at(28, 18));
    expect(days.map((d) => new Date(d.datetime).getDate())).toEqual([28, 29, 30, 31, 1]);
  });

  it("takes only the days of a twice-daily forecast", () => {
    const forecast = [
      step(at(28, 6), { is_daytime: true }),
      step(at(28, 18), { is_daytime: false }),
      step(at(29, 6), { is_daytime: true }),
      step(at(29, 18), { is_daytime: false }),
    ];
    expect(nextDays(forecast, at(28, 20)).map((d) => d.datetime)).toEqual([
      at(28, 6).toISOString(),
      at(29, 6).toISOString(),
    ]);
  });
});

describe("weatherExtras", () => {
  it("adds more to the action card the more room it has", () => {
    const none = { details: false, hours: false, days: false };
    expect(weatherExtras("1x1")).toEqual(none);
    expect(weatherExtras("2x1")).toEqual(none);
    expect(weatherExtras("2x2")).toEqual({ ...none, details: true });
    expect(weatherExtras("4x2")).toEqual({ ...none, details: true, hours: true });
    expect(weatherExtras("2x4")).toEqual({ ...none, details: true, days: true });
    expect(weatherExtras("4x4")).toEqual({ details: true, hours: true, days: true });
  });
});
