// The demo house: floors, Räume, which demo entity belongs where, and the
// states it starts in. Running it again brings the house back to this state.

/** Floors in the order the dashboard should show them, top floor first. */
export const FLOORS = [
  { name: "Obergeschoss", level: 1, icon: "mdi:home-floor-1" },
  { name: "Erdgeschoss", level: 0, icon: "mdi:home-floor-0" },
  { name: "Keller", level: -1, icon: "mdi:home-floor-negative-1" },
];

/** `floor: null` puts a Raum on no floor; `icon: null` shows the fallback icon. */
export const ROOMS = [
  {
    name: "Wohnzimmer",
    icon: "mdi:sofa",
    floor: "Erdgeschoss",
    temperature: "sensor.demo_wohnzimmer_temperatur",
    humidity: "sensor.demo_wohnzimmer_luftfeuchte",
    entities: [
      "light.demo_wohnzimmer_decke",
      "light.demo_wohnzimmer_spots",
      "light.demo_wohnzimmer_stehlampe",
      "switch.demo_wohnzimmer_weihnachtsbaum",
      "cover.demo_wohnzimmer_rollo_terrasse",
      "cover.demo_wohnzimmer_rollo_fenster",
      "scene.fernsehabend",
      "scene.alles_hell",
      "media_player.demo_wohnzimmer_fernseher",
      "climate.fussbodenheizung",
      "sensor.demo_wohnzimmer_temperatur",
      "sensor.demo_wohnzimmer_luftfeuchte",
    ],
  },
  {
    name: "Küche",
    icon: "mdi:stove",
    floor: "Erdgeschoss",
    entities: [
      "light.demo_kueche_arbeitslicht",
      "light.demo_kueche_esstisch",
      "switch.demo_kueche_radio_steckdose",
      "media_player.demo_kueche_radio",
    ],
  },
  {
    name: "Büro",
    icon: "mdi:desk",
    floor: "Erdgeschoss",
    entities: ["light.demo_buero_schreibtisch", "switch.demo_buero_drucker"],
  },
  {
    name: "Flur",
    icon: null,
    floor: "Erdgeschoss",
    entities: ["light.demo_flur_decke", "binary_sensor.demo_flur_haustuer", "lock.demo_flur_haustuer"],
  },
  {
    name: "Schlafzimmer",
    icon: "mdi:bed",
    floor: "Obergeschoss",
    temperature: "sensor.demo_schlafzimmer_temperatur",
    entities: [
      "light.demo_schlafzimmer_nachttisch_links",
      "light.demo_schlafzimmer_nachttisch_rechts",
      "light.alle_lichter_schlafzimmer",
      "cover.demo_schlafzimmer_rollo",
      "climate.heizkorper",
      "sensor.demo_schlafzimmer_temperatur",
    ],
  },
  {
    name: "Kinderzimmer",
    icon: "mdi:teddy-bear",
    floor: "Obergeschoss",
    entities: ["light.demo_kinderzimmer_decke", "light.demo_kinderzimmer_sternenhimmel"],
  },
  {
    name: "Bad",
    icon: "mdi:shower",
    floor: "Obergeschoss",
    entities: ["light.demo_bad_spiegel", "fan.demo_bad_luefter", "binary_sensor.demo_bad_fenster"],
  },
  { name: "Waschküche", icon: "mdi:washing-machine", floor: "Keller", entities: ["light.demo_waschkueche_decke"] },
  {
    name: "Garten",
    icon: "mdi:tree",
    floor: null,
    entities: [
      "light.demo_garten_weg",
      "switch.demo_garten_brunnen",
      "cover.demo_garten_markise",
      "cover.demo_garten_garagentor",
      "lock.demo_garten_gartentor",
      "switch.demo_garten_wetterdienst",
      "switch.demo_garten_wetterstation",
    ],
  },
];

/** Service calls that set the starting states: some lights on, shutters half open. */
export const START_STATES = [
  ["light", "turn_off", { entity_id: "all" }],
  ["switch", "turn_off", { entity_id: "all" }],
  ["fan", "turn_off", { entity_id: "fan.demo_bad_luefter" }],
  ["light", "turn_on", { entity_id: "light.demo_wohnzimmer_decke", brightness_pct: 70, color_temp_kelvin: 2700 }],
  ["light", "turn_on", { entity_id: "light.demo_wohnzimmer_stehlampe" }],
  ["light", "turn_on", { entity_id: "light.demo_kueche_arbeitslicht", brightness_pct: 100 }],
  ["light", "turn_on", { entity_id: "light.demo_schlafzimmer_nachttisch_links", brightness_pct: 30 }],
  ["light", "turn_on", { entity_id: "light.demo_garten_weg" }],
  ["switch", "turn_on", { entity_id: "switch.demo_wohnzimmer_weihnachtsbaum" }],
  ["cover", "set_cover_position", { entity_id: "cover.demo_wohnzimmer_rollo_terrasse", position: 100 }],
  ["cover", "set_cover_position", { entity_id: "cover.demo_wohnzimmer_rollo_fenster", position: 40 }],
  ["cover", "set_cover_position", { entity_id: "cover.demo_schlafzimmer_rollo", position: 0 }],
  ["cover", "set_cover_position", { entity_id: "cover.demo_garten_markise", position: 0 }],
  ["climate", "set_temperature", { entity_id: "climate.fussbodenheizung", temperature: 22, hvac_mode: "heat" }],
  ["climate", "set_temperature", { entity_id: "climate.heizkorper", temperature: 18, hvac_mode: "heat" }],
  ["lock", "lock", { entity_id: "lock.demo_flur_haustuer" }],
  ["lock", "unlock", { entity_id: "lock.demo_garten_gartentor" }],
  ["switch", "turn_on", { entity_id: "switch.demo_kueche_radio_steckdose" }],
  ["switch", "turn_on", { entity_id: "switch.demo_garten_wetterdienst" }],
  ["switch", "turn_on", { entity_id: "switch.demo_garten_wetterstation" }],
  ["media_player", "media_play", { entity_id: "media_player.demo_kueche_radio" }],
  ["media_player", "volume_set", { entity_id: "media_player.demo_kueche_radio", volume_level: 0.4 }],
  ["media_player", "turn_on", { entity_id: "media_player.demo_wohnzimmer_fernseher" }],
  ["media_player", "select_source", { entity_id: "media_player.demo_wohnzimmer_fernseher", source: "TV" }],
  ["media_player", "volume_set", { entity_id: "media_player.demo_wohnzimmer_fernseher", volume_level: 0.25 }],
  ["media_player", "media_pause", { entity_id: "media_player.demo_wohnzimmer_fernseher" }],
];

/**
 * Sets the demo house up through Home Assistant's websocket API.
 * `callWS(message)` sends one command and resolves with its result.
 */
export async function setupDemo(callWS, log = console.log) {
  // Floors: create the missing ones, then put the demo floors first, in order.
  let floors = await callWS({ type: "config/floor_registry/list" });
  for (const floor of FLOORS) {
    const existing = floors.find((f) => f.name === floor.name);
    if (existing) {
      await callWS({ type: "config/floor_registry/update", floor_id: existing.floor_id, ...floor });
    } else {
      await callWS({ type: "config/floor_registry/create", ...floor });
      log(`Etage angelegt: ${floor.name}`);
    }
  }
  floors = await callWS({ type: "config/floor_registry/list" });
  const floorId = (name) => floors.find((f) => f.name === name)?.floor_id ?? null;
  const demoFloorIds = FLOORS.map((f) => floorId(f.name));
  await callWS({
    type: "config/floor_registry/reorder",
    floor_ids: [...demoFloorIds, ...floors.map((f) => f.floor_id).filter((id) => !demoFloorIds.includes(id))],
  });

  // Räume: create or update by name.
  const areas = await callWS({ type: "config/area_registry/list" });
  const entities = new Set((await callWS({ type: "config/entity_registry/list" })).map((e) => e.entity_id));
  for (const room of ROOMS) {
    const fields = { name: room.name, icon: room.icon, floor_id: room.floor ? floorId(room.floor) : null };
    const existing = areas.find((a) => a.name === room.name);
    // Creating a Raum takes no empty fields; updating one clears them.
    const area = existing
      ? await callWS({ type: "config/area_registry/update", area_id: existing.area_id, ...fields })
      : await callWS({
          type: "config/area_registry/create",
          ...Object.fromEntries(Object.entries(fields).filter(([, value]) => value !== null)),
        });
    if (!existing) log(`Raum angelegt: ${room.name}`);

    for (const entity_id of room.entities) {
      if (!entities.has(entity_id)) {
        log(`Fehlt (ist das Paket geladen?): ${entity_id}`);
        continue;
      }
      await callWS({ type: "config/entity_registry/update", entity_id, area_id: area.area_id });
    }
    // The sensors only count once they are in the area, so they are set after the entities.
    await callWS({
      type: "config/area_registry/update",
      area_id: area.area_id,
      temperature_entity_id: room.temperature ?? null,
      humidity_entity_id: room.humidity ?? null,
    });
  }

  for (const [domain, service, service_data] of START_STATES) {
    await callWS({ type: "call_service", domain, service, service_data });
  }

  await setupEnergy(callWS, log);
  log("Demo-Haus ist bereit.");
}

/** The meters of demo/packages/hub_demo_energy.yaml, by unique id; HA names their entities. */
const ENERGY_METERS = {
  fromGrid: "hub_demo_netzbezug",
  toGrid: "hub_demo_einspeisung",
  solar: "hub_demo_pv_ertrag",
  batteryOut: "hub_demo_batterie_entladen",
  batteryIn: "hub_demo_batterie_geladen",
};

/** Puts the demo's grid, solar and battery into the energy settings, replacing the sources there. */
async function setupEnergy(callWS, log) {
  const registry = await callWS({ type: "config/entity_registry/list" });
  const meter = Object.fromEntries(
    Object.entries(ENERGY_METERS).map(([key, uniqueId]) => [
      key,
      registry.find((entry) => entry.platform === "integration" && entry.unique_id === uniqueId)?.entity_id,
    ]),
  );
  const missing = Object.entries(meter).filter(([, entityId]) => !entityId);
  if (missing.length) {
    log(`Energie übersprungen, Zähler fehlen (ist das Paket hub_demo_energy geladen?): ${missing.map(([key]) => key)}`);
    return;
  }
  await callWS({
    type: "energy/save_prefs",
    energy_sources: [
      {
        type: "grid",
        stat_energy_from: meter.fromGrid,
        stat_energy_to: meter.toGrid,
        power_config: { stat_rate: "sensor.demo_netz_leistung" },
      },
      { type: "solar", stat_energy_from: meter.solar, stat_rate: "sensor.demo_pv_leistung" },
      {
        type: "battery",
        stat_energy_from: meter.batteryOut,
        stat_energy_to: meter.batteryIn,
        power_config: { stat_rate: "sensor.demo_batterie_leistung" },
      },
    ],
  });
  log("Energieeinstellungen gesetzt.");
}
