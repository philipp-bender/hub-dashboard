import { describe, expect, it } from "vitest";
import type { HassEntity } from "home-assistant-js-websocket";
import { FALLBACK_ICON, stateIcon } from "./state-icon";

function entity(entity_id: string, state: string, attributes: Record<string, unknown> = {}): HassEntity {
  return {
    entity_id,
    state,
    attributes,
    last_changed: "",
    last_updated: "",
    context: { id: "", parent_id: null, user_id: null },
  };
}

describe("stateIcon", () => {
  it("uses the icon from the entity registry first", () => {
    const stateObj = entity("light.spots", "on", { icon: "mdi:ceiling-light" });
    expect(stateIcon("light.spots", stateObj, "mdi:spotlight")).toBe("mdi:spotlight");
  });

  it("uses the icon the integration sets when the registry has none", () => {
    const stateObj = entity("light.spots", "on", { icon: "mdi:ceiling-light" });
    expect(stateIcon("light.spots", stateObj, null)).toBe("mdi:ceiling-light");
  });

  it("follows the state of lights, switches, helpers and fans", () => {
    expect(stateIcon("light.a", entity("light.a", "on"))).toBe("mdi:lightbulb");
    expect(stateIcon("light.a", entity("light.a", "off"))).toBe("mdi:lightbulb-off");
    expect(stateIcon("switch.a", entity("switch.a", "on"))).toBe("mdi:toggle-switch-variant");
    expect(stateIcon("input_boolean.a", entity("input_boolean.a", "off"))).toBe("mdi:close-circle-outline");
    expect(stateIcon("fan.a", entity("fan.a", "on"))).toBe("mdi:fan");
  });

  it("follows the state and device class of media players", () => {
    expect(stateIcon("media_player.a", entity("media_player.a", "playing"))).toBe("mdi:cast-connected");
    expect(stateIcon("media_player.a", entity("media_player.a", "off"))).toBe("mdi:cast-off");
    const tv = (state: string) => entity("media_player.tv", state, { device_class: "tv" });
    expect(stateIcon("media_player.tv", tv("paused"))).toBe("mdi:television");
    expect(stateIcon("media_player.tv", tv("standby"))).toBe("mdi:television-off");
    const speaker = entity("media_player.s", "idle", { device_class: "speaker" });
    expect(stateIcon("media_player.s", speaker)).toBe("mdi:speaker");
  });

  it("follows the state of locks", () => {
    expect(stateIcon("lock.a", entity("lock.a", "locked"))).toBe("mdi:lock");
    expect(stateIcon("lock.a", entity("lock.a", "unlocked"))).toBe("mdi:lock-open-variant");
    expect(stateIcon("lock.a", entity("lock.a", "jammed"))).toBe("mdi:lock-alert");
    expect(stateIcon("lock.a", entity("lock.a", "locking"))).toBe("mdi:lock-clock");
    expect(stateIcon("lock.a", entity("lock.a", "unavailable"))).toBe("mdi:lock");
  });

  it("gives thermostats the thermostat icon, on or off", () => {
    expect(stateIcon("climate.a", entity("climate.a", "heat"))).toBe("mdi:thermostat");
    expect(stateIcon("climate.a", entity("climate.a", "off"))).toBe("mdi:thermostat");
  });

  it("follows the condition of weather entities", () => {
    expect(stateIcon("weather.home", entity("weather.home", "sunny"))).toBe("mdi:weather-sunny");
    expect(stateIcon("weather.home", entity("weather.home", "clear-night"))).toBe("mdi:weather-night");
    expect(stateIcon("weather.home", entity("weather.home", "unavailable"))).toBe("mdi:weather-cloudy-alert");
  });

  it("uses the device class of switches and covers", () => {
    expect(stateIcon("switch.a", entity("switch.a", "off", { device_class: "outlet" }))).toBe("mdi:power-plug-off");
    expect(stateIcon("cover.a", entity("cover.a", "open", { device_class: "shutter" }))).toBe(
      "mdi:window-shutter-open",
    );
    expect(stateIcon("cover.a", entity("cover.a", "closed", { device_class: "shade" }))).toBe(
      "mdi:roller-shade-closed",
    );
    expect(stateIcon("cover.a", entity("cover.a", "closed", { device_class: "blind" }))).toBe(
      "mdi:blinds-horizontal-closed",
    );
  });

  it("treats moving and partly open covers as open", () => {
    expect(stateIcon("cover.a", entity("cover.a", "closing", { device_class: "shutter" }))).toBe(
      "mdi:window-shutter-open",
    );
  });

  it("falls back to the domain for an unknown device class", () => {
    expect(stateIcon("cover.a", entity("cover.a", "closed", { device_class: "something" }))).toBe("mdi:window-closed");
  });

  it("shows the inactive icon for unavailable entities and those without a state", () => {
    expect(stateIcon("light.a", entity("light.a", "unavailable"))).toBe("mdi:lightbulb-off");
    expect(stateIcon("light.a", undefined)).toBe("mdi:lightbulb-off");
    expect(stateIcon("cover.a", entity("cover.a", "unavailable", { device_class: "shutter" }))).toBe(
      "mdi:window-shutter",
    );
  });

  it("gives scenes one icon, whatever their state (the time they were last activated)", () => {
    expect(stateIcon("scene.a", entity("scene.a", "2026-12-27T08:00:00+00:00"))).toBe("mdi:palette");
    expect(stateIcon("scene.a", entity("scene.a", "unknown"))).toBe("mdi:palette");
  });

  it("falls back to a generic icon for other domains", () => {
    expect(stateIcon("vacuum.a", entity("vacuum.a", "docked"))).toBe(FALLBACK_ICON);
  });
});
