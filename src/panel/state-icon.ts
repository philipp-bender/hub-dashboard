import type { HassEntity } from "home-assistant-js-websocket";
import { computeDomain } from "./ha/common/entity/compute_domain";

/** Icon for a domain, by whether the entity is on/open (`true`) or off/closed (`false`). */
type IconPair = [active: string, inactive: string];

const DOMAIN_ICONS: Record<string, IconPair> = {
  light: ["mdi:lightbulb", "mdi:lightbulb-off"],
  switch: ["mdi:toggle-switch-variant", "mdi:toggle-switch-variant-off"],
  input_boolean: ["mdi:check-circle-outline", "mdi:close-circle-outline"],
  fan: ["mdi:fan", "mdi:fan-off"],
  cover: ["mdi:window-open", "mdi:window-closed"],
  scene: ["mdi:palette", "mdi:palette"],
  climate: ["mdi:thermostat", "mdi:thermostat"],
  media_player: ["mdi:cast-connected", "mdi:cast-off"],
};

const SWITCH_DEVICE_CLASS_ICONS: Record<string, IconPair> = {
  outlet: ["mdi:power-plug", "mdi:power-plug-off"],
};

const COVER_DEVICE_CLASS_ICONS: Record<string, IconPair> = {
  awning: ["mdi:awning-outline", "mdi:storefront-outline"],
  blind: ["mdi:blinds-horizontal", "mdi:blinds-horizontal-closed"],
  curtain: ["mdi:curtains", "mdi:curtains-closed"],
  damper: ["mdi:circle", "mdi:circle-slice-8"],
  door: ["mdi:door-open", "mdi:door-closed"],
  garage: ["mdi:garage-open", "mdi:garage"],
  gate: ["mdi:gate-open", "mdi:gate"],
  shade: ["mdi:roller-shade", "mdi:roller-shade-closed"],
  shutter: ["mdi:window-shutter-open", "mdi:window-shutter"],
  window: ["mdi:window-open", "mdi:window-closed"],
};

const MEDIA_PLAYER_DEVICE_CLASS_ICONS: Record<string, IconPair> = {
  tv: ["mdi:television", "mdi:television-off"],
  speaker: ["mdi:speaker", "mdi:speaker-off"],
  receiver: ["mdi:audio-video", "mdi:audio-video-off"],
};

/** States in which a media player is off, as HA draws its icon. */
const MEDIA_PLAYER_OFF_STATES = ["off", "standby", "unavailable", "unknown"];

/** Locks have more states than on and off; the icons follow HA's. */
const LOCK_ICONS: Record<string, string> = {
  locked: "mdi:lock",
  unlocked: "mdi:lock-open-variant",
  open: "mdi:lock-open-variant",
  jammed: "mdi:lock-alert",
  locking: "mdi:lock-clock",
  unlocking: "mdi:lock-clock",
  opening: "mdi:lock-clock",
};

/** Weather conditions, as HA draws them; a forecast step uses the same icons. */
const WEATHER_ICONS: Record<string, string> = {
  "clear-night": "mdi:weather-night",
  cloudy: "mdi:weather-cloudy",
  exceptional: "mdi:alert-circle-outline",
  fog: "mdi:weather-fog",
  hail: "mdi:weather-hail",
  lightning: "mdi:weather-lightning",
  "lightning-rainy": "mdi:weather-lightning-rainy",
  partlycloudy: "mdi:weather-partly-cloudy",
  pouring: "mdi:weather-pouring",
  rainy: "mdi:weather-rainy",
  snowy: "mdi:weather-snowy",
  "snowy-rainy": "mdi:weather-snowy-rainy",
  sunny: "mdi:weather-sunny",
  windy: "mdi:weather-windy",
  "windy-variant": "mdi:weather-windy-variant",
};

/** The icon of a weather condition; an unknown one gets a cloud with a question. */
export function weatherIcon(condition: string | undefined): string {
  return WEATHER_ICONS[condition ?? ""] ?? "mdi:weather-cloudy-alert";
}

/** Shown for a domain the table does not know. */
export const FALLBACK_ICON = "mdi:bookmark";

function isActive(domain: string, state: string | undefined): boolean {
  if (domain === "cover") return state === "open" || state === "opening" || state === "closing";
  if (domain === "media_player") return !!state && !MEDIA_PLAYER_OFF_STATES.includes(state);
  return state === "on";
}

/**
 * The icon for an entity, replacing HA's `ha-state-icon` (ADR 0003): the icon
 * set in the entity registry, then the icon the integration sets as an
 * attribute, then a table by domain, state and device class.
 */
export function stateIcon(entityId: string, stateObj?: HassEntity | null, registryIcon?: string | null): string {
  if (registryIcon) return registryIcon;

  const attributeIcon = stateObj?.attributes.icon;
  if (typeof attributeIcon === "string" && attributeIcon) return attributeIcon;

  const domain = computeDomain(entityId);
  if (domain === "lock") return LOCK_ICONS[stateObj?.state ?? ""] ?? "mdi:lock";
  if (domain === "weather") return weatherIcon(stateObj?.state);

  const deviceClass = stateObj?.attributes.device_class as string | undefined;
  const byDeviceClass: Record<string, IconPair> =
    {
      cover: COVER_DEVICE_CLASS_ICONS,
      switch: SWITCH_DEVICE_CLASS_ICONS,
      media_player: MEDIA_PLAYER_DEVICE_CLASS_ICONS,
    }[domain] ?? {};
  const icons = (deviceClass && byDeviceClass[deviceClass]) || DOMAIN_ICONS[domain];
  if (!icons) return FALLBACK_ICON;

  return isActive(domain, stateObj?.state) ? icons[0] : icons[1];
}
