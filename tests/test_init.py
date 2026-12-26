"""Tests for loading and unloading Hub Dashboard."""

from pathlib import Path

from homeassistant.components.frontend import DATA_PANELS
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant
from homeassistant.loader import async_get_integration
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.typing import ClientSessionGenerator

from custom_components.hub_dashboard.const import (
    DOMAIN,
    PANEL_URL_PATH,
    STATIC_URL,
    frontend_filename,
)

PACKAGE_JSON = Path(__file__).parents[1] / "package.json"


async def _module_url(hass: HomeAssistant) -> str:
    integration = await async_get_integration(hass, DOMAIN)
    return f"{STATIC_URL}/{frontend_filename(str(integration.version))}"


async def test_setup_registers_panel(
    hass: HomeAssistant, config_entry: MockConfigEntry
) -> None:
    """Loading the entry adds the panel to the sidebar."""
    config_entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(config_entry.entry_id)
    await hass.async_block_till_done()

    assert config_entry.state is ConfigEntryState.LOADED
    panel = hass.data[DATA_PANELS][PANEL_URL_PATH]
    assert panel.component_name == "custom"
    assert panel.sidebar_title == "Hub Dashboard"
    assert panel.require_admin is False
    assert panel.config_panel_domain == DOMAIN

    custom = panel.config["_panel_custom"]
    assert custom["name"] == "hd-panel"
    assert custom["module_url"] == await _module_url(hass)
    assert custom["embed_iframe"] is False
    # Not passed by us; Home Assistant fills in its default.
    assert custom["handle_safe_area"] is False


async def test_unload_removes_panel(
    hass: HomeAssistant, config_entry: MockConfigEntry
) -> None:
    """Unloading the entry removes the panel."""
    config_entry.add_to_hass(hass)
    await hass.config_entries.async_setup(config_entry.entry_id)
    await hass.async_block_till_done()

    assert await hass.config_entries.async_unload(config_entry.entry_id)
    await hass.async_block_till_done()

    assert config_entry.state is ConfigEntryState.NOT_LOADED
    assert PANEL_URL_PATH not in hass.data[DATA_PANELS]


async def test_reload_keeps_working(
    hass: HomeAssistant, config_entry: MockConfigEntry
) -> None:
    """Reloading does not register the static path a second time."""
    config_entry.add_to_hass(hass)
    await hass.config_entries.async_setup(config_entry.entry_id)
    await hass.async_block_till_done()

    assert await hass.config_entries.async_reload(config_entry.entry_id)
    await hass.async_block_till_done()

    assert config_entry.state is ConfigEntryState.LOADED
    assert PANEL_URL_PATH in hass.data[DATA_PANELS]


async def test_frontend_file_is_served(
    hass: HomeAssistant,
    config_entry: MockConfigEntry,
    hass_client: ClientSessionGenerator,
) -> None:
    """The versioned frontend file exists and is served at module_url."""
    config_entry.add_to_hass(hass)
    await hass.config_entries.async_setup(config_entry.entry_id)
    await hass.async_block_till_done()

    client = await hass_client()
    response = await client.get(await _module_url(hass))

    assert response.status == 200
    assert "hd-panel" in await response.text()


async def test_versions_match(hass: HomeAssistant) -> None:
    """package.json and manifest.json carry the same version."""
    import json

    integration = await async_get_integration(hass, DOMAIN)
    package = json.loads(PACKAGE_JSON.read_text())

    assert str(integration.version) == package["version"]
