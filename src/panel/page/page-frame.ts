import { css, html, nothing, TemplateResult } from "lit";
import { repeat } from "lit/directives/repeat.js";
import type { HomeAssistant } from "../ha";
import { unhideChip, type ConfigUpdate, type HubConfig } from "../config/hub-config";
import { deriveChips } from "../chips/derive-chips";
import { chipIcon } from "../chips/hd-status-chips";
import type { Registries } from "../room-view/derive-room-view";
import { fireEditMode } from "../config/events";
import type { LocalizeFunc } from "../localize";
import type { NavigationFloor, NavigationTopicPage } from "../navigation/derive-navigation";
import type { PageRef } from "../navigation/page-route";
import "../layout/hd-layout";
import "../navigation/hd-quick-navigation";
import "../navigation/hd-navigation-menu";
import "../chips/hd-status-chips";
import "../shared/base-button-card/base-button-card";

/** Something hidden in the Bearbeitungsmodus that the list behind „n ausgeblendet“ brings back. */
export interface HiddenEntry {
  key: string;
  icon: string;
  label: string;
  unhide: () => void;
}

/** What every page puts into the frame. */
export interface PageFrame {
  /** The element that renders the frame; buttons fire their events from it. */
  host: HTMLElement;
  hass?: HomeAssistant;
  localize: LocalizeFunc;
  heading: string;
  /** The page shown, marked in the Schnellnavigation. */
  page?: PageRef;
  /** Every Raumansicht, hidden ones included. */
  navigation: NavigationFloor[];
  /** The Raumansichten the navigation shows outside the Bearbeitungsmodus. */
  shownNavigation: NavigationFloor[];
  topicPages: NavigationTopicPage[];
  config?: HubConfig;
  editMode: boolean;
  /** Next to the heading. */
  header?: TemplateResult | typeof nothing;
  /** The sections. */
  content: unknown;
  /** „n ausgeblendet“ in the bar of the Bearbeitungsmodus; left out at 0. */
  hiddenCount: number;
  onShowHidden: () => void;
  /** Whether „Standard-Reihenfolge“ has an order to reset. */
  canResetOrder: boolean;
  onResetOrder: () => void;
}

/**
 * The frame every page shares (spec sections 6, 7 and 9): the hub layout
 * with the Schnellnavigation, the Navigationsmenü and the Status-Chips, and
 * for admins the ✏️ button and the bar of the Bearbeitungsmodus.
 */
export function renderPageFrame(frame: PageFrame): TemplateResult {
  const { host, hass, localize, editMode } = frame;
  return html`<hd-layout .hass=${hass} .heading=${frame.heading}>
    <hd-quick-navigation
      slot="quick-navigation"
      .navigation=${frame.shownNavigation}
      .topicPages=${frame.topicPages}
      .page=${frame.page}
    ></hd-quick-navigation>
    ${hass?.user?.is_admin ? renderEditButton(host, localize, editMode) : nothing}
    ${editMode ? renderEditBar(frame) : nothing}
    <hd-navigation-menu
      slot="navigation"
      .hass=${hass}
      .navigation=${frame.navigation}
      .topicPages=${frame.topicPages}
      .editMode=${editMode}
    ></hd-navigation-menu>
    ${frame.header ?? nothing} ${frame.content}
    <hd-status-chips slot="chips" .hass=${hass} .config=${frame.config} .editMode=${editMode}></hd-status-chips>
  </hd-layout>`;
}

function renderEditButton(host: HTMLElement, localize: LocalizeFunc, editMode: boolean) {
  const label = localize(editMode ? "edit.done" : "edit.edit");
  return html`<button
    slot="sidebar-bottom"
    class="round-button ${editMode ? "active" : ""}"
    title=${label}
    aria-label=${label}
    aria-pressed=${editMode ? "true" : "false"}
    @click=${() => fireEditMode(host, !editMode)}
  >
    <ha-icon icon="mdi:pencil"></ha-icon>
  </button>`;
}

function renderEditBar({ host, localize, hiddenCount, onShowHidden, canResetOrder, onResetOrder }: PageFrame) {
  return html`<div slot="edit-bar" class="edit-bar" role="toolbar" aria-label=${localize("edit.title")}>
    <span class="edit-bar__title">${localize("edit.title")}</span>
    ${hiddenCount
      ? html`<button class="edit-bar__button" @click=${onShowHidden}>
          ${localize(hiddenCount === 1 ? "edit.hidden_count_one" : "edit.hidden_count_other", { count: hiddenCount })}
        </button>`
      : nothing}
    <button class="edit-bar__button" ?disabled=${!canResetOrder} @click=${onResetOrder}>
      ${localize("edit.reset_order")}
    </button>
    <button class="edit-bar__button" @click=${() => fireEditMode(host, false)}>${localize("edit.done")}</button>
  </div>`;
}

/** The content of the list behind „n ausgeblendet“: one button per entry, a tap brings it back. */
export function renderHiddenList(entries: HiddenEntry[], localize: LocalizeFunc) {
  return html`<div class="hidden-list">
    ${repeat(
      entries,
      (entry) => entry.key,
      (entry) =>
        html`<hd-base-button-card
          wide
          .icon=${entry.icon}
          .label=${entry.label}
          .subline=${localize("edit.unhide")}
          @click=${entry.unhide}
        ></hd-base-button-card>`,
    )}
  </div>`;
}

export const pageFrameStyles = css`
  :host {
    display: block;
    height: 100%;
  }

  .round-button.active {
    background-color: #ffd300;
  }

  .round-button.active ha-icon {
    color: #17161c;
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

  .edit-bar__button:disabled {
    opacity: 0.5;
    cursor: default;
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
`;

/**
 * The Status-Chips the user hid, as entries of the list behind „n
 * ausgeblendet“. They hold for every page, so every page can bring them back.
 */
export function hiddenChipEntries(
  registries: Registries | undefined,
  config: HubConfig | undefined,
  localize: LocalizeFunc,
  unhide: (update: ConfigUpdate) => void,
): HiddenEntry[] {
  if (!registries || !config?.chips?.hidden?.length) return [];
  return deriveChips(registries, config.chips).hidden.map((chip) => ({
    key: `chip:${chip.id}`,
    icon: chipIcon(chip),
    label: localize(`chip.${chip.id}.name`),
    unhide: () => unhide(unhideChip(chip.id)),
  }));
}
