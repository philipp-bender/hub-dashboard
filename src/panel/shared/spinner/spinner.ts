import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { ScopedElementsMixin } from "@home-assistant/components/scoped";
import { hacSpinner } from "@home-assistant/components/spinner/scoped";

/**
 * Wraps `hac-spinner` from the panel's own scoped registry (ADR 0003).
 *
 * A scoped registry applies to everything in the element's shadow root, so
 * `hac-*` elements are wrapped one by one in elements like this one, whose
 * shadow root holds no `hd-*` elements.
 */
@customElement("hd-spinner")
export class HdSpinner extends ScopedElementsMixin(LitElement, [hacSpinner]) {
  @property({ type: String }) public size: "tiny" | "small" | "medium" | "large" = "medium";

  protected render() {
    return html`<hac-spinner .size=${this.size}></hac-spinner>`;
  }

  static styles = css`
    :host {
      display: inline-flex;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-spinner": HdSpinner;
  }
}
