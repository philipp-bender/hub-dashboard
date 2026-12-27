import { LitElement, css, html, nothing, PropertyValues, TemplateResult } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import { styleMap } from "lit/directives/style-map.js";
import { consumeAllEntityStates } from "@home-assistant/frontend-sdk/lit";
import type { EntityStates } from "@home-assistant/frontend-sdk";
import type { HomeAssistant } from "../ha";
import type { HdCardConfig } from "../cards/base-card/base-card";
import { setupLocalize } from "../localize";
import { shownNavigation, type NavigationFloor } from "../navigation/derive-navigation";
import {
  affectsRoomView,
  deriveRoomView,
  displayName,
  RoomView,
  RoomViewCard,
  Registries,
  RoomViewSection,
  SectionId,
} from "./derive-room-view";
import {
  addCard,
  cardSpan,
  hasCustomChipOrder,
  cycleCardSize,
  hasCustomOrder,
  hideCard,
  hideSection,
  HubConfig,
  moveCard,
  moveSection,
  removeAddedCard,
  resetChipOrder,
  resetOrder,
  resetPlacement,
  roomViewConfig,
  setPlacement,
  showCard,
  unhideCard,
  unhideChip,
  unhideSection,
} from "../config/hub-config";
import { deriveChips, type StatusChip } from "../chips/derive-chips";
import { chipIcon } from "../chips/hd-status-chips";
import "../chips/hd-status-chips";
import { fireConfigUpdate, fireEditMode } from "../config/events";
import { stateIcon } from "../state-icon";
import { roundButtonStyles } from "../styles/index";
import type { HdModal } from "../shared/modal/modal";
import { sectionColumns } from "./section-grid";
import type { CardSettingsSave, HdCardSettings } from "./hd-card-settings";
import "./hd-card-settings";
import { addableEntities, type AddableEntity } from "./addable-entities";
import type { HdAddEntity } from "./hd-add-entity";
import "./hd-add-entity";
import "../shared/modal/modal";
import "../shared/base-button-card/base-button-card";
import "./hd-room-header";

/** Rows of grid cells in a section, four cards of the default size 2×2 high; it grows by columns. */
const SECTION_ROWS = 8;

/** How far a pointer moves before a press on a card becomes a drag. */
const DRAG_THRESHOLD = 6;

const SECTION_ICONS: Record<SectionId, string> = {
  scenes: "mdi:palette",
  lights: "mdi:lightbulb-group-outline",
  covers: "mdi:window-shutter",
  media: "mdi:music",
  locks: "mdi:lock",
};

/** A card being dragged in the Bearbeitungsmodus. */
interface CardDrag {
  pointerId: number;
  section: RoomViewSection;
  entity: string;
  card: HTMLElement;
  startX: number;
  startY: number;
  /** Set once the pointer moved far enough. */
  active: boolean;
  /** The card of the same section the dragged card would take the place of. */
  target?: HTMLElement;
}

/** The Raumansicht of one Raum, derived from Home Assistant's registries. */
@customElement("hd-room-view")
export class HdRoomView extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) public areaId?: string;
  /** Every Raumansicht, hidden ones included. */
  @property({ attribute: false }) public navigation: NavigationFloor[] = [];
  /** The stored configuration; the Raumansicht applies the changes made to its Raum. */
  @property({ attribute: false }) public config?: HubConfig;
  /** In the Bearbeitungsmodus cards wiggle and get handles instead of reacting to taps. */
  @property({ type: Boolean, reflect: true, attribute: "edit-mode" }) public editMode = false;

  @query("#hiddenModal") private _hiddenModal?: HdModal;
  @query("hd-card-settings") private _cardSettings?: HdCardSettings;
  @query("hd-add-entity") private _addEntity?: HdAddEntity;

  @consumeAllEntityStates({
    shouldUpdate: (states, change) =>
      change.replace || [...change.changed].some(([id, previous]) => affectsRoomView(previous, states?.get(id))),
  })
  private _states?: EntityStates | null;

  private _view?: RoomView;
  private _viewKey?: string;

  /** The Schnellnavigation, without hidden Räume. */
  private _shownNavigation: NavigationFloor[] = [];

  private _drag?: CardDrag;

  /** Card configs stay the same objects, so cards only update when their entity changes. */
  private _cardConfigs = new Map<string, HdCardConfig>();

  protected willUpdate(changed: PropertyValues<this>) {
    super.willUpdate(changed);
    if (changed.has("navigation")) this._shownNavigation = shownNavigation(this.navigation);
    if (!this.hass || !this.areaId || !this._states) {
      this._view = undefined;
      this._viewKey = undefined;
      return;
    }

    const view = deriveRoomView(
      this.registries!,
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

  private get registries(): Registries | undefined {
    if (!this.hass || !this._states) return undefined;
    return {
      areas: this.hass.areas,
      devices: this.hass.devices,
      entities: this.hass.entities,
      states: this._states,
    };
  }

  private cardConfig(card: RoomViewCard): HdCardConfig {
    let config = this._cardConfigs.get(card.entity);
    if (!config || config.name !== card.name || config.icon !== card.icon) {
      config = { entity: card.entity, name: card.name, icon: card.icon };
      this._cardConfigs.set(card.entity, config);
    }
    return config;
  }

  /** The name a card shows: the one set for this placement, otherwise HA's. */
  private cardName(card: RoomViewCard): string {
    if (card.name) return card.name;
    return this._states
      ? displayName(card.entity, { entities: this.hass?.entities ?? {}, states: this._states })
      : card.entity;
  }

  /** The icon a card shows: the one set for this placement, otherwise its state icon. */
  private cardIcon(card: RoomViewCard): string {
    return card.icon || this.stateIcon(card.entity);
  }

  private stateIcon(entity: string): string {
    return stateIcon(entity, this._states?.get(entity), this.hass?.entities[entity]?.icon);
  }

  private renderCard(card: RoomViewCard): TemplateResult {
    const config = this.cardConfig(card);
    switch (card.card) {
      case "scene":
        return html`<hd-scene-card .hass=${this.hass} .config=${config}></hd-scene-card>`;
      case "light":
        return html`<hd-light-card .hass=${this.hass} .config=${config}></hd-light-card>`;
      case "switch":
        return html`<hd-switch-card .hass=${this.hass} .config=${config}></hd-switch-card>`;
      case "cover":
        return html`<hd-cover-card .hass=${this.hass} .config=${config}></hd-cover-card>`;
      case "media":
        return html`<hd-media-card .hass=${this.hass} .config=${config}></hd-media-card>`;
      case "lock":
        return html`<hd-lock-card .hass=${this.hass} .config=${config}></hd-lock-card>`;
    }
  }

  private renderSection(section: RoomViewSection, index: number, localize: ReturnType<typeof setupLocalize>) {
    const config = {
      heading: localize(`room_view.section.${section.id}`),
      rows: SECTION_ROWS,
      // In the Bearbeitungsmodus the ＋ tile takes one more cell after the cards.
      columns: sectionColumns(
        [...section.cards.map((card) => card.size), ...(this.editMode ? (["1x1"] as const) : [])],
        SECTION_ROWS,
      ),
      cards: [],
    };
    return html`
      <hd-container-group .hass=${this.hass} .config=${config}>
        ${this.editMode ? this.renderSectionActions(section, index, localize) : nothing}
        ${repeat(
          section.cards,
          (card) => card.entity,
          (card) =>
            html`<div
              class="card"
              data-section=${section.id}
              data-entity=${card.entity}
              style=${styleMap(this.cardGridStyle(card))}
            >
              ${this.renderCard(card)}
              ${this.editMode
                ? html`<div
                    class="card-handles"
                    @pointerdown=${(ev: PointerEvent) => this._dragStart(ev, section, card.entity)}
                  >
                    <button
                      class="handle handle--hide"
                      title=${localize(card.added ? "edit.remove" : "edit.hide")}
                      aria-label=${localize(card.added ? "edit.remove" : "edit.hide")}
                      @click=${() => this._hide(card)}
                    >
                      <ha-icon icon="mdi:close"></ha-icon>
                    </button>
                    <button
                      class="handle handle--settings"
                      title=${localize("edit.card_settings")}
                      aria-label=${localize("edit.card_settings")}
                      @click=${() => this._openCardSettings(card)}
                    >
                      <ha-icon icon="mdi:cog"></ha-icon>
                    </button>
                    <button
                      class="handle handle--size"
                      title=${localize("edit.next_size")}
                      aria-label=${localize("edit.next_size")}
                      @click=${() => this._cycleSize(card.entity)}
                    >
                      <ha-icon icon="mdi:arrow-top-left-bottom-right"></ha-icon>
                    </button>
                  </div>`
                : nothing}
            </div>`,
        )}
        ${this.editMode ? this.renderAddTile(localize) : nothing}
      </hd-container-group>
    `;
  }

  /** The ＋ tile at the end of a section: it opens the dialog to add an entity. */
  private renderAddTile(localize: ReturnType<typeof setupLocalize>) {
    const label = localize("edit.add");
    return html`<button class="add-tile" title=${label} aria-label=${label} @click=${this._openAddEntity}>
      <ha-icon icon="mdi:plus"></ha-icon>
    </button>`;
  }

  private _openAddEntity() {
    const registries = this.registries;
    if (!registries || !this._view) return;
    this._addEntity?.open(addableEntities(registries, this._view, this.hass?.locale?.language));
  }

  /** An entity the page has anyway only comes back; any other is stored as added. */
  private _add(ev: CustomEvent<AddableEntity>) {
    if (!this.areaId) return;
    const { entity, section, automatic } = ev.detail;
    fireConfigUpdate(this, (automatic ? showCard : addCard)(this.areaId, entity, section));
  }

  /** ◀ ▶ move the section past its visible neighbour; the third button hides it. */
  private renderSectionActions(section: RoomViewSection, index: number, localize: ReturnType<typeof setupLocalize>) {
    const sections = this._view?.sections ?? [];
    const previous = sections[index - 1];
    const next = sections[index + 1];
    const button = (icon: string, label: string, onClick: () => void, disabled = false) =>
      html`<button
        class="handle handle--inline"
        title=${label}
        aria-label=${label}
        ?disabled=${disabled}
        @click=${onClick}
      >
        <ha-icon icon=${icon}></ha-icon>
      </button>`;
    return html`<div slot="actions" class="section-actions">
      ${button(
        "mdi:chevron-left",
        localize("edit.move_left"),
        () => this._moveSection(section.id, previous?.id),
        !previous,
      )}
      ${button("mdi:chevron-right", localize("edit.move_right"), () => this._moveSection(section.id, next?.id), !next)}
      ${button("mdi:eye-off-outline", localize("edit.hide_section"), () => this._hideSection(section.id))}
    </div>`;
  }

  private _moveSection(sectionId: SectionId, targetId: SectionId | undefined) {
    if (!this.areaId || !this._view || !targetId) return;
    fireConfigUpdate(this, moveSection(this.areaId, this._view.sectionOrder, sectionId, targetId));
  }

  private _hideSection(sectionId: SectionId) {
    if (this.areaId) fireConfigUpdate(this, hideSection(this.areaId, sectionId));
  }

  private _unhideSection(sectionId: SectionId) {
    if (!this.areaId) return;
    if (this.hiddenCount === 1) this._hiddenModal?.hideModal();
    fireConfigUpdate(this, unhideSection(this.areaId, sectionId));
  }

  /** Hidden cards and sections, and the hidden Status-Chips, as „n ausgeblendet“ counts them. */
  private get hiddenCount(): number {
    return (this._view?.hidden.length ?? 0) + (this._view?.hiddenSections.length ?? 0) + this.hiddenChips.length;
  }

  /** Status-Chips the user hid; they hold for every page, so every page can bring them back. */
  private get hiddenChips(): StatusChip[] {
    const registries = this.registries;
    if (!registries || !this.config?.chips?.hidden?.length) return [];
    return deriveChips(registries, this.config.chips).hidden;
  }

  private _unhideChip(chipId: string) {
    if (this.hiddenCount === 1) this._hiddenModal?.hideModal();
    fireConfigUpdate(this, unhideChip(chipId));
  }

  /** „Standard-Reihenfolge“ resets the order of this Raumansicht and of the Status-Chips it shows. */
  private _resetOrder() {
    if (!this.areaId) return;
    const areaId = this.areaId;
    fireConfigUpdate(this, (config) => resetChipOrder()(resetOrder(areaId)(config)));
  }

  /**
   * Dragging a card: Pointer Events cover mouse and touch alike. The card
   * follows the pointer and takes the place of the card of its own section
   * it is dropped on; cards of other sections are no target.
   */
  private _dragStart(ev: PointerEvent, section: RoomViewSection, entity: string) {
    if (!ev.isPrimary || ev.button !== 0 || this._drag) return;
    if ((ev.target as Element).closest("button")) return;
    const handles = ev.currentTarget as HTMLElement;
    const card = handles.parentElement as HTMLElement;
    this._drag = {
      pointerId: ev.pointerId,
      section,
      entity,
      card,
      startX: ev.clientX,
      startY: ev.clientY,
      active: false,
    };
    handles.setPointerCapture(ev.pointerId);
    handles.addEventListener("pointermove", this._dragMove);
    handles.addEventListener("pointerup", this._dragEnd);
    handles.addEventListener("pointercancel", this._dragEnd);
    handles.addEventListener("lostpointercapture", this._dragEnd);
  }

  private _dragMove = (ev: PointerEvent) => {
    const drag = this._drag;
    if (!drag || ev.pointerId !== drag.pointerId) return;
    const dx = ev.clientX - drag.startX;
    const dy = ev.clientY - drag.startY;
    if (!drag.active) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
      drag.active = true;
      drag.card.classList.add("dragging");
    }
    drag.card.style.setProperty("--drag-x", `${dx}px`);
    drag.card.style.setProperty("--drag-y", `${dy}px`);

    const target =
      this.shadowRoot
        ?.elementsFromPoint(ev.clientX, ev.clientY)
        .map((element) => element.closest<HTMLElement>(".card"))
        .find((element) => element && element !== drag.card && element.dataset.section === drag.section.id) ??
      undefined;
    if (target === drag.target) return;
    drag.target?.classList.remove("drop-target");
    target?.classList.add("drop-target");
    drag.target = target;
  };

  private _dragEnd = (ev: PointerEvent) => {
    const drag = this._drag;
    if (!drag || ev.pointerId !== drag.pointerId) return;
    this._drag = undefined;
    const handles = ev.currentTarget as HTMLElement;
    handles.removeEventListener("pointermove", this._dragMove);
    handles.removeEventListener("pointerup", this._dragEnd);
    handles.removeEventListener("pointercancel", this._dragEnd);
    handles.removeEventListener("lostpointercapture", this._dragEnd);
    if (handles.hasPointerCapture(ev.pointerId)) handles.releasePointerCapture(ev.pointerId);
    drag.card.classList.remove("dragging");
    drag.card.style.removeProperty("--drag-x");
    drag.card.style.removeProperty("--drag-y");
    drag.target?.classList.remove("drop-target");

    const targetEntity = drag.target?.dataset.entity;
    if (ev.type === "pointerup" && drag.active && targetEntity && this.areaId) {
      fireConfigUpdate(this, moveCard(this.areaId, drag.section.id, drag.section.order, drag.entity, targetEntity));
    }
  };

  private cardGridStyle(card: RoomViewCard) {
    const span = cardSpan(card.size);
    return { "grid-column": `span ${span.columns}`, "grid-row": `span ${span.rows}` };
  }

  private _cycleSize(entity: string) {
    if (this.areaId) fireConfigUpdate(this, cycleCardSize(this.areaId, entity));
  }

  private _openCardSettings(card: RoomViewCard) {
    if (!this.areaId) return;
    this._cardSettings?.open({
      entity: card.entity,
      placement: roomViewConfig(this.config, this.areaId).placements?.[card.entity] ?? {},
      defaultName: this._states
        ? displayName(card.entity, { entities: this.hass?.entities ?? {}, states: this._states })
        : card.entity,
      defaultIcon: this.stateIcon(card.entity),
    });
  }

  private _saveCardSettings(ev: CustomEvent<CardSettingsSave>) {
    if (this.areaId) fireConfigUpdate(this, setPlacement(this.areaId, ev.detail.entity, ev.detail.placement));
  }

  private _resetCardSettings(ev: CustomEvent<string>) {
    if (this.areaId) fireConfigUpdate(this, resetPlacement(this.areaId, ev.detail));
  }

  /** ✕ on a card: an added card is taken back, any other is hidden. */
  private _hide(card: RoomViewCard) {
    if (!this.areaId) return;
    fireConfigUpdate(this, (card.added ? removeAddedCard : hideCard)(this.areaId, card.entity));
  }

  private _unhide(entity: string) {
    if (!this.areaId) return;
    if (this.hiddenCount === 1) this._hiddenModal?.hideModal();
    fireConfigUpdate(this, unhideCard(this.areaId, entity));
  }

  protected updated(changed: PropertyValues<this>) {
    super.updated(changed);
    if (changed.has("editMode") && !this.editMode) {
      this._hiddenModal?.hideModal();
      this._cardSettings?.close();
      this._addEntity?.close();
    }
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
    const hiddenCount = this.hiddenCount;
    const customOrder =
      !!this.areaId && (hasCustomOrder(roomViewConfig(this.config, this.areaId)) || hasCustomChipOrder(this.config));
    return html`<div slot="edit-bar" class="edit-bar" role="toolbar" aria-label=${localize("edit.title")}>
      <span class="edit-bar__title">${localize("edit.title")}</span>
      ${hiddenCount
        ? html`<button class="edit-bar__button" @click=${() => this._hiddenModal?.showModal()}>
            ${localize(hiddenCount === 1 ? "edit.hidden_count_one" : "edit.hidden_count_other", { count: hiddenCount })}
          </button>`
        : nothing}
      <button class="edit-bar__button" ?disabled=${!customOrder} @click=${this._resetOrder}>
        ${localize("edit.reset_order")}
      </button>
      <button class="edit-bar__button" @click=${() => fireEditMode(this, false)}>${localize("edit.done")}</button>
    </div>`;
  }

  private renderHiddenModal(localize: ReturnType<typeof setupLocalize>) {
    const hidden = this._view?.hidden ?? [];
    const hiddenSections = this._view?.hiddenSections ?? [];
    return html`<hd-modal id="hiddenModal" .hass=${this.hass} title=${localize("edit.hidden_title")}>
      <div class="hidden-list">
        ${repeat(
          hiddenSections,
          (id) => id,
          (id) =>
            html`<hd-base-button-card
              wide
              .icon=${SECTION_ICONS[id]}
              .label=${localize(`room_view.section.${id}`)}
              .subline=${localize("edit.unhide")}
              @click=${() => this._unhideSection(id)}
            ></hd-base-button-card>`,
        )}
        ${repeat(
          hidden,
          (card) => card.entity,
          (card) =>
            html`<hd-base-button-card
              wide
              .icon=${this.cardIcon(card)}
              .label=${this.cardName(card)}
              .subline=${localize("edit.unhide")}
              @click=${() => this._unhide(card.entity)}
            ></hd-base-button-card>`,
        )}
        ${repeat(
          this.hiddenChips,
          (chip) => chip.id,
          (chip) =>
            html`<hd-base-button-card
              wide
              .icon=${chipIcon(chip)}
              .label=${localize(`chip.${chip.id}.name`)}
              .subline=${localize("edit.unhide")}
              @click=${() => this._unhideChip(chip.id)}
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
          .navigation=${this._shownNavigation}
          .activeAreaId=${this.areaId}
        ></hd-quick-navigation>
        ${this.renderEditButton(localize)} ${this.renderEditBar(localize)}
        <hd-navigation-menu
          slot="navigation"
          .hass=${this.hass}
          .navigation=${this.navigation}
          .editMode=${this.editMode}
        ></hd-navigation-menu>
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
              (section, index) => this.renderSection(section, index, localize),
            )
          : view && this.editMode
            ? html`<div class="empty-add">${this.renderAddTile(localize)}</div>`
            : this._states
              ? html`<p class="empty">${localize(this.areaId ? "room_view.empty" : "room_view.no_rooms")}</p>`
              : nothing}
        <hd-status-chips
          slot="chips"
          .hass=${this.hass}
          .config=${this.config}
          .editMode=${this.editMode}
        ></hd-status-chips>
      </hd-layout>
      ${this.renderHiddenModal(localize)}
      <hd-card-settings
        .hass=${this.hass}
        @card-settings-save=${this._saveCardSettings}
        @card-settings-reset=${this._resetCardSettings}
      ></hd-card-settings>
      <hd-add-entity
        .hass=${this.hass}
        .iconFor=${(entity: string) => this.stateIcon(entity)}
        @add-entity=${this._add}
      ></hd-add-entity>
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

      .handle--settings {
        bottom: -8px;
        left: -8px;
      }

      .handle--size {
        bottom: -8px;
        right: -8px;
      }

      .handle--inline {
        position: static;
      }

      .handle:disabled {
        opacity: 0.35;
        cursor: default;
      }

      .section-actions {
        display: flex;
        gap: 8px;
      }

      /* Dragging: the handles take the touch, so the page does not scroll under the finger. */
      .card-handles {
        touch-action: none;
        cursor: grab;
      }

      :host([edit-mode]) .card.dragging {
        z-index: 3;
        animation: none;
        transform: translate(var(--drag-x, 0), var(--drag-y, 0)) scale(1.05);
        cursor: grabbing;
        filter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.6));
      }

      .card.drop-target {
        outline: 2px dashed #ffd300;
        outline-offset: 4px;
        border-radius: 28px;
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

      .edit-bar__button:disabled {
        opacity: 0.5;
        cursor: default;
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

      .add-tile {
        display: flex;
        align-items: center;
        justify-content: center;
        grid-column: span 1;
        grid-row: span 1;
        padding: 0;
        border: 2px dashed #4a4a57;
        border-radius: 28px;
        background-color: transparent;
        color: #ffffff;
        cursor: pointer;
      }

      .add-tile:hover,
      .add-tile:focus-visible {
        border-color: #ffd300;
      }

      .add-tile ha-icon {
        --mdc-icon-size: 28px;
      }

      .empty-add .add-tile {
        width: 96px;
        height: 96px;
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
