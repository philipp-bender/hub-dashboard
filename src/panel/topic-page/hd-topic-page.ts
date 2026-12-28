import { LitElement, css, html, nothing, PropertyValues } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import { consumeAllEntityStates } from "@home-assistant/frontend-sdk/lit";
import type { EntityStates } from "@home-assistant/frontend-sdk";
import type { HomeAssistant } from "../ha";
import { setupLocalize, type LocalizeFunc } from "../localize";
import { shownNavigation, type NavigationFloor, type NavigationTopicPage } from "../navigation/derive-navigation";
import { affectsRoomView, displayName, type PageCard, type Registries } from "../room-view/derive-room-view";
import {
  addTopicItem,
  addTopicSection,
  ConfigUpdate,
  cycleTopicCardSize,
  resizeTopicCard,
  deleteTopicSection,
  hasCustomChipOrder,
  HubConfig,
  moveTopicItem,
  moveTopicSection,
  newId,
  removeTopicItem,
  renameTopicSection,
  resetChipOrder,
  setTopicPlacement,
  topicPage,
  topicPlacement,
} from "../config/hub-config";
import { fireConfigUpdate } from "../config/events";
import { stateIcon } from "../state-icon";
import { cardSizes } from "../cards/card-sizes";
import { addTileStyles, editHandleStyles, roundButtonStyles } from "../styles/index";
import type { HdModal } from "../shared/modal/modal";
import type { CardSettingsSave, HdCardSettings } from "../room-view/hd-card-settings";
import "../room-view/hd-card-settings";
import { addableTopicEntities, type AddableEntity } from "../room-view/addable-entities";
import type { HdAddEntity } from "../room-view/hd-add-entity";
import "../room-view/hd-add-entity";
import "../shared/modal/modal";
import "../page/hd-card-section";
import type { CardMove, CardResizeDetail } from "../page/hd-card-section";
import { hiddenChipEntries, pageFrameStyles, renderHiddenList, renderPageFrame } from "../page/page-frame";
import { deriveTopicPage, topicEntities, type TopicPageSection, type TopicPageView } from "./derive-topic-page";
import type { HdTopicDialog, TopicDialogSave } from "./hd-topic-dialog";
import "./hd-topic-dialog";

/**
 * A free Themenseite (spec section 5): sections the user named, with the
 * cards the user added to them.
 *
 * In the Bearbeitungsmodus sections are added with the ＋ tile after the
 * last one, moved with ◀ ▶ and renamed or deleted with ⚙ in their heading.
 * Cards are added with the ＋ tile of the section they go to, and are moved,
 * resized and renamed as in a Raumansicht; ✕ takes them off the page.
 */
@customElement("hd-topic-page")
export class HdTopicPage extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) public pageId?: string;
  /** Every Raumansicht, hidden ones included. */
  @property({ attribute: false }) public navigation: NavigationFloor[] = [];
  /** The free Themenseiten, in the order of the navigation. */
  @property({ attribute: false }) public topicPages: NavigationTopicPage[] = [];
  @property({ attribute: false }) public config?: HubConfig;
  @property({ type: Boolean, reflect: true, attribute: "edit-mode" }) public editMode = false;

  @query("#hiddenModal") private _hiddenModal?: HdModal;
  @query("hd-card-settings") private _cardSettings?: HdCardSettings;
  @query("hd-add-entity") private _addEntity?: HdAddEntity;
  @query("hd-topic-dialog") private _sectionDialog?: HdTopicDialog;

  @consumeAllEntityStates({
    shouldUpdate: (states, change) =>
      change.replace || [...change.changed].some(([id, previous]) => affectsRoomView(previous, states?.get(id))),
  })
  private _states?: EntityStates | null;

  private _view?: TopicPageView;
  private _viewKey?: string;
  private _shownNavigation: NavigationFloor[] = [];

  /** The section the ＋ dialog adds to. */
  private _addTo?: string;
  /** The section the ⚙ dialog is open for; `undefined` while it creates one. */
  private _editedSection?: string;

  protected willUpdate(changed: PropertyValues<this>) {
    super.willUpdate(changed);
    if (changed.has("navigation")) this._shownNavigation = shownNavigation(this.navigation);
    const page = this.pageId ? topicPage(this.config, this.pageId) : undefined;
    const registries = this.registries;
    if (!page || !registries) {
      this._view = undefined;
      this._viewKey = undefined;
      return;
    }
    const view = deriveTopicPage(registries, page);
    // Keep the previous object while nothing changed, so the sections do not re-render.
    const key = JSON.stringify(view);
    if (key !== this._viewKey) {
      this._view = view;
      this._viewKey = key;
    }
  }

  private get registries(): Registries | undefined {
    if (!this.hass || !this._states) return undefined;
    return { areas: this.hass.areas, devices: this.hass.devices, entities: this.hass.entities, states: this._states };
  }

  private stateIcon(entity: string): string {
    return stateIcon(entity, this._states?.get(entity), this.hass?.entities[entity]?.icon);
  }

  /** Applies a change to this page. */
  private _update(change: (pageId: string) => ConfigUpdate) {
    if (this.pageId) fireConfigUpdate(this, change(this.pageId));
  }

  private renderSection(section: TopicPageSection, index: number, localize: LocalizeFunc) {
    const sections = this._view?.sections ?? [];
    return html`<hd-card-section
      .hass=${this.hass}
      .heading=${section.title}
      .cards=${section.cards}
      .editMode=${this.editMode}
      @card-remove=${(ev: CustomEvent<PageCard>) => this._update((pageId) => removeTopicItem(pageId, ev.detail.entity))}
      @card-settings=${(ev: CustomEvent<PageCard>) => this._openCardSettings(ev.detail)}
      @card-size=${(ev: CustomEvent<PageCard>) =>
        this._update((pageId) => cycleTopicCardSize(pageId, ev.detail.entity, cardSizes(ev.detail.card)))}
      @card-resize=${(ev: CustomEvent<CardResizeDetail>) =>
        this._update((pageId) => resizeTopicCard(pageId, ev.detail.card.entity, ev.detail.size))}
      @card-move=${(ev: CustomEvent<CardMove>) =>
        this._update((pageId) => moveTopicItem(pageId, ev.detail.entity, ev.detail.target))}
      @card-add=${() => this._openAddEntity(section.id)}
    >
      ${this.editMode
        ? this.renderSectionActions(section, sections[index - 1], sections[index + 1], localize)
        : nothing}
    </hd-card-section>`;
  }

  /** ◀ ▶ move the section past its neighbour; ⚙ renames or deletes it. */
  private renderSectionActions(
    section: TopicPageSection,
    previous: TopicPageSection | undefined,
    next: TopicPageSection | undefined,
    localize: LocalizeFunc,
  ) {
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
    const move = (target: TopicPageSection | undefined) =>
      target && this._update((pageId) => moveTopicSection(pageId, section.id, target.id));
    return html`<div slot="actions" class="section-actions">
      ${button("mdi:chevron-left", localize("edit.move_left"), () => move(previous), !previous)}
      ${button("mdi:chevron-right", localize("edit.move_right"), () => move(next), !next)}
      ${button("mdi:cog", localize("topic.section_settings"), () => this._openSectionDialog(section))}
    </div>`;
  }

  /** The ＋ tile after the last section: it creates a new one. */
  private renderNewSection(localize: LocalizeFunc) {
    const label = localize("topic.new_section");
    return html`<div class="new-section">
      <button class="add-tile" title=${label} @click=${() => this._openSectionDialog()}>
        <ha-icon icon="mdi:plus"></ha-icon>
        <span>${localize("topic.section")}</span>
      </button>
    </div>`;
  }

  private _openSectionDialog(section?: TopicPageSection) {
    const localize = setupLocalize(this.hass);
    this._editedSection = section?.id;
    this._sectionDialog?.open({
      heading: localize(section ? "topic.section_settings" : "topic.new_section"),
      name: section?.title ?? "",
      create: !section,
      confirmDelete: section?.cards.length
        ? localize("topic.confirm_delete_section", { name: section.title })
        : undefined,
    });
  }

  private _saveSection(ev: CustomEvent<TopicDialogSave>) {
    const sectionId = this._editedSection;
    const { name } = ev.detail;
    if (sectionId) {
      this._update((pageId) => renameTopicSection(pageId, sectionId, name));
      return;
    }
    const taken = (this._view?.sections ?? []).map((section) => section.id);
    this._update((pageId) => addTopicSection(pageId, newId(taken), name));
  }

  private _deleteSection() {
    const sectionId = this._editedSection;
    if (sectionId) this._update((pageId) => deleteTopicSection(pageId, sectionId));
  }

  private _openAddEntity(sectionId: string) {
    const registries = this.registries;
    if (!registries || !this._view) return;
    this._addTo = sectionId;
    this._addEntity?.open(addableTopicEntities(registries, topicEntities(this._view), this.hass?.locale?.language));
  }

  private _add(ev: CustomEvent<AddableEntity>) {
    const sectionId = this._addTo;
    if (sectionId) this._update((pageId) => addTopicItem(pageId, sectionId, ev.detail.entity));
  }

  private _openCardSettings(card: PageCard) {
    if (!this.pageId) return;
    this._cardSettings?.open({
      entity: card.entity,
      placement: topicPlacement(this.config, this.pageId, card.entity),
      defaultName: this._states
        ? displayName(card.entity, { entities: this.hass?.entities ?? {}, states: this._states })
        : card.entity,
      defaultIcon: this.stateIcon(card.entity),
      sizes: cardSizes(card.card),
    });
  }

  protected updated(changed: PropertyValues<this>) {
    super.updated(changed);
    if ((changed.has("editMode") && !this.editMode) || changed.has("pageId")) {
      this._hiddenModal?.hideModal();
      this._cardSettings?.close();
      this._addEntity?.close();
      this._sectionDialog?.close();
    }
  }

  protected render() {
    const localize = setupLocalize(this.hass);
    const view = this._view;
    const hidden = hiddenChipEntries(this.registries, this.config, localize, (update) => {
      if (hidden.length === 1) this._hiddenModal?.hideModal();
      fireConfigUpdate(this, update);
    });
    // Outside the Bearbeitungsmodus a section without cards has nothing to show.
    const sections = (view?.sections ?? []).filter((section) => this.editMode || section.cards.length);

    const content = view
      ? html`${repeat(
          sections,
          (section) => section.id,
          (section, index) => this.renderSection(section, index, localize),
        )}
        ${this.editMode
          ? this.renderNewSection(localize)
          : sections.length
            ? nothing
            : html`<p class="empty">${localize("topic.empty")}</p>`}`
      : nothing;

    return html`
      ${renderPageFrame({
        host: this,
        hass: this.hass,
        localize,
        heading: view?.title ?? "",
        page: this.pageId ? { type: "topic", pageId: this.pageId } : undefined,
        navigation: this.navigation,
        shownNavigation: this._shownNavigation,
        topicPages: this.topicPages,
        config: this.config,
        editMode: this.editMode,
        content,
        hiddenCount: hidden.length,
        onShowHidden: () => this._hiddenModal?.showModal(),
        // A free Themenseite has no order of its own to go back to, only the Status-Chips have.
        canResetOrder: hasCustomChipOrder(this.config),
        onResetOrder: () => fireConfigUpdate(this, resetChipOrder()),
      })}
      <hd-modal id="hiddenModal" .hass=${this.hass} title=${localize("edit.hidden_title")}>
        ${renderHiddenList(hidden, localize)}
      </hd-modal>
      <hd-card-settings
        .hass=${this.hass}
        @card-settings-save=${(ev: CustomEvent<CardSettingsSave>) =>
          this._update((pageId) => setTopicPlacement(pageId, ev.detail.entity, ev.detail.placement))}
        @card-settings-reset=${(ev: CustomEvent<string>) =>
          this._update((pageId) => setTopicPlacement(pageId, ev.detail, {}))}
      ></hd-card-settings>
      <hd-add-entity
        .hass=${this.hass}
        .iconFor=${(entity: string) => this.stateIcon(entity)}
        @add-entity=${this._add}
      ></hd-add-entity>
      <hd-topic-dialog
        .hass=${this.hass}
        @topic-dialog-save=${this._saveSection}
        @topic-dialog-delete=${this._deleteSection}
      ></hd-topic-dialog>
    `;
  }

  static styles = [
    roundButtonStyles,
    editHandleStyles,
    addTileStyles,
    pageFrameStyles,
    css`
      /* Lines up with the cards of a section, below the height of its heading. */
      .new-section {
        flex: none;
        padding-top: 52px;
      }

      .new-section .add-tile {
        width: 120px;
        height: 120px;
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-topic-page": HdTopicPage;
  }
}
