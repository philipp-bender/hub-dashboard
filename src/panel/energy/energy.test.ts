import { describe, expect, it } from "vitest";
import type { HassEntity } from "home-assistant-js-websocket";
import {
  energyStatistics,
  flowDirection,
  formatEnergy,
  formatPower,
  hasEnergyPage,
  livePower,
  powerInWatts,
  powerSensorIds,
  powerSensors,
  statisticIds,
  todayEnergy,
  type EnergyPreferences,
} from "./energy";

const prefs: EnergyPreferences = {
  energy_sources: [
    {
      type: "grid",
      stat_energy_from: "sensor.grid_import",
      stat_energy_to: "sensor.grid_export",
      stat_rate: "sensor.grid_power",
    },
    { type: "solar", stat_energy_from: "sensor.pv_energy", stat_rate: "sensor.pv_power" },
    {
      type: "battery",
      stat_energy_from: "sensor.battery_out",
      stat_energy_to: "sensor.battery_in",
      stat_rate: "sensor.battery_power",
    },
    { type: "gas", stat_energy_from: "sensor.gas" },
  ],
};

function power(state: string, unit = "W"): HassEntity {
  return {
    entity_id: "sensor.x",
    state,
    attributes: { unit_of_measurement: unit },
    last_changed: "",
    last_updated: "",
    context: { id: "", parent_id: null, user_id: null },
  };
}

describe("hasEnergyPage", () => {
  it("is there once the energy settings have an electricity source", () => {
    expect(hasEnergyPage(prefs)).toBe(true);
    expect(hasEnergyPage({ energy_sources: [{ type: "home", stat_energy_to: "sensor.home" }] })).toBe(true);
  });

  it("is not there without energy settings, or with gas and water only", () => {
    expect(hasEnergyPage(undefined)).toBe(false);
    expect(hasEnergyPage(null)).toBe(false);
    expect(hasEnergyPage({ energy_sources: [] })).toBe(false);
    expect(hasEnergyPage({ energy_sources: [{ type: "gas" }, { type: "water" }] })).toBe(false);
  });
});

describe("powerSensors", () => {
  it("takes the power sensor of every electricity source, once each", () => {
    const sensors = powerSensors({
      energy_sources: [
        ...prefs.energy_sources,
        { type: "grid", stat_energy_from: "sensor.grid_2", stat_rate: "sensor.grid_power_2" },
        { type: "solar", stat_energy_from: "sensor.pv_2" },
        { type: "gas", stat_energy_from: "sensor.gas", stat_rate: "sensor.gas_flow" },
      ],
    });
    expect(sensors).toEqual({
      grid: ["sensor.grid_power", "sensor.grid_power_2"],
      solar: ["sensor.pv_power"],
      battery: ["sensor.battery_power"],
      home: [],
    });
    expect(powerSensorIds({ ...sensors, home: ["sensor.grid_power"] })).toHaveLength(4);
  });
});

describe("powerInWatts", () => {
  it("converts kW and MW to W and takes an unknown unit as W", () => {
    expect(powerInWatts(power("1.5", "kW"))).toBe(1500);
    expect(powerInWatts(power("0.002", "MW"))).toBe(2000);
    expect(powerInWatts(power("230", "W"))).toBe(230);
    expect(powerInWatts(power("230", "VA"))).toBe(230);
  });

  it("has no number while the sensor is unavailable", () => {
    expect(powerInWatts(power("unavailable"))).toBeUndefined();
    expect(powerInWatts(power(""))).toBeUndefined();
    expect(powerInWatts(undefined)).toBeUndefined();
  });
});

describe("livePower", () => {
  const sensors = powerSensors(prefs);

  it("gives the home what the grid, the sun and the battery give it", () => {
    const states = {
      "sensor.grid_power": power("-1.2", "kW"),
      "sensor.pv_power": power("3000"),
      "sensor.battery_power": power("-800"),
    };
    expect(livePower(sensors, states)).toEqual({ grid: -1200, solar: 3000, battery: -800, home: 1000 });
  });

  it("takes the home's own sensor over the sum", () => {
    const states = { "sensor.grid_power": power("500"), "sensor.home_power": power("650") };
    expect(livePower({ ...sensors, home: ["sensor.home_power"] }, states)).toEqual({ grid: 500, home: 650 });
  });

  it("leaves the home unknown without the grid, which balances the others", () => {
    expect(livePower(sensors, { "sensor.pv_power": power("3000") })).toEqual({ solar: 3000 });
  });

  it("adds up several sensors of one place and skips those without a number", () => {
    const states = {
      "sensor.a": power("100"),
      "sensor.b": power("0.2", "kW"),
      "sensor.c": power("unavailable"),
    };
    expect(livePower({ grid: ["sensor.a", "sensor.b", "sensor.c"], solar: [], battery: [], home: [] }, states)).toEqual(
      { grid: 300, home: 300 },
    );
  });

  it("never gives the home less than nothing", () => {
    const states = { "sensor.grid_power": power("-500"), "sensor.pv_power": power("200") };
    expect(livePower(sensors, states).home).toBe(0);
  });
});

describe("flowDirection", () => {
  it("flows to the home when positive, from it when negative, and not at all around 0", () => {
    expect(flowDirection(250)).toBe("to-home");
    expect(flowDirection(-250)).toBe("from-home");
    expect(flowDirection(0.4)).toBe("none");
    expect(flowDirection(undefined)).toBe("none");
  });
});

describe("energyStatistics", () => {
  it("sorts the meters by what they measure", () => {
    expect(energyStatistics(prefs)).toEqual({
      fromGrid: ["sensor.grid_import"],
      toGrid: ["sensor.grid_export"],
      solar: ["sensor.pv_energy"],
      batteryOut: ["sensor.battery_out"],
      batteryIn: ["sensor.battery_in"],
      home: [],
    });
  });

  it("takes a battery measured per direction and leaves out what is missing", () => {
    const statistics = energyStatistics({
      energy_sources: [
        { type: "grid", stat_energy_from: null, stat_energy_to: "sensor.export" },
        {
          type: "battery",
          stat_energy_to_home: "sensor.to_home",
          stat_energy_to_grid: "sensor.to_grid",
          stat_energy_from_solar: "sensor.from_solar",
        },
        { type: "home", stat_energy_to: "sensor.home" },
      ],
    });
    expect(statistics).toEqual({
      fromGrid: [],
      toGrid: ["sensor.export"],
      solar: [],
      batteryOut: ["sensor.to_home", "sensor.to_grid"],
      batteryIn: ["sensor.from_solar"],
      home: ["sensor.home"],
    });
    expect(statisticIds(statistics)).toHaveLength(5);
  });
});

describe("todayEnergy", () => {
  const statistics = energyStatistics(prefs);
  const changes = {
    "sensor.grid_import": 4,
    "sensor.grid_export": 6,
    "sensor.pv_energy": 12.5,
    "sensor.battery_out": 2,
    "sensor.battery_in": 3,
  };

  it("works out the consumption from what came in and went out", () => {
    expect(todayEnergy(statistics, changes)).toEqual({ fromGrid: 4, toGrid: 6, solar: 12.5, consumption: 9.5 });
  });

  it("takes the home meter's consumption if there is one", () => {
    expect(todayEnergy({ ...statistics, home: ["sensor.home"] }, { ...changes, "sensor.home": 8 })).toEqual({
      fromGrid: 4,
      toGrid: 6,
      solar: 12.5,
      consumption: 8,
    });
  });

  it("counts a meter without a change today as 0", () => {
    expect(todayEnergy(statistics, { ...changes, "sensor.pv_energy": null, "sensor.grid_export": null })).toEqual({
      fromGrid: 4,
      toGrid: 0,
      solar: 0,
      consumption: 3,
    });
  });

  it("leaves a figure unknown when HA did not answer for one of its meters", () => {
    const { "sensor.battery_in": _, "sensor.grid_import": __, ...rest } = changes;
    expect(todayEnergy(statistics, rest)).toEqual({ toGrid: 6, solar: 12.5 });
  });

  it("has no figures without meters", () => {
    expect(todayEnergy(energyStatistics({ energy_sources: [{ type: "solar", stat_energy_from: "" }] }), {})).toEqual(
      {},
    );
  });
});

describe("formatPower and formatEnergy", () => {
  it("shows W below 1 kW and kW above, without a sign", () => {
    expect(formatPower(850.4, "de")).toBe("850 W");
    expect(formatPower(-1234, "de")).toBe("1,2 kW");
    expect(formatPower(1000, "en")).toBe("1.0 kW");
  });

  it("shows kWh with one decimal", () => {
    expect(formatEnergy(12.345, "de")).toBe("12,3 kWh");
    expect(formatEnergy(0, "en")).toBe("0.0 kWh");
  });
});
