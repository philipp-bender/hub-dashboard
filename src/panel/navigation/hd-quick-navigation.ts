import { LitElement, css, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { roundButtonStyles } from "../styles/index";
import type { NavigationFloor } from "./derive-navigation";
import { fireNavigate } from "./navigate";

/** The Schnellnavigation: one round button per Raumansicht, floors set apart by small dividers. */
@customElement("hd-quick-navigation")
export class HdQuickNavigation extends LitElement {
  @property({ attribute: false }) public navigation: NavigationFloor[] = [];
  @property({ attribute: false }) public activeAreaId?: string;

  protected render() {
    return this.navigation.map(
      (floor, index) => html`
        ${index > 0 ? html`<hr class="divider" />` : nothing}
        ${floor.rooms.map(
          (room) => html`
            <button
              class="round-button ${room.areaId === this.activeAreaId ? "active" : ""}"
              title=${room.name}
              aria-label=${room.name}
              aria-current=${room.areaId === this.activeAreaId ? "page" : "false"}
              @click=${() => fireNavigate(this, room.areaId)}
            >
              <ha-icon .icon=${room.icon}></ha-icon>
            </button>
          `,
        )}
      `,
    );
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
