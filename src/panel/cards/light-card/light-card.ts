import { html, css, TemplateResult } from "lit";
import { customElement, state, query } from "lit/decorators.js";
import {
  LightColorMode,
  LightEntity,
  lightSupportsBrightness,
  lightSupportsColorMode,
} from "../../ha";
import { LightCardConfig } from "./light-card.types";
import "./controls/light-card-color-temp-controls";
import "../../shared/base-action-card/base-action-card";
import "../../shared/modal/modal";
import "../../shared/progress-overlay/progress-overlay";
import "../../shared/toggle-switch/toggle-switch";
import { HdBaseCard } from "../base-card/base-card";
import { setupLocalize } from "../../localize";

@customElement("hd-light-card")
export class HdLightCard extends HdBaseCard<LightCardConfig, LightEntity> {
  @query("hd-base-action-card") baseActionCardRef?: HTMLElement;
  @query("hd-modal") modalRef?: HTMLDialogElement;

  @state() private supportsBrightness: boolean = false;
  @state() private supportsColorTemp: boolean = false;

  @state() private brightness: number = 0;
  @state() private colorTempKelvin: number = 0;

  private get _brightnessPercentage(): number {
    return (this.brightness / 255) * 100;
  }

  private initComponent(): void {
    if (this.entity && this.baseActionCardRef) {
      this.supportsBrightness = lightSupportsBrightness(this.entity);
      this.supportsColorTemp = lightSupportsColorMode(this.entity, LightColorMode.COLOR_TEMP);
      this.brightness = this.entity.attributes.brightness || 0;
      this.colorTempKelvin = this.entity.attributes.color_temp_kelvin || 0;
    }
  }

  public connectedCallback(): void {
    super.connectedCallback();
    this.initComponent();
  }

  protected firstUpdated() {
    this.initComponent();
  }

  protected updated(changed: Map<string, any>) {
    if (changed.has("stateObj")) {
      this.brightness = this.entity?.attributes?.brightness || 0;
      this.colorTempKelvin = this.entity?.attributes?.color_temp_kelvin || 0;
    }
  }

  private handleDimmableClick(): void {
    if (this.supportsColorTemp) {
      this.openModal();
    } else  {
      this.handleClick();
    }
  }

  private handleCardClick(): void {
    if (!this.supportsBrightness)
      this.handleClick();
  }

  private handleClick(): void {
    const domain = this.config.entity.split(".")[0];
    this.hass.callService(domain, this.entity?.state === "on" ? "turn_off" : "turn_on", {
      entity_id: this.config.entity,
    });
  }

  private handleProgressOverlayChange(event: CustomEvent): void {
    if (event.detail !== null) {
      this.updateBrightness(event.detail)
    } 
  }

  private updateBrightness(value: number): void {
    const domain = this.config.entity.split(".")[0];

    this.hass.callService(domain, "turn_on", {
      entity_id: this.config.entity,
      brightness_pct: value,
    });
  }

  private openModal() {
    this.modalRef?.showModal();
  }

  protected render(): TemplateResult {
    if (!this.hass || !this.config) {
      return html``;
    }

    const localize = setupLocalize(this.hass);
    const name = this.displayName;
    const icon = this.config.icon || "mdi:lightbulb";
    const isOn = this.entity?.state === "on";

    return html`
      <hd-base-action-card
        class="light-card"
        @click="${this.handleCardClick}"
        .active=${isOn}
        .icon=${icon}
        .label=${name}
        .subline=${isOn ? localize("state.on") : localize("state.off")}
        .chevron=${this.supportsColorTemp}
      >
        ${this.config?.quick_action
          ? html` <hd-toggle-switch slot="action" .model="${isOn}" @change="${this.handleClick}" size="large" /> `
          : ""}
        ${this.supportsBrightness
          ? html` 
            <hd-progress-overlay 
              slot="overlay" 
              .progress="${this._brightnessPercentage}" 
              @update="${this.handleProgressOverlayChange}" 
              @click="${this.handleDimmableClick}"
            /> `
          : ""}
      </hd-base-action-card>

      <hd-modal .title=${name} .hass=${this.hass}>
        ${this.supportsColorTemp
          ? html`
              <hd-light-card-color-temp-controls
                .entity=${this.entity}
                .hass=${this.hass}
                .icon=${icon}
              />
            `
          : ""}
      </hd-modal>
    `;
  }

  disconnectedCallback() {
    super.disconnectedCallback();
  }

  static styles = css`
    .light-card {
      --base-action-card-active-background: #ffd300;
      --base-action-card-active-color: #17161c;
    }
  `;
}
