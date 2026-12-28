import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("hd-base-button-card")
export class HdBaseButtonCard extends LitElement {
  @property({ type: String }) label = "";
  @property({ type: String }) subline = "";
  @property({ type: String }) icon = "";
  @property({ type: Boolean }) chevron = false;
  /** Fills the width of its container, as in a grid of buttons. */
  @property({ type: Boolean, reflect: true }) wide = false;
  /** Keeps label and subline on one line each, cutting long ones short with an ellipsis. */
  @property({ type: Boolean, reflect: true }) nowrap = false;

  render() {
    return html`
      <button class="hd-base-button-card">
        <div class="hd-base-button-card__icon">
          <ha-icon .icon="${this.icon}"></ha-icon>
        </div>
        <div class="hd-base-button-card__inner">
          <slot>
            <div class="text-size-base">${this.label}</div>
            ${this.subline ? html`<div class="hd-base-button-card__subline text-size-sm">${this.subline}</div>` : ""}
          </slot>
        </div>
        ${this.chevron
          ? html`
              <div class="button-card__chevron">
                <ha-icon icon="mdi:chevron-right"></ha-icon>
              </div>
            `
          : ""}
        <md-ripple></md-ripple>
      </button>
    `;
  }

  static styles = css`
    :host([wide]) {
      display: block;
    }
    :host([wide]) .hd-base-button-card {
      width: 100%;
      text-align: left;
    }
    .hd-base-button-card {
      position: relative;
      display: inline-flex;
      align-items: center;
      background-color: #363640;
      gap: 12px;
      border-radius: 999px;
      border: 0;
      padding: 8px 32px 8px 8px;
      color: #ffffff;
      cursor: pointer;
    }
    .hd-base-button-card__icon {
      flex: none;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 48px;
      height: 48px;
      color: #17161c;
      border-radius: 999px;
      background-color: #ffd300;
    }
    .hd-base-button-card__inner {
      display: flex;
      align-items: flex-start;
      flex-direction: column;
      flex: 1;
    }
    :host([nowrap]) .hd-base-button-card__inner > * {
      max-width: var(--hd-base-button-card-max-text-width, 240px);
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
    .hd-base-button-card__subline {
      font-size: 0.875rem;
      opacity: 0.7;
    }
    .button-card__chevron {
      margin-left: 8px;
      display: flex;
      align-items: center;
    }
  `;
}
