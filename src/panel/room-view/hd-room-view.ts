import { LitElement, css, html, nothing, PropertyValues } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import { consumeAllEntityStates } from "@home-assistant/frontend-sdk/lit";
import type { EntityStates } from "@home-assistant/frontend-sdk";
import type { HomeAssistant } from "../ha";
import { setupLocalize, type LocalizeFunc } from "../localize";
import { shownNavigation, type NavigationFloor, type NavigationTopicPage } from "../navigation/derive-navigation";
import {
  affectsRoomView,
  deriveRoomView,
  displayName,
  RoomView,
  PageCard,
  Registries,
  RoomViewSection,
  SectionId,
} from "./derive-room-view";
import {
  addCard,
  ConfigUpdate,
  cycleCardSize,
  resizeCard,
  hasCustomChipOrder,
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
  unhideSection,
} from "../config/hub-config";
import { fireConfigUpdate } from "../config/events";
import { stateIcon } from "../state-icon";
import { cardSizes } from "../cards/card-sizes";
import { addTileStyles, editHandleStyles, roundButtonStyles } from "../styles/index";
import type { HdModal } from "../shared/modal/modal";
import type { CardSettingsSave, HdCardSettings } from "./hd-card-settings";
import "./hd-card-settings";
import { addableEntities, type AddableEntity } from "./addable-entities";
import type { HdAddEntity } from "./hd-add-entity";
import "./hd-add-entity";
import "../shared/modal/modal";
import "../page/hd-card-section";
import type { CardMove, CardResizeDetail } from "../page/hd-card-section";
import {
  hiddenChipEntries,
  pageFrameStyles,
  renderHiddenList,
  renderPageFrame,
  type HiddenEntry,
} from "../page/page-frame";
import "./hd-room-header";

const SECTION_ICONS: Record<SectionId, string> = {
  scenes: "mdi:palette",
  lights: "mdi:lightbulb-group-outline",
  covers: "mdi:window-shutter",
  climate: "mdi:thermostat",
  media: "mdi:music",
  locks: "mdi:lock",
};

/** The Raumansicht of one Raum, derived from Home Assistant's registries. */
@customElement("hd-room-view")
export class HdRoomView extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) public areaId?: string;
  /** Every Raumansicht, hidden ones included. */
  @property({ attribute: false }) public navigation: NavigationFloor[] = [];
  /** The free Themenseiten, in the order of the navigation. */
  @property({ attribute: false }) public topicPages: NavigationTopicPage[] = [];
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

  /** The name a card shows: the one set for this placement, otherwise HA's. */
  private cardName(card: PageCard): string {
    return card.name || this.defaultName(card.entity);
  }

  private defaultName(entity: string): string {
    return this._states ? displayName(entity, { entities: this.hass?.entities ?? {}, states: this._states }) : entity;
  }

  /** The icon a card shows: the one set for this placement, otherwise its state icon. */
  private cardIcon(card: PageCard): string {
    return card.icon || this.stateIcon(card.entity);
  }

  private stateIcon(entity: string): string {
    return stateIcon(entity, this._states?.get(entity), this.hass?.entities[entity]?.icon);
  }

  /** Applies a change to this Raumansicht. */
  private _update(change: (areaId: string) => ConfigUpdate) {
    if (this.areaId) fireConfigUpdate(this, change(this.areaId));
  }

  private renderSection(section: RoomViewSection, index: number, localize: LocalizeFunc) {
    return html`<hd-card-section
      .hass=${this.hass}
      .heading=${localize(`room_view.section.${section.id}`)}
      .cards=${section.cards}
      .editMode=${this.editMode}
      @card-remove=${(ev: CustomEvent<PageCard>) => this._hide(ev.detail)}
      @card-settings=${(ev: CustomEvent<PageCard>) => this._openCardSettings(ev.detail)}
      @card-size=${(ev: CustomEvent<PageCard>) =>
        this._update((areaId) => cycleCardSize(areaId, ev.detail.entity, cardSizes(ev.detail.card)))}
      @card-resize=${(ev: CustomEvent<CardResizeDetail>) =>
        this._update((areaId) => resizeCard(areaId, ev.detail.card.entity, ev.detail.size))}
      @card-move=${(ev: CustomEvent<CardMove>) =>
        this._update((areaId) => moveCard(areaId, section.id, section.order, ev.detail.entity, ev.detail.target))}
      @card-add=${this._openAddEntity}
    >
      ${this.editMode ? this.renderSectionActions(section, index, localize) : nothing}
    </hd-card-section>`;
  }

  /** ◀ ▶ move the section past its visible neighbour; the third button hides it. */
  private renderSectionActions(section: RoomViewSection, index: number, localize: LocalizeFunc) {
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
      ${button("mdi:eye-off-outline", localize("edit.hide_section"), () =>
        this._update((areaId) => hideSection(areaId, section.id)),
      )}
    </div>`;
  }

  private _moveSection(sectionId: SectionId, targetId: SectionId | undefined) {
    const order = this._view?.sectionOrder;
    if (order && targetId) this._update((areaId) => moveSection(areaId, order, sectionId, targetId));
  }

  /** The ＋ tile of a page without any section. */
  private renderAddTile(localize: LocalizeFunc) {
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
    const { entity, section, automatic } = ev.detail;
    if (section) this._update((areaId) => (automatic ? showCard : addCard)(areaId, entity, section));
  }

  /** ✕ on a card: an added card is taken back, any other is hidden. */
  private _hide(card: PageCard) {
    this._update((areaId) => (card.added ? removeAddedCard : hideCard)(areaId, card.entity));
  }

  private _openCardSettings(card: PageCard) {
    if (!this.areaId) return;
    this._cardSettings?.open({
      entity: card.entity,
      placement: roomViewConfig(this.config, this.areaId).placements?.[card.entity] ?? {},
      defaultName: this.defaultName(card.entity),
      defaultIcon: this.stateIcon(card.entity),
      sizes: cardSizes(card.card),
    });
  }

  /** Hidden cards and sections, and the hidden Status-Chips, as „n ausgeblendet“ lists them. */
  private hiddenEntries(localize: LocalizeFunc): HiddenEntry[] {
    const view = this._view;
    const bringBack = (update: ConfigUpdate) => {
      if (entries.length === 1) this._hiddenModal?.hideModal();
      fireConfigUpdate(this, update);
    };
    const entries: HiddenEntry[] = [
      ...(view?.hiddenSections ?? []).map((id) => ({
        key: `section:${id}`,
        icon: SECTION_ICONS[id],
        label: localize(`room_view.section.${id}`),
        unhide: () => bringBack(unhideSection(view!.areaId, id)),
      })),
      ...(view?.hidden ?? []).map((card) => ({
        key: `card:${card.entity}`,
        icon: this.cardIcon(card),
        label: this.cardName(card),
        unhide: () => bringBack(unhideCard(view!.areaId, card.entity)),
      })),
      ...hiddenChipEntries(this.registries, this.config, localize, bringBack),
    ];
    return entries;
  }

  protected updated(changed: PropertyValues<this>) {
    super.updated(changed);
    if (changed.has("editMode") && !this.editMode) {
      this._hiddenModal?.hideModal();
      this._cardSettings?.close();
      this._addEntity?.close();
    }
  }

  protected render() {
    const localize = setupLocalize(this.hass);
    const view = this._view;
    const hidden = this.hiddenEntries(localize);

    const content =
      view && view.sections.length
        ? repeat(
            view.sections,
            (section) => section.id,
            (section, index) => this.renderSection(section, index, localize),
          )
        : view && this.editMode
          ? html`<div class="empty-add">${this.renderAddTile(localize)}</div>`
          : this._states
            ? html`<p class="empty">${localize(this.areaId ? "room_view.empty" : "room_view.no_rooms")}</p>`
            : nothing;

    return html`
      ${renderPageFrame({
        host: this,
        hass: this.hass,
        localize,
        heading: view?.name ?? "",
        page: this.areaId ? { type: "room", areaId: this.areaId } : undefined,
        navigation: this.navigation,
        shownNavigation: this._shownNavigation,
        topicPages: this.topicPages,
        config: this.config,
        editMode: this.editMode,
        header: view
          ? html`<hd-room-header
              slot="header"
              .hass=${this.hass}
              .temperatureEntity=${view.temperatureEntity}
              .humidityEntity=${view.humidityEntity}
            ></hd-room-header>`
          : nothing,
        content,
        hiddenCount: hidden.length,
        onShowHidden: () => this._hiddenModal?.showModal(),
        canResetOrder:
          !!this.areaId &&
          (hasCustomOrder(roomViewConfig(this.config, this.areaId)) || hasCustomChipOrder(this.config)),
        // „Standard-Reihenfolge“ resets the order of this Raumansicht and of the Status-Chips it shows.
        onResetOrder: () => this._update((areaId) => (config) => resetChipOrder()(resetOrder(areaId)(config))),
      })}
      <hd-modal id="hiddenModal" .hass=${this.hass} title=${localize("edit.hidden_title")}>
        ${renderHiddenList(hidden, localize)}
      </hd-modal>
      <hd-card-settings
        .hass=${this.hass}
        @card-settings-save=${(ev: CustomEvent<CardSettingsSave>) =>
          this._update((areaId) => setPlacement(areaId, ev.detail.entity, ev.detail.placement))}
        @card-settings-reset=${(ev: CustomEvent<string>) => this._update((areaId) => resetPlacement(areaId, ev.detail))}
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
    editHandleStyles,
    addTileStyles,
    pageFrameStyles,
    css`
      .empty-add .add-tile {
        width: 96px;
        height: 96px;
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-room-view": HdRoomView;
  }
}
