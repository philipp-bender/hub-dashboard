import type { HassEntity } from "home-assistant-js-websocket";
import { supportsFeature } from "../../ha/common/entity/supports-feature";
import {
  WEATHER_SUPPORT_FORECAST_DAILY,
  WEATHER_SUPPORT_FORECAST_HOURLY,
  WEATHER_SUPPORT_FORECAST_TWICE_DAILY,
  type ForecastAttribute,
  type ForecastType,
} from "../../ha/data/weather";
import type { CardSize } from "../../config/hub-config";

/** How far the Wetter-Card looks ahead (spec section 8). */
export const FORECAST_HOURS = 12;
export const FORECAST_DAYS = 5;

const HOUR = 60 * 60 * 1000;

/**
 * The forecasts the Wetter-Card subscribes to: hourly for the next hours,
 * daily for the next days, twice daily where an entity has no daily one.
 * Either is left out when the entity offers none.
 */
export function forecastTypes(stateObj: HassEntity): { hours?: ForecastType; days?: ForecastType } {
  const days = supportsFeature(stateObj, WEATHER_SUPPORT_FORECAST_DAILY)
    ? "daily"
    : supportsFeature(stateObj, WEATHER_SUPPORT_FORECAST_TWICE_DAILY)
      ? "twice_daily"
      : undefined;
  return {
    ...(supportsFeature(stateObj, WEATHER_SUPPORT_FORECAST_HOURLY) ? { hours: "hourly" as const } : {}),
    ...(days ? { days } : {}),
  };
}

/** The next `count` hours, starting with the one under way. */
export function nextHours(forecast: ForecastAttribute[], now: Date, count = FORECAST_HOURS): ForecastAttribute[] {
  return forecast.filter((step) => Date.parse(step.datetime) + HOUR > now.getTime()).slice(0, count);
}

/**
 * The next `count` days, starting with today. Of a twice-daily forecast only
 * the days count, not the nights.
 */
export function nextDays(forecast: ForecastAttribute[], now: Date, count = FORECAST_DAYS): ForecastAttribute[] {
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  return forecast
    .filter((step) => step.is_daytime !== false && Date.parse(step.datetime) >= today.getTime())
    .slice(0, count);
}

/**
 * What the Wetter-Card adds to the action card it builds on, in a cell of a
 * section. Icon, name and the status line „5 °C · Teilweise bewölkt“ it
 * always has, as every card.
 */
export interface WeatherExtras {
  /** Wind and humidity, below the status line. */
  details: boolean;
  hours: boolean;
  days: boolean;
}

/**
 * The extras of the Wetter-Card in a cell of `size` (see `cardSizes`):
 * 2×2 adds wind and humidity, 4×2 also the next hours, 2×4 the next days
 * instead, 4×4 both. 1×1 and 2×1 show what any card shows at that size.
 */
export function weatherExtras(size: CardSize): WeatherExtras {
  const [columns, rows] = size.split("x").map(Number);
  const large = columns >= 2 && rows >= 2;
  return { details: large, hours: large && columns >= 4, days: large && rows >= 4 };
}
