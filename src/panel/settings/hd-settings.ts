import { LitElement, css, html, nothing, PropertyValues, TemplateResult } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import type { HomeAssistant } from "../ha";
import { setupLocalize, type LocalizeFunc } from "../localize";
import {
  addTopicPage,
  ConfigUpdate,
  deleteTopicPage,
  hasCustomChipOrder,
  hasCustomQuickOrder,
  hideChip,
  hideMenuRoom,
  hideQuickEntry,
  HubConfig,
  moveChip,
  moveQuickEntry,
  moveRoom,
  moveTopicPage,
  newId,
  resetChipOrder,
  resetQuickOrder,
  setEnergyPageHidden,
  setStartPage,
  setTopicPageInfo,
  unhideChip,
  unhideMenuRoom,
  unhideQuickEntry,
} from "../config/hub-config";
import { fireConfigUpdate } from "../config/events";
import { chipOrder } from "../chips/derive-chips";
import { chipIcon } from "../chips/hd-status-chips";
import {
  deriveQuickNavigation,
  floorKey,
  isEnergyPage,
  type NavigationFloor,
  type NavigationTopicPage,
  type QuickNavigation,
} from "../navigation/derive-navigation";
import { fireNavigate } from "../navigation/navigate";
import { DEFAULT_TOPIC_ICON } from "../topic-page/derive-topic-page";
import type { HdModal } from "../shared/modal/modal";
import type { HdTopicDialog, TopicDialogSave } from "../topic-page/hd-topic-dialog";
import type { HdConfigTransfer } from "./hd-config-transfer";
import "../shared/modal/modal";
import "../topic-page/hd-topic-dialog";
import "./hd-config-transfer";

/** One line of a list in the dialog, with the buttons it offers. */
interface Row {
  key: string;
  icon: string;
  label: string;
  subline?: string;
  hidden?: boolean;
  /** Hides or shows the entry; without it the entry cannot be hidden. */
  onToggle?: () => void;
  /** Moves the entry up or down; `null` at the end of its list, left out where nothing moves. */
  onUp?: (() => void) | null;
  onDown?: (() => void) | null;
  onSettings?: () => void;
}

/**
 * ⚙ at the top right and the dialog „Einstellungen“ behind it (spec
 * section 9), for admins: what holds for the whole dashboard rather than
 * for one page. The Status-Chips, the Räume of the Navigationsmenü, the
 * Schnellnavigation, the Themenseiten, and export, import and reset of the
 * configuration. Every change is saved at once.
 */
@customElement("hd-settings")
export class HdSettings extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) public config?: HubConfig;
  /** Every Raumansicht in the order of the Navigationsmenü, hidden ones included. */
  @property({ attribute: false }) public navigation: NavigationFloor[] = [];
  /** Every Themenseite in the order of the Navigationsmenü, a hidden Energie-Themenseite included. */
  @property({ attribute: false }) public topicPages: NavigationTopicPage[] = [];

  @query("#settingsModal") private _modal?: HdModal;
  @query("hd-topic-dialog") private _pageDialog?: HdTopicDialog;
  @query("hd-config-transfer") private _transfer?: HdConfigTransfer;

  /** The Themenseite the ⚙ dialog is open for; `undefined` while it creates one. */
  private _editedPage?: NavigationTopicPage;

  private _quick: QuickNavigation = { entries: [] };

  public open() {
    this._modal?.showModal();
  }

  protected willUpdate(changed: PropertyValues<this>) {
    super.willUpdate(changed);
    if (changed.has("navigation") || changed.has("topicPages") || changed.has("config")) {
      this._quick = deriveQuickNavigation(this.navigation, this.topicPages, this.config?.navigation);
    }
  }

  private _update(update: ConfigUpdate) {
    fireConfigUpdate(this, update);
  }

  /** Up and down for the entry at `index` of `keys`, `null` where the list ends. */
  private _moves(keys: readonly string[], index: number, move: (key: string, target: string) => ConfigUpdate) {
    const up = keys[index - 1];
    const down = keys[index + 1];
    return {
      onUp: up === undefined ? null : () => this._update(move(keys[index], up)),
      onDown: down === undefined ? null : () => this._update(move(keys[index], down)),
    };
  }

  private renderButton(icon: string, label: string, onClick: (() => void) | null, pressed?: boolean) {
    return html`<button
      class="row__button"
      title=${label}
      aria-label=${label}
      aria-pressed=${pressed === undefined ? nothing : pressed ? "true" : "false"}
      ?disabled=${!onClick}
      @click=${() => onClick?.()}
    >
      <ha-icon .icon=${icon}></ha-icon>
    </button>`;
  }

  private renderRows(rows: Row[], localize: LocalizeFunc): TemplateResult {
    return html`<ul class="rows">
      ${repeat(
        rows,
        (row) => row.key,
        (row) =>
          html`<li class="row ${row.hidden ? "row--hidden" : ""}">
            <ha-icon class="row__icon" .icon=${row.icon}></ha-icon>
            <div class="row__text">
              <span class="row__label">${row.label}</span>
              ${row.hidden || row.subline
                ? html`<span class="row__subline">${row.hidden ? localize("navigation.hidden") : row.subline}</span>`
                : nothing}
            </div>
            ${row.onSettings
              ? this.renderButton("mdi:cog-outline", localize("topic.page_settings"), row.onSettings)
              : nothing}
            ${row.onUp !== undefined
              ? this.renderButton("mdi:chevron-up", localize("edit.move_previous"), row.onUp)
              : nothing}
            ${row.onDown !== undefined
              ? this.renderButton("mdi:chevron-down", localize("edit.move_next"), row.onDown)
              : nothing}
            ${row.onToggle
              ? this.renderButton(
                  row.hidden ? "mdi:eye-off-outline" : "mdi:eye-outline",
                  localize(row.hidden ? "edit.unhide" : "edit.hide"),
                  row.onToggle,
                  !row.hidden,
                )
              : nothing}
          </li>`,
      )}
    </ul>`;
  }

  private renderSection(title: string, hint: string, content: unknown, footer: unknown = nothing) {
    return html`<section class="section">
      <h3>${title}</h3>
      <p class="hint">${hint}</p>
      ${content} ${footer}
    </section>`;
  }

  private renderResetOrder(enabled: boolean, onClick: () => void, localize: LocalizeFunc) {
    return html`<button class="action" ?disabled=${!enabled} @click=${onClick}>
      ${localize("edit.reset_order")}
    </button>`;
  }

  private renderChips(localize: LocalizeFunc) {
    const order = chipOrder(this.config?.chips?.order);
    const hidden = new Set(this.config?.chips?.hidden);
    const rows = order.map((id, index): Row => {
      const isHidden = hidden.has(id);
      return {
        key: id,
        icon: chipIcon({ id }),
        label: localize(`chip.${id}.name`),
        hidden: isHidden,
        onToggle: () => this._update(isHidden ? unhideChip(id) : hideChip(id)),
        ...this._moves(order, index, (chipId, target) => moveChip(order, chipId, target)),
      };
    });
    return this.renderSection(
      localize("settings.chips"),
      localize("settings.chips_hint"),
      this.renderRows(rows, localize),
      this.renderResetOrder(hasCustomChipOrder(this.config), () => this._update(resetChipOrder()), localize),
    );
  }

  private renderMenu(localize: LocalizeFunc) {
    const withHeadings = this.navigation.length >= 2;
    const floors = this.navigation.map((floor) => {
      const order = floor.rooms.map((room) => room.areaId);
      const rows = floor.rooms.map(
        (room, index): Row => ({
          key: room.areaId,
          icon: room.icon,
          label: room.name,
          hidden: room.hidden,
          onToggle: () => this._update(room.hidden ? unhideMenuRoom(room.areaId) : hideMenuRoom(room.areaId)),
          ...this._moves(order, index, (areaId, target) => moveRoom(floorKey(floor), order, areaId, target)),
        }),
      );
      return html`${withHeadings ? html`<h4>${floor.name ?? localize("navigation.other_rooms")}</h4>` : nothing}
      ${this.renderRows(rows, localize)}`;
    });
    return this.renderSection(localize("settings.menu"), localize("settings.menu_hint"), floors);
  }

  private renderQuickNavigation(localize: LocalizeFunc) {
    const { start, entries } = this._quick;
    const order = entries.map((entry) => entry.key);
    const rows: Row[] = [
      ...(start
        ? [{ key: start.key, icon: start.icon, label: start.name, subline: localize("settings.always_first") }]
        : []),
      ...entries.map(
        (entry, index): Row => ({
          key: entry.key,
          icon: entry.icon,
          label: entry.name,
          hidden: entry.hidden,
          onToggle: () => this._update(entry.hidden ? unhideQuickEntry(entry.key) : hideQuickEntry(entry.key)),
          ...this._moves(order, index, (key, target) => moveQuickEntry(order, key, target)),
        }),
      ),
    ];
    return this.renderSection(
      localize("settings.quick"),
      localize("settings.quick_hint"),
      this.renderRows(rows, localize),
      this.renderResetOrder(hasCustomQuickOrder(this.config), () => this._update(resetQuickOrder()), localize),
    );
  }

  private renderTopicPages(localize: LocalizeFunc) {
    const order = this.topicPages.map((page) => page.id);
    const rows = this.topicPages.map(
      (page, index): Row => ({
        key: page.id,
        icon: page.icon,
        label: page.title,
        subline: page.start ? localize("navigation.start_page") : undefined,
        hidden: page.hidden,
        // The Energie-Themenseite is built in: the user only hides it.
        ...(isEnergyPage(page)
          ? { onToggle: () => this._update(setEnergyPageHidden(!page.hidden)) }
          : { onSettings: () => this._openPageDialog(page) }),
        ...this._moves(order, index, (pageId, target) => moveTopicPage(order, pageId, target)),
      }),
    );
    return this.renderSection(
      localize("settings.topic_pages"),
      localize("settings.topic_pages_hint"),
      rows.length ? this.renderRows(rows, localize) : nothing,
      html`<button class="action" @click=${() => this._openPageDialog()}>
        <ha-icon icon="mdi:plus"></ha-icon>${localize("settings.new_page")}
      </button>`,
    );
  }

  private _openPageDialog(page?: NavigationTopicPage) {
    const localize = setupLocalize(this.hass);
    this._editedPage = page;
    this._pageDialog?.open({
      heading: localize(page ? "topic.page_settings" : "topic.new_page"),
      name: page?.title ?? "",
      icon: page && page.icon !== DEFAULT_TOPIC_ICON ? page.icon : "",
      start: page?.start ?? false,
      create: !page,
      confirmDelete: page ? localize("topic.confirm_delete_page", { name: page.title }) : undefined,
    });
  }

  /** Changes the Themenseite the dialog was opened for, or creates one and opens it, to fill it. */
  private _savePage(ev: CustomEvent<TopicDialogSave>) {
    const { name, icon, start } = ev.detail;
    const edited = this._editedPage;
    const pageId = edited?.id ?? newId(this.topicPages.map((page) => page.id));
    const changes: ConfigUpdate[] = [
      edited ? setTopicPageInfo(pageId, { title: name, icon }) : addTopicPage(pageId, { title: name, icon }),
    ];
    if (start) changes.push(setStartPage(pageId));
    else if (edited?.start) changes.push(setStartPage(undefined));
    this._update((config) => changes.reduce((current, change) => change(current), config));
    if (!edited) {
      this._modal?.hideModal();
      fireNavigate(this, { type: "topic", pageId });
    }
  }

  private _deletePage() {
    if (this._editedPage) this._update(deleteTopicPage(this._editedPage.id));
  }

  protected render() {
    const localize = setupLocalize(this.hass);
    const title = localize("settings.title");
    return html`<button class="open" title=${title} aria-label=${title} @click=${this.open}>
        <ha-icon icon="mdi:cog-outline"></ha-icon>
      </button>
      <hd-modal id="settingsModal" .hass=${this.hass} title=${title} @modal-closed=${() => this._transfer?.clear()}>
        <div class="sections">
          ${this.renderChips(localize)} ${this.renderMenu(localize)} ${this.renderQuickNavigation(localize)}
          ${this.renderTopicPages(localize)}
          ${this.renderSection(
            localize("settings.config"),
            localize("settings.config_hint"),
            html`<hd-config-transfer .hass=${this.hass}></hd-config-transfer>`,
          )}
        </div>
      </hd-modal>
      <hd-topic-dialog
        .hass=${this.hass}
        @topic-dialog-save=${this._savePage}
        @topic-dialog-delete=${this._deletePage}
      ></hd-topic-dialog>`;
  }

  static styles = css`
    :host {
      display: inline-flex;
      /* It sits in the header; its dialogs should not take the heading's type. */
      font-size: 1rem;
      font-weight: normal;
    }

    /* Small and quiet, so it does not compete with the heading. */
    .open {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      padding: 0;
      border: 0;
      border-radius: 999px;
      background: transparent;
      cursor: pointer;
    }

    .open ha-icon {
      --mdc-icon-size: 22px;
      color: rgba(255, 255, 255, 0.45);
      transition: color 0.15s;
    }

    .open:hover ha-icon,
    .open:focus-visible ha-icon {
      color: #ffffff;
    }

    .sections {
      width: 100%;
      max-width: 640px;
      display: flex;
      flex-direction: column;
      gap: 32px;
    }

    .section {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 12px;
    }

    h3,
    h4 {
      margin: 0;
    }

    h3 {
      font-size: 1.125rem;
    }

    h4 {
      font-size: 0.875rem;
      font-weight: 600;
      opacity: 0.7;
    }

    .hint {
      margin: -8px 0 0;
      font-size: 0.875rem;
      opacity: 0.6;
    }

    .rows {
      list-style: none;
      width: 100%;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .row {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 52px;
      padding: 6px 8px 6px 16px;
      border-radius: 16px;
      background-color: #26252c;
    }

    .row__icon {
      flex: none;
      --mdc-icon-size: 22px;
      color: #ffffff;
    }

    .row--hidden .row__icon,
    .row--hidden .row__text {
      opacity: 0.4;
    }

    .row__text {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      margin-left: 4px;
    }

    .row__label {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .row__subline {
      font-size: 0.8125rem;
      opacity: 0.6;
    }

    .row__button {
      flex: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      padding: 0;
      border: 0;
      border-radius: 999px;
      background-color: #363640;
      cursor: pointer;
    }

    .row__button:hover:not(:disabled) {
      background-color: #4a4a57;
    }

    .row__button:disabled {
      opacity: 0.3;
      cursor: default;
    }

    .row__button ha-icon {
      --mdc-icon-size: 20px;
      color: #ffffff;
    }

    .action {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 18px;
      border: 0;
      border-radius: 999px;
      background-color: #363640;
      color: #ffffff;
      font: inherit;
      cursor: pointer;
    }

    .action:hover:not(:disabled) {
      background-color: #4a4a57;
    }

    .action:disabled {
      opacity: 0.4;
      cursor: default;
    }

    .action ha-icon {
      --mdc-icon-size: 18px;
      color: #ffffff;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-settings": HdSettings;
  }
}
