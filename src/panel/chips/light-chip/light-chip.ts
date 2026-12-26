import { LitElement, html, css } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { consumeFilteredEntityStates } from "@home-assistant/frontend-sdk/lit";
import type { HassEntity } from "home-assistant-js-websocket";
import { HomeAssistant } from "../../ha";
import { LightChipConfig } from "./light-chip.types";
import { setupLocalize } from "../../localize";
import { HdModal } from "../../shared/modal/modal";
import "../../shared/base-button-card/base-button-card";
import "../../shared/modal/modal";
import "../../cards/light-card/light-card";
import "../../cards/switch-card/switch-card";

@customElement("hd-light-chip")
export class HdLightChip extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @property({ attribute: false }) public config: LightChipConfig = {};

  @state()
  @consumeFilteredEntityStates({
    filter: (entityId, stateObj, host: HdLightChip) =>
      stateObj.state === "on" &&
      (entityId.startsWith("light.") || !!host.config?.extra_entities?.includes(entityId)),
    watch: ["config"],
  })
  private _lightsOn?: Record<string, HassEntity> | null;

  @query("hd-modal") private _modal?: HdModal;

  private _toggleAllOff() {
    Object.keys(this._lightsOn ?? {}).forEach((entityId) => {
      this.hass.callService("homeassistant", "turn_off", { entity_id: entityId });
    });
    this._modal?.hideModal();
  }

  render() {
    const localize = setupLocalize(this.hass);
    const entityIds = Object.keys(this._lightsOn ?? {});
    const count = entityIds.length;

    if (count === 0) return html``;

    return html`
      <hd-base-button-card
        .icon="${this.config.icon ?? "mdi:lightbulb-group"}"
        .label="${this.config.name ?? ""}"
        .subline="${localize(count === 1 ? "chip.light.count_one" : "chip.light.count_other", { count })}"
        @click=${() => this._modal?.showModal()}
      ></hd-base-button-card>

      <hd-modal title="${localize("chip.light.title")}" .hass=${this.hass}>
        <div class="hd-light-chip__modal">
          ${entityIds.map((entity) =>
            entity.startsWith("light.")
              ? html`<hd-light-card .hass=${this.hass} .config=${{ entity }}></hd-light-card>`
              : html`<hd-switch-card .hass=${this.hass} .config=${{ entity }}></hd-switch-card>`,
          )}
        </div>
        <div slot="actions">
          <hd-base-button-card
            icon="mdi:light-switch-off"
            label="${localize("chip.light.all_off")}"
            @click=${this._toggleAllOff}
          ></hd-base-button-card>
        </div>
      </hd-modal>
    `;
  }

  static styles = css`
    .hd-light-chip__modal {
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
    "hd-light-chip": HdLightChip;
  }
}
