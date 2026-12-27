/** Asks the panel to show a Raumansicht; the panel turns it into its route. */
export interface NavigateDetail {
  areaId: string;
}

export const NAVIGATE_EVENT = "hd-navigate";

export function fireNavigate(source: EventTarget, areaId: string) {
  source.dispatchEvent(
    new CustomEvent<NavigateDetail>(NAVIGATE_EVENT, { detail: { areaId }, bubbles: true, composed: true }),
  );
}

declare global {
  interface HTMLElementEventMap {
    [NAVIGATE_EVENT]: CustomEvent<NavigateDetail>;
  }
}
