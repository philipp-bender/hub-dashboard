import { LitElement, css, html, nothing } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import type { HomeAssistant } from "../ha";
import { CARD_SIZES, DEFAULT_CARD_SIZE, type CardSize, type Placement } from "../config/hub-config";
import { setupLocalize } from "../localize";
import type { HdModal } from "../shared/modal/modal";
import "../shared/modal/modal";
import "../shared/text-field/text-field";

/** MDI icons offered for a card; any other `mdi:` icon can be typed in. */
export const ICON_CHOICES = [
  "mdi:lightbulb",
  "mdi:lightbulb-outline",
  "mdi:lightbulb-group",
  "mdi:lightbulb-spot",
  "mdi:spotlight",
  "mdi:spotlight-beam",
  "mdi:ceiling-light",
  "mdi:ceiling-light-multiple",
  "mdi:floor-lamp",
  "mdi:desk-lamp",
  "mdi:lamp",
  "mdi:wall-sconce",
  "mdi:led-strip-variant",
  "mdi:string-lights",
  "mdi:pine-tree",
  "mdi:outdoor-lamp",
  "mdi:coach-lamp",
  "mdi:light-recessed",
  "mdi:power-socket-de",
  "mdi:power-plug",
  "mdi:toggle-switch",
  "mdi:fan",
  "mdi:television",
  "mdi:speaker",
  "mdi:coffee-maker",
  "mdi:washing-machine",
  "mdi:dishwasher",
  "mdi:radiator",
  "mdi:air-humidifier",
  "mdi:window-shutter",
  "mdi:window-shutter-open",
  "mdi:blinds",
  "mdi:blinds-horizontal",
  "mdi:roller-shade",
  "mdi:curtains",
  "mdi:awning-outline",
  "mdi:sofa",
  "mdi:bed",
  "mdi:silverware-fork-knife",
  "mdi:shower",
  "mdi:desk",
  "mdi:teddy-bear",
  "mdi:home",
  "mdi:garage",
  "mdi:flower",
  "mdi:star",
  "mdi:heart",
  "mdi:motion-sensor",
];

/** What the dialog edits: one card in one Raumansicht. */
export interface CardSettingsTarget {
  entity: string;
  placement: Placement;
  /** Name and icon of the automatic card, shown as placeholders. */
  defaultName: string;
  defaultIcon: string;
}

export interface CardSettingsSave {
  entity: string;
  placement: Placement;
}

/**
 * The ⚙ dialog of a card in the Bearbeitungsmodus: name, icon and size for
 * this placement only, and a reset to the automatic card.
 *
 * Fires `card-settings-save` with the edited placement and
 * `card-settings-reset` with the entity id.
 */
@customElement("hd-card-settings")
export class HdCardSettings extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;

  @state() private _target?: CardSettingsTarget;
  @state() private _name = "";
  @state() private _icon = "";
  @state() private _size: CardSize = DEFAULT_CARD_SIZE;

  @query("hd-modal") private _modal?: HdModal;

  public async open(target: CardSettingsTarget) {
    this._target = target;
    this._name = target.placement.name ?? "";
    this._icon = target.placement.icon ?? "";
    this._size = target.placement.size ?? DEFAULT_CARD_SIZE;
    await this.updateComplete;
    this._modal?.showModal();
  }

  public close() {
    this._modal?.hideModal();
  }

  private _save() {
    if (!this._target) return;
    this.dispatchEvent(
      new CustomEvent<CardSettingsSave>("card-settings-save", {
        detail: { entity: this._target.entity, placement: { size: this._size, name: this._name, icon: this._icon } },
        bubbles: true,
        composed: true,
      }),
    );
    this.close();
  }

  private _reset() {
    if (!this._target) return;
    this.dispatchEvent(
      new CustomEvent<string>("card-settings-reset", { detail: this._target.entity, bubbles: true, composed: true }),
    );
    this.close();
  }

  /** The offered icons, narrowed to those matching what was typed, unless it is a full icon already. */
  private get _iconChoices(): string[] {
    const query = this._icon.trim().toLowerCase().replace(/^mdi:/, "");
    if (!query || ICON_CHOICES.includes(this._icon.trim())) return ICON_CHOICES;
    return ICON_CHOICES.filter((icon) => icon.slice(4).includes(query));
  }

  private get _hasPlacement(): boolean {
    const placement = this._target?.placement;
    return !!(placement?.name || placement?.icon || (placement?.size && placement.size !== DEFAULT_CARD_SIZE));
  }

  protected render() {
    const localize = setupLocalize(this.hass);
    const target = this._target;
    const shownIcon = this._icon.trim() || target?.defaultIcon || "";
    const fieldTexts = {
      optional: localize("edit.optional"),
      moreInfo: localize("edit.more_info"),
      clear: localize("edit.clear"),
    };

    return html`<hd-modal .hass=${this.hass} title=${localize("edit.card_settings")}>
      ${target
        ? html`<form
            class="settings"
            @submit=${(ev: Event) => {
              ev.preventDefault();
              this._save();
            }}
          >
            <p class="settings__scope">${localize("edit.card_settings_scope")}</p>

            <hd-text-field
              .label=${localize("edit.name")}
              .value=${this._name}
              .placeholder=${target.defaultName}
              .translations=${fieldTexts}
              with-clear
              @value-changed=${(ev: CustomEvent<string>) => (this._name = ev.detail)}
            ></hd-text-field>

            <div class="settings__icon-row">
              <ha-icon class="settings__preview" .icon=${shownIcon}></ha-icon>
              <hd-text-field
                .label=${localize("edit.icon")}
                .value=${this._icon}
                .placeholder=${target.defaultIcon}
                .hint=${localize("edit.icon_hint")}
                .translations=${fieldTexts}
                with-clear
                @value-changed=${(ev: CustomEvent<string>) => (this._icon = ev.detail)}
              ></hd-text-field>
            </div>
            <div class="settings__icons" role="listbox" aria-label=${localize("edit.icon")}>
              ${repeat(
                this._iconChoices,
                (icon) => icon,
                (icon) =>
                  html`<button
                    type="button"
                    role="option"
                    class="choice ${this._icon.trim() === icon ? "choice--selected" : ""}"
                    title=${icon}
                    aria-label=${icon}
                    aria-selected=${this._icon.trim() === icon ? "true" : "false"}
                    @click=${() => (this._icon = icon)}
                  >
                    <ha-icon .icon=${icon}></ha-icon>
                  </button>`,
              )}
            </div>

            <fieldset class="settings__sizes">
              <legend>${localize("edit.size")}</legend>
              ${CARD_SIZES.map(
                (size) =>
                  html`<button
                    type="button"
                    class="size ${this._size === size ? "size--selected" : ""}"
                    aria-pressed=${this._size === size ? "true" : "false"}
                    @click=${() => (this._size = size)}
                  >
                    ${size.replace("x", "×")}
                  </button>`,
              )}
            </fieldset>
          </form>`
        : nothing}
      <div slot="actions">
        <button class="action" ?disabled=${!this._hasPlacement} @click=${this._reset}>
          ${localize("edit.reset_card")}
        </button>
        <button class="action action--primary" @click=${this._save}>${localize("edit.apply")}</button>
      </div>
    </hd-modal>`;
  }

  static styles = css`
    .settings {
      width: 100%;
      max-width: 520px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .settings__scope {
      margin: 0;
      opacity: 0.7;
    }

    .settings__icon-row {
      display: flex;
      align-items: flex-start;
      gap: 12px;
    }

    .settings__icon-row hd-text-field {
      flex: 1;
    }

    .settings__preview {
      flex: none;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 56px;
      height: 56px;
      margin-top: 24px;
      border-radius: 999px;
      background-color: #363640;
      --mdc-icon-size: 28px;
    }

    .settings__icons {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      max-height: 200px;
      overflow-y: auto;
    }

    .choice {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      padding: 0;
      border: 2px solid transparent;
      border-radius: 14px;
      background-color: #363640;
      color: #ffffff;
      cursor: pointer;
    }

    .choice--selected {
      border-color: #ffd300;
    }

    .settings__sizes {
      display: flex;
      gap: 8px;
      margin: 0;
      padding: 0;
      border: 0;
    }

    .settings__sizes legend {
      margin-bottom: 8px;
      padding: 0;
      font-size: 0.875rem;
    }

    .size,
    .action {
      padding: 10px 18px;
      border: 0;
      border-radius: 999px;
      background-color: #363640;
      color: #ffffff;
      font: inherit;
      cursor: pointer;
    }

    .size--selected,
    .action--primary {
      background-color: #ffd300;
      color: #17161c;
      font-weight: bold;
    }

    .action:disabled {
      opacity: 0.4;
      cursor: default;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-card-settings": HdCardSettings;
  }
  interface HTMLElementEventMap {
    "card-settings-save": CustomEvent<CardSettingsSave>;
    "card-settings-reset": CustomEvent<string>;
  }
}
