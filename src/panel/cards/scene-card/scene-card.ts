import { html, css, TemplateResult } from "lit";
import { customElement, state } from "lit/decorators.js";
import { HdBaseCard } from "../base-card/base-card";
import { setupLocalize } from "../../localize";
import "../../shared/base-action-card/base-action-card";

/** How long a scene card stays yellow after a tap. */
export const ACTIVATED_FEEDBACK_MS = 2000;

/**
 * Card of a scene (spec section 8): a tap activates it at once, without a
 * question or a dialog. The card then lights up for about two seconds and
 * says it was activated; a scene has no state of its own to show.
 */
@customElement("hd-scene-card")
export class HdSceneCard extends HdBaseCard {
  @state() private _activated = false;
  private _feedbackTimer?: ReturnType<typeof setTimeout>;

  private handleClick(): void {
    this.hass.callService("scene", "turn_on", { entity_id: this.config.entity });
    this._activated = true;
    clearTimeout(this._feedbackTimer);
    this._feedbackTimer = setTimeout(() => {
      this._activated = false;
    }, ACTIVATED_FEEDBACK_MS);
  }

  protected render(): TemplateResult {
    if (!this.hass || !this.config) {
      return html``;
    }

    const localize = setupLocalize(this.hass);
    const subline = this._activated ? localize("state.activated") : this.unavailable ? this.stateText : "";

    return html`
      <hd-base-action-card
        class="scene-card"
        @click="${this.handleClick}"
        .active=${this._activated}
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
    clearTimeout(this._feedbackTimer);
    this._activated = false;
  }

  static styles = css`
    .scene-card {
      --base-action-card-active-background: #ffd300;
      --base-action-card-active-color: #17161c;
    }
  `;
}
