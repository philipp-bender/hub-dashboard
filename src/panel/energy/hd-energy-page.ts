import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import type { HomeAssistant } from "../ha";
import { setupLocalize } from "../localize";
import type { NavigationFloor, NavigationTopicPage } from "../navigation/derive-navigation";
import type { HubConfig } from "../config/hub-config";
import type { EnergyPreferences } from "./energy";
import { pageFrameStyles, renderPageFrame } from "../page/page-frame";
import { roundButtonStyles } from "../styles/index";
import "../cards/energy-card/energy-card";

/**
 * The Energie-Themenseite (spec section 5): built in, there while the HA
 * energy settings are set up, and filled by the Energie-Card alone. The
 * user can only hide it, in the Einstellungen; the bar of the
 * Bearbeitungsmodus here has nothing to offer but „Fertig“.
 */
@customElement("hd-energy-page")
export class HdEnergyPage extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) public prefs?: EnergyPreferences;
  /** Every Raumansicht, hidden ones included. */
  @property({ attribute: false }) public navigation: NavigationFloor[] = [];
  /** The Themenseiten, in the order of the Navigationsmenü. */
  @property({ attribute: false }) public topicPages: NavigationTopicPage[] = [];
  @property({ attribute: false }) public config?: HubConfig;
  @property({ type: Boolean, reflect: true, attribute: "edit-mode" }) public editMode = false;

  protected render() {
    const localize = setupLocalize(this.hass);
    return renderPageFrame({
      host: this,
      hass: this.hass,
      localize,
      heading: localize("energy.title"),
      page: { type: "energy" },
      navigation: this.navigation,
      topicPages: this.topicPages,
      config: this.config,
      editMode: this.editMode,
      content: html`<hd-energy-card .hass=${this.hass} .prefs=${this.prefs}></hd-energy-card>`,
    });
  }

  static styles = [roundButtonStyles, pageFrameStyles];
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-energy-page": HdEnergyPage;
  }
}
