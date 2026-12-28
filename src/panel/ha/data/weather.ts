import type { Connection, HassEntityAttributeBase, HassEntityBase } from "home-assistant-js-websocket";

/** WeatherEntityFeature: which forecasts an entity offers. */
export const WEATHER_SUPPORT_FORECAST_DAILY = 1;
export const WEATHER_SUPPORT_FORECAST_HOURLY = 2;
export const WEATHER_SUPPORT_FORECAST_TWICE_DAILY = 4;

interface WeatherEntityAttributes extends HassEntityAttributeBase {
  temperature?: number;
  temperature_unit?: string;
  humidity?: number;
  wind_speed?: number;
  wind_speed_unit?: string;
  wind_bearing?: number | string;
}

/** The state is the condition, such as `sunny` or `rainy`. */
export interface WeatherEntity extends HassEntityBase {
  attributes: WeatherEntityAttributes;
}

export type ForecastType = "daily" | "hourly" | "twice_daily";

/** One step of a forecast, in the units of the entity. */
export interface ForecastAttribute {
  /** ISO time the step starts at. */
  datetime: string;
  condition?: string;
  temperature: number;
  templow?: number;
  precipitation?: number;
  precipitation_probability?: number;
  /** Only in `twice_daily` forecasts: day or night. */
  is_daytime?: boolean;
}

export interface ForecastEvent {
  type: ForecastType;
  forecast: ForecastAttribute[] | null;
}

/**
 * Subscribes to a forecast of a weather entity (`weather/subscribe_forecast`):
 * HA sends it at once and again whenever it changes.
 */
export function subscribeForecast(
  connection: Pick<Connection, "subscribeMessage">,
  entityId: string,
  forecastType: ForecastType,
  callback: (event: ForecastEvent) => void,
): Promise<() => Promise<void>> {
  return connection.subscribeMessage<ForecastEvent>(callback, {
    type: "weather/subscribe_forecast",
    entity_id: entityId,
    forecast_type: forecastType,
  });
}
