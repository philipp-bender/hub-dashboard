"""Tests for loading, migrating and pruning the configuration."""

from typing import Any

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import UnsupportedStorageVersionError

from custom_components.hub_dashboard.const import CONFIG_STORAGE_KEY
from custom_components.hub_dashboard.store import (
    ConfigStore,
    UnsupportedVersion,
    migrate_config,
    prune_config,
)


def _stored(version: int, data: dict[str, Any]) -> dict[str, Any]:
    return {"version": version, "minor_version": 1, "key": CONFIG_STORAGE_KEY, "data": data}


async def test_load_without_stored_document(hass: HomeAssistant) -> None:
    """Without a stored document the configuration has no deviations."""
    store = ConfigStore(hass)
    await store.async_load()
    assert store.config == {"revision": 0}


async def test_load_rejects_newer_version(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A document from a newer version of Hub Dashboard is not guessed at."""
    hass_storage[CONFIG_STORAGE_KEY] = _stored(3, {"revision": 3})
    store = ConfigStore(hass)
    with pytest.raises(UnsupportedStorageVersionError):
        await store.async_load()


def test_migrate_current_version_keeps_document() -> None:
    """A document of the current version stays as it is."""
    config = {"revision": 4, "navigation": {"menu_hidden_rooms": ["a"], "quick_hidden": ["page:x"]}}
    assert migrate_config(2, config) == config


def test_migrate_1_keeps_hidden_rooms_hidden_everywhere() -> None:
    """Version 1 hid a Raum in the menu and the Schnellnavigation at once; it stays hidden in both."""
    assert migrate_config(
        1,
        {"revision": 4, "navigation": {"hidden_rooms": ["office", "cellar"], "page_order": ["energy"]}},
    ) == {
        "revision": 4,
        "navigation": {
            "page_order": ["energy"],
            "menu_hidden_rooms": ["office", "cellar"],
            "quick_hidden": ["room:office", "room:cellar"],
        },
    }
    assert migrate_config(1, {"revision": 1, "navigation": {"hidden_rooms": []}}) == {
        "revision": 1,
        "navigation": {},
    }
    assert migrate_config(1, {"revision": 1}) == {"revision": 1}


async def test_load_migrates_version_1(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """A stored document of version 1 is migrated on load."""
    hass_storage[CONFIG_STORAGE_KEY] = _stored(1, {"revision": 3, "navigation": {"hidden_rooms": ["office"]}})
    store = ConfigStore(hass)
    await store.async_load()
    assert store.config == {
        "revision": 3,
        "navigation": {"menu_hidden_rooms": ["office"], "quick_hidden": ["room:office"]},
    }


@pytest.mark.parametrize("version", [0, 3, "1", True])
def test_migrate_rejects_unknown_versions(version: Any) -> None:
    """Unknown and newer versions are rejected."""
    with pytest.raises(UnsupportedVersion):
        migrate_config(version, {})


def test_prune_keeps_only_deviations() -> None:
    """Pruning removes what is gone and drops what became empty."""
    config = {
        "revision": 3,
        "room_views": {
            "living_room": {
                "section_order": ["covers", "lights"],
                "order": {"lights": ["light.gone"], "covers": ["cover.a", "cover.gone"]},
                "hidden": ["light.gone"],
                "added": {"sensor.gone": "climate"},
            },
            "office": {"hidden": ["light.gone"]},
        },
        "topic_pages": [
            {
                "id": "abc",
                "title": "Automation",
                "sections": [
                    {"id": "s1", "title": "Beschattung", "items": [{"entity": "switch.x"}, {"entity": "switch.gone"}]},
                    {"id": "s2", "title": "Leer", "items": [{"entity": "switch.gone"}]},
                ],
            }
        ],
        "navigation": {
            "menu_hidden_rooms": ["gone_room"],
            "room_order": {"ground": ["office", "gone_room"]},
            "quick_order": ["room:gone_room", "page:abc", "room:office"],
            "quick_hidden": ["room:gone_room"],
        },
    }

    pruned = prune_config(
        config,
        entity_exists=lambda entity_id: not entity_id.endswith(".gone"),
        area_exists=lambda area_id: area_id != "gone_room",
    )

    assert pruned == {
        "revision": 3,
        "room_views": {
            "living_room": {"section_order": ["covers", "lights"], "order": {"covers": ["cover.a"]}},
        },
        "topic_pages": [
            {
                "id": "abc",
                "title": "Automation",
                "sections": [
                    {"id": "s1", "title": "Beschattung", "items": [{"entity": "switch.x"}]},
                    {"id": "s2", "title": "Leer"},
                ],
            }
        ],
        "navigation": {"room_order": {"ground": ["office"]}, "quick_order": ["page:abc", "room:office"]},
    }
    # The input is left as it was.
    assert config["room_views"]["office"] == {"hidden": ["light.gone"]}
