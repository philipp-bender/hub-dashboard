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

/** HA's state colours of the HVAC modes. */
const MODE_COLORS: Record<HvacMode, string> = {
  heat: "#ff9800",
  cool: "#2196f3",
  heat_cool: "#ffc107",
  dry: "#ffc107",
  auto: "#4caf50",
  fan_only: "#00bcd4",
  off: "#bdbdbd",
};

/**
 * The colour of card and ring: that of the mode, a device that can only cool
 * counting as cooling on auto, as `sliderMode` has it; grey while it is off.
 */
export function modeColor(entity: ClimateEntity): string {
  if (entity.state === "off") return MODE_COLORS.off;
  if (sliderMode(entity) === "end") return MODE_COLORS.cool;
  if (sliderMode(entity) === "start") return MODE_COLORS.heat;
  return MODE_COLORS[entity.state as HvacMode] ?? MODE_COLORS.off;
}
