import { LitElement, css, html, nothing, PropertyValues, TemplateResult } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import { consumeAllEntityStates } from "@home-assistant/frontend-sdk/lit";
import type { EntityStates } from "@home-assistant/frontend-sdk";
import type { HomeAssistant } from "../ha";
import { computeDomain } from "../ha/common/entity/compute_domain";
import { isActive } from "../ha/data/entity";
import type { HdCardConfig } from "../cards/base-card/base-card";
import { hideChip, moveChip, type HubConfig } from "../config/hub-config";
import { fireConfigUpdate } from "../config/events";
import { setupLocalize, type LocalizeFunc } from "../localize";
import type { HdModal } from "../shared/modal/modal";
import {
  CHIP_DOMAINS,
  ChipEntity,
  ChipId,
  deriveChips,
  formatTemperatureRange,
  StatusChip,
  StatusChips,
} from "./derive-chips";
import "../shared/base-action-card/base-action-card";
import "../shared/base-button-card/base-button-card";
import "../shared/modal/modal";
import "../cards/light-card/light-card";
import "../cards/cover-card/cover-card";
import "../cards/lock-card/lock-card";
import "../cards/media-card/media-card";
import "../cards/weather-card/weather-card";
import { weatherIcon } from "../state-icon";

/** The icon of a chip, also in the list of hidden chips. */
export function chipIcon(chip: StatusChip): string {
  switch (chip.id) {
    case "lights":
      return "mdi:lightbulb-group";
    case "openings":
      return "mdi:door-open";
    case "climate":
      return chip.heating ? "mdi:radiator" : "mdi:thermometer";
    case "covers":
      return "mdi:window-shutter-open";
    case "locks":
      return chip.count ? "mdi:lock-open-variant" : "mdi:lock";
    case "media":
      return chip.count ? "mdi:music" : "mdi:music-off";
    case "weather":
      return weatherIcon(chip.condition);
  }
}

/**
 * What a chip says below its name, such as „3 Lichter an“ or „2 von 5 offen“. `stateText`
 * words the state of an entity as HA does, for the condition of the weather.
 */
export function chipLabel(
  chip: StatusChip,
  localize: LocalizeFunc,
  language?: string,
  stateText: (entity: string) => string = () => "",
): string {
  const count = (key: string, value: number) =>
    localize(`chip.${chip.id}.${key}_${value === 1 ? "one" : "other"}`, { count: value });
  switch (chip.id) {
    case "lights":
    case "openings":
    case "locks":
      return chip.count ? count("count", chip.count) : localize(`chip.${chip.id}.none`);
    case "climate":
      if (chip.heating) return count("heating", chip.heating);
      return chip.temperatures ? formatTemperatureRange(chip.temperatures, language) : localize("chip.climate.none");
    case "covers":
      return chip.open
        ? localize("chip.covers.count", { open: chip.open, total: chip.total })
        : localize("chip.covers.none");
    case "media":
      if (chip.nowPlaying) return chip.nowPlaying;
      return chip.count ? count("count", chip.count) : localize("chip.media.none");
    case "weather": {
      const { temperature } = chip;
      const degrees = temperature
        ? formatTemperatureRange({ min: temperature.value, max: temperature.value, unit: temperature.unit }, language)
        : "";
      return [degrees, stateText(chip.entity) || chip.condition].filter(Boolean).join(" · ");
    }
  }
}

const OPENING_ICONS: Record<string, string> = {
  door: "mdi:door-open",
  window: "mdi:window-open-variant",
  garage_door: "mdi:garage-open",
  opening: "mdi:square-outline",
};

/**
 * The Status-Chips in the footer (spec section 7): they hold for the whole
 * house. Tapping one opens a modal with the affected entities as cards. In
 * the Bearbeitungsmodus every chip that exists is shown, with handles to
 * hide it and to move it left or right.
 *
 * When the chips do not fit, they scroll sideways, also with the mouse wheel;
 * an edge with chips beyond it fades out.
 */
@customElement("hd-status-chips")
export class HdStatusChips extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) public config?: HubConfig;
  @property({ type: Boolean, reflect: true, attribute: "edit-mode" }) public editMode = false;

  @consumeAllEntityStates({
    shouldUpdate: (_states, change) =>
      change.replace || [...change.changed.keys()].some((id) => CHIP_DOMAINS.includes(computeDomain(id))),
  })
  private _states?: EntityStates | null;

  /** The chip whose modal is open. */
  @state() private _open?: ChipId;

  @query("hd-modal") private _modal?: HdModal;

  private _chips?: StatusChips;
  private _chipsKey?: string;

  /** Card configs stay the same objects, so cards only update when their entity changes. */
  private _cardConfigs = new Map<string, HdCardConfig>();

  private _resizeObserver = new ResizeObserver(() => this._updateFades());

  constructor() {
    super();
    this.addEventListener("scroll", () => this._updateFades(), { passive: true });
    this.addEventListener("wheel", (event) => this._scrollByWheel(event));
  }

  public connectedCallback() {
    super.connectedCallback();
    this._resizeObserver.observe(this);
  }

  public disconnectedCallback() {
    super.disconnectedCallback();
    this._resizeObserver.disconnect();
  }

  /** Marks the edges with chips beyond them, to fade them out. */
  private _updateFades() {
    const max = this.scrollWidth - this.clientWidth;
    this.toggleAttribute("fade-start", this.scrollLeft > 1);
    this.toggleAttribute("fade-end", this.scrollLeft < max - 1);
  }

  /** A mouse wheel turned up or down scrolls the chips sideways, while they overflow. */
  private _scrollByWheel(event: WheelEvent) {
    if (this.scrollWidth <= this.clientWidth || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
    event.preventDefault();
    this.scrollLeft += event.deltaY;
  }

  protected willUpdate(changed: PropertyValues<this>) {
    super.willUpdate(changed);
    if (!this.hass || !this._states) {
      this._chips = undefined;
      this._chipsKey = undefined;
      return;
    }
    const chips = deriveChips(
      { areas: this.hass.areas, devices: this.hass.devices, entities: this.hass.entities, states: this._states },
      this.config?.chips,
    );
    // Keep the previous object while nothing changed, so the chips do not re-render.
    const key = JSON.stringify(chips);
    if (key !== this._chipsKey) {
      this._chips = chips;
      this._chipsKey = key;
    }
  }

  protected updated(changed: PropertyValues<this>) {
    super.updated(changed);
    this._updateFades();
    // A chip that is gone or hidden takes its modal with it.
    if (this._open && !this.visibleChips.some((chip) => chip.id === this._open)) this._modal?.hideModal();
    if (changed.has("editMode") && this.editMode) this._modal?.hideModal();
  }

  /** The chips in the footer: in the Bearbeitungsmodus also those with nothing to report. */
  private get visibleChips(): StatusChip[] {
    const shown = this._chips?.shown ?? [];
    return this.editMode ? shown : shown.filter((chip) => chip.reports);
  }

  private _openChip(chip: StatusChip) {
    if (this.editMode) return;
    this._open = chip.id;
    this._modal?.showModal();
  }

  private _move(chip: StatusChip, target: StatusChip | undefined) {
    if (!target || !this._chips) return;
    fireConfigUpdate(this, moveChip(this._chips.order, chip.id, target.id));
  }

  private _turnLightsOff(chip: StatusChip) {
    const entity_id = chip.entities.map((entity) => entity.entity);
    if (entity_id.length) this.hass?.callService("light", "turn_off", { entity_id });
    this._modal?.hideModal();
  }

  /** The state of an entity as HA words it; empty while HA has none. */
  private stateText(entity: string): string {
    const stateObj = this._states?.get(entity);
    return stateObj && this.hass ? this.hass.formatEntityState(stateObj) : "";
  }

  private cardConfig(entity: string): HdCardConfig {
    let config = this._cardConfigs.get(entity);
    if (!config) {
      config = { entity };
      this._cardConfigs.set(entity, config);
    }
    return config;
  }

  private renderChip(chip: StatusChip, index: number, chips: StatusChip[], localize: LocalizeFunc) {
    const handle = (className: string, icon: string, label: string, onClick: () => void, disabled = false) =>
      html`<button
        class="handle ${className}"
        title=${label}
        aria-label=${label}
        ?disabled=${disabled}
        @click=${onClick}
      >
        <ha-icon icon=${icon}></ha-icon>
      </button>`;
    const previous = chips[index - 1];
    const next = chips[index + 1];
    const name = localize(`chip.${chip.id}.name`);
    const status = chipLabel(chip, localize, this.hass?.locale?.language, (entity) => this.stateText(entity));
    return html`<div class="chip" data-chip=${chip.id}>
      <hd-base-button-card
        nowrap
        .icon=${chipIcon(chip)}
        .label=${name}
        .subline=${status}
        title=${`${name}: ${status}`}
        @click=${() => this._openChip(chip)}
      ></hd-base-button-card>
      ${this.editMode
        ? html`<div class="chip-handles">
            ${handle("handle--hide", "mdi:close", localize("edit.hide"), () =>
              fireConfigUpdate(this, hideChip(chip.id)),
            )}
            ${handle(
              "handle--left",
              "mdi:chevron-left",
              localize("edit.move_left"),
              () => this._move(chip, previous),
              !previous,
            )}
            ${handle(
              "handle--right",
              "mdi:chevron-right",
              localize("edit.move_right"),
              () => this._move(chip, next),
              !next,
            )}
          </div>`
        : nothing}
    </div>`;
  }

  /** A card for an entity: lights, covers, locks and media players get their own, anything else a card with its state. */
  private renderEntity({ entity, label }: ChipEntity): TemplateResult {
    const domain = computeDomain(entity);
    if (domain === "light") {
      return html`<hd-light-card .hass=${this.hass} .config=${this.cardConfig(entity)}></hd-light-card>`;
    }
    if (domain === "cover") {
      return html`<hd-cover-card .hass=${this.hass} .config=${this.cardConfig(entity)}></hd-cover-card>`;
    }
    if (domain === "lock") {
      return html`<hd-lock-card .hass=${this.hass} .config=${this.cardConfig(entity)}></hd-lock-card>`;
    }
    if (domain === "media_player") {
      return html`<hd-media-card .hass=${this.hass} .config=${this.cardConfig(entity)}></hd-media-card>`;
    }
    const stateObj = this._states?.get(entity);
    if (!stateObj || !this.hass) return html``;
    let subline = this.hass.formatEntityState(stateObj);
    if (domain === "climate" && stateObj.attributes.current_temperature != null) {
      subline += ` · ${this.hass.formatEntityAttributeValue(stateObj, "current_temperature")}`;
    }
    const icon =
      this.hass.entities[entity]?.icon ||
      (domain === "binary_sensor"
        ? (OPENING_ICONS[stateObj.attributes.device_class ?? ""] ?? "mdi:door-open")
        : domain === "climate"
          ? "mdi:thermostat"
          : "mdi:thermometer");
    return html`<hd-base-action-card
      .active=${domain === "binary_sensor" || (domain === "climate" && isActive(stateObj))}
      .icon=${icon}
      .label=${label ?? stateObj.attributes.friendly_name ?? entity}
      .subline=${subline}
    ></hd-base-action-card>`;
  }

  private renderModal(localize: LocalizeFunc) {
    const chip = this._chips?.shown.find((candidate) => candidate.id === this._open);
    return html`<hd-modal
      .hass=${this.hass}
      title=${chip ? localize(`chip.${chip.id}.title`) : ""}
      @modal-closed=${() => (this._open = undefined)}
    >
      ${chip?.id === "weather"
        ? html`<hd-weather-card
            class="weather"
            .hass=${this.hass}
            .config=${this.cardConfig(chip.entity)}
          ></hd-weather-card>`
        : chip
          ? html`<div class="entities">
              ${repeat(
                chip.entities,
                (entity) => entity.entity,
                (entity) => this.renderEntity(entity),
              )}
            </div>`
          : nothing}
      ${chip?.id === "lights"
        ? html`<div slot="actions">
            <hd-base-button-card
              icon="mdi:light-switch-off"
              label=${localize("chip.lights.all_off")}
              @click=${() => this._turnLightsOff(chip)}
            ></hd-base-button-card>
          </div>`
        : nothing}
    </hd-modal>`;
  }

  protected render() {
    const localize = setupLocalize(this.hass);
    const chips = this.visibleChips;
    return html`
      ${repeat(
        chips,
        (chip) => chip.id,
        (chip, index) => this.renderChip(chip, index, chips, localize),
      )}
      ${this.renderModal(localize)}
    `;
  }

  static styles = css`
    :host {
      display: flex;
      align-items: center;
      gap: 20px;
      min-width: 0;
      /* Room for the handles of the Bearbeitungsmodus, which stick out of the chips. */
      padding: 10px;
      margin: -10px;
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: none;
      overscroll-behavior-x: contain;
      --fade: 48px;
    }

    :host::-webkit-scrollbar {
      display: none;
    }

    :host([fade-start]) {
      mask-image: linear-gradient(to right, transparent, #000 var(--fade));
    }

    :host([fade-end]) {
      mask-image: linear-gradient(to left, transparent, #000 var(--fade));
    }

    :host([fade-start][fade-end]) {
      mask-image: linear-gradient(to right, transparent, #000 var(--fade), #000 calc(100% - var(--fade)), transparent);
    }

    .chip {
      position: relative;
      flex: none;
    }

    :host([edit-mode]) .chip {
      animation: wiggle 0.35s infinite alternate ease-in-out;
    }

    :host([edit-mode]) .chip:nth-child(even) {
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
      :host([edit-mode]) .chip {
        animation: none;
      }
    }

    /* In the Bearbeitungsmodus the handles take the taps. */
    .chip-handles {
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

    .handle--hide {
      top: -8px;
      right: -8px;
    }

    .handle--left {
      bottom: -8px;
      left: -8px;
    }

    .handle--right {
      bottom: -8px;
      right: 24px;
    }

    .weather {
      max-width: 640px;
    }

    .entities {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      grid-auto-rows: 160px;
      width: 100%;
      gap: 20px;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-status-chips": HdStatusChips;
  }
}
