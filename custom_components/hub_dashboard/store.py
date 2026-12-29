"""The stored Hub Dashboard configuration.

The document holds only deviations from the automatically derived
dashboard (spec section 10). Every save raises its revision, so a save
based on an older revision can be rejected.
"""

from __future__ import annotations

from collections.abc import Callable
import copy
from typing import Any

from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers import area_registry as ar, entity_registry as er
from homeassistant.helpers.storage import Store

from .const import CONFIG_STORAGE_KEY, CONFIG_STORAGE_VERSION

type HubConfig = dict[str, Any]
type ConfigListener = Callable[[HubConfig], None]


class RevisionConflict(Exception):
    """The save is based on a revision that is no longer current."""


class UnsupportedVersion(Exception):
    """The document comes from a newer or unknown schema version."""


def default_config() -> HubConfig:
    """The configuration before the user changed anything."""
    return {"revision": 0}


def _migrate_1_to_2(data: HubConfig) -> HubConfig:
    """Set up the Navigationsmenü and the Schnellnavigation apart.

    Version 1 had one `hidden_rooms` for both. A Raum hidden there stays
    hidden in both.
    """
    navigation = data.get("navigation")
    if not isinstance(navigation, dict) or "hidden_rooms" not in navigation:
        return data
    navigation = dict(navigation)
    hidden = [area_id for area_id in navigation.pop("hidden_rooms") or [] if isinstance(area_id, str)]
    if hidden:
        navigation["menu_hidden_rooms"] = hidden
        navigation["quick_hidden"] = [f"room:{area_id}" for area_id in hidden]
    return {**data, "navigation": navigation}


_MIGRATIONS: dict[int, Callable[[HubConfig], HubConfig]] = {1: _migrate_1_to_2}


def migrate_config(version: int, data: HubConfig) -> HubConfig:
    """Bring a document of an older schema version up to the current one.

    A newer or unknown version is rejected rather than guessed at.
    """
    if (
        isinstance(version, bool)
        or not isinstance(version, int)
        or not 1 <= version <= CONFIG_STORAGE_VERSION
    ):
        raise UnsupportedVersion(f"Unsupported configuration version {version}")
    for step in range(version, CONFIG_STORAGE_VERSION):
        data = _MIGRATIONS[step](data)
    return data


class _ConfigStorage(Store[HubConfig]):
    async def _async_migrate_func(
        self, old_major_version: int, old_minor_version: int, old_data: HubConfig
    ) -> HubConfig:
        return migrate_config(old_major_version, old_data)


def _prune_list(items: Any, keep: Callable[[str], bool]) -> list[str]:
    return [item for item in items if keep(item)] if isinstance(items, list) else []


def _prune_dict(items: Any, keep: Callable[[str], bool]) -> dict[str, Any]:
    return {key: value for key, value in items.items() if keep(key)} if isinstance(items, dict) else {}


def _without_empty(data: dict[str, Any]) -> dict[str, Any]:
    """Drop empty entries: the document stores only deviations."""
    return {key: value for key, value in data.items() if value not in ([], {}, None)}


def prune_config(
    config: HubConfig, entity_exists: Callable[[str], bool], area_exists: Callable[[str], bool]
) -> HubConfig:
    """Remove entries for entities and areas that no longer exist in HA.

    Entries do not depend on where an entity lives, so an entity that moved
    to another area keeps them.
    """
    config = copy.deepcopy(config)

    room_views: dict[str, Any] = {}
    for area_id, view in _prune_dict(config.get("room_views"), area_exists).items():
        if not isinstance(view, dict):
            continue
        view = dict(view)
        if "order" in view:
            view["order"] = _without_empty(
                {
                    section: _prune_list(entities, entity_exists)
                    for section, entities in _prune_dict(view["order"], lambda _: True).items()
                }
            )
        if "hidden" in view:
            view["hidden"] = _prune_list(view["hidden"], entity_exists)
        for key in ("added", "placements"):
            if key in view:
                view[key] = _prune_dict(view[key], entity_exists)
        view = _without_empty(view)
        if view:
            room_views[area_id] = view
    if room_views:
        config["room_views"] = room_views
    else:
        config.pop("room_views", None)

    for page in config.get("topic_pages") or []:
        for section in page.get("sections") or []:
            items = [
                item
                for item in section.get("items") or []
                if isinstance(item, dict) and entity_exists(item.get("entity", ""))
            ]
            if items:
                section["items"] = items
            else:
                section.pop("items", None)

    def quick_entry_exists(key: str) -> bool:
        # Themenseiten are the configuration's own; only Räume can go away in HA.
        return not key.startswith("room:") or area_exists(key.removeprefix("room:"))

    navigation = config.get("navigation")
    if isinstance(navigation, dict):
        if "menu_hidden_rooms" in navigation:
            navigation["menu_hidden_rooms"] = _prune_list(navigation["menu_hidden_rooms"], area_exists)
        for key in ("quick_order", "quick_hidden"):
            if key in navigation:
                navigation[key] = _prune_list(navigation[key], quick_entry_exists)
        if "room_order" in navigation:
            navigation["room_order"] = {
                floor_id: _prune_list(area_ids, area_exists)
                for floor_id, area_ids in _prune_dict(navigation["room_order"], lambda _: True).items()
            }
        navigation = _without_empty(navigation)
        if navigation:
            config["navigation"] = navigation
        else:
            config.pop("navigation")

    return config


class ConfigStore:
    """Loads, saves and publishes the configuration document."""

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass = hass
        self._store = _ConfigStorage(hass, CONFIG_STORAGE_VERSION, CONFIG_STORAGE_KEY)
        self._config: HubConfig = default_config()
        self._listeners: list[ConfigListener] = []

    @property
    def config(self) -> HubConfig:
        """The current document."""
        return self._config

    async def async_load(self) -> None:
        """Read the document from storage."""
        self._config = await self._store.async_load() or default_config()

    @callback
    def async_add_listener(self, listener: ConfigListener) -> CALLBACK_TYPE:
        """Call `listener` with every new document until the returned function is called."""
        self._listeners.append(listener)
        return lambda: self._listeners.remove(listener)

    async def async_save(self, revision: int, config: HubConfig) -> HubConfig:
        """Replace the document, if `revision` is the current one.

        Entries for deleted entities and areas are dropped on the way.
        """
        if revision != self._config["revision"]:
            raise RevisionConflict
        return await self._async_replace({**self.prune(config), "revision": revision + 1})

    def prune(self, config: HubConfig) -> HubConfig:
        """`config` without entries for entities and areas HA does not know."""
        entities = er.async_get(self._hass)
        areas = ar.async_get(self._hass)
        return prune_config(
            config,
            entity_exists=lambda entity_id: entity_id in entities.entities
            or self._hass.states.get(entity_id) is not None,
            area_exists=lambda area_id: areas.async_get_area(area_id) is not None,
        )

    async def async_import(self, config: HubConfig) -> HubConfig:
        """Replace the whole document with an imported one, whatever the revision."""
        return await self._async_replace({**self.prune(config), "revision": self._config["revision"] + 1})

    async def async_reset(self) -> HubConfig:
        """Go back to the configuration before the user changed anything."""
        return await self._async_replace({**default_config(), "revision": self._config["revision"] + 1})

    async def _async_replace(self, config: HubConfig) -> HubConfig:
        self._config = config
        await self._store.async_save(config)
        for listener in list(self._listeners):
            listener(config)
        return config
