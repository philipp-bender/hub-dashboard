import { LitElement, css, html, nothing } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import type { HomeAssistant } from "../ha";
import { setupLocalize } from "../localize";
import type { HdModal } from "../shared/modal/modal";
import "../shared/modal/modal";
import "../shared/text-field/text-field";
import "../shared/icon-picker/icon-picker";

/** Icons offered for a free Themenseite; any other `mdi:` icon can be typed in. */
export const TOPIC_ICON_CHOICES = [
  "mdi:view-dashboard-outline",
  "mdi:home-automation",
  "mdi:auto-mode",
  "mdi:robot-outline",
  "mdi:fan",
  "mdi:air-filter",
  "mdi:radiator",
  "mdi:thermostat",
  "mdi:window-shutter",
  "mdi:blinds",
  "mdi:weather-partly-cloudy",
  "mdi:lightbulb-group",
  "mdi:lightning-bolt",
  "mdi:solar-power",
  "mdi:water",
  "mdi:music",
  "mdi:television",
  "mdi:shield-home",
  "mdi:lock",
  "mdi:cctv",
  "mdi:flower",
  "mdi:sprinkler",
  "mdi:garage",
  "mdi:car",
  "mdi:star",
  "mdi:heart",
];

/** What the dialog asks for. */
export interface TopicDialogOptions {
  /** The heading of the dialog. */
  heading: string;
  name: string;
  /** With an icon, the dialog offers to change it; `""` for none yet. */
  icon?: string;
  /** With a value, the dialog offers „Als Startseite“. */
  start?: boolean;
  /** Whether the dialog creates something; it then has no „Löschen“. */
  create: boolean;
  /** Asked before deleting; without one „Löschen“ acts at once. */
  confirmDelete?: string;
}

export interface TopicDialogSave {
  name: string;
  icon?: string;
  start?: boolean;
}

/**
 * The ⚙ dialog of a free Themenseite or of one of its sections, also used to
 * create one (spec section 6): name, and for a page icon and „Als
 * Startseite“, and „Löschen“, which asks once more when something would get
 * lost.
 *
 * Fires `topic-dialog-save` and `topic-dialog-delete`; the one who opened it
 * knows what for.
 */
@customElement("hd-topic-dialog")
export class HdTopicDialog extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;

  @state() private _options?: TopicDialogOptions;
  @state() private _name = "";
  @state() private _icon = "";
  @state() private _start = false;
  /** Set after the first tap on „Löschen“, while the question shows. */
  @state() private _confirming = false;

  @query("hd-modal") private _modal?: HdModal;

  public async open(options: TopicDialogOptions) {
    this._options = options;
    this._name = options.name;
    this._icon = options.icon ?? "";
    this._start = options.start ?? false;
    this._confirming = false;
    await this.updateComplete;
    this._modal?.showModal();
  }

  public close() {
    this._modal?.hideModal();
  }

  private _save() {
    const options = this._options;
    if (!options || !this._name.trim()) return;
    this.dispatchEvent(
      new CustomEvent<TopicDialogSave>("topic-dialog-save", {
        detail: {
          name: this._name.trim(),
          ...(options.icon !== undefined ? { icon: this._icon.trim() } : {}),
          ...(options.start !== undefined ? { start: this._start } : {}),
        },
        bubbles: true,
        composed: true,
      }),
    );
    this.close();
  }

  /** The fields sit in shadow roots, out of the form's reach, so Enter does not submit by itself. */
  private _submitOnEnter(ev: KeyboardEvent) {
    if (ev.key !== "Enter" || (ev.target as Element).closest("button")) return;
    ev.preventDefault();
    this._save();
  }

  private _delete() {
    if (this._options?.confirmDelete && !this._confirming) {
      this._confirming = true;
      return;
    }
    this.dispatchEvent(new CustomEvent("topic-dialog-delete", { bubbles: true, composed: true }));
    this.close();
  }

  protected render() {
    const localize = setupLocalize(this.hass);
    const options = this._options;
    const fieldTexts = {
      optional: localize("edit.optional"),
      moreInfo: localize("edit.more_info"),
      clear: localize("edit.clear"),
    };

    return html`<hd-modal .hass=${this.hass} title=${options?.heading ?? ""}>
      ${options
        ? html`<form
            class="settings"
            @submit=${(ev: Event) => {
              ev.preventDefault();
              this._save();
            }}
            @keydown=${this._submitOnEnter}
          >
            <hd-text-field
              .label=${localize("edit.name")}
              .value=${this._name}
              .translations=${fieldTexts}
              with-clear
              @value-changed=${(ev: CustomEvent<string>) => (this._name = ev.detail)}
            ></hd-text-field>
            ${options.icon !== undefined
              ? html`<hd-icon-picker
                  .label=${localize("edit.icon")}
                  .hint=${localize("topic.icon_hint")}
                  .value=${this._icon}
                  .placeholder=${TOPIC_ICON_CHOICES[0]}
                  .choices=${TOPIC_ICON_CHOICES}
                  .translations=${fieldTexts}
                  @value-changed=${(ev: CustomEvent<string>) => (this._icon = ev.detail)}
                ></hd-icon-picker>`
              : nothing}
            ${options.start !== undefined
              ? html`<button
                  type="button"
                  class="action toggle ${this._start ? "action--selected" : ""}"
                  aria-pressed=${this._start ? "true" : "false"}
                  @click=${() => (this._start = !this._start)}
                >
                  <ha-icon icon=${this._start ? "mdi:home" : "mdi:home-outline"}></ha-icon>
                  ${localize("topic.as_start_page")}
                </button>`
              : nothing}
            ${this._confirming ? html`<p class="question" role="alert">${options.confirmDelete}</p>` : nothing}
          </form>`
        : nothing}
      <div slot="actions">
        ${options && !options.create
          ? html`<button class="action ${this._confirming ? "action--danger" : ""}" @click=${this._delete}>
              ${localize(this._confirming ? "topic.delete_confirm" : "topic.delete")}
            </button>`
          : nothing}
        <button class="action action--primary" ?disabled=${!this._name.trim()} @click=${this._save}>
          ${localize(options?.create ? "topic.create" : "edit.apply")}
        </button>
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

    .action {
      padding: 10px 18px;
      border: 0;
      border-radius: 999px;
      background-color: #363640;
      color: #ffffff;
      font: inherit;
      cursor: pointer;
    }

    .toggle {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      align-self: flex-start;
    }

    .toggle ha-icon {
      --mdc-icon-size: 20px;
    }

    .action--selected,
    .action--primary {
      background-color: #ffd300;
      color: #17161c;
      font-weight: bold;
    }

    .action--selected ha-icon {
      color: #17161c;
    }

    .action--danger {
      background-color: #e5484d;
      font-weight: bold;
    }

    .action:disabled {
      opacity: 0.4;
      cursor: default;
    }

    .question {
      margin: 0;
      font-weight: bold;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-topic-dialog": HdTopicDialog;
  }
  interface HTMLElementEventMap {
    "topic-dialog-save": CustomEvent<TopicDialogSave>;
    "topic-dialog-delete": CustomEvent<undefined>;
  }
}
