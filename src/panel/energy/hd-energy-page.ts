import { LitElement, html, PropertyValues } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import { consumeAllEntityStates } from "@home-assistant/frontend-sdk/lit";
import type { EntityStates } from "@home-assistant/frontend-sdk";
import type { HomeAssistant } from "../ha";
import { setupLocalize } from "../localize";
import { shownNavigation, type NavigationFloor, type NavigationTopicPage } from "../navigation/derive-navigation";
import type { Registries } from "../room-view/derive-room-view";
import { hasCustomChipOrder, resetChipOrder, type HubConfig } from "../config/hub-config";
import { fireConfigUpdate } from "../config/events";
import type { EnergyPreferences } from "./energy";
import type { HdModal } from "../shared/modal/modal";
import { hiddenChipEntries, pageFrameStyles, renderHiddenList, renderPageFrame } from "../page/page-frame";
import { roundButtonStyles } from "../styles/index";
import "../cards/energy-card/energy-card";
import "../shared/modal/modal";

/**
 * The Energie-Themenseite (spec section 5): built in, there while the HA
 * energy settings are set up, and filled by the Energie-Card alone. The
 * user can only hide it, in the Bearbeitungsmodus of the Navigationsmenü;
 * the bar of the Bearbeitungsmodus here only has the Status-Chips to show.
 */
@customElement("hd-energy-page")
export class HdEnergyPage extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) public prefs?: EnergyPreferences;
  /** Every Raumansicht, hidden ones included. */
  @property({ attribute: false }) public navigation: NavigationFloor[] = [];
  /** The Themenseiten, in the order of the navigation. */
  @property({ attribute: false }) public topicPages: NavigationTopicPage[] = [];
  @property({ attribute: false }) public config?: HubConfig;
  @property({ type: Boolean, reflect: true, attribute: "edit-mode" }) public editMode = false;

  @query("#hiddenModal") private _hiddenModal?: HdModal;

  /** Only for the hidden Status-Chips, which the page reads when it renders. */
  @consumeAllEntityStates({ shouldUpdate: (_states, change) => change.replace })
  private _states?: EntityStates | null;

  private _shownNavigation: NavigationFloor[] = [];

  protected willUpdate(changed: PropertyValues<this>) {
    super.willUpdate(changed);
    if (changed.has("navigation")) this._shownNavigation = shownNavigation(this.navigation);
  }

  protected updated(changed: PropertyValues<this>) {
    super.updated(changed);
    if (changed.has("editMode") && !this.editMode) this._hiddenModal?.hideModal();
  }

  private get registries(): Registries | undefined {
    if (!this.hass || !this._states) return undefined;
    return { areas: this.hass.areas, devices: this.hass.devices, entities: this.hass.entities, states: this._states };
  }

  protected render() {
    const localize = setupLocalize(this.hass);
    const hidden = hiddenChipEntries(this.registries, this.config, localize, (update) => {
      if (hidden.length === 1) this._hiddenModal?.hideModal();
      fireConfigUpdate(this, update);
    });
    return html`
      ${renderPageFrame({
        host: this,
        hass: this.hass,
        localize,
        heading: localize("energy.title"),
        page: { type: "energy" },
        navigation: this.navigation,
        shownNavigation: this._shownNavigation,
        topicPages: this.topicPages,
        config: this.config,
        editMode: this.editMode,
        content: html`<hd-energy-card .hass=${this.hass} .prefs=${this.prefs}></hd-energy-card>`,
        hiddenCount: hidden.length,
        onShowHidden: () => this._hiddenModal?.showModal(),
        // The page has no order of its own to go back to, only the Status-Chips have.
        canResetOrder: hasCustomChipOrder(this.config),
        onResetOrder: () => fireConfigUpdate(this, resetChipOrder()),
      })}
      <hd-modal id="hiddenModal" .hass=${this.hass} title=${localize("edit.hidden_title")}>
        ${renderHiddenList(hidden, localize)}
      </hd-modal>
    `;
  }

  static styles = [roundButtonStyles, pageFrameStyles];
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-energy-page": HdEnergyPage;
  }
}
