import { LitElement, css, html, nothing, PropertyValues, TemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import { consumeAllEntityStates } from "@home-assistant/frontend-sdk/lit";
import type { EntityStates } from "@home-assistant/frontend-sdk";
import type { HomeAssistant } from "../ha";
import type { HdCardConfig } from "../cards/base-card/base-card";
import { setupLocalize } from "../localize";
import type { NavigationFloor } from "../navigation/derive-navigation";
import { affectsRoomView, deriveRoomView, RoomView, RoomViewCard, RoomViewSection } from "./derive-room-view";
import "./hd-room-header";

/** Rows of 1×1 cards in a section; it grows by columns. */
const SECTION_ROWS = 4;

/** The Raumansicht of one Raum, derived from Home Assistant's registries. */
@customElement("hd-room-view")
export class HdRoomView extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) public areaId?: string;
  @property({ attribute: false }) public navigation: NavigationFloor[] = [];

  @consumeAllEntityStates({
    shouldUpdate: (states, change) =>
      change.replace || [...change.changed].some(([id, previous]) => affectsRoomView(previous, states?.get(id))),
  })
  private _states?: EntityStates | null;

  private _view?: RoomView;
  private _viewKey?: string;

  /** Card configs stay the same objects, so cards only update when their entity changes. */
  private _cardConfigs = new Map<string, HdCardConfig>();

  protected willUpdate(changed: PropertyValues<this>) {
    super.willUpdate(changed);
    if (!this.hass || !this.areaId || !this._states) {
      this._view = undefined;
      this._viewKey = undefined;
      return;
    }

    const view = deriveRoomView(
      {
        areas: this.hass.areas,
        devices: this.hass.devices,
        entities: this.hass.entities,
        states: this._states,
      },
      this.areaId,
      this.hass.locale?.language,
    );
    // Keep the previous object while nothing changed, so the sections do not re-render.
    const key = JSON.stringify(view);
    if (key !== this._viewKey) {
      this._view = view;
      this._viewKey = key;
    }
  }

  private cardConfig(entity: string): HdCardConfig {
    let config = this._cardConfigs.get(entity);
    if (!config) {
      config = { entity };
      this._cardConfigs.set(entity, config);
    }
    return config;
  }

  private renderCard(card: RoomViewCard): TemplateResult {
    const config = this.cardConfig(card.entity);
    switch (card.card) {
      case "light":
        return html`<hd-light-card .hass=${this.hass} .config=${config}></hd-light-card>`;
      case "switch":
        return html`<hd-switch-card .hass=${this.hass} .config=${config}></hd-switch-card>`;
      case "cover":
        return html`<hd-cover-card .hass=${this.hass} .config=${config}></hd-cover-card>`;
    }
  }

  private renderSection(section: RoomViewSection, localize: ReturnType<typeof setupLocalize>) {
    const config = {
      heading: localize(`room_view.section.${section.id}`),
      rows: SECTION_ROWS,
      columns: Math.ceil(section.cards.length / SECTION_ROWS),
      cards: [],
    };
    return html`
      <hd-container-group .hass=${this.hass} .config=${config}>
        ${repeat(
          section.cards,
          (card) => card.entity,
          (card) => html`<div class="card">${this.renderCard(card)}</div>`,
        )}
      </hd-container-group>
    `;
  }

  protected render() {
    const localize = setupLocalize(this.hass);
    const view = this._view;

    return html`
      <hd-layout .hass=${this.hass} .heading=${view?.name ?? ""}>
        <hd-quick-navigation
          slot="quick-navigation"
          .navigation=${this.navigation}
          .activeAreaId=${this.areaId}
        ></hd-quick-navigation>
        <hd-navigation-menu slot="navigation" .hass=${this.hass} .navigation=${this.navigation}></hd-navigation-menu>
        ${view
          ? html`<hd-room-header
              slot="header"
              .hass=${this.hass}
              .temperatureEntity=${view.temperatureEntity}
              .humidityEntity=${view.humidityEntity}
            ></hd-room-header>`
          : nothing}
        ${view && view.sections.length
          ? repeat(
              view.sections,
              (section) => section.id,
              (section) => this.renderSection(section, localize),
            )
          : this._states
            ? html`<p class="empty">${localize(this.areaId ? "room_view.empty" : "room_view.no_rooms")}</p>`
            : nothing}
      </hd-layout>
    `;
  }

  static styles = css`
    :host {
      display: block;
      height: 100%;
    }

    .card {
      grid-column: span 1;
      grid-row: span 1;
    }

    .empty {
      opacity: 0.7;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-room-view": HdRoomView;
  }
}
