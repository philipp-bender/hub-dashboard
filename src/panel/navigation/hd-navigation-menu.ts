import { LitElement, css, html, nothing, PropertyValues } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import { consumeFilteredEntityStates } from "@home-assistant/frontend-sdk/lit";
import type { HassEntity } from "home-assistant-js-websocket";
import type { HomeAssistant } from "../ha";
import { setupLocalize, type LocalizeFunc } from "../localize";
import {
  addTopicPage,
  deleteTopicPage,
  hideRoom,
  moveRoom,
  moveTopicPage,
  newId,
  setEnergyPageHidden,
  setStartPage,
  setTopicPageInfo,
  unhideRoom,
  type ConfigUpdate,
} from "../config/hub-config";
import { fireConfigUpdate } from "../config/events";
import {
  floorKey,
  isEnergyPage,
  lightsOnByArea,
  NavigationFloor,
  NavigationRoom,
  NavigationTopicPage,
  shownNavigation,
  shownTopicPages,
} from "./derive-navigation";
import { fireNavigate } from "./navigate";
import { topicPageRef } from "./page-route";
import { DEFAULT_TOPIC_ICON } from "../topic-page/derive-topic-page";
import type { HdTopicDialog, TopicDialogSave } from "../topic-page/hd-topic-dialog";
import "../topic-page/hd-topic-dialog";
import "../shared/base-button-card/base-button-card";

/**
 * The content of the Navigationsmenü: every Raumansicht as a button with the
 * number of lights on, under floor headings once there are two floors, and
 * below them the Themenseiten.
 *
 * In the Bearbeitungsmodus hidden Raumansichten are listed too, dimmed, and
 * every Raumansicht gets handles to hide or show it and to move it within
 * its floor (spec section 6). The floors keep HA's order. Themenseiten get
 * handles to move them and ⚙ for name, icon, „Als Startseite“ and
 * „Löschen“; a ＋ tile creates one. The Energie-Themenseite gets ✕ to hide
 * it instead of ⚙; hidden, it is listed dimmed and brought back with 👁.
 */
@customElement("hd-navigation-menu")
export class HdNavigationMenu extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  /** Every Raumansicht, hidden ones included. */
  @property({ attribute: false }) public navigation: NavigationFloor[] = [];
  /** The Themenseiten in order, a hidden Energie-Themenseite included. */
  @property({ attribute: false }) public topicPages: NavigationTopicPage[] = [];
  @property({ type: Boolean, reflect: true, attribute: "edit-mode" }) public editMode = false;

  @query("hd-topic-dialog") private _pageDialog?: HdTopicDialog;

  /** The Themenseite the ⚙ dialog is open for; `undefined` while it creates one. */
  private _editedPage?: NavigationTopicPage;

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

  private _move(floor: NavigationFloor, room: NavigationRoom, target: NavigationRoom | undefined) {
    if (!target) return;
    const order = floor.rooms.map((entry) => entry.areaId);
    fireConfigUpdate(this, moveRoom(floorKey(floor), order, room.areaId, target.areaId));
  }

  private renderHandle(className: string, icon: string, label: string, onClick: () => void, disabled = false) {
    return html`<button
      class="handle ${className}"
      title=${label}
      aria-label=${label}
      ?disabled=${disabled}
      @click=${onClick}
    >
      <ha-icon icon=${icon}></ha-icon>
    </button>`;
  }

  private renderHandles(floor: NavigationFloor, room: NavigationRoom, index: number, localize: LocalizeFunc) {
    const handle = this.renderHandle.bind(this);
    const previous = floor.rooms[index - 1];
    const next = floor.rooms[index + 1];
    return html`<div class="room-handles">
      ${room.hidden
        ? handle("handle--hide", "mdi:eye-outline", localize("edit.unhide"), () =>
            fireConfigUpdate(this, unhideRoom(room.areaId)),
          )
        : handle("handle--hide", "mdi:close", localize("edit.hide"), () =>
            fireConfigUpdate(this, hideRoom(room.areaId)),
          )}
      ${handle(
        "handle--previous",
        "mdi:chevron-left",
        localize("edit.move_previous"),
        () => this._move(floor, room, previous),
        !previous,
      )}
      ${handle(
        "handle--next",
        "mdi:chevron-right",
        localize("edit.move_next"),
        () => this._move(floor, room, next),
        !next,
      )}
    </div>`;
  }

  /** ⚙ of a free Themenseite; ✕ or 👁 of the Energie-Themenseite, which the user only hides. */
  private renderPageHandle(page: NavigationTopicPage, localize: LocalizeFunc) {
    if (!isEnergyPage(page)) {
      return this.renderHandle("handle--settings", "mdi:cog", localize("topic.page_settings"), () =>
        this._openPageDialog(page),
      );
    }
    return page.hidden
      ? this.renderHandle("handle--hide", "mdi:eye-outline", localize("edit.unhide"), () =>
          fireConfigUpdate(this, setEnergyPageHidden(false)),
        )
      : this.renderHandle("handle--hide", "mdi:close", localize("edit.hide"), () =>
          fireConfigUpdate(this, setEnergyPageHidden(true)),
        );
  }

  private renderTopicPages(localize: LocalizeFunc) {
    const pages = this.editMode ? this.topicPages : shownTopicPages(this.topicPages);
    if (!pages.length && !this.editMode) return nothing;
    const order = pages.map((page) => page.id);
    const move = (page: NavigationTopicPage, target: NavigationTopicPage | undefined) =>
      target && fireConfigUpdate(this, moveTopicPage(order, page.id, target.id));
    const addLabel = localize("topic.new_page");
    return html`<section class="topic-pages">
      <h3>${localize("navigation.topic_pages")}</h3>
      <div class="grid">
        ${repeat(
          pages,
          (page) => page.id,
          (page, index) => {
            const previous = pages[index - 1];
            const next = pages[index + 1];
            const subline = page.hidden
              ? localize("navigation.hidden")
              : page.start
                ? localize("navigation.start_page")
                : "";
            return html`<div class="room ${page.hidden ? "room--hidden" : ""}" data-page=${page.id}>
              <hd-base-button-card
                wide
                .icon=${page.icon}
                .label=${page.title}
                .subline=${subline}
                @click=${() => !this.editMode && fireNavigate(this, topicPageRef(page))}
              ></hd-base-button-card>
              ${this.editMode
                ? html`<div class="room-handles">
                    ${this.renderPageHandle(page, localize)}
                    ${this.renderHandle(
                      "handle--previous",
                      "mdi:chevron-left",
                      localize("edit.move_previous"),
                      () => move(page, previous),
                      !previous,
                    )}
                    ${this.renderHandle(
                      "handle--next",
                      "mdi:chevron-right",
                      localize("edit.move_next"),
                      () => move(page, next),
                      !next,
                    )}
                  </div>`
                : nothing}
            </div>`;
          },
        )}
        ${this.editMode
          ? html`<button class="add-page" @click=${() => this._openPageDialog()}>
              <ha-icon icon="mdi:plus"></ha-icon>
              <span>${addLabel}</span>
            </button>`
          : nothing}
      </div>
    </section>`;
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

  /** Creates the Themenseite and opens it, or changes the one the dialog was opened for. */
  private _savePage(ev: CustomEvent<TopicDialogSave>) {
    const { name, icon, start } = ev.detail;
    const edited = this._editedPage;
    const pageId = edited?.id ?? newId(this.topicPages.map((page) => page.id));
    const changes: ConfigUpdate[] = [
      edited ? setTopicPageInfo(pageId, { title: name, icon }) : addTopicPage(pageId, { title: name, icon }),
    ];
    if (start) changes.push(setStartPage(pageId));
    else if (edited?.start) changes.push(setStartPage(undefined));
    fireConfigUpdate(this, (config) => changes.reduce((current, change) => change(current), config));
    if (!edited) fireNavigate(this, { type: "topic", pageId });
  }

  private _deletePage() {
    if (this._editedPage) fireConfigUpdate(this, deleteTopicPage(this._editedPage.id));
  }

  protected render() {
    const localize = setupLocalize(this.hass);
    const counts = this.hass ? lightsOnByArea(this.hass, this._lightsOn ?? {}) : {};
    const navigation = this.editMode ? this.navigation : this._shown;
    const withHeadings = navigation.length >= 2;

    return html`${this.renderFloors(navigation, withHeadings, counts, localize)} ${this.renderTopicPages(localize)}
      <hd-topic-dialog
        .hass=${this.hass}
        @topic-dialog-save=${this._savePage}
        @topic-dialog-delete=${this._deletePage}
      ></hd-topic-dialog>`;
  }

  private renderFloors(
    navigation: NavigationFloor[],
    withHeadings: boolean,
    counts: Record<string, number>,
    localize: LocalizeFunc,
  ) {
    return navigation.map(
      (floor) => html`
        <section>
          ${withHeadings ? html`<h3>${floor.name ?? localize("navigation.other_rooms")}</h3>` : nothing}
          <div class="grid">
            ${repeat(
              floor.rooms,
              (room) => room.areaId,
              (room, index) => {
                const count = counts[room.areaId] ?? 0;
                const subline = room.hidden
                  ? localize("navigation.hidden")
                  : count === 0
                    ? localize("navigation.lights_none")
                    : localize(count === 1 ? "chip.lights.count_one" : "chip.lights.count_other", { count });
                return html`<div class="room ${room.hidden ? "room--hidden" : ""}" data-area=${room.areaId}>
                  <hd-base-button-card
                    wide
                    .icon=${room.icon}
                    .label=${room.name}
                    .subline=${subline}
                    @click=${() => !this.editMode && fireNavigate(this, { type: "room", areaId: room.areaId })}
                  ></hd-base-button-card>
                  ${this.editMode ? this.renderHandles(floor, room, index, localize) : nothing}
                </div>`;
              },
            )}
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

    .room {
      position: relative;
    }

    :host([edit-mode]) .grid {
      /* Room for the handles that stick out of the buttons. */
      gap: 20px;
      padding: 8px;
    }

    :host([edit-mode]) .room {
      animation: wiggle 0.35s infinite alternate ease-in-out;
    }

    :host([edit-mode]) .room:nth-child(even) {
      animation-delay: -0.17s;
    }

    @keyframes wiggle {
      from {
        transform: rotate(-0.4deg);
      }
      to {
        transform: rotate(0.4deg);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      :host([edit-mode]) .room {
        animation: none;
      }
    }

    .room--hidden hd-base-button-card {
      opacity: 0.4;
    }

    /* In the Bearbeitungsmodus the handles take the taps. */
    .room-handles {
      position: absolute;
      inset: 0;
      z-index: 1;
    }

    .handle {
      position: absolute;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      padding: 0;
      border: 0;
      border-radius: 999px;
      background-color: #17161c;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.6);
      cursor: pointer;
    }

    .handle ha-icon {
      --mdc-icon-size: 16px;
      width: 16px;
      height: 16px;
      color: #ffffff;
    }

    .handle:disabled {
      opacity: 0.35;
      cursor: default;
    }

    .handle--hide,
    .handle--settings {
      top: -8px;
      right: -8px;
    }

    .add-page {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      min-height: 64px;
      padding: 12px;
      border: 2px dashed #4a4a57;
      border-radius: 28px;
      background-color: transparent;
      color: #ffffff;
      font: inherit;
      font-weight: bold;
      cursor: pointer;
    }

    .add-page:hover,
    .add-page:focus-visible {
      border-color: #ffd300;
    }

    .handle--previous {
      bottom: -8px;
      right: 56px;
    }

    .handle--next {
      bottom: -8px;
      right: 20px;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-navigation-menu": HdNavigationMenu;
  }
}
