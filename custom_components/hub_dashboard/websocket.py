"""Websocket commands of Hub Dashboard (spec section 11)."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from .const import DATA_CONFIG_STORE
from .store import ConfigStore, HubConfig, RevisionConflict

ERR_REVISION_CONFLICT = "revision_conflict"

# Cells wide by high. Which sizes a card offers depends on its kind and is up
# to the panel, so a new card size needs no change here.
_SIZE = vol.Match(r"^[1-9]x[1-9]$")
_STRINGS = [str]

_PLACEMENT = vol.Schema(
    {
        vol.Optional("size"): _SIZE,
        vol.Optional("name"): vol.Any(str, None),
        vol.Optional("icon"): vol.Any(str, None),
    }
)

_ROOM_VIEW = vol.Schema(
    {
        vol.Optional("section_order"): _STRINGS,
        vol.Optional("hidden_sections"): _STRINGS,
        vol.Optional("order"): {str: _STRINGS},
        vol.Optional("hidden"): _STRINGS,
        vol.Optional("added"): {str: str},
        vol.Optional("placements"): {str: _PLACEMENT},
    }
)

_TOPIC_PAGE = vol.Schema(
    {
        vol.Required("id"): str,
        vol.Required("title"): str,
        vol.Optional("icon"): vol.Any(str, None),
        vol.Optional("sections"): [
            {
                vol.Required("id"): str,
                vol.Required("title"): str,
                vol.Optional("items"): [_PLACEMENT.extend({vol.Required("entity"): str})],
            }
        ],
    }
)

CONFIG_SCHEMA = vol.Schema(
    {
        vol.Optional("revision"): int,
        vol.Optional("start_page"): vol.Any(str, None),
        vol.Optional("room_views"): {str: _ROOM_VIEW},
        vol.Optional("topic_pages"): [_TOPIC_PAGE],
        vol.Optional("energy_page"): {vol.Optional("hidden"): bool},
        vol.Optional("navigation"): {
            vol.Optional("hidden_rooms"): _STRINGS,
            vol.Optional("room_order"): {str: _STRINGS},
            vol.Optional("page_order"): _STRINGS,
        },
        vol.Optional("chips"): {
            vol.Optional("order"): _STRINGS,
            vol.Optional("hidden"): _STRINGS,
        },
    }
)


@callback
def async_register_commands(hass: HomeAssistant) -> None:
    """Register the websocket commands."""
    websocket_api.async_register_command(hass, ws_config_subscribe)
    websocket_api.async_register_command(hass, ws_config_save)
    websocket_api.async_register_command(hass, ws_config_reset)


def _store(hass: HomeAssistant) -> ConfigStore:
    return hass.data[DATA_CONFIG_STORE]


@websocket_api.websocket_command({vol.Required("type"): "hub_dashboard/config/subscribe"})
@callback
def ws_config_subscribe(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Send the configuration now and after every change, to every user."""
    store = _store(hass)

    @callback
    def forward(config: HubConfig) -> None:
        connection.send_message(websocket_api.event_message(msg["id"], {"config": config}))

    connection.subscriptions[msg["id"]] = store.async_add_listener(forward)
    connection.send_result(msg["id"])
    forward(store.config)


@websocket_api.websocket_command(
    {
        vol.Required("type"): "hub_dashboard/config/save",
        vol.Required("revision"): int,
        vol.Required("config"): CONFIG_SCHEMA,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_config_save(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Replace the configuration, if it is based on the current revision."""
    try:
        config = await _store(hass).async_save(msg["revision"], msg["config"])
    except RevisionConflict:
        connection.send_error(
            msg["id"], ERR_REVISION_CONFLICT, "The configuration was changed in the meantime"
        )
        return
    connection.send_result(msg["id"], {"revision": config["revision"]})


@websocket_api.websocket_command({vol.Required("type"): "hub_dashboard/config/reset"})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_config_reset(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Go back to the configuration before the user changed anything."""
    config = await _store(hass).async_reset()
    connection.send_result(msg["id"], {"revision": config["revision"]})
