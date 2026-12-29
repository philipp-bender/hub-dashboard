import { LitElement, css, html, nothing, PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import { consumeFilteredEntityStates } from "@home-assistant/frontend-sdk/lit";
import type { HassEntity } from "home-assistant-js-websocket";
import type { HomeAssistant } from "../ha";
import { setupLocalize, type LocalizeFunc } from "../localize";
import {
  lightsOnByArea,
  NavigationFloor,
  NavigationTopicPage,
  shownNavigation,
  shownTopicPages,
} from "./derive-navigation";
import { fireNavigate } from "./navigate";
import { topicPageRef } from "./page-route";
import "../shared/base-button-card/base-button-card";

/**
 * The content of the Navigationsmenü (spec section 6): every Raumansicht
 * the user did not hide here as a button with the number of lights on,
 * under floor headings once there are two floors, and below them the
 * Themenseiten. What it lists and in which order is set up in the
 * Einstellungen.
 */
@customElement("hd-navigation-menu")
export class HdNavigationMenu extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  /** Every Raumansicht, hidden ones included. */
  @property({ attribute: false }) public navigation: NavigationFloor[] = [];
  /** The Themenseiten in order, a hidden Energie-Themenseite included. */
  @property({ attribute: false }) public topicPages: NavigationTopicPage[] = [];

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

  private renderTopicPages(localize: LocalizeFunc) {
    const pages = shownTopicPages(this.topicPages);
    if (!pages.length) return nothing;
    return html`<section class="topic-pages">
      <h3>${localize("navigation.topic_pages")}</h3>
      <div class="grid">
        ${repeat(
          pages,
          (page) => page.id,
          (page) =>
            html`<hd-base-button-card
              wide
              data-page=${page.id}
              .icon=${page.icon}
              .label=${page.title}
              .subline=${page.start ? localize("navigation.start_page") : ""}
              @click=${() => fireNavigate(this, topicPageRef(page))}
            ></hd-base-button-card>`,
        )}
      </div>
    </section>`;
  }

  protected render() {
    const localize = setupLocalize(this.hass);
    const counts = this.hass ? lightsOnByArea(this.hass, this._lightsOn ?? {}) : {};
    const withHeadings = this._shown.length >= 2;

    return html`${this._shown.map(
      (floor) => html`
        <section>
          ${withHeadings ? html`<h3>${floor.name ?? localize("navigation.other_rooms")}</h3>` : nothing}
          <div class="grid">
            ${repeat(
              floor.rooms,
              (room) => room.areaId,
              (room) => {
                const count = counts[room.areaId] ?? 0;
                const subline =
                  count === 0
                    ? localize("navigation.lights_none")
                    : localize(count === 1 ? "chip.lights.count_one" : "chip.lights.count_other", { count });
                return html`<hd-base-button-card
                  wide
                  data-area=${room.areaId}
                  .icon=${room.icon}
                  .label=${room.name}
                  .subline=${subline}
                  @click=${() => fireNavigate(this, { type: "room", areaId: room.areaId })}
                ></hd-base-button-card>`;
              },
            )}
          </div>
        </section>
      `,
    )}
    ${this.renderTopicPages(localize)}`;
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
