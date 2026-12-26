"""Register the Hub Dashboard sidebar panel and its static files."""

from __future__ import annotations

from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import HomeAssistant
from homeassistant.loader import async_get_integration

from .const import (
    DATA_STATIC_REGISTERED,
    DOMAIN,
    FRONTEND_DIR,
    PANEL_ELEMENT,
    PANEL_ICON,
    PANEL_TITLE,
    PANEL_URL_PATH,
    STATIC_URL,
    frontend_filename,
)


async def async_register_static_path(hass: HomeAssistant) -> None:
    """Serve the frontend directory, once per Home Assistant start.

    A static path cannot be removed again, so reloading the config entry
    must not register it a second time.
    """
    if hass.data.get(DATA_STATIC_REGISTERED):
        return
    await hass.http.async_register_static_paths(
        [
            StaticPathConfig(
                STATIC_URL,
                str(Path(__file__).parent / FRONTEND_DIR),
                cache_headers=True,
            )
        ]
    )
    hass.data[DATA_STATIC_REGISTERED] = True


async def async_register_panel(hass: HomeAssistant) -> None:
    """Add the panel to the sidebar."""
    integration = await async_get_integration(hass, DOMAIN)
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_URL_PATH,
        webcomponent_name=PANEL_ELEMENT,
        sidebar_title=PANEL_TITLE,
        sidebar_icon=PANEL_ICON,
        module_url=f"{STATIC_URL}/{frontend_filename(str(integration.version))}",
        require_admin=False,
        config_panel_domain=DOMAIN,
    )


def async_remove_panel(hass: HomeAssistant) -> None:
    """Remove the panel from the sidebar."""
    frontend.async_remove_panel(hass, PANEL_URL_PATH)
