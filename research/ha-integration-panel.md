# Research: HA integration with its own sidebar panel (mechanics)

Ticket: philipp-bender/hub-dashboard#2. Facts only; no project decisions.

Sources read on 2026-12-26:

- `home-assistant/core` branch `dev` (version `2027.1.0.dev0`) and `master` (released `2026.12.3`).
- `home-assistant/frontend` branch `dev` and tag `20261125.7` (the frontend that ships with core 2026.12, per `homeassistant/components/frontend/manifest.json` on core `master`).
- Contributor docs: <https://contributors.home-assistant.io/frontend/custom-ui/panel/> (formerly developers.home-assistant.io; the old URLs redirect).
- Reference integrations: core `dynalite` (official example named in the docs), `nielsfaber/alarmo` (custom integration with panel, Store and websockets, pushed 2026-11-28), `hacs/integration`.

Shorthand: `core:` = `https://github.com/home-assistant/core/blob/dev/`, `fe:` = `https://github.com/home-assistant/frontend/blob/dev/`.

## 1. Panel registration

- An integration calls `panel_custom.async_register_panel(hass, frontend_url_path, webcomponent_name, sidebar_title=None, sidebar_icon=None, js_url=None, module_url=None, embed_iframe=False, trust_external=False, config=None, require_admin=False, config_panel_domain=None, handle_safe_area=False)`. Either `js_url` or `module_url` is required, otherwise `ValueError`. (core: `homeassistant/components/panel_custom/__init__.py`)
- Internally it wraps the options into `config["_panel_custom"]` and calls `frontend.async_register_built_in_panel(hass, component_name="custom", ...)`. So "custom panel" is a built-in panel of type `custom` whose element is created by the frontend's `ha-panel-custom`. (same file)
- `async_register_built_in_panel` raises `ValueError("Overwriting panel ...")` if the `frontend_url_path` already exists, unless `update=True`. It also takes `sidebar_default_visible` and `show_in_sidebar`, which `async_register_panel` does not pass through. Every register/remove fires `EVENT_PANELS_UPDATED`, so open frontends refresh their panel list. (core: `homeassistant/components/frontend/__init__.py`, `async_register_built_in_panel`, `async_remove_panel`)
- Unregister with `frontend.async_remove_panel(hass, frontend_url_path, warn_if_unknown=True)`; the docs say to do this on unload. `frontend.async_panel_exists(hass, url_path)` exists to check first. (same file; contributor docs)
- Manifest of the official example: `"dependencies": ["http", "websocket_api"]`, `"after_dependencies": ["panel_custom"]`. (core: `homeassistant/components/dynalite/manifest.json`)
- `config_panel_domain=DOMAIN` links the panel to the integration: the frontend's `getConfigPanelPath(domain, panels)` finds a panel whose `config_panel_domain` matches and uses its `url_path` as the integration's configuration page. (fe: `src/data/integration.ts`)
- Routing: the panel lives at `/<frontend_url_path>`. The element gets `route = { prefix, path }`, where `prefix` is the panel URL and `path` the rest, so a panel can have its own sub-pages. (contributor docs; fe: `src/types.ts` `Route`)

### Admin-only visibility

- `require_admin=True` is stored on the panel. The `get_panels` websocket command skips such panels for non-admin users, so they neither see it in the sidebar nor get it in `hass.panels`. (core: `frontend/__init__.py`, `websocket_get_panels`)
- Admins can override `title`, `icon`, `require_admin` and `show_in_sidebar` per panel at runtime via `frontend/update_panel` (admin-only); overrides are persisted in the frontend's own store and win over the integration's values in `get_panels`. So an integration's `require_admin` value can be changed by an admin from the UI. (same file, `websocket_update_panel`)
- `require_admin` only filters the panel list. It does not protect websocket commands or static files; those need their own checks (see 3 and 4).

## 2. Delivering the built frontend

- Static files: `await hass.http.async_register_static_paths([StaticPathConfig(url_path, path, cache_headers=True)])`, `StaticPathConfig` from `homeassistant.components.http`. A directory becomes an aiohttp static resource, a file becomes a single GET route. (core: `homeassistant/components/http/server.py`)
- The old sync `hass.http.register_static_path` was deprecated in June 2024 and scheduled for removal in 2025.7; it no longer exists in `server.py` on `dev`. (<https://contributors.home-assistant.io/blog/2024/06/18/async_register_static_paths>; core: `http/server.py`)
- `cache_headers=True` (default) sends `Cache-Control: public, max-age=2678400` (31 days). `cache_headers=False` sends no cache header. (core: `homeassistant/components/http/static.py`)
- Static routes have no auth parameter, and HA's `auth_middleware` only marks a request as authenticated, it does not reject it; auth is enforced by `HomeAssistantView.requires_auth`, which static routes don't use. So the panel JS is downloadable without login. (core: `homeassistant/components/http/auth.py`, `http/server.py`)
- HACS's code notes "static paths can't be registered again when the entry reloads" and guards with a flag in `hass.data`. (`hacs/integration`: `custom_components/hacs/frontend.py`)
- Cache-busting patterns seen in reference integrations:
  - Dynalite: build id in the file name (`entrypoint-{build_id}.js`) and `cache_headers=(build_id != "dev")`. (core: `homeassistant/components/dynalite/panel.py`)
  - Alarmo: one fixed file, `cache_headers=False`, and `module_url=f"{PANEL_URL}?v={VERSION}&m={mtime}"`. (`nielsfaber/alarmo`: `custom_components/alarmo/panel.py`)
- `module_url` loads an ES module, `js_url` a classic script; with both, the modern build uses `module_url`. The frontend caches loaded panel URLs, so a changed URL is what triggers a fresh load. (fe: `src/util/custom-panel/load-custom-panel.ts`)
- Elements transpiled to ES5 are not supported; use a real class. (contributor docs)
- `trust_external=False`: if the panel URL's host is not `localhost`, `127.0.0.1` or the current host, the user gets a confirm dialog. Same-origin static paths don't trigger it. (fe: `src/panels/custom/ha-panel-custom.ts`)
- Distribution: the contributor docs say the Marketplace can't install a panel alone, but can install a custom integration that bundles it. (contributor docs)

## 3. Persisting configuration: `helpers.storage.Store`

- `Store(hass, version, key, private=False, *, atomic_writes=False, encoder=None, max_readable_version=None, minor_version=1, read_only=False, serialize_in_event_loop=True)`. File: `<config>/.storage/<key>`, JSON envelope with `version`, `minor_version`, `key`, `data`. (core: `homeassistant/helpers/storage.py`)
- `async_load()` returns `None` if no file exists. Concurrent loads share one future. If the stored version/minor differ, it calls `_async_migrate_func(old_major, old_minor, old_data)` (subclass and override); a stored major above `max_readable_version` raises `UnsupportedStorageVersionError`. Minor-only bumps without a migration override pass through unchanged. (same file)
- `async_save(data)` writes now; `async_delay_save(data_func, delay)` debounces writes. (same file)
- Reference: Alarmo subclasses `Store` as `MigratableStore`, versions `6.3`, and saves with `async_delay_save`. (`alarmo`: `custom_components/alarmo/store.py`)

## 4. Own websocket commands, admin check, live updates

- Define with `@websocket_api.websocket_command({vol.Required("type"): "<domain>/<cmd>", ...})`, optionally `@websocket_api.async_response` for async handlers, register with `websocket_api.async_register_command(hass, handler)`. Reply with `connection.send_result(msg["id"], data)` or `connection.send_error(...)`. (core: `homeassistant/components/websocket_api/decorators.py`; dynalite `panel.py`)
- Admin check: `@websocket_api.require_admin` raises `Unauthorized` if `connection.user` is missing or not admin. The official example puts it on both its get and save commands. (core: `websocket_api/decorators.py`; dynalite `panel.py`)
- Live updates: a subscription command stores a cancel callback in `connection.subscriptions[msg["id"]]` and pushes `websocket_api.event_message(msg["id"], payload)` (`{"id", "type": "event", "event"}`) via `connection.send_message`. HA's own `frontend/subscribe_extra_js` and Alarmo's `alarmo_config_updated` (which uses `async_dispatcher_connect`/`async_dispatcher_send`) use this pattern. The frontend side is `hass.connection.subscribeMessage(cb, msg)`. (core: `frontend/__init__.py`; `websocket_api/messages.py`; alarmo `websockets.py`)
- Firing a custom bus event and having the panel `subscribe_events` to it only works for admins: non-admins may only subscribe to `SUBSCRIBE_ALLOWLIST` (state, area/floor/device/entity/label/category registry updates, panels, themes, lovelace, ...). (core: `websocket_api/commands.py` `handle_subscribe_events`; `homeassistant/auth/permissions/events.py`)
- Validation library: since core PR #175128 (merged 2026-08-24) HA runs on Probatio, a drop-in reimplementation of voluptuous. `install_as_voluptuous()` makes `import voluptuous as vol` resolve to Probatio, so custom integrations keep working unchanged; core itself bans `voluptuous` imports (PR #182120). (<https://github.com/home-assistant/core/pull/175128>; core `pyproject.toml`; <https://pypi.org/project/probatio/>)

## 5. Area, floor, device and entity registries

Frontend (no own command needed):

- The `hass` object passed to the panel includes `hass.areas`, `hass.floors`, `hass.devices`, `hass.entities` (`HomeAssistantRegistries`; `entities` are `EntityRegistryDisplayEntry`, the display subset), plus `states`, `callWS`, `connection`, `user`, `panels`, `localize`, formatters. (fe: `src/types.ts`)
- Raw websocket commands available to every authenticated user: `config/area_registry/list`, `config/floor_registry/list`, `config/device_registry/list`, `config/entity_registry/list_for_display` (and `list`, `get`, `get_entries`). Create/update/delete/reorder are `require_admin`. (core: `homeassistant/components/config/{area,floor,device,entity}_registry.py`)
- The registry update events are in `SUBSCRIBE_ALLOWLIST`, so non-admins can subscribe to changes. (core: `auth/permissions/events.py`)

Backend:

- `area_registry.async_get(hass).async_list_areas()`, `floor_registry.async_get(hass).async_list_floors()`, `device_registry.async_entries_for_area(...)`, `entity_registry.async_entries_for_area(...)` / `async_entries_for_device(...)`, and the `EVENT_*_REGISTRY_UPDATED` events. (core: `homeassistant/helpers/{area,floor,device,entity}_registry.py`)

## 6. HA's own frontend elements inside a custom panel

How the panel element is mounted (fe: `src/panels/custom/ha-panel-custom.ts`):

- Without `embed_iframe` the frontend does `document.createElement(name)` in its own document and sets `panel`, `hass`, `narrow`, `route` (or calls `setProperties(props)` if the element has it). The panel therefore shares the page's (polyfilled, see below) global `customElements` registry with HA's own `ha-*` elements.
- With `embed_iframe: true` the panel runs in an iframe, "isolated from the rest of the frontend" (contributor docs); HA's elements are not defined there. The official dynalite panel uses `embed_iframe=True`.
- When hidden, the frontend can detach the panel after the 5-minute `suspendWhenHidden` timer; on reattach it rebuilds the element. (fix PRs frontend#51727, #51779)

Availability of specific elements (no public API guarantees any `ha-*` element):

- `ha-*` elements are defined only once some HA module that imports them has loaded. `ha-icon` is imported by `ha-sidebar`, which `home-assistant-main` loads via dynamic `import()`, so it is normally defined but asynchronously. (fe: `src/components/ha-sidebar.ts`, `src/layouts/home-assistant-main.ts`)
- `ha-state-icon` and `ha-control-circular-slider` (both used by this repo) are imported by Lovelace cards, more-info dialogs, tile components and similar; nothing in the startup path guarantees them before such a module loads. (GitHub code search on `home-assistant/frontend`, `ha-state-icon`)
- `window.loadCardHelpers`: in the 2026.12 frontend (`20261125.7`) it is set only in `src/panels/lovelace/ha-panel-lovelace.ts`, i.e. undefined until a Lovelace dashboard has been opened in that page session. From frontend#56284 (merged 2026-11-30, not in 2026.12, so presumably 2027.1) `src/entrypoints/app.ts` sets it at app start. Helpers include `createCardElement`, `createRowElement`, `createBadgeElement`, `importMoreInfoControl`, dialogs, and (new) `subscribeVisibility`. (fe at both refs; `src/panels/lovelace/custom-card-helpers.ts`; <https://github.com/home-assistant/frontend/pull/56284>)
- The app loads `@webcomponents/scoped-custom-element-registry` first, which replaces `window.customElements`; since frontend#54444 (in 2026.12) extra modules start only after the polyfill. (fe: `src/entrypoints/app.ts`; <https://github.com/home-assistant/frontend/pull/54444>)

Newer, official building blocks (pre-1.0):

- `@home-assistant/components` (`hac-*` elements: `card`, `info-button`, `input`, `popover`, `spinner`, `textarea`), "API isn't stable before 1.0.0". Import `.../<element>/scoped` to register in your own scoped registry, so a custom card or panel keeps the version it was built with. npm: `latest` `0.1.0-beta.0`. No icon / state-icon element yet. (fe: `packages/components/README.md`; npm registry)
- `@home-assistant/frontend-sdk` (frontend#57099, merged 2026-12-21): stable entity-state access for custom cards and panels via `@home-assistant/frontend-sdk/lit` (`consumeEntityState`, `consumeEntityStates`, `consumeAllEntityStates`); "supports the Home Assistant versions of the last six months". npm: `beta` `0.1.0-beta.0`. Iframe panels need HA 2027.1+ (frontend#57176). (fe: `packages/frontend-sdk/package.json`; PRs #57099, #57176)
- Frontend#57067 (merged 2026-12-18, not in 2026.12): `hass` is no longer rebuilt on every state change; custom panels are a covered host and still receive a fresh `hass` per state change through `LegacyHassStatesController`. (<https://github.com/home-assistant/frontend/pull/57067>; fe: `ha-panel-custom.ts`)
- `handle_safe_area` (frontend#53127, merged 2026-07-15): by default HA pads custom panels with the `--safe-area-inset-*` values; `True` opts out. (fe: `ha-panel-custom.ts`; core: `panel_custom/__init__.py`)

## 7. Minimum HA version: relevant data points

- `async_register_static_paths` / `StaticPathConfig`: announced June 2024; the old API was removed after 2025.7, so newer cores only have the new one. (blog post above)
- `handle_safe_area` parameter of `async_register_panel`: only in cores that contain it (frontend part merged 2026-07-15); passing it to an older core is a `TypeError`. (core: `panel_custom/__init__.py`)
- `window.loadCardHelpers` at app start: from 2027.1 (frontend#56284); before that only after a Lovelace dashboard has loaded.
- Frontend SDK in iframe panels: 2027.1+ (frontend#57176).
- Reference `hacs.json` `homeassistant` minimums: Alarmo `2026.5.0`, HACS `2026.10.2`. This repo currently: `2024.8`.

## Open points not settled by the sources

- Which core release first shipped `handle_safe_area` in `async_register_panel` (not traced to a tag).
- Whether a static path can be re-registered after a config-entry reload (only HACS's code comment says it can't; not verified in aiohttp/HA source).
