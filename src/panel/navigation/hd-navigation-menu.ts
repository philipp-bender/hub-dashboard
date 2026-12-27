import { LitElement, css, html, nothing, PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import { consumeFilteredEntityStates } from "@home-assistant/frontend-sdk/lit";
import type { HassEntity } from "home-assistant-js-websocket";
import type { HomeAssistant } from "../ha";
import { setupLocalize, type LocalizeFunc } from "../localize";
import { hideRoom, moveRoom, unhideRoom } from "../config/hub-config";
import { fireConfigUpdate } from "../config/events";
import { floorKey, lightsOnByArea, NavigationFloor, NavigationRoom, shownNavigation } from "./derive-navigation";
import { fireNavigate } from "./navigate";
import "../shared/base-button-card/base-button-card";

/**
 * The content of the Navigationsmenü: every Raumansicht as a button with the
 * number of lights on, under floor headings once there are two floors.
 *
 * In the Bearbeitungsmodus hidden Raumansichten are listed too, dimmed, and
 * every Raumansicht gets handles to hide or show it and to move it within
 * its floor (spec section 6). The floors keep HA's order.
 */
@customElement("hd-navigation-menu")
export class HdNavigationMenu extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  /** Every Raumansicht, hidden ones included. */
  @property({ attribute: false }) public navigation: NavigationFloor[] = [];
  @property({ type: Boolean, reflect: true, attribute: "edit-mode" }) public editMode = false;

  @state()
  @consumeFilteredEntityStates({
    filter: (entityId, stateObj) => entityId.startsWith("light.") && stateObj.state === "on",
  })
  private _lightsOn?: Record<string, HassEntity> | null;

  private _shown: NavigationFloor[] = [];

  protected willUpdate(changed: PropertyValues<this>) {
    super.willUpdate(changed);
    if (changed.has("navigation")) this._shown = shownNavigation(this.navigation);
  }

  private _move(floor: NavigationFloor, room: NavigationRoom, target: NavigationRoom | undefined) {
    if (!target) return;
    const order = floor.rooms.map((entry) => entry.areaId);
    fireConfigUpdate(this, moveRoom(floorKey(floor), order, room.areaId, target.areaId));
  }

  private renderHandles(floor: NavigationFloor, room: NavigationRoom, index: number, localize: LocalizeFunc) {
    const handle = (className: string, icon: string, label: string, onClick: () => void, disabled = false) =>
      html`<button
        class="handle ${className}"
        title=${label}
        aria-label=${label}
        ?disabled=${disabled}
        @click=${onClick}
      >
        <ha-icon icon=${icon}></ha-icon>
      </button>`;
    const previous = floor.rooms[index - 1];
    const next = floor.rooms[index + 1];
    return html`<div class="room-handles">
      ${room.hidden
        ? handle("handle--hide", "mdi:eye-outline", localize("edit.unhide"), () =>
            fireConfigUpdate(this, unhideRoom(room.areaId)),
          )
        : handle("handle--hide", "mdi:close", localize("edit.hide"), () =>
            fireConfigUpdate(this, hideRoom(room.areaId)),
          )}
      ${handle(
        "handle--previous",
        "mdi:chevron-left",
        localize("edit.move_previous"),
        () => this._move(floor, room, previous),
        !previous,
      )}
      ${handle(
        "handle--next",
        "mdi:chevron-right",
        localize("edit.move_next"),
        () => this._move(floor, room, next),
        !next,
      )}
    </div>`;
  }

  protected render() {
    const localize = setupLocalize(this.hass);
    const counts = this.hass ? lightsOnByArea(this.hass, this._lightsOn ?? {}) : {};
    const navigation = this.editMode ? this.navigation : this._shown;
    const withHeadings = navigation.length >= 2;

    return navigation.map(
      (floor) => html`
        <section>
          ${withHeadings ? html`<h3>${floor.name ?? localize("navigation.other_rooms")}</h3>` : nothing}
          <div class="grid">
            ${repeat(
              floor.rooms,
              (room) => room.areaId,
              (room, index) => {
                const count = counts[room.areaId] ?? 0;
                const subline = room.hidden
                  ? localize("navigation.hidden")
                  : count === 0
                    ? localize("navigation.lights_none")
                    : localize(count === 1 ? "chip.lights.count_one" : "chip.lights.count_other", { count });
                return html`<div class="room ${room.hidden ? "room--hidden" : ""}" data-area=${room.areaId}>
                  <hd-base-button-card
                    wide
                    .icon=${room.icon}
                    .label=${room.name}
                    .subline=${subline}
                    @click=${() => !this.editMode && fireNavigate(this, room.areaId)}
                  ></hd-base-button-card>
                  ${this.editMode ? this.renderHandles(floor, room, index, localize) : nothing}
                </div>`;
              },
            )}
          </div>
        </section>
      `,
    );
  }

  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: 24px;
      width: 100%;
    }

    h3 {
      margin: 0 0 12px;
      font-size: 1rem;
      font-weight: 600;
      opacity: 0.7;
    }

    .grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 8px;
    }

    @media (min-width: 768px) {
      .grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
      }
    }

    .room {
      position: relative;
    }

    :host([edit-mode]) .grid {
      /* Room for the handles that stick out of the buttons. */
      gap: 20px;
      padding: 8px;
    }

    :host([edit-mode]) .room {
      animation: wiggle 0.35s infinite alternate ease-in-out;
    }

    :host([edit-mode]) .room:nth-child(even) {
      animation-delay: -0.17s;
    }

    @keyframes wiggle {
      from {
        transform: rotate(-0.4deg);
      }
      to {
        transform: rotate(0.4deg);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      :host([edit-mode]) .room {
        animation: none;
      }
    }

    .room--hidden hd-base-button-card {
      opacity: 0.4;
    }

    /* In the Bearbeitungsmodus the handles take the taps. */
    .room-handles {
      position: absolute;
      inset: 0;
      z-index: 1;
    }

    .handle {
      position: absolute;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      padding: 0;
      border: 0;
      border-radius: 999px;
      background-color: #17161c;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.6);
      cursor: pointer;
    }

    .handle ha-icon {
      --mdc-icon-size: 16px;
      width: 16px;
      height: 16px;
      color: #ffffff;
    }

    .handle:disabled {
      opacity: 0.35;
      cursor: default;
    }

    .handle--hide {
      top: -8px;
      right: -8px;
    }

    .handle--previous {
      bottom: -8px;
      right: 56px;
    }

    .handle--next {
      bottom: -8px;
      right: 20px;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-navigation-menu": HdNavigationMenu;
  }
}
