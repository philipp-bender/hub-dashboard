import type { ConfigUpdate } from "./hub-config";

/** Asks the panel to apply and save a change to the configuration. */
export const CONFIG_UPDATE_EVENT = "hd-config-update";

/** Asks the panel to enter or leave the Bearbeitungsmodus. */
export const EDIT_MODE_EVENT = "hd-edit-mode";

export function fireConfigUpdate(source: EventTarget, update: ConfigUpdate) {
  source.dispatchEvent(new CustomEvent(CONFIG_UPDATE_EVENT, { detail: update, bubbles: true, composed: true }));
}

export function fireEditMode(source: EventTarget, editMode: boolean) {
  source.dispatchEvent(new CustomEvent(EDIT_MODE_EVENT, { detail: editMode, bubbles: true, composed: true }));
}

declare global {
  interface HTMLElementEventMap {
    [CONFIG_UPDATE_EVENT]: CustomEvent<ConfigUpdate>;
    [EDIT_MODE_EVENT]: CustomEvent<boolean>;
  }
}
