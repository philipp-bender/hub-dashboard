import { html, css, TemplateResult } from "lit";
import { customElement } from "lit/decorators.js";
import { SwitchCardConfig } from "./switch-card.types";
import { HdBaseCard } from "../base-card/base-card";
import "../../shared/base-action-card/base-action-card";

@customElement("hd-switch-card")
export class HdSwitchCard extends HdBaseCard<SwitchCardConfig> {
  private handleClick(): void {
    const domain = this.config.entity.split(".")[0];
    this.hass.callService(domain, this.entity?.state === "on" ? "turn_off" : "turn_on", {
      entity_id: this.config.entity,
    });
  }

  protected render(): TemplateResult {
    if (!this.hass || !this.config) {
      return html``;
    }

    const isOn = this.entity?.state === "on";
    const subline = (isOn ? this.config.textOn : this.config.textOff) || this.stateText;

    return html`
      <hd-base-action-card
        class="switch-card"
        @click="${this.handleClick}"
        .active=${isOn}
        .unavailable=${this.unavailable}
        .icon=${this.icon}
        .label=${this.displayName}
        .subline=${subline}
      >
      </hd-base-action-card>
    `;
  }

  disconnectedCallback() {
    super.disconnectedCallback();
  }

  static styles = css`
    .switch-card {
      --base-action-card-active-background: #ffd300;
      --base-action-card-active-color: #17161c;
    }
  `;
}
