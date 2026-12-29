"""Tests for the configuration websocket commands."""

from typing import Any

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.helpers import area_registry as ar, entity_registry as er
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.typing import WebSocketGenerator

from custom_components.hub_dashboard.const import CONFIG_STORAGE_KEY


@pytest.fixture
async def loaded(hass: HomeAssistant, config_entry: MockConfigEntry) -> MockConfigEntry:
    """Hub Dashboard set up, with one area and one entity."""
    ar.async_get(hass).async_create("Wohnzimmer")
    er.async_get(hass).async_get_or_create("light", "demo", "ceiling", suggested_object_id="ceiling")
    config_entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(config_entry.entry_id)
    await hass.async_block_till_done()
    return config_entry


async def _subscribe(ws) -> int:
    await ws.send_json_auto_id({"type": "hub_dashboard/config/subscribe"})
    result = await ws.receive_json()
    assert result["success"]
    return result["id"]


async def _next_config(ws) -> dict[str, Any]:
    msg = await ws.receive_json()
    assert msg["type"] == "event"
    return msg["event"]["config"]


async def _save(ws, revision: int, config: dict[str, Any]) -> dict[str, Any]:
    await ws.send_json_auto_id(
        {"type": "hub_dashboard/config/save", "revision": revision, "config": config}
    )
    return await ws.receive_json()


@pytest.mark.usefixtures("loaded")
async def test_subscribe_sends_config_and_changes(
    hass: HomeAssistant, hass_ws_client: WebSocketGenerator
) -> None:
    """A subscriber gets the configuration at once, then every change."""
    ws = await hass_ws_client(hass)
    await _subscribe(ws)
    assert await _next_config(ws) == {"revision": 0}

    other = await hass_ws_client(hass)
    result = await _save(other, 0, {"room_views": {"wohnzimmer": {"hidden": ["light.ceiling"]}}})
    assert result["success"]
    assert result["result"] == {"revision": 1}

    assert await _next_config(ws) == {
        "revision": 1,
        "room_views": {"wohnzimmer": {"hidden": ["light.ceiling"]}},
    }


@pytest.mark.usefixtures("loaded")
async def test_subscribe_is_open_to_non_admins(
    hass: HomeAssistant, hass_ws_client: WebSocketGenerator, hass_read_only_access_token: str
) -> None:
    """Every user may see the configuration."""
    ws = await hass_ws_client(hass, hass_read_only_access_token)
    await _subscribe(ws)
    assert await _next_config(ws) == {"revision": 0}


@pytest.mark.usefixtures("loaded")
@pytest.mark.parametrize(
    "msg",
    [
        {"type": "hub_dashboard/config/save", "revision": 0, "config": {}},
        {"type": "hub_dashboard/config/reset"},
        {"type": "hub_dashboard/config/export"},
        {"type": "hub_dashboard/config/import", "document": {}},
    ],
)
async def test_writing_needs_admin(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    hass_read_only_access_token: str,
    msg: dict[str, Any],
) -> None:
    """Non-admins cannot change the configuration."""
    ws = await hass_ws_client(hass, hass_read_only_access_token)
    await ws.send_json_auto_id(msg)
    result = await ws.receive_json()

    assert not result["success"]
    assert result["error"]["code"] == "unauthorized"


@pytest.mark.usefixtures("loaded")
async def test_stale_revision_is_rejected(
    hass: HomeAssistant, hass_ws_client: WebSocketGenerator
) -> None:
    """A save based on an older revision fails and changes nothing."""
    ws = await hass_ws_client(hass)
    assert (await _save(ws, 0, {"room_views": {"wohnzimmer": {"hidden": ["light.ceiling"]}}}))[
        "success"
    ]

    result = await _save(ws, 0, {})

    assert not result["success"]
    assert result["error"]["code"] == "revision_conflict"
    await _subscribe(ws)
    assert (await _next_config(ws))["room_views"] == {"wohnzimmer": {"hidden": ["light.ceiling"]}}


@pytest.mark.usefixtures("loaded")
async def test_invalid_document_is_rejected(
    hass: HomeAssistant, hass_ws_client: WebSocketGenerator
) -> None:
    """The document must follow the schema."""
    ws = await hass_ws_client(hass)
    result = await _save(ws, 0, {"room_views": {"wohnzimmer": {"hidden": "light.ceiling"}}})

    assert not result["success"]
    assert result["error"]["code"] == "invalid_format"


@pytest.mark.usefixtures("loaded")
async def test_card_sizes_are_cells_wide_by_high(
    hass: HomeAssistant, hass_ws_client: WebSocketGenerator
) -> None:
    """Any size of cells wide by high is stored; which ones a card offers is up to the panel."""
    ws = await hass_ws_client(hass)
    topic_page = {
        "id": "abc",
        "title": "Wetter",
        "sections": [{"id": "s1", "title": "Heute", "items": [{"entity": "weather.home", "size": "4x2"}]}],
    }

    assert (await _save(ws, 0, {"topic_pages": [topic_page]}))["success"]

    topic_page["sections"][0]["items"][0]["size"] = "big"
    result = await _save(ws, 1, {"topic_pages": [topic_page]})
    assert not result["success"]
    assert result["error"]["code"] == "invalid_format"


@pytest.mark.usefixtures("loaded")
async def test_save_drops_deleted_entities_and_areas(
    hass: HomeAssistant, hass_ws_client: WebSocketGenerator
) -> None:
    """Entries for entities and areas that HA no longer knows are removed."""
    hass.states.async_set("light.yaml_only", "on")
    ws = await hass_ws_client(hass)

    result = await _save(
        ws,
        0,
        {
            "room_views": {
                "wohnzimmer": {
                    "hidden": ["light.ceiling", "light.gone", "light.yaml_only"],
                    "placements": {"light.gone": {"size": "2x2"}},
                },
                "deleted_room": {"hidden": ["light.ceiling"]},
                "other": {"hidden": ["light.gone"]},
            },
            "navigation": {
                "menu_hidden_rooms": ["deleted_room"],
                "floor_order": ["upstairs", "_none"],
                "quick_hidden": ["room:deleted_room", "page:abc"],
            },
        },
    )
    assert result["success"]

    await _subscribe(ws)
    assert await _next_config(ws) == {
        "revision": 1,
        "room_views": {"wohnzimmer": {"hidden": ["light.ceiling", "light.yaml_only"]}},
        # Themenseiten are the configuration's own, so only the Raum goes.
        # Floors are not pruned: one without a Raum keeps its place for when it has one again.
        "navigation": {"floor_order": ["upstairs", "_none"], "quick_hidden": ["page:abc"]},
    }


@pytest.mark.usefixtures("loaded")
async def test_moved_entity_keeps_its_entries(
    hass: HomeAssistant, hass_ws_client: WebSocketGenerator
) -> None:
    """Entries hang on the entity id, not on the area the entity is in."""
    area = ar.async_get(hass).async_create("Büro")
    er.async_get(hass).async_update_entity("light.ceiling", area_id=area.id)
    ws = await hass_ws_client(hass)

    await _save(ws, 0, {"room_views": {"wohnzimmer": {"hidden": ["light.ceiling"]}}})

    await _subscribe(ws)
    assert (await _next_config(ws))["room_views"] == {"wohnzimmer": {"hidden": ["light.ceiling"]}}


@pytest.mark.usefixtures("loaded")
async def test_reset(hass: HomeAssistant, hass_ws_client: WebSocketGenerator) -> None:
    """Reset goes back to the start and still raises the revision."""
    ws = await hass_ws_client(hass)
    await _save(ws, 0, {"room_views": {"wohnzimmer": {"hidden": ["light.ceiling"]}}})

    await ws.send_json_auto_id({"type": "hub_dashboard/config/reset"})
    result = await ws.receive_json()

    assert result["success"]
    assert result["result"] == {"revision": 2}
    await _subscribe(ws)
    assert await _next_config(ws) == {"revision": 2}


@pytest.mark.usefixtures("loaded")
async def test_unsubscribe_stops_changes(
    hass: HomeAssistant, hass_ws_client: WebSocketGenerator
) -> None:
    """After unsubscribing, no more changes arrive."""
    ws = await hass_ws_client(hass)
    subscription = await _subscribe(ws)
    await _next_config(ws)

    await ws.send_json_auto_id({"type": "unsubscribe_events", "subscription": subscription})
    assert (await ws.receive_json())["success"]
    assert (await _save(ws, 0, {}))["success"]


async def test_config_survives_restart(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    hass_storage: dict[str, Any],
    config_entry: MockConfigEntry,
) -> None:
    """The saved document is loaded again on the next start."""
    hass_storage[CONFIG_STORAGE_KEY] = {
        "version": 1,
        "minor_version": 1,
        "key": CONFIG_STORAGE_KEY,
        "data": {"revision": 7, "room_views": {"wohnzimmer": {"hidden": ["light.ceiling"]}}},
    }
    config_entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(config_entry.entry_id)
    await hass.async_block_till_done()

    ws = await hass_ws_client(hass)
    await _subscribe(ws)
    assert (await _next_config(ws))["revision"] == 7


async def _import(ws, document: dict[str, Any], dry_run: bool = False) -> dict[str, Any]:
    await ws.send_json_auto_id(
        {"type": "hub_dashboard/config/import", "document": document, "dry_run": dry_run}
    )
    return await ws.receive_json()


@pytest.mark.usefixtures("loaded")
async def test_export_then_import(hass: HomeAssistant, hass_ws_client: WebSocketGenerator) -> None:
    """An exported file brings the configuration back, after asking first with a dry run."""
    ws = await hass_ws_client(hass)
    config = {
        "room_views": {"wohnzimmer": {"hidden": ["light.ceiling"]}},
        "navigation": {"quick_hidden": ["room:wohnzimmer"]},
    }
    await _save(ws, 0, config)

    await ws.send_json_auto_id({"type": "hub_dashboard/config/export"})
    exported = await ws.receive_json()
    assert exported["success"]
    document = exported["result"]
    assert document == {"format": "hub_dashboard", "version": 2, "config": config}

    await ws.send_json_auto_id({"type": "hub_dashboard/config/reset"})
    assert (await ws.receive_json())["success"]

    dry = await _import(ws, document, dry_run=True)
    assert dry["success"]
    assert dry["result"] == {"config": config}

    other = await hass_ws_client(hass)
    await _subscribe(other)
    # The dry run saved nothing.
    assert await _next_config(other) == {"revision": 2}

    result = await _import(ws, document)
    assert result["success"]
    assert result["result"] == {"revision": 3}
    assert await _next_config(other) == {**config, "revision": 3}


@pytest.mark.usefixtures("loaded")
async def test_import_migrates_an_older_version(
    hass: HomeAssistant, hass_ws_client: WebSocketGenerator
) -> None:
    """A file of version 1 is migrated, and entries of unknown areas are dropped."""
    ws = await hass_ws_client(hass)
    result = await _import(
        ws,
        {
            "format": "hub_dashboard",
            "version": 1,
            "config": {"revision": 40, "navigation": {"hidden_rooms": ["wohnzimmer", "gone"]}},
        },
        dry_run=True,
    )
    assert result["success"]
    assert result["result"] == {
        "config": {
            "navigation": {"menu_hidden_rooms": ["wohnzimmer"], "quick_hidden": ["room:wohnzimmer"]}
        }
    }


@pytest.mark.usefixtures("loaded")
@pytest.mark.parametrize(
    ("document", "code"),
    [
        ({"version": 2, "config": {}}, "invalid_format"),
        ({"format": "hub_dashboard", "version": 2, "config": []}, "invalid_format"),
        ({"format": "hub_dashboard", "version": 2, "config": {"chips": "lights"}}, "invalid_format"),
        ({"format": "hub_dashboard", "version": 3, "config": {}}, "unsupported_version"),
        ({"format": "hub_dashboard", "config": {}}, "unsupported_version"),
    ],
)
async def test_import_rejects_what_it_cannot_read(
    hass: HomeAssistant, hass_ws_client: WebSocketGenerator, document: dict[str, Any], code: str
) -> None:
    """Another format, an invalid document or a newer version changes nothing."""
    ws = await hass_ws_client(hass)
    result = await _import(ws, document)
    assert not result["success"]
    assert result["error"]["code"] == code
    await _subscribe(ws)
    assert await _next_config(ws) == {"revision": 0}
