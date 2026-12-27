import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { consumeFilteredEntityStates } from "@home-assistant/frontend-sdk/lit";
import type { HassEntity } from "home-assistant-js-websocket";
import type { HomeAssistant } from "../ha";
import { setupLocalize } from "../localize";
import { lightsOnByArea, NavigationFloor } from "./derive-navigation";
import { fireNavigate } from "./navigate";
import "../shared/base-button-card/base-button-card";

/**
 * The content of the Navigationsmenü: every Raumansicht as a button with the
 * number of lights on, under floor headings once there are two floors.
 */
@customElement("hd-navigation-menu")
export class HdNavigationMenu extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) public navigation: NavigationFloor[] = [];

  @state()
  @consumeFilteredEntityStates({
    filter: (entityId, stateObj) => entityId.startsWith("light.") && stateObj.state === "on",
  })
  private _lightsOn?: Record<string, HassEntity> | null;

  protected render() {
    const localize = setupLocalize(this.hass);
    const counts = this.hass ? lightsOnByArea(this.hass, this._lightsOn ?? {}) : {};
    const withHeadings = this.navigation.length >= 2;

    return this.navigation.map(
      (floor) => html`
        <section>
          ${withHeadings ? html`<h3>${floor.name ?? localize("navigation.other_rooms")}</h3>` : nothing}
          <div class="grid">
            ${floor.rooms.map((room) => {
              const count = counts[room.areaId] ?? 0;
              const subline =
                count === 0
                  ? localize("navigation.lights_none")
                  : localize(count === 1 ? "chip.lights.count_one" : "chip.lights.count_other", { count });
              return html`
                <hd-base-button-card
                  wide
                  .icon=${room.icon}
                  .label=${room.name}
                  .subline=${subline}
                  @click=${() => fireNavigate(this, room.areaId)}
                ></hd-base-button-card>
              `;
            })}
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
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-navigation-menu": HdNavigationMenu;
  }
}
