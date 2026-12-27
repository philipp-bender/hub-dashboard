import { LitElement, css, html } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { version } from "../../package.json";
import { HomeAssistant } from "./ha";
import { roomFromRoute } from "./room-view/room-from-route";
import "./elements";

/**
 * Root element of the Hub Dashboard sidebar panel.
 *
 * Home Assistant sets `hass`, `narrow`, `route` and `panel` on it.
 */
@customElement("hd-panel")
export class HdPanel extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;

  @property({ type: Boolean, reflect: true }) public narrow = false;

  @property({ attribute: false }) public route?: { prefix?: string; path?: string };

  @property({ attribute: false }) public panel?: unknown;

  /** `ha-icon` is the only Home Assistant element the panel uses (ADR 0003). */
  @state() private _iconsReady = !!customElements.get("ha-icon");

  public connectedCallback() {
    super.connectedCallback();
    if (!this._iconsReady) {
      customElements.whenDefined("ha-icon").then(() => {
        this._iconsReady = true;
      });
    }
  }

  protected render() {
    if (!this._iconsReady) {
      return html`<div class="loading"><hd-spinner size="large"></hd-spinner></div>`;
    }

    const areaId = roomFromRoute(this.route?.path, this.hass?.areas ?? {}, this.hass?.locale?.language);
    return html`<hd-room-view .hass=${this.hass} .areaId=${areaId}></hd-room-view>`;
  }

  static styles = css`
    :host {
      display: block;
      /* ha-panel-custom has no height of its own. */
      height: 100vh;
      height: 100dvh;
      background: linear-gradient(90deg, #0a090d 0%, #201f25 100%);
    }

    .loading {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100%;
    }
  `;
}

console.info(`%c Hub Dashboard panel - ${version}`, "color:rgb(0, 99, 198); font-weight: 700;");

declare global {
  interface HTMLElementTagNameMap {
    "hd-panel": HdPanel;
  }
}
