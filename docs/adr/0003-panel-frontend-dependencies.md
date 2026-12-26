---
status: accepted
---

# Frontend dependencies of the panel

The panel runs without an iframe and does not rely on Home Assistant's internal frontend elements being loaded, because a custom panel has no guarantee that they are there: `ha-state-icon` and `ha-control-circular-slider` only exist once some Lovelace card or dialog has loaded them, and `window.loadCardHelpers` only exists after a Lovelace dashboard has been opened (before HA 2027.1). The only internal element it uses is `ha-icon`, which HA loads for its own sidebar; the panel waits for it to be defined. Everything else comes from the official packages `@home-assistant/frontend-sdk` (reading entity states) and `@home-assistant/components` (`hac-*` inputs, popovers, spinners and info buttons in the edit mode and dialogs) or is our own: state icons come from our own lookup (entity registry icon, then domain, state and device class), and the climate card gets its own `hub-circular-slider`.

## Consequences

- Both packages are pre-1.0 betas. They are pinned to exact versions and the `hac-*` elements are registered in our own scoped registry, so a HA update cannot swap their version underneath us. Every package update is a deliberate change.
- Icons that individual integrations bring along through `ha-state-icon` are not shown; state icons look the same no matter what the user opened before.
- The minimum Home Assistant version is 2026.7, because the frontend SDK supports the HA versions of the last six months.
- Cards keep the hub design; they are not built on `hac-card`. Actions such as switching a light still go through `hass`.
