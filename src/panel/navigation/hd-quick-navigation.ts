import { LitElement, css, html, nothing, PropertyValues } from "lit";
import { customElement, property } from "lit/decorators.js";
import { roundButtonStyles } from "../styles/index";
import type { HubConfig } from "../config/hub-config";
import {
  deriveQuickNavigation,
  shownQuickNavigation,
  type NavigationFloor,
  type NavigationTopicPage,
  type QuickNavigationEntry,
} from "./derive-navigation";
import { fireNavigate } from "./navigate";
import { isSamePage, topicPageRef, type PageRef } from "./page-route";

/**
 * The Schnellnavigation (spec section 6): one round button per Raumansicht
 * and Themenseite, in the order and with the entries the user set up for it
 * in the Einstellungen, apart from the Navigationsmenü. The Startseite, if a
 * free Themenseite is marked as one, stays on top, set apart by a divider.
 */
@customElement("hd-quick-navigation")
export class HdQuickNavigation extends LitElement {
  /** Every Raumansicht in the order of the Navigationsmenü, hidden ones included. */
  @property({ attribute: false }) public navigation: NavigationFloor[] = [];
  /** Every Themenseite in the order of the Navigationsmenü. */
  @property({ attribute: false }) public topicPages: NavigationTopicPage[] = [];
  @property({ attribute: false }) public config?: HubConfig;
  /** The page shown. */
  @property({ attribute: false }) public page?: PageRef;

  private _entries: QuickNavigationEntry[] = [];

  protected willUpdate(changed: PropertyValues<this>) {
    super.willUpdate(changed);
    if (changed.has("navigation") || changed.has("topicPages") || changed.has("config")) {
      this._entries = shownQuickNavigation(
        deriveQuickNavigation(this.navigation, this.topicPages, this.config?.navigation),
      );
    }
  }

  private renderButton(entry: QuickNavigationEntry) {
    const target: PageRef = entry.type === "room" ? { type: "room", areaId: entry.areaId } : topicPageRef(entry.page);
    const active = isSamePage(target, this.page);
    return html`<button
      class="round-button ${active ? "active" : ""}"
      title=${entry.name}
      aria-label=${entry.name}
      aria-current=${active ? "page" : "false"}
      @click=${() => fireNavigate(this, target)}
    >
      <ha-icon .icon=${entry.icon}></ha-icon>
    </button>`;
  }

  protected render() {
    const [first, ...rest] = this._entries;
    if (!first) return nothing;
    const start = first.type === "page" && first.page.start;
    return html`${this.renderButton(first)}${start && rest.length ? html`<hr class="divider" />` : nothing}${rest.map(
      (entry) => this.renderButton(entry),
    )}`;
  }

  static styles = [
    roundButtonStyles,
    css`
      :host {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
      }

      .round-button {
        flex: none;
      }

      .round-button.active {
        background-color: #ffd300;
      }

      .round-button.active ha-icon {
        color: #17161c;
      }

      .divider {
        width: 24px;
        margin: 0;
        border: 0;
        border-top: 1px solid rgba(255, 255, 255, 0.2);
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-quick-navigation": HdQuickNavigation;
  }
}
