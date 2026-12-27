import { LitElement, PropertyValues, css, html } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { version } from "../../package.json";
import { HomeAssistant } from "./ha";
import { roomFromRoute, roomPath } from "./room-view/room-from-route";
import { deriveNavigation, NavigationFloor } from "./navigation/derive-navigation";
import { NAVIGATE_EVENT, NavigateDetail } from "./navigation/navigate";
import { ConfigSync, websocketConnection } from "./config/config-sync";
import type { HubConfig } from "./config/hub-config";
import { CONFIG_UPDATE_EVENT, EDIT_MODE_EVENT } from "./config/events";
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

  /** The stored configuration; `undefined` until the backend sent it. */
  @state() private _config?: HubConfig;

  @state() private _editMode = false;

  private _configSync?: ConfigSync;

  private _navigation: NavigationFloor[] = [];
  private _navigationSource?: unknown[];

  constructor() {
    super();
    this.addEventListener(NAVIGATE_EVENT, (ev) => this._navigate(ev.detail));
    this.addEventListener(CONFIG_UPDATE_EVENT, (ev) => {
      if (this._isAdmin) this._configSync?.update(ev.detail);
    });
    this.addEventListener(EDIT_MODE_EVENT, (ev) => {
      this._editMode = ev.detail && this._isAdmin;
    });
  }

  /** Only admins may change the configuration (spec section 1); the backend checks it too. */
  private get _isAdmin(): boolean {
    return !!this.hass?.user?.is_admin;
  }

  public connectedCallback() {
    super.connectedCallback();
    if (this.hass) this._connectConfig();
    if (!this._iconsReady) {
      customElements.whenDefined("ha-icon").then(() => {
        this._iconsReady = true;
      });
    }
  }

  public disconnectedCallback() {
    super.disconnectedCallback();
    this._configSync?.disconnect();
  }

  private _connectConfig() {
    this._configSync ??= new ConfigSync(websocketConnection(this.hass!), (config) => {
      this._config = config;
    });
    this._configSync.connect();
  }

  protected willUpdate(changed: PropertyValues<this>) {
    super.willUpdate(changed);
    if (changed.has("hass") && this.hass && this.isConnected) this._connectConfig();
    if (this._editMode && !this._isAdmin) this._editMode = false;
    // The navigation only changes with the area and floor registries and the user's changes, not with every state.
    const source = [this.hass?.areas, this.hass?.floors, this.hass?.locale?.language, this._config?.navigation];
    if (!this._navigationSource || source.some((part, i) => part !== this._navigationSource![i])) {
      this._navigationSource = source;
      this._navigation = deriveNavigation(
        this.hass?.areas ?? {},
        this.hass?.floors ?? {},
        this.hass?.locale?.language,
        this._config?.navigation,
      );
    }
  }

  /** Every navigation goes to a whole page below the panel's own route (spec section 6). */
  private _navigate({ areaId }: NavigateDetail) {
    const path = roomPath(this.route?.prefix ?? `/${this.hass?.panelUrl ?? "hub-dashboard"}`, areaId);
    if (path === window.location.pathname) return;
    history.pushState(null, "", path);
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
  }

  protected render() {
    if (!this._iconsReady) {
      return html`<div class="loading"><hd-spinner size="large"></hd-spinner></div>`;
    }

    const areaId = roomFromRoute(this.route?.path, this._navigation);
    return html`<hd-room-view
      .hass=${this.hass}
      .areaId=${areaId}
      .navigation=${this._navigation}
      .config=${this._config}
      .editMode=${this._editMode}
    ></hd-room-view>`;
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
