import { html, css, TemplateResult } from "lit";
import { customElement } from "lit/decorators.js";
import { SwitchCardConfig } from "./switch-card.types";
import { HdBaseCard } from "../base-card/base-card";
import { setupLocalize } from "../../localize";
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

    const localize = setupLocalize(this.hass);
    const name = this.displayName;
    const textOn = this.config.textOn || localize("state.on");
    const textOff = this.config.textOff || localize("state.off");
    const icon = this.config.icon || "mdi:toggle-switch";
    const isOn = this.entity?.state === "on";

    return html`
      <hd-base-action-card
        class="switch-card"
        @click="${this.handleClick}"
        .active=${isOn}
        .icon=${icon}
        .label=${name}
        .subline=${isOn ? textOn : textOff}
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
