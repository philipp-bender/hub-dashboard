import { html, css, nothing, CSSResultGroup, PropertyValues, TemplateResult } from "lit";
import { customElement, query, state } from "lit/decorators.js";
import { subscribeForecast, type ForecastAttribute, type ForecastType, type WeatherEntity } from "../../ha";
import { HdBaseCard, type HdCardConfig } from "../base-card/base-card";
import { setupLocalize } from "../../localize";
import { weatherIcon } from "../../state-icon";
import { forecastTypes, nextDays, nextHours, weatherExtras } from "./weather-forecast";
import type { HdModal } from "../../shared/modal/modal";
import "../../shared/base-action-card/base-action-card";
import "../../shared/modal/modal";

/**
 * Card of a weather entity (spec section 8): the current condition with
 * temperature, wind and humidity, then the next 12 hours and the next 5 days.
 * It has no action. It shows in the modal of the Wetter chip and on free
 * Themenseiten, never by itself in a Raumansicht.
 *
 * In a cell of a section it is an action card like every other card: the
 * icon of the condition, its name and „5 °C · Teilweise bewölkt“. The larger
 * the cell, the more it adds (`weatherExtras`). In the modal, without a size,
 * it shows everything; the chevron opens it in a modal, as with every card.
 *
 * The forecasts come over `weather/subscribe_forecast` while the card is in
 * the page and shows them.
 */
@customElement("hd-weather-card")
export class HdWeatherCard extends HdBaseCard<HdCardConfig, WeatherEntity> {
  @state() private _hours?: ForecastAttribute[];
  @state() private _days?: ForecastAttribute[];
  /** While its modal is open, the card in a cell shows everything there. */
  @state() private _modalOpen = false;
  @query("hd-modal") private _modal?: HdModal;

  /** What the running subscriptions are for: entity and forecast types. */
  private _subscribedKey?: string;
  private _unsubscribe: Array<Promise<() => Promise<void>>> = [];

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    this.unsubscribe();
  }

  protected updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    this.subscribe();
  }

  /** Subscribes to the forecasts of the entity, again when it or its forecast types change. */
  private subscribe(): void {
    const connection = this.hass?.connection;
    const stateObj = this.entity;
    if (!this.isConnected || !connection || !stateObj) return;
    const offered = forecastTypes(stateObj);
    const extras =
      this.config?.size && !this._modalOpen ? weatherExtras(this.config.size) : { hours: true, days: true };
    const types = { hours: extras.hours ? offered.hours : undefined, days: extras.days ? offered.days : undefined };
    const key = `${stateObj.entity_id}|${types.hours ?? ""}|${types.days ?? ""}`;
    if (key === this._subscribedKey) return;
    this.unsubscribe();
    this._subscribedKey = key;

    const subscribeTo = (type: ForecastType, receive: (forecast: ForecastAttribute[]) => void) => {
      // A message that comes in after the card moved on to other subscriptions is dropped.
      const current = (forecast: ForecastAttribute[]) => {
        if (this._subscribedKey === key) receive(forecast);
      };
      const unsubscribe = subscribeForecast(connection, stateObj.entity_id, type, (event) =>
        current(event.forecast ?? []),
      );
      // A failed subscription leaves its part of the card out.
      unsubscribe.catch(() => current([]));
      this._unsubscribe.push(unsubscribe);
    };
    if (types.hours) subscribeTo(types.hours, (forecast) => (this._hours = forecast));
    if (types.days) subscribeTo(types.days, (forecast) => (this._days = forecast));
  }

  private unsubscribe(): void {
    for (const unsubscribe of this._unsubscribe) {
      unsubscribe.then((stop) => stop()).catch(() => undefined);
    }
    this._unsubscribe = [];
    this._subscribedKey = undefined;
    if (this._hours) this._hours = undefined;
    if (this._days) this._days = undefined;
  }

  private get language(): string | undefined {
    return this.hass?.locale?.language;
  }

  /** A forecast temperature, rounded, such as „4°“. */
  private degrees(value: number | undefined): string {
    if (value === undefined || value === null) return "";
    return `${new Intl.NumberFormat(this.language, { maximumFractionDigits: 0 }).format(value)}°`;
  }

  /** An attribute of the entity in HA's words, with its unit; empty without a value. */
  private attribute(name: "temperature" | "humidity" | "wind_speed"): string {
    const stateObj = this.entity;
    if (!stateObj || stateObj.attributes[name] === undefined || stateObj.attributes[name] === null) return "";
    return this.hass.formatEntityAttributeValue(stateObj, name);
  }

  private renderCurrent(): TemplateResult {
    const localize = setupLocalize(this.hass);
    const wind = this.attribute("wind_speed");
    const humidity = this.attribute("humidity");
    return html`<div class="weather__current">
      <ha-icon class="weather__icon" .icon=${weatherIcon(this.entity?.state)}></ha-icon>
      <div class="weather__now">
        <span class="weather__temperature">${this.attribute("temperature")}</span>
        <span class="weather__condition">${this.stateText}</span>
      </div>
      <dl class="weather__details">
        ${wind
          ? html`<div class="weather__detail">
              <dt><ha-icon icon="mdi:weather-windy" title=${localize("card.weather.wind")}></ha-icon></dt>
              <dd>${wind}</dd>
            </div>`
          : nothing}
        ${humidity
          ? html`<div class="weather__detail">
              <dt><ha-icon icon="mdi:water-percent" title=${localize("card.weather.humidity")}></ha-icon></dt>
              <dd>${humidity}</dd>
            </div>`
          : nothing}
      </dl>
    </div>`;
  }

  private renderHours(now: Date, heading = true): TemplateResult | typeof nothing {
    const hours = this._hours && nextHours(this._hours, now);
    if (!hours?.length) return nothing;
    const time = new Intl.DateTimeFormat(this.language, { hour: "2-digit", minute: "2-digit" });
    return html`<section class="weather__section">
      ${heading ? html`<h3 class="weather__heading">${setupLocalize(this.hass)("card.weather.hours")}</h3>` : nothing}
      <ol class="weather__hours">
        ${hours.map(
          (step) =>
            html`<li class="weather__hour">
              <span class="weather__label">${time.format(new Date(step.datetime))}</span>
              <ha-icon .icon=${weatherIcon(step.condition)}></ha-icon>
              <span>${this.degrees(step.temperature)}</span>
            </li>`,
        )}
      </ol>
    </section>`;
  }

  private renderDays(now: Date, heading = true): TemplateResult | typeof nothing {
    const days = this._days && nextDays(this._days, now);
    if (!days?.length) return nothing;
    const localize = setupLocalize(this.hass);
    const weekday = new Intl.DateTimeFormat(this.language, { weekday: "short" });
    const today = now.toDateString();
    return html`<section class="weather__section">
      ${heading ? html`<h3 class="weather__heading">${localize("card.weather.days")}</h3>` : nothing}
      <ol class="weather__days">
        ${days.map((step) => {
          const date = new Date(step.datetime);
          return html`<li class="weather__day">
            <span class="weather__label">
              ${date.toDateString() === today ? localize("card.weather.today") : weekday.format(date)}
            </span>
            <ha-icon .icon=${weatherIcon(step.condition)}></ha-icon>
            <span class="weather__range">
              <span>${this.degrees(step.temperature)}</span>
              ${step.templow !== undefined && step.templow !== null
                ? html`<span class="weather__low">${this.degrees(step.templow)}</span>`
                : nothing}
            </span>
          </li>`;
        })}
      </ol>
    </section>`;
  }

  /** The card in a cell of a section: an action card, enriched by what its size has room for. */
  private renderCell(size: NonNullable<HdCardConfig["size"]>): TemplateResult {
    const extras = weatherExtras(size);
    const now = new Date();
    const status = [this.attribute("temperature"), this.stateText].filter(Boolean).join(" · ");
    const details = extras.details
      ? [this.attribute("wind_speed"), this.attribute("humidity")].filter(Boolean).join(" · ")
      : "";
    const forecasts = !this.unavailable && (extras.hours || extras.days);
    return html`<hd-base-action-card
        .icon=${weatherIcon(this.entity?.state)}
        .label=${this.displayName}
        .subline=${status}
        .text=${details}
        .unavailable=${this.unavailable}
        .chevron=${true}
        .chevronLabel=${setupLocalize(this.hass)("edit.more_info")}
        @chevron-click=${() => this._modal?.showModal()}
      >
        ${forecasts
          ? html`<div slot="extra" class="weather weather--cell">
              ${extras.hours ? this.renderHours(now, false) : nothing}
              ${extras.days ? this.renderDays(now, false) : nothing}
            </div>`
          : nothing}
      </hd-base-action-card>
      <hd-modal
        .title=${this.displayName}
        .hass=${this.hass}
        @modal-opened=${() => (this._modalOpen = true)}
        @modal-closed=${() => (this._modalOpen = false)}
      >
        ${this._modalOpen ? this.renderAll(false) : nothing}
      </hd-modal>`;
  }

  protected render(): TemplateResult {
    if (!this.hass || !this.config) return html``;
    if (this.config.size) return this.renderCell(this.config.size);
    return this.renderAll();
  }

  /** Everything: the current weather, the next hours and the next days. */
  private renderAll(name = true): TemplateResult {
    const now = new Date();
    return html`<article class="weather ${this.unavailable ? "weather--unavailable" : ""}">
      ${name ? html`<h2 class="weather__name">${this.displayName}</h2>` : nothing} ${this.renderCurrent()}
      ${this.unavailable ? nothing : html`${this.renderHours(now)} ${this.renderDays(now)}`}
    </article>`;
  }

  static styles: CSSResultGroup = css`
    :host {
      display: block;
      width: 100%;
      min-width: 0;
    }

    .weather {
      display: flex;
      flex-direction: column;
      gap: 24px;
      box-sizing: border-box;
      height: 100%;
      padding: 20px;
      border-radius: 24px;
      background-color: var(--base-action-card-background, #363640);
      color: var(--base-action-card-color, #fff);
    }

    .weather--unavailable {
      opacity: 0.5;
    }

    /* The forecasts below or beside the labels of the action card, in a cell of a section. */
    .weather--cell {
      gap: 8px;
      height: auto;
      padding: 0;
      border-radius: 0;
      background: none;
    }

    .weather--cell .weather__hour {
      padding: 6px 4px;
    }

    .weather--cell .weather__days {
      gap: 0;
    }

    .weather--cell .weather__day {
      padding: 2px 0;
    }

    .weather__name,
    .weather__heading {
      margin: 0;
      font-weight: 500;
    }

    .weather__name {
      font-size: 1rem;
      opacity: 0.7;
    }

    .weather__heading {
      font-size: 0.875rem;
      opacity: 0.7;
      margin-bottom: 12px;
    }

    .weather__current {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 16px 24px;
    }

    .weather__icon {
      --mdc-icon-size: 64px;
      width: 64px;
      height: 64px;
      color: #ffd300;
    }

    .weather__now {
      display: flex;
      flex-direction: column;
    }

    .weather__temperature {
      font-size: 2.5rem;
      line-height: 1.1;
    }

    .weather__details {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin: 0 0 0 auto;
    }

    .weather__detail {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .weather__detail dt {
      display: flex;
      opacity: 0.7;
    }

    .weather__detail dd {
      margin: 0;
    }

    ol {
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .weather__hours {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      scrollbar-width: none;
    }

    .weather__hour {
      display: flex;
      flex: 0 0 auto;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      min-width: 52px;
      padding: 10px 4px;
      border-radius: 16px;
      background-color: rgba(255, 255, 255, 0.06);
    }

    .weather__days {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .weather__day {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      padding: 8px 0;
    }

    .weather__label {
      font-size: 0.875rem;
      opacity: 0.7;
    }

    .weather__day .weather__label {
      font-size: 1rem;
      opacity: 1;
    }

    .weather__range {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
    }

    .weather__low {
      opacity: 0.6;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-weather-card": HdWeatherCard;
  }
}
