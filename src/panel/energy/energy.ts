import type { HassEntity } from "home-assistant-js-websocket";

/**
 * One source of the HA energy settings, as `energy/get_prefs` sends it; only
 * the keys the Energie-Card reads. Since HA 2026.x a grid source is one
 * import/export pair, and a power sensor (`stat_rate`) is always one signed
 * sensor: HA makes a template sensor of the other ways to set it up.
 */
export interface EnergySource {
  type: string;
  /** grid: import meter; solar: production meter; battery: energy out of the battery. */
  stat_energy_from?: string | null;
  /** grid: export meter; battery: energy into the battery; home: the whole home's consumption. */
  stat_energy_to?: string | null;
  /** battery, measured per direction instead of in total. */
  stat_energy_from_grid?: string;
  stat_energy_from_solar?: string;
  stat_energy_to_home?: string;
  stat_energy_to_grid?: string;
  /**
   * Power: grid positive while importing, battery positive while
   * discharging, solar while producing, home while consuming.
   */
  stat_rate?: string;
}

export interface EnergyPreferences {
  energy_sources: EnergySource[];
}

const ELECTRICITY_SOURCES = new Set(["grid", "solar", "battery", "home"]);

/**
 * Whether the energy settings are set up for electricity, so there is an
 * Energie-Themenseite (spec section 5). Gas and water alone give it nothing
 * to show.
 */
export function hasEnergyPage(prefs: EnergyPreferences | null | undefined): prefs is EnergyPreferences {
  return !!prefs?.energy_sources.some((source) => ELECTRICITY_SOURCES.has(source.type));
}

/** The four places power flows between, live in W. */
export type PowerNode = "grid" | "solar" | "battery" | "home";

/** The power sensors of each place, as entity ids. */
export type PowerSensors = Record<PowerNode, string[]>;

export function powerSensors(prefs: EnergyPreferences): PowerSensors {
  const sensors: PowerSensors = { grid: [], solar: [], battery: [], home: [] };
  for (const source of prefs.energy_sources) {
    if (ELECTRICITY_SOURCES.has(source.type) && source.stat_rate) {
      sensors[source.type as PowerNode].push(source.stat_rate);
    }
  }
  return sensors;
}

/** Every power sensor once, for subscribing to their states. */
export function powerSensorIds(sensors: PowerSensors): string[] {
  return [...new Set(Object.values(sensors).flat())];
}

const POWER_FACTORS: Record<string, number> = { mW: 0.001, W: 1, kW: 1e3, MW: 1e6, GW: 1e9 };

/** The power of one sensor in W; `undefined` while it has no number. A unit HA does not know counts as W. */
export function powerInWatts(stateObj: HassEntity | undefined): number | undefined {
  if (!stateObj) return undefined;
  const value = Number(stateObj.state);
  if (stateObj.state === "" || !Number.isFinite(value)) return undefined;
  const unit = stateObj.attributes.unit_of_measurement;
  return value * (typeof unit === "string" ? (POWER_FACTORS[unit] ?? 1) : 1);
}

/**
 * The power of each place in W, signed like `EnergySource.stat_rate`:
 * `undefined` where no sensor is set up or none has a number. Several
 * sensors of one place add up.
 */
export type LivePower = Partial<Record<PowerNode, number>>;

export function livePower(sensors: PowerSensors, states: Record<string, HassEntity>): LivePower {
  const sum = (entityIds: string[]) => {
    const values = entityIds.map((id) => powerInWatts(states[id])).filter((value) => value !== undefined);
    return values.length ? values.reduce((total, value) => total + value, 0) : undefined;
  };
  const power: LivePower = {};
  for (const node of ["grid", "solar", "battery"] as const) {
    const value = sum(sensors[node]);
    if (value !== undefined) power[node] = value;
  }
  // Without a sensor of its own, the home takes what the others give it; that needs the grid, which balances them.
  const home =
    sum(sensors.home) ??
    (power.grid === undefined ? undefined : power.grid + (power.solar ?? 0) + (power.battery ?? 0));
  if (home !== undefined) power.home = Math.max(0, home);
  return power;
}

/** Below this, a flow counts as none, so a sensor that jitters around 0 does not flicker. */
const FLOW_THRESHOLD = 1;

/** Which way power flows between a place and the home. */
export type FlowDirection = "to-home" | "from-home" | "none";

/**
 * The flow of the line from grid, solar or battery to the home: power into
 * the home is positive for each of them.
 */
export function flowDirection(watts: number | undefined): FlowDirection {
  if (watts === undefined || Math.abs(watts) < FLOW_THRESHOLD) return "none";
  return watts > 0 ? "to-home" : "from-home";
}

/** The meters behind each of today's figures, as statistic ids. */
export interface EnergyStatistics {
  fromGrid: string[];
  toGrid: string[];
  solar: string[];
  batteryOut: string[];
  batteryIn: string[];
  home: string[];
}

export function energyStatistics(prefs: EnergyPreferences): EnergyStatistics {
  const statistics: EnergyStatistics = { fromGrid: [], toGrid: [], solar: [], batteryOut: [], batteryIn: [], home: [] };
  const add = (key: keyof EnergyStatistics, ...ids: (string | null | undefined)[]) => {
    for (const id of ids) if (id) statistics[key].push(id);
  };
  for (const source of prefs.energy_sources) {
    switch (source.type) {
      case "grid":
        add("fromGrid", source.stat_energy_from);
        add("toGrid", source.stat_energy_to);
        break;
      case "solar":
        add("solar", source.stat_energy_from);
        break;
      case "battery":
        // In total, or per direction, from the battery's point of view.
        add("batteryOut", source.stat_energy_from, source.stat_energy_to_home, source.stat_energy_to_grid);
        add("batteryIn", source.stat_energy_to, source.stat_energy_from_grid, source.stat_energy_from_solar);
        break;
      case "home":
        add("home", source.stat_energy_to);
        break;
    }
  }
  return statistics;
}

/** Every statistic once, for asking HA for today's change. */
export function statisticIds(statistics: EnergyStatistics): string[] {
  return [...new Set(Object.values(statistics).flat())];
}

/** Today's figures in kWh; `undefined` where no meter is set up or HA did not answer. */
export interface TodayEnergy {
  fromGrid?: number;
  toGrid?: number;
  solar?: number;
  consumption?: number;
}

/**
 * Today's figures from the change of each statistic since midnight, in kWh.
 * A statistic without a change today counts as 0, one HA could not give
 * (absent in `changes`) makes its figure unknown. The consumption is the
 * home meter's, if there is one, otherwise what came in from the grid, the
 * sun and the battery minus what went out to the grid and the battery.
 */
export function todayEnergy(
  statistics: EnergyStatistics,
  changes: Record<string, number | null | undefined>,
): TodayEnergy {
  const sum = (ids: string[]) => {
    if (!ids.length || ids.some((id) => !(id in changes))) return undefined;
    return ids.reduce((total, id) => total + (changes[id] ?? 0), 0);
  };
  const today: TodayEnergy = {
    fromGrid: sum(statistics.fromGrid),
    toGrid: sum(statistics.toGrid),
    solar: sum(statistics.solar),
  };
  if (statistics.home.length) {
    today.consumption = sum(statistics.home);
  } else if (statistics.fromGrid.length || statistics.solar.length) {
    // A meter that is not set up adds nothing; one that is but has no answer leaves the sum unknown.
    const terms = [
      statistics.fromGrid,
      statistics.solar,
      statistics.batteryOut,
      statistics.toGrid,
      statistics.batteryIn,
    ].map((ids) => (ids.length ? sum(ids) : 0));
    if (terms.every((term) => term !== undefined)) {
      const [fromGrid, solar, batteryOut, toGrid, batteryIn] = terms as number[];
      today.consumption = Math.max(0, fromGrid + solar + batteryOut - toGrid - batteryIn);
    }
  }
  return Object.fromEntries(Object.entries(today).filter(([, value]) => value !== undefined)) as TodayEnergy;
}

/** Power for the flow graphic: W below 1 kW, kW with one decimal above, without a sign. */
export function formatPower(watts: number, language?: string): string {
  const value = Math.abs(watts);
  if (value < 1000) return `${new Intl.NumberFormat(language, { maximumFractionDigits: 0 }).format(value)} W`;
  return `${new Intl.NumberFormat(language, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value / 1000)} kW`;
}

/** Energy in kWh with one decimal. */
export function formatEnergy(kWh: number, language?: string): string {
  return `${new Intl.NumberFormat(language, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(kWh)} kWh`;
}
