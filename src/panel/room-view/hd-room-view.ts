import { LitElement, css, html, nothing, PropertyValues, TemplateResult } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import { consumeAllEntityStates } from "@home-assistant/frontend-sdk/lit";
import type { EntityStates } from "@home-assistant/frontend-sdk";
import type { HomeAssistant } from "../ha";
import type { HdCardConfig } from "../cards/base-card/base-card";
import { setupLocalize } from "../localize";
import type { NavigationFloor } from "../navigation/derive-navigation";
import {
  affectsRoomView,
  deriveRoomView,
  displayName,
  RoomView,
  RoomViewCard,
  RoomViewSection,
} from "./derive-room-view";
import { hideCard, HubConfig, roomViewConfig, unhideCard } from "../config/hub-config";
import { fireConfigUpdate, fireEditMode } from "../config/events";
import { stateIcon } from "../state-icon";
import { roundButtonStyles } from "../styles/index";
import type { HdModal } from "../shared/modal/modal";
import "../shared/modal/modal";
import "../shared/base-button-card/base-button-card";
import "./hd-room-header";

/** Rows of 1×1 cards in a section; it grows by columns. */
const SECTION_ROWS = 4;

/** The Raumansicht of one Raum, derived from Home Assistant's registries. */
@customElement("hd-room-view")
export class HdRoomView extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) public areaId?: string;
  @property({ attribute: false }) public navigation: NavigationFloor[] = [];
  /** The stored configuration; the Raumansicht applies the changes made to its Raum. */
  @property({ attribute: false }) public config?: HubConfig;
  /** In the Bearbeitungsmodus cards wiggle and get handles instead of reacting to taps. */
  @property({ type: Boolean, reflect: true, attribute: "edit-mode" }) public editMode = false;

  @query("#hiddenModal") private _hiddenModal?: HdModal;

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
      roomViewConfig(this.config, this.areaId),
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
          (card) =>
            html`<div class="card">
              ${this.renderCard(card)}
              ${this.editMode
                ? html`<div class="card-handles">
                    <button
                      class="handle handle--hide"
                      title=${localize("edit.hide")}
                      aria-label=${localize("edit.hide")}
                      @click=${() => this._hide(card.entity)}
                    >
                      <ha-icon icon="mdi:close"></ha-icon>
                    </button>
                  </div>`
                : nothing}
            </div>`,
        )}
      </hd-container-group>
    `;
  }

  private _hide(entity: string) {
    if (this.areaId) fireConfigUpdate(this, hideCard(this.areaId, entity));
  }

  private _unhide(entity: string) {
    if (!this.areaId) return;
    if (this._view?.hidden.length === 1) this._hiddenModal?.hideModal();
    fireConfigUpdate(this, unhideCard(this.areaId, entity));
  }

  protected updated(changed: PropertyValues<this>) {
    super.updated(changed);
    if (changed.has("editMode") && !this.editMode) this._hiddenModal?.hideModal();
  }

  private renderEditButton(localize: ReturnType<typeof setupLocalize>) {
    if (!this.hass?.user?.is_admin) return nothing;
    const label = localize(this.editMode ? "edit.done" : "edit.edit");
    return html`<button
      slot="sidebar-bottom"
      class="round-button ${this.editMode ? "active" : ""}"
      title=${label}
      aria-label=${label}
      aria-pressed=${this.editMode ? "true" : "false"}
      @click=${() => fireEditMode(this, !this.editMode)}
    >
      <ha-icon icon="mdi:pencil"></ha-icon>
    </button>`;
  }

  private renderEditBar(localize: ReturnType<typeof setupLocalize>) {
    if (!this.editMode) return nothing;
    const hiddenCount = this._view?.hidden.length ?? 0;
    return html`<div slot="edit-bar" class="edit-bar" role="toolbar" aria-label=${localize("edit.title")}>
      <span class="edit-bar__title">${localize("edit.title")}</span>
      ${hiddenCount
        ? html`<button class="edit-bar__button" @click=${() => this._hiddenModal?.showModal()}>
            ${localize(hiddenCount === 1 ? "edit.hidden_count_one" : "edit.hidden_count_other", { count: hiddenCount })}
          </button>`
        : nothing}
      <button class="edit-bar__button" @click=${() => fireEditMode(this, false)}>${localize("edit.done")}</button>
    </div>`;
  }

  private renderHiddenModal(localize: ReturnType<typeof setupLocalize>) {
    const hidden = this._view?.hidden ?? [];
    return html`<hd-modal id="hiddenModal" .hass=${this.hass} title=${localize("edit.hidden_title")}>
      <div class="hidden-list">
        ${repeat(
          hidden,
          (card) => card.entity,
          (card) =>
            html`<hd-base-button-card
              wide
              .icon=${stateIcon(card.entity, this._states?.get(card.entity), this.hass?.entities[card.entity]?.icon)}
              .label=${this._states
                ? displayName(card.entity, { entities: this.hass?.entities ?? {}, states: this._states })
                : card.entity}
              .subline=${localize("edit.unhide")}
              @click=${() => this._unhide(card.entity)}
            ></hd-base-button-card>`,
        )}
      </div>
    </hd-modal>`;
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
        ${this.renderEditButton(localize)} ${this.renderEditBar(localize)}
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
      ${this.renderHiddenModal(localize)}
    `;
  }

  static styles = [
    roundButtonStyles,
    css`
      :host {
        display: block;
        height: 100%;
      }

      .card {
        position: relative;
        grid-column: span 1;
        grid-row: span 1;
      }

      .round-button.active {
        background-color: #ffd300;
      }

      .round-button.active ha-icon {
        color: #17161c;
      }

      /* Bearbeitungsmodus: cards wiggle, and their handles take the taps. */
      :host([edit-mode]) .card {
        animation: wiggle 0.35s infinite alternate ease-in-out;
      }

      :host([edit-mode]) .card:nth-child(even) {
        animation-delay: -0.17s;
      }

      @keyframes wiggle {
        from {
          transform: rotate(-0.6deg);
        }
        to {
          transform: rotate(0.6deg);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        :host([edit-mode]) .card {
          animation: none;
        }
      }

      .card-handles {
        position: absolute;
        inset: 0;
        z-index: 1;
      }

      .handle {
        position: absolute;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        padding: 0;
        border: 0;
        border-radius: 999px;
        background-color: #17161c;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.6);
        cursor: pointer;
      }

      .handle ha-icon {
        --mdc-icon-size: 18px;
        width: 18px;
        height: 18px;
        color: #ffffff;
      }

      .handle--hide {
        top: -8px;
        right: -8px;
      }

      .edit-bar {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 6px 6px 6px 18px;
        border-radius: 999px;
        background-color: #ffd300;
        color: #17161c;
        font-weight: bold;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.6);
      }

      .edit-bar__button {
        padding: 8px 16px;
        border: 0;
        border-radius: 999px;
        background-color: #17161c;
        color: #ffffff;
        font: inherit;
        cursor: pointer;
      }

      .hidden-list {
        width: 100%;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
        gap: 12px;
      }

      .empty {
        opacity: 0.7;
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-room-view": HdRoomView;
  }
}
