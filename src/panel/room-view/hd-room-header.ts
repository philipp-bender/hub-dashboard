import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { consumeEntityState } from "@home-assistant/frontend-sdk/lit";
import type { HassEntity } from "home-assistant-js-websocket";
import type { HomeAssistant } from "../ha";
import { setupLocalize } from "../localize";

/**
 * Temperature and humidity of a Raum in the header of its Raumansicht, from
 * the temperature and humidity entities set in the area settings in HA.
 */
@customElement("hd-room-header")
export class HdRoomHeader extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) public temperatureEntity?: string;
  @property({ attribute: false }) public humidityEntity?: string;

  @state()
  @consumeEntityState({ entityIdPath: ["temperatureEntity"] })
  private _temperature?: HassEntity | null;

  @state()
  @consumeEntityState({ entityIdPath: ["humidityEntity"] })
  private _humidity?: HassEntity | null;

  private renderValue(icon: string, label: string, stateObj?: HassEntity | null) {
    if (!stateObj || !this.hass) return nothing;
    return html`<span class="value" title=${label}>
      <ha-icon .icon=${icon}></ha-icon>${this.hass.formatEntityState(stateObj)}
    </span>`;
  }

  protected render() {
    const localize = setupLocalize(this.hass);
    return html`
      ${this.renderValue("mdi:thermometer", localize("room_view.temperature"), this._temperature)}
      ${this.renderValue("mdi:water-percent", localize("room_view.humidity"), this._humidity)}
    `;
  }

  static styles = css`
    :host {
      display: flex;
      gap: 16px;
      font-size: 1rem;
      font-weight: normal;
    }

    .value {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      opacity: 0.8;
    }

    ha-icon {
      --mdc-icon-size: 20px;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-room-header": HdRoomHeader;
  }
}
