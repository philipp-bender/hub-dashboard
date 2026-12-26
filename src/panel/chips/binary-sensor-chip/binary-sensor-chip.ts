import { LitElement, html, css } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { consumeEntityStates } from "@home-assistant/frontend-sdk/lit";
import type { HassEntity } from "home-assistant-js-websocket";
import { HomeAssistant } from "../../ha";
import { BinarySensorChipConfig } from "./binary-sensor-chip.types";
import { setupLocalize } from "../../localize";
import { HdModal } from "../../shared/modal/modal";
import "../../shared/base-action-card/base-action-card";
import "../../shared/base-button-card/base-button-card";
import "../../shared/modal/modal";

@customElement("hd-binary-sensor-chip")
export class HdBinarySensorChip extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @property({ attribute: false }) public config: BinarySensorChipConfig = {};

  @state()
  @consumeEntityStates({ entityIdPath: ["config", "entities"] })
  private _states?: Record<string, HassEntity> | null;

  @query("hd-modal") private _modal?: HdModal;

  render() {
    const localize = setupLocalize(this.hass);
    const sensorsOn = Object.values(this._states ?? {}).filter((stateObj) => stateObj.state === "on");
    const count = sensorsOn.length;

    if (count === 0) return html``;

    return html`
      <hd-base-button-card
        .icon="${this.config.icon ?? "mdi:door-open"}"
        .label="${this.config.name ?? ""}"
        .subline="${localize(count === 1 ? "chip.binary_sensor.count_one" : "chip.binary_sensor.count_other", {
          count,
        })}"
        @click=${() => this._modal?.showModal()}
      ></hd-base-button-card>

      <hd-modal title="${localize("chip.binary_sensor.title")}" .hass=${this.hass}>
        <div class="hd-binary-sensor-chip__modal">
          ${sensorsOn.map(
            (stateObj) => html`
              <hd-base-action-card
                .active=${true}
                .icon=${this.config.icon ?? "mdi:door-open"}
                .label=${stateObj.attributes.friendly_name ?? stateObj.entity_id}
                .subline=${this.hass.formatEntityState(stateObj)}
              ></hd-base-action-card>
            `,
          )}
        </div>
      </hd-modal>
    `;
  }

  static styles = css`
    .hd-binary-sensor-chip__modal {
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
    "hd-binary-sensor-chip": HdBinarySensorChip;
  }
}
