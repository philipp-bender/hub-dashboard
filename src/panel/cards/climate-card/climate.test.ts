import { describe, expect, it } from "vitest";
import type { ClimateEntity } from "../../ha";
import { modeColor, sliderMode, targetTemperature, temperatureStep } from "./climate";

function climate(state: string, attributes: Partial<ClimateEntity["attributes"]> = {}): ClimateEntity {
  return {
    entity_id: "climate.office",
    state,
    attributes: { hvac_modes: ["off", "heat"], ...attributes },
    last_changed: "2026-12-28T08:00:00+00:00",
    last_updated: "2026-12-28T08:00:00+00:00",
    context: { id: "ctx", parent_id: null, user_id: null },
  } as ClimateEntity;
}

describe("climate card", () => {
  it("fills the ring up to the target while heating and down from it while cooling", () => {
    expect(sliderMode(climate("heat"))).toBe("start");
    expect(sliderMode(climate("cool", { hvac_modes: ["off", "cool"] }))).toBe("end");
    expect(sliderMode(climate("auto", { hvac_modes: ["auto", "heat", "cool"] }))).toBe("full");
  });

  it("treats off and auto as the only mode a device can heat or cool in", () => {
    expect(sliderMode(climate("off"))).toBe("start");
    expect(sliderMode(climate("auto", { hvac_modes: ["off", "auto", "cool"] }))).toBe("end");
    expect(sliderMode(climate("off", { hvac_modes: ["off", "heat", "cool"] }))).toBe("full");
  });

  it("has a target only for a single target temperature", () => {
    expect(targetTemperature(climate("heat", { temperature: 21.5 }))).toBe(21.5);
    expect(targetTemperature(climate("heat_cool", { target_temp_low: 20, target_temp_high: 24 }))).toBeUndefined();
    expect(targetTemperature(climate("heat", { temperature: null as unknown as number }))).toBeUndefined();
  });

  it("steps by the device's step, otherwise half a degree Celsius or a whole Fahrenheit", () => {
    expect(temperatureStep(climate("heat", { target_temp_step: 0.1 }), "°C")).toBe(0.1);
    expect(temperatureStep(climate("heat"), "°C")).toBe(0.5);
    expect(temperatureStep(climate("heat"), "°F")).toBe(1);
  });

  it("colours card and ring by what the device does, as HA does, and grey while it is off", () => {
    expect(modeColor(climate("heat"))).toBe("#ff9800");
    expect(modeColor(climate("cool", { hvac_modes: ["off", "cool"] }))).toBe("#2196f3");
    expect(modeColor(climate("auto", { hvac_modes: ["off", "auto", "cool"] }))).toBe("#2196f3");
    expect(modeColor(climate("auto", { hvac_modes: ["auto", "heat", "cool"] }))).toBe("#4caf50");
    expect(modeColor(climate("off"))).toBe("#bdbdbd");
  });
});
