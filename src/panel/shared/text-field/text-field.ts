import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { ifDefined } from "lit/directives/if-defined.js";
import { ScopedElementsMixin } from "@home-assistant/components/scoped";
import { hacInput, type HacInputTranslations } from "@home-assistant/components/input/scoped";

/**
 * Wraps `hac-input` from the panel's own scoped registry (ADR 0003), in the
 * colours of the hub. Like `hd-spinner`, its shadow root holds no `hd-*` or
 * `ha-*` elements, since those are not in the scoped registry.
 *
 * Fires `value-changed` with the new value on every keystroke.
 */
@customElement("hd-text-field")
export class HdTextField extends ScopedElementsMixin(LitElement, [hacInput]) {
  @property({ type: String }) public label = "";
  @property({ type: String }) public value = "";
  @property({ type: String }) public placeholder?: string;
  @property({ type: String }) public hint?: string;
  @property({ type: Boolean, attribute: "with-clear" }) public withClear = false;
  @property({ attribute: false }) public translations?: Partial<HacInputTranslations>;

  private _input(ev: Event) {
    ev.stopPropagation();
    this.value = (ev.target as HTMLInputElement).value;
    this.dispatchEvent(new CustomEvent("value-changed", { detail: this.value, bubbles: true, composed: true }));
  }

  protected render() {
    return html`<hac-input
      .label=${this.label}
      .value=${this.value}
      placeholder=${ifDefined(this.placeholder)}
      hint=${ifDefined(this.hint)}
      ?with-clear=${this.withClear}
      hide-optional
      .translations=${this.translations}
      @input=${this._input}
    ></hac-input>`;
  }

  static styles = css`
    :host {
      display: block;
      --hac-field-background: #17161c;
      --hac-field-border-color: #4a4a57;
      --hac-field-focus-color: #ffd300;
      /* The hub is always dark, whatever HA theme is active. */
      --primary-text-color: #ffffff;
      --secondary-text-color: rgba(255, 255, 255, 0.7);
    }

    hac-input {
      width: 100%;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-text-field": HdTextField;
  }
  interface HTMLElementEventMap {
    "value-changed": CustomEvent<string>;
  }
}
