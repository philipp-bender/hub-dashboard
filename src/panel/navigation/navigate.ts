import type { PageRef } from "./page-route";

/** Asks the panel to show a page; the panel turns it into its route. */
export type NavigateDetail = PageRef;

export const NAVIGATE_EVENT = "hd-navigate";

export function fireNavigate(source: EventTarget, page: PageRef) {
  source.dispatchEvent(
    new CustomEvent<NavigateDetail>(NAVIGATE_EVENT, { detail: page, bubbles: true, composed: true }),
  );
}

declare global {
  interface HTMLElementEventMap {
    [NAVIGATE_EVENT]: CustomEvent<NavigateDetail>;
  }
}
