import type { EnergyPreferences } from "../../energy/energy";
import type { HomeAssistant } from "../types";

type CallWS = Pick<HomeAssistant, "callWS">;

/**
 * The energy settings (`energy/get_prefs`); `null` while they are not set
 * up, which HA answers with an error, or the energy integration is not
 * loaded. Every user may read them.
 */
export async function fetchEnergyPrefs(hass: CallWS): Promise<EnergyPreferences | null> {
  try {
    return await hass.callWS<EnergyPreferences>({ type: "energy/get_prefs" });
  } catch {
    return null;
  }
}

/**
 * How much an energy statistic grew today, since midnight in HA's time zone,
 * in kWh (`recorder/statistic_during_period`); `null` without data today.
 * Every user may read it.
 */
export async function fetchEnergyToday(hass: CallWS, statisticId: string): Promise<number | null> {
  const result = await hass.callWS<{ change?: number | null }>({
    type: "recorder/statistic_during_period",
    statistic_id: statisticId,
    calendar: { period: "day" },
    types: ["change"],
    units: { energy: "kWh" },
  });
  return result.change ?? null;
}
