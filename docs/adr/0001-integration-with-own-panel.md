---
status: accepted
---

# Hub Dashboard becomes an integration with its own sidebar panel

Hub Dashboard has so far been a set of Lovelace custom cards plus a custom view, configured entirely in hand-written YAML. To get automatic Raumansichten generated from Home Assistant areas, UI-only configuration and an edit mode, it becomes a Home Assistant integration that registers its own sidebar panel and keeps its configuration in the integration's storage. The existing Lit components are reused inside the panel, so the design stays the same. Once the panel covers the existing features, the Lovelace mode (cards plus `hub-view`) is dropped.

## Considered Options

- **Lovelace dashboard strategy**: frontend only, no Python, and the existing cards stay usable in normal dashboards. Rejected because settings and an edit mode would have to fit inside Lovelace's config model and its editor, and the hub layout would stay tied to Lovelace internals (the current view already reaches into `ha-panel-lovelace` and `hui-root` through the shadow DOM).
- **Running both permanently**: rejected because it means two ways to configure the same dashboard.

## Consequences

- The HACS category changes from plugin to integration, and the repo gains a Python backend (panel registration, storage, websocket API).
- Existing YAML configuration is not imported. The panel generates its Raumansichten from areas, and everything else is set once in the UI.
