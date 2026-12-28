import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import type { HacInputTranslations } from "@home-assistant/components/input/scoped";
import "../text-field/text-field";

/**
 * An MDI icon: a text field with a preview, and below it the offered icons,
 * narrowed to those matching what was typed. Any other `mdi:` icon can be
 * typed in.
 *
 * Fires `value-changed` with the new value.
 */
@customElement("hd-icon-picker")
export class HdIconPicker extends LitElement {
  @property() public label = "";
  @property() public hint?: string;
  @property() public value = "";
  /** Shown in the field and the preview while it is empty. */
  @property() public placeholder = "";
  @property({ attribute: false }) public choices: readonly string[] = [];
  @property({ attribute: false }) public translations?: Partial<HacInputTranslations>;

  /** The offered icons, narrowed to those matching what was typed, unless it is a full icon already. */
  private get _choices(): readonly string[] {
    const query = this.value.trim().toLowerCase().replace(/^mdi:/, "");
    if (!query || this.choices.includes(this.value.trim())) return this.choices;
    return this.choices.filter((icon) => icon.slice(4).includes(query));
  }

  private _set(value: string) {
    this.value = value;
    this.dispatchEvent(new CustomEvent("value-changed", { detail: value, bubbles: true, composed: true }));
  }

  protected render() {
    const selected = this.value.trim();
    return html`<div class="row">
        <ha-icon class="preview" .icon=${selected || this.placeholder}></ha-icon>
        <hd-text-field
          .label=${this.label}
          .value=${this.value}
          .placeholder=${this.placeholder}
          .hint=${this.hint}
          .translations=${this.translations}
          with-clear
          @value-changed=${(ev: CustomEvent<string>) => {
            ev.stopPropagation();
            this._set(ev.detail);
          }}
        ></hd-text-field>
      </div>
      <div class="choices" role="listbox" aria-label=${this.label}>
        ${repeat(
          this._choices,
          (icon) => icon,
          (icon) =>
            html`<button
              type="button"
              role="option"
              class="choice ${selected === icon ? "choice--selected" : ""}"
              title=${icon}
              aria-label=${icon}
              aria-selected=${selected === icon ? "true" : "false"}
              @click=${() => this._set(icon)}
            >
              <ha-icon .icon=${icon}></ha-icon>
            </button>`,
        )}
      </div>`;
  }

  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .row {
      display: flex;
      align-items: flex-start;
      gap: 12px;
    }

    .row hd-text-field {
      flex: 1;
    }

    .preview {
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

    .choices {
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
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-icon-picker": HdIconPicker;
  }
}
