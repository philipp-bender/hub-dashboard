"""The Hub Dashboard integration."""

from __future__ import annotations

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from .const import DATA_CONFIG_STORE
from .panel import async_register_panel, async_register_static_path, async_remove_panel
from .store import ConfigStore
from .websocket import async_register_commands


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up Hub Dashboard from a config entry."""
    # The store outlives a reload, so open subscriptions keep receiving changes.
    if DATA_CONFIG_STORE not in hass.data:
        store = ConfigStore(hass)
        await store.async_load()
        hass.data[DATA_CONFIG_STORE] = store
        async_register_commands(hass)
    await async_register_static_path(hass)
    await async_register_panel(hass)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload a config entry."""
    async_remove_panel(hass)
    return True
