import type { ClimateEntity, HvacMode } from "../../ha";
import type { CircularSliderMode } from "../../shared/circular-slider/circular-slider";

const SLIDER_MODES: Record<HvacMode, CircularSliderMode> = {
  auto: "full",
  cool: "end",
  dry: "full",
  fan_only: "full",
  heat: "start",
  heat_cool: "full",
  off: "full",
};

/**
 * How the ring is filled: up to the target while heating, down from it while
 * cooling. A device that can only heat or only cool counts as doing so while
 * it is off or on auto, as in HA's thermostat.
 */
export function sliderMode(entity: ClimateEntity): CircularSliderMode {
  const heatOrCool = (entity.attributes.hvac_modes ?? []).filter((mode) =>
    ["heat", "cool", "heat_cool"].includes(mode),
  );
  const mode = entity.state as HvacMode;
  const shown = heatOrCool.length === 1 && ["off", "auto"].includes(mode) ? heatOrCool[0] : mode;
  return SLIDER_MODES[shown] ?? "full";
}

/** The single target temperature, or `undefined` when the device has none or a range instead. */
export function targetTemperature(entity: ClimateEntity): number | undefined {
  const temperature = entity.attributes.temperature;
  return typeof temperature === "number" && Number.isFinite(temperature) ? temperature : undefined;
}

/** The step of the target temperature: the device's own, otherwise 0.5 °C or 1 °F. */
export function temperatureStep(entity: ClimateEntity, unit: string): number {
  return entity.attributes.target_temp_step || (unit === "°F" ? 1 : 0.5);
}
