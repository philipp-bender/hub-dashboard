"""Websocket commands of Hub Dashboard (spec section 11)."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from .const import CONFIG_STORAGE_VERSION, DATA_CONFIG_STORE, EXPORT_FORMAT
from .store import ConfigStore, HubConfig, RevisionConflict, UnsupportedVersion, migrate_config

ERR_REVISION_CONFLICT = "revision_conflict"
ERR_INVALID_FORMAT = "invalid_format"
ERR_UNSUPPORTED_VERSION = "unsupported_version"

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
            vol.Optional("menu_hidden_rooms"): _STRINGS,
            vol.Optional("floor_order"): _STRINGS,
            vol.Optional("room_order"): {str: _STRINGS},
            vol.Optional("page_order"): _STRINGS,
            vol.Optional("quick_order"): _STRINGS,
            vol.Optional("quick_hidden"): _STRINGS,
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
    websocket_api.async_register_command(hass, ws_config_export)
    websocket_api.async_register_command(hass, ws_config_import)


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


@websocket_api.websocket_command({vol.Required("type"): "hub_dashboard/config/export"})
@websocket_api.require_admin
@callback
def ws_config_export(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Send the stored document as a file to download: marked, with its schema version."""
    config = {key: value for key, value in _store(hass).config.items() if key != "revision"}
    connection.send_result(
        msg["id"], {"format": EXPORT_FORMAT, "version": CONFIG_STORAGE_VERSION, "config": config}
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "hub_dashboard/config/import",
        vol.Required("document"): dict,
        vol.Optional("dry_run", default=False): bool,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_config_import(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Replace the whole configuration with an exported one (spec section 9).

    The format and schema version are checked first: an older version is
    migrated, an unknown or newer one rejected. With `dry_run` nothing is
    saved; the answer holds the configuration the import would store, so the
    panel can sum it up before the user confirms.
    """
    document = msg["document"]
    if document.get("format") != EXPORT_FORMAT or not isinstance(document.get("config"), dict):
        connection.send_error(msg["id"], ERR_INVALID_FORMAT, "This is not a Hub Dashboard configuration")
        return
    try:
        migrated = migrate_config(document.get("version"), document["config"])
    except UnsupportedVersion:
        connection.send_error(
            msg["id"], ERR_UNSUPPORTED_VERSION, "The configuration comes from an unknown or newer version"
        )
        return
    try:
        config = CONFIG_SCHEMA({key: value for key, value in migrated.items() if key != "revision"})
    except vol.Invalid as err:
        connection.send_error(msg["id"], ERR_INVALID_FORMAT, f"The configuration is not valid: {err}")
        return
    store = _store(hass)
    if msg["dry_run"]:
        connection.send_result(msg["id"], {"config": store.prune(config)})
        return
    imported = await store.async_import(config)
    connection.send_result(msg["id"], {"revision": imported["revision"]})
