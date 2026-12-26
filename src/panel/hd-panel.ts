import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { version } from "../../package.json";

/**
 * Root element of the Hub Dashboard sidebar panel.
 *
 * Home Assistant sets `hass`, `narrow`, `route` and `panel` on it.
 * The panel is still empty; the hub layout follows.
 */
@customElement("hd-panel")
export class HdPanel extends LitElement {
  @property({ attribute: false }) public hass?: unknown;

  @property({ type: Boolean, reflect: true }) public narrow = false;

  @property({ attribute: false }) public route?: unknown;

  @property({ attribute: false }) public panel?: unknown;

  static styles = css`
    :host {
      display: block;
      height: 100%;
      background: var(--primary-background-color);
      color: var(--primary-text-color);
    }
  `;

  protected render() {
    return html``;
  }
}

console.info(`%c Hub Dashboard panel - ${version}`, "color:rgb(0, 99, 198); font-weight: 700;");

declare global {
  interface HTMLElementTagNameMap {
    "hd-panel": HdPanel;
  }
}
