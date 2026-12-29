import { html, css, nothing, PropertyValues, TemplateResult, CSSResultGroup } from "lit";
import { customElement, query, state } from "lit/decorators.js";
import type { ClimateEntity, HvacMode } from "../../ha";
import { ClimateCardConfig } from "./climate-card.types";
import { HdBaseCard } from "../base-card/base-card";
import { setupLocalize } from "../../localize";
import { roundButtonStyles } from "../../styles/index";
import { snapToStep } from "../../shared/circular-slider/circular-slider-geometry";
import { sliderMode, targetTemperature, temperatureStep } from "./climate";
import type { HdModal } from "../../shared/modal/modal";
import "../../shared/base-action-card/base-action-card";
import "../../shared/base-button-card/base-button-card";
import "../../shared/circular-slider/circular-slider";
import "../../shared/modal/modal";

/** Card sizes without room for the ring: there the status line carries the target. */
const SIZES_WITHOUT_RING = ["1x1", "2x1"];

/** How long the − and + buttons wait for another tap before they set the temperature. */
const STEP_DELAY_MS = 800;

const HVAC_MODE_ICONS: Record<HvacMode, string> = {
  off: "mdi:power",
  heat: "mdi:fire",
  cool: "mdi:snowflake",
  heat_cool: "mdi:sun-snowflake-variant",
  auto: "mdi:thermostat-auto",
  dry: "mdi:water-percent",
  fan_only: "mdi:fan",
};

/**
 * Card of a thermostat (spec section 8). In its full size a ring around it
 * sets the target temperature (`hd-circular-slider`); a tap and the chevron
 * open the modal with a larger ring, − and + and the HVAC modes. The status
 * line says what the device does and the room's temperature.
 *
 * Devices with a target range instead of a single target get no ring; the
 * card shows the range.
 */
@customElement("hd-climate-card")
export class HdClimateCard extends HdBaseCard<ClimateCardConfig, ClimateEntity> {
  @query("hd-modal") private _modal?: HdModal;

  /** The target the user is setting, shown until HA reports it. */
  @state() private _target?: number;

  private _stepTimer?: ReturnType<typeof setTimeout>;

  protected willUpdate(changed: PropertyValues): void {
    // A new target from HA replaces the one being set.
    if (changed.has("stateObj")) {
      const previous = changed.get("stateObj") as ClimateEntity | null | undefined;
      if (previous?.attributes.temperature !== this.entity?.attributes.temperature) this._target = undefined;
    }
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearTimeout(this._stepTimer);
  }

  private get unit(): string {
    return this.hass.config?.unit_system?.temperature ?? "°C";
  }

  private get step(): number {
    return this.entity ? temperatureStep(this.entity, this.unit) : 0.5;
  }

  private get isOff(): boolean {
    return this.entity?.state === "off";
  }

  /** The target shown: the one being set, otherwise the device's. */
  private get target(): number | undefined {
    return this._target ?? (this.entity ? targetTemperature(this.entity) : undefined);
  }

  private formatTemperature(value: number | undefined, withUnit = true): string {
    if (value === undefined || !Number.isFinite(value)) return "–";
    const [, decimals = ""] = String(this.step).split(".");
    const number = new Intl.NumberFormat(this.hass.locale?.language, {
      minimumFractionDigits: Math.min(decimals.length, 1),
      maximumFractionDigits: decimals.length,
    }).format(value);
    return withUnit ? `${number} ${this.unit}` : number;
  }

  /** What the device does, as HA words it: its action, such as "Heizt", otherwise its mode. */
  private get activityText(): string {
    const entity = this.entity;
    if (this.unavailable || !entity) return this.stateText;
    if (entity.attributes.hvac_action && !this.isOff) {
      return this.hass.formatEntityAttributeValue(entity, "hvac_action");
    }
    return this.stateText;
  }

  /** The target range of a device that has one, such as "20 – 24 °C". */
  private get rangeText(): string | undefined {
    const { target_temp_low: low, target_temp_high: high } = this.entity?.attributes ?? {};
    if (typeof low !== "number" || typeof high !== "number") return undefined;
    return `${this.formatTemperature(low, false)} – ${this.formatTemperature(high)}`;
  }

  /** Statuszeile: what the device does and the room's temperature; without the ring also the target. */
  private statusText(withTarget: boolean): string {
    if (this.unavailable) return this.stateText;
    const parts = [this.activityText];
    const current = this.entity?.attributes.current_temperature;
    if (typeof current === "number") parts.push(this.formatTemperature(current));
    if (withTarget && !this.isOff) {
      const target = this.target !== undefined ? this.formatTemperature(this.target) : this.rangeText;
      if (target) parts.push(setupLocalize(this.hass)("card.climate.target", { temperature: target }));
    }
    return parts.join(" · ");
  }

  private setTemperature(value: number): void {
    this._target = value;
    this.hass.callService("climate", "set_temperature", { entity_id: this.config.entity, temperature: value });
  }

  /** − and +: the target moves at once, the device gets it once the taps pause. */
  private stepTemperature(direction: 1 | -1): void {
    const entity = this.entity;
    const target = this.target;
    if (!entity || target === undefined) return;
    const { min_temp: min, max_temp: max } = entity.attributes;
    this._target = snapToStep(target + direction * this.step, min, max, this.step);
    clearTimeout(this._stepTimer);
    this._stepTimer = setTimeout(() => {
      if (this._target !== undefined) this.setTemperature(this._target);
    }, STEP_DELAY_MS);
  }

  private setHvacMode(mode: HvacMode): void {
    this.hass.callService("climate", "set_hvac_mode", { entity_id: this.config.entity, hvac_mode: mode });
  }

  private openModal(): void {
    this._modal?.showModal();
  }

  private renderSlider(large: boolean): TemplateResult | typeof nothing {
    const entity = this.entity;
    const target = this.target;
    if (!entity || target === undefined) return nothing;
    const localize = setupLocalize(this.hass);
    return html`<hd-circular-slider
      class=${large ? "climate-modal__slider" : "climate-card__ring"}
      slot=${large ? nothing : "overlay"}
      data-mode=${sliderMode(entity) === "end" ? "cool" : entity.state}
      .mode=${sliderMode(entity)}
      .value=${target}
      .min=${entity.attributes.min_temp}
      .max=${entity.attributes.max_temp}
      .step=${this.step}
      .current=${entity.attributes.current_temperature}
      .disabled=${this.isOff || this.unavailable}
      .label=${localize("card.climate.target_temperature")}
      .valueText=${this.formatTemperature(target)}
      @value-changing=${(ev: CustomEvent<{ value: number }>) => (this._target = ev.detail.value)}
      @value-changed=${(ev: CustomEvent<{ value: number }>) => this.setTemperature(ev.detail.value)}
    ></hd-circular-slider>`;
  }

  private renderModalContent(): TemplateResult {
    const localize = setupLocalize(this.hass);
    const entity = this.entity;
    const target = this.target;
    const modes = [...(entity?.attributes.hvac_modes ?? [])];
    const button = (icon: string, label: string, onClick: () => void) =>
      html`<button class="round-button" title=${label} aria-label=${label} @click=${onClick}>
        <ha-icon .icon=${icon}></ha-icon>
      </button>`;

    return html`<div class="climate-modal">
      ${target !== undefined
        ? html`<div class="climate-modal__thermostat">
              ${this.renderSlider(true)}
              <div class="climate-modal__readout">
                <span class="climate-modal__activity">${this.activityText}</span>
                <span class="climate-modal__target"
                  >${this.formatTemperature(target, false)}<small>${this.unit}</small></span
                >
                <span class="climate-modal__current"
                  >${localize("card.climate.current", {
                    temperature: this.formatTemperature(entity?.attributes.current_temperature),
                  })}</span
                >
              </div>
            </div>
            ${this.isOff
              ? nothing
              : html`<div class="climate-modal__steps">
                  ${button("mdi:minus", localize("card.climate.decrease"), () => this.stepTemperature(-1))}
                  ${button("mdi:plus", localize("card.climate.increase"), () => this.stepTemperature(1))}
                </div>`}`
        : html`<p class="climate-modal__status">${this.statusText(true)}</p>`}
      ${modes.length > 1
        ? html`<div class="climate-modal__item">
            <div class="climate-modal__label">${localize("card.climate.mode")}</div>
            <div class="climate-modal__modes">
              ${modes.map(
                (mode) =>
                  html`<hd-base-button-card
                    wide
                    icon=${mode === entity?.state ? "mdi:radiobox-marked" : (HVAC_MODE_ICONS[mode] ?? "mdi:thermostat")}
                    label=${entity ? this.hass.formatEntityState(entity, mode) : mode}
                    @click=${() => this.setHvacMode(mode)}
                  ></hd-base-button-card>`,
              )}
            </div>
          </div>`
        : nothing}
    </div>`;
  }

  protected render(): TemplateResult {
    if (!this.hass || !this.config) {
      return html``;
    }

    const localize = setupLocalize(this.hass);
    const name = this.displayName;
    const ring = !SIZES_WITHOUT_RING.includes(this.config.size ?? "") && this.target !== undefined;

    return html`
      <hd-base-action-card
        class="climate-card ${ring ? "climate-card--ring" : ""}"
        @click=${this.openModal}
        @chevron-click=${this.openModal}
        .active=${!this.isOff && !this.unavailable}
        .unavailable=${this.unavailable}
        .icon=${this.icon}
        .label=${name}
        .subline=${this.statusText(!ring)}
        .chevron=${true}
        .chevronLabel=${localize("edit.more_info")}
      >
        ${ring
          ? html`${this.renderSlider(false)}
              <span slot="icon" class="climate-card__target"
                >${this.formatTemperature(this.target, false)}<small>${this.unit}</small></span
              >`
          : nothing}
      </hd-base-action-card>

      <hd-modal .title=${name} .hass=${this.hass}>${this.renderModalContent()}</hd-modal>
    `;
  }

  static styles: CSSResultGroup = [
    roundButtonStyles,
    css`
      :host {
        display: block;
        height: 100%;
      }

      .climate-card {
        --base-action-card-active-background: #2d8eff;
        --base-action-card-active-color: #17161c;
      }

      /* On the card the ring takes the card's colours: dark on the active card, light on the grey one. */
      .climate-card__ring {
        position: absolute;
        top: 50%;
        left: 50%;
        height: 92%;
        max-width: 92%;
        transform: translate(-50%, -50%);
        --circular-slider-color: #17161c;
        --circular-slider-background: #17161c;
        --circular-slider-background-opacity: 0.2;
        --circular-slider-current: rgba(23, 22, 28, 0.6);
      }

      .climate-card__ring[disabled] {
        --circular-slider-color: rgba(255, 255, 255, 0.35);
        --circular-slider-background: #fff;
        --circular-slider-background-opacity: 0.12;
        --circular-slider-current: rgba(255, 255, 255, 0.6);
      }

      .climate-card__target {
        font-size: 2rem;
        font-weight: 500;
        line-height: 1.2;
      }

      .climate-card__target small,
      .climate-modal__target small {
        font-size: 0.5em;
        font-weight: 400;
        vertical-align: top;
        margin-left: 2px;
      }

      /* The labels stay inside the ring: a share of the card's width (the card is a size container). */
      .climate-card--ring {
        --base-action-card-labels-max-width: 72cqw;
      }

      .climate-modal {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 24px;
        width: 100%;
        max-width: 360px;
        text-align: center;
      }

      .climate-modal__thermostat {
        position: relative;
        width: min(320px, 80vw);
      }

      /* In the modal the ring has the colour of the mode, as in HA. */
      .climate-modal__slider {
        width: 100%;
        --circular-slider-color: #bdbdbd;
      }
      .climate-modal__slider[data-mode="heat"] {
        --circular-slider-color: #ff9800;
      }
      .climate-modal__slider[data-mode="cool"] {
        --circular-slider-color: #2196f3;
      }
      .climate-modal__slider[data-mode="heat_cool"],
      .climate-modal__slider[data-mode="dry"] {
        --circular-slider-color: #ffc107;
      }
      .climate-modal__slider[data-mode="auto"] {
        --circular-slider-color: #4caf50;
      }
      .climate-modal__slider[data-mode="fan_only"] {
        --circular-slider-color: #00bcd4;
      }

      .climate-modal__readout {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        pointer-events: none;
      }

      .climate-modal__target {
        font-size: 3.5rem;
        font-weight: 500;
        line-height: 1;
      }

      .climate-modal__activity,
      .climate-modal__current {
        opacity: 0.7;
      }

      .climate-modal__status {
        margin: 0;
        font-size: 1.25rem;
      }

      .climate-modal__steps {
        display: flex;
        gap: 16px;
      }

      .climate-modal__item {
        display: flex;
        flex-direction: column;
        gap: 10px;
        width: 100%;
        text-align: left;
      }

      .climate-modal__modes {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-climate-card": HdClimateCard;
  }
}
