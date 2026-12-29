import { LitElement, css, html, nothing, PropertyValues, TemplateResult } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { version } from "../../../package.json";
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
  moveFloor,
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

/** The parts of the dialog, each a tab in the list on the left. */
type TabId = "chips" | "menu" | "quick" | "pages" | "system";

/** A tab in the list on the left: an icon on a coloured tile, its name and a short value. */
interface Tab {
  id: TabId;
  icon: string;
  color: string;
  label: string;
  value?: string;
}

/**
 * ⚙ at the top right and the dialog „Einstellungen“ behind it (spec
 * section 9), for admins: what holds for the whole dashboard rather than
 * for one page. The Status-Chips, the Räume of the Navigationsmenü, the
 * Schnellnavigation, the Themenseiten, and export, import and reset of the
 * configuration. Every change is saved at once.
 *
 * The parts are tabs: a list on the left, the chosen part on the right. On a
 * narrow screen the list fills the dialog, and a tab opens its part in its
 * place, with ← back to the list.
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

  @state() private _tab: TabId = "chips";
  /** On a narrow screen: whether the chosen part shows instead of the list. */
  @state() private _showPane = false;

  public open() {
    this._showPane = false;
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

  private renderPane(title: string, hint: string, content: unknown, footer: unknown = nothing) {
    const localize = setupLocalize(this.hass);
    return html`<section class="pane" aria-label=${title}>
      <div class="pane__heading">
        <button
          class="back"
          title=${localize("settings.back")}
          aria-label=${localize("settings.back")}
          @click=${() => (this._showPane = false)}
        >
          <ha-icon icon="mdi:chevron-left"></ha-icon>
        </button>
        <h3>${title}</h3>
      </div>
      <p class="hint">${hint}</p>
      ${content} ${footer}
    </section>`;
  }

  private tabs(localize: LocalizeFunc): { group: string; tabs: Tab[] }[] {
    const count = (shown: number, total: number) => localize("settings.count", { shown, total });
    const chips = chipOrder(this.config?.chips?.order);
    const hiddenChips = new Set(this.config?.chips?.hidden);
    const rooms = this.navigation.flatMap((floor) => floor.rooms);
    const quick = this._quick.entries;
    return [
      {
        group: localize("settings.group_dashboard"),
        tabs: [
          {
            id: "chips",
            icon: "mdi:chip",
            color: "#e0a800",
            label: localize("settings.chips"),
            value: count(chips.filter((id) => !hiddenChips.has(id)).length, chips.length),
          },
          {
            id: "menu",
            icon: "mdi:menu",
            color: "#7c5cdb",
            label: localize("settings.menu"),
            value: count(rooms.filter((room) => !room.hidden).length, rooms.length),
          },
          {
            id: "quick",
            icon: "mdi:dock-left",
            color: "#3d7be0",
            label: localize("settings.quick"),
            value: count(quick.filter((entry) => !entry.hidden).length, quick.length),
          },
          {
            id: "pages",
            icon: "mdi:view-dashboard-outline",
            color: "#2fa37a",
            label: localize("settings.topic_pages"),
            value: String(this.topicPages.length),
          },
        ],
      },
      {
        group: localize("settings.group_system"),
        tabs: [
          {
            id: "system",
            icon: "mdi:cog-outline",
            color: "#6b6b7a",
            label: localize("settings.system"),
            value: version,
          },
        ],
      },
    ];
  }

  private renderTabs(localize: LocalizeFunc) {
    return html`<nav class="tabs" aria-label=${localize("settings.title")}>
      ${this.tabs(localize).map(
        ({ group, tabs }) =>
          html`<h4 class="tabs__group">${group}</h4>
            <ul class="tabs__list" role="tablist">
              ${tabs.map(
                (tab) =>
                  html`<li>
                    <button
                      class="tab ${tab.id === this._tab ? "tab--active" : ""}"
                      role="tab"
                      aria-selected=${tab.id === this._tab ? "true" : "false"}
                      @click=${() => {
                        this._tab = tab.id;
                        this._showPane = true;
                      }}
                    >
                      <span class="tab__icon" style="background-color: ${tab.color}">
                        <ha-icon .icon=${tab.icon}></ha-icon>
                      </span>
                      <span class="tab__label">${tab.label}</span>
                      ${tab.value ? html`<span class="tab__value">${tab.value}</span>` : nothing}
                      <ha-icon class="tab__chevron" icon="mdi:chevron-right"></ha-icon>
                    </button>
                  </li>`,
              )}
            </ul>`,
      )}
    </nav>`;
  }

  private renderActivePane(localize: LocalizeFunc) {
    switch (this._tab) {
      case "chips":
        return this.renderChips(localize);
      case "menu":
        return this.renderMenu(localize);
      case "quick":
        return this.renderQuickNavigation(localize);
      case "pages":
        return this.renderTopicPages(localize);
      case "system":
        return this.renderPane(
          localize("settings.system"),
          localize("settings.config_hint"),
          html`<hd-config-transfer .hass=${this.hass}></hd-config-transfer>`,
        );
    }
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
    return this.renderPane(
      localize("settings.chips"),
      localize("settings.chips_hint"),
      this.renderRows(rows, localize),
      this.renderResetOrder(hasCustomChipOrder(this.config), () => this._update(resetChipOrder()), localize),
    );
  }

  private renderMenu(localize: LocalizeFunc) {
    const withHeadings = this.navigation.length >= 2;
    const floorOrder = this.navigation.map((floor) => floorKey(floor));
    const floors = this.navigation.map((floor, floorIndex) => {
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
      const { onUp, onDown } = this._moves(floorOrder, floorIndex, (key, target) => moveFloor(floorOrder, key, target));
      return html`${withHeadings
        ? html`<div class="floor">
            <h4>${floor.name ?? localize("navigation.other_rooms")}</h4>
            ${this.renderButton("mdi:chevron-up", localize("settings.floor_up"), onUp)}
            ${this.renderButton("mdi:chevron-down", localize("settings.floor_down"), onDown)}
          </div>`
        : nothing}
      ${this.renderRows(rows, localize)}`;
    });
    return this.renderPane(localize("settings.menu"), localize("settings.menu_hint"), floors);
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
    return this.renderPane(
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
    return this.renderPane(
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
        <div class="settings ${this._showPane ? "settings--pane" : ""}">
          <p class="subtitle">${localize("settings.subtitle")}</p>
          ${this.renderTabs(localize)} ${this.renderActivePane(localize)}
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

    .settings {
      width: 100%;
      max-width: 1200px;
      display: grid;
      grid-template-columns: minmax(240px, 320px) minmax(0, 1fr);
      grid-template-rows: auto 1fr;
      column-gap: 40px;
      row-gap: 16px;
      align-items: start;
    }

    .subtitle {
      grid-column: 1 / -1;
      margin: 0;
      font-size: 0.875rem;
      opacity: 0.6;
    }

    /* The list stays in place while a long part scrolls. */
    .tabs {
      position: sticky;
      top: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .tabs__group {
      margin: 8px 0 0 12px;
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      opacity: 0.6;
    }

    .tabs__list {
      list-style: none;
      margin: 0;
      padding: 0;
      border-radius: 20px;
      background-color: #26252c;
      overflow: hidden;
    }

    .tabs__list li + li .tab {
      border-top: 1px solid rgba(255, 255, 255, 0.06);
    }

    .tab {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 12px;
      min-height: 60px;
      padding: 10px 12px 10px 14px;
      border: 0;
      background: transparent;
      color: #ffffff;
      font: inherit;
      text-align: left;
      cursor: pointer;
    }

    .tab:hover,
    .tab--active {
      background-color: #33323a;
    }

    .tab__icon {
      flex: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border-radius: 10px;
    }

    .tab__icon ha-icon {
      --mdc-icon-size: 20px;
      color: #ffffff;
    }

    .tab__label {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .tab__value {
      flex: none;
      font-size: 0.875rem;
      opacity: 0.55;
    }

    .tab__chevron {
      flex: none;
      --mdc-icon-size: 20px;
      color: rgba(255, 255, 255, 0.45);
    }

    .pane {
      min-width: 0;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 12px;
    }

    .pane__heading {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    /* ← back to the list only where the list and the part do not fit side by side. */
    .back {
      display: none;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      margin-left: -8px;
      padding: 0;
      border: 0;
      border-radius: 999px;
      background: transparent;
      cursor: pointer;
    }

    .back ha-icon {
      --mdc-icon-size: 24px;
      color: #ffffff;
    }

    @media (max-width: 767px) {
      .settings {
        grid-template-columns: minmax(0, 1fr);
      }

      .settings:not(.settings--pane) .pane,
      .settings--pane .tabs,
      .settings--pane .subtitle {
        display: none;
      }

      .back {
        display: inline-flex;
      }
    }

    h3,
    h4 {
      margin: 0;
    }

    h3 {
      font-size: 1.25rem;
    }

    .floor {
      display: flex;
      align-items: center;
      gap: 4px;
      margin-top: 8px;
    }

    .floor h4 {
      flex: 1;
      margin-top: 0;
    }

    .pane h4 {
      margin-top: 8px;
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
