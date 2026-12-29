import { LitElement, html, css } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";

/**
 * The card every card builds on (spec section 8): icon, name, status line,
 * active in yellow. It adapts to its size: at 2×1 the icon goes beside the
 * labels, at 1×1 only the icon shows.
 *
 * Content in the `extra` slot enriches a larger card, such as the forecast
 * of the Wetter-Card: beside the labels in a wide, low card, below them
 * otherwise.
 */
@customElement("hd-base-action-card")
export class HdBaseActionCard extends LitElement {
  @property({ type: String }) label = "";
  @property({ type: String }) subline = "";
  @property({ type: String }) text = "";
  @property({ type: Boolean }) active = false;
  /** Greys the card out and ignores taps. */
  @property({ type: Boolean }) unavailable = false;
  @property({ type: String }) icon = "emoji_objects";
  @property({ type: Boolean }) chevron = false;
  /**
   * The chevron gets a tap area of its own: a tap there fires `chevron-click`
   * instead of `click`, so the card can open its modal apart from its main action.
   */
  @property({ type: String }) chevronLabel = "";
  /** An image that fills the card behind its content, such as the cover of what a media player plays. */
  @property({ type: String }) image = "";
  @property({ type: Boolean }) locked = false;
  @property({ type: Boolean }) editMode = false;

  /** Whether something is in the `extra` slot. */
  @state() private _hasExtra = false;

  @query(".base-action-card") baseActionCardRef?: HTMLDivElement;
  @query(".base-action-card__actions") actionRef?: HTMLDivElement;
  @query(".base-action-card__headline") labelRef?: HTMLHeadingElement;

  private handleChevronClick(event: Event) {
    event.stopPropagation();
    this.dispatchEvent(new CustomEvent("chevron-click"));
  }

  private handleClick(event: Event) {
    if (this.actionRef && this.actionRef.contains(event.target as Node)) {
      return;
    }
    if (!this.baseActionCardRef || !this.labelRef) {
      return;
    }

    this.dispatchEvent(new CustomEvent("click", { detail: event }));
  }

  render() {
    return html`
      <div
        class="base-action-card
          ${this.active && !this.editMode ? "base-action-card--active" : ""}
          ${this.chevron ? "base-action-card--chevron" : ""}
          ${this.editMode ? "base-action-card--edit-mode" : ""}
          ${this.unavailable && !this.editMode ? "base-action-card--unavailable" : ""}
          ${this.image && !this.editMode ? "base-action-card--image" : ""}
          ${this._hasExtra ? "base-action-card--extra" : ""}"
        title=${this.label}
        @click=${this.handleClick}
      >
        ${this.image && !this.editMode
          ? html`<img class="base-action-card__image" src=${this.image} alt="" draggable="false" />`
          : null}
        ${this.locked ? html`<div class="base-action-card__locked"><ha-icon icon="mdi:lock"></ha-icon></div>` : null}

        <div class="base-action-card__inner">
          <div class="base-action-card__content">
            <slot name="overlay"></slot>
            <slot name="icon">
              ${this.icon ? html`<ha-icon class="base-action-card__icon" .icon=${this.icon}></ha-icon>` : null}
            </slot>
            <div class="base-action-card__labels">
              <h3 class="base-action-card__headline">${this.label}</h3>
              <span class="base-action-card__subline">${this.subline}</span>
              ${this.text ? html`<span class="base-action-card__text text-size-sm">${this.text}</span>` : null}
            </div>
            <slot name="media"></slot>
            ${!this.editMode
              ? html`
                  <div class="base-action-card__actions">
                    <slot name="action"></slot>
                  </div>
                `
              : null}
          </div>
          <div class="base-action-card__extra">
            <slot
              name="extra"
              @slotchange=${(ev: Event) =>
                (this._hasExtra = (ev.target as HTMLSlotElement).assignedElements().length > 0)}
            ></slot>
          </div>
          ${this.chevron || this.editMode
            ? html`
                <svg class="base-action-card__chevron" viewBox="0 0 9 9" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M8,0 C8.55228475,0 9,0.44771525 9,1 L9,8 C9,8.55228475 8.55228475,9 8,9 L1,9 C0.44771525,9 0,8.55228475 0,8 C0,7.44771525 0.44771525,7 1,7 L7,7 L7,1 C7,0.487164161 7.38604019,0.0644928393 7.88337887,0.00672773133 L8,0 Z"
                    fill="currentColor"
                    fill-rule="nonzero"
                  ></path>
                </svg>
              `
            : null}
          ${this.chevron && this.chevronLabel && !this.editMode
            ? html`<button
                class="base-action-card__chevron-button"
                title=${this.chevronLabel}
                aria-label=${this.chevronLabel}
                @click=${this.handleChevronClick}
              ></button>`
            : null}
        </div>
      </div>
    `;
  }

  static styles = css`
    .base-action-card {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background-color: var(--base-action-card-background, #363640);
      color: var(--base-action-card-color, #fff);
      border-radius: 24px;
      display: flex;
      flex-direction: column;
      container-type: size;
    }

    .base-action-card.base-action-card--active {
      background-color: var(--base-action-card-active-background, #ffd300);
      color: var(--base-action-card-active-color, #17161c);
    }

    .base-action-card--active .base-action-card__subline,
    .base-action-card--active .base-action-card__text {
      color: var(--base-action-card-active-color, #23232a);
    }
    /* With an image the card keeps light text on a dark veil; active shows as a ring. */
    .base-action-card__image {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      pointer-events: none;
    }
    /* Comes after the image, so it lies over it. */
    .base-action-card--image::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background: linear-gradient(0deg, rgba(23, 22, 28, 0.85) 0%, rgba(23, 22, 28, 0.45) 100%);
      pointer-events: none;
    }
    .base-action-card--image.base-action-card--active {
      color: var(--base-action-card-color, #fff);
    }
    .base-action-card--image.base-action-card--active::after {
      box-shadow: inset 0 0 0 3px var(--base-action-card-active-background, #ffd300);
    }
    .base-action-card--image.base-action-card--active .base-action-card__subline,
    .base-action-card--image.base-action-card--active .base-action-card__text {
      color: inherit;
    }
    .base-action-card--image .base-action-card__text {
      color: rgba(255, 255, 255, 0.7);
    }

    .base-action-card--unavailable {
      opacity: 0.4;
      pointer-events: none;
    }
    .base-action-card--chevron {
      border-radius: 24px 24px 0 24px;
    }
    .base-action-card--edit-mode .base-action-card__headline,
    .base-action-card--edit-mode .base-action-card__icon,
    .base-action-card--edit-mode .base-action-card__text,
    .base-action-card--edit-mode .base-action-card__subline {
      color: #444;
    }
    .base-action-card--edit-mode .base-action-card__actions {
      display: none;
    }
    .base-action-card__inner {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      height: 100%;
      padding: 12px;
      z-index: 1;
    }
    .base-action-card__content {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 0;
      z-index: 1;
    }
    .base-action-card__labels {
      z-index: 3;
      /* A card with something around its labels, such as the ring of the Klima-Card, keeps them narrower. */
      max-width: var(--base-action-card-labels-max-width, none);
    }
    .base-action-card__icon {
      width: 48px;
      height: 48px;
      font-size: 2rem;
      line-height: 1;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .base-action-card__headline {
      font-size: 1rem;
      line-height: 1rem;
      margin-top: 0;
      word-break: break-all;
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      line-clamp: 2;
      -webkit-box-orient: vertical;
      margin-block-start: 0;
      margin-block-end: 0;
    }
    .base-action-card__subline {
      font-size: 0.875rem;
      opacity: 0.7;
    }
    .base-action-card__text {
      color: #888;
      font-size: 0.875rem;
      display: block;
    }
    .base-action-card__actions {
      margin-top: 8px;
      display: block;
    }
    .base-action-card__locked {
      position: absolute;
      top: 20px;
      left: 20px;
    }
    .base-action-card__chevron {
      position: absolute;
      right: 8px;
      bottom: 8px;
      left: auto;
      width: 9px;
      height: 9px;
    }

    .base-action-card__chevron-button {
      position: absolute;
      right: 0;
      bottom: 0;
      width: 48px;
      height: 48px;
      padding: 0;
      border: 0;
      background: none;
      cursor: pointer;
      z-index: 4;
    }

    .base-action-card__extra {
      display: none;
    }

    /* With extra content the labels go to the top and the extra content fills the rest. */
    .base-action-card--extra .base-action-card__inner {
      justify-content: flex-start;
      align-items: stretch;
      gap: 12px;
    }

    .base-action-card--extra .base-action-card__extra {
      display: block;
      flex: 1;
      min-width: 0;
      min-height: 0;
      overflow-y: auto;
      scrollbar-width: none;
    }

    /* A wide, low card (4×2) has the extra content beside the labels. */
    @container (min-width: 280px) and (max-height: 200px) {
      .base-action-card--extra .base-action-card__inner {
        flex-direction: row;
        align-items: center;
      }
      .base-action-card--extra .base-action-card__content {
        flex: none;
        width: 35%;
      }
    }

    /* A large card (4×4) has the icon beside the labels, as at 2×1, so the extra content gets the height. */
    @container (min-width: 280px) and (min-height: 280px) {
      .base-action-card--extra .base-action-card__content {
        flex-direction: row;
        gap: 12px;
        text-align: left;
      }
      .base-action-card--extra .base-action-card__icon {
        flex: none;
      }
    }

    /* Low cards (2×1): icon beside the labels. */
    @container (max-height: 120px) {
      .base-action-card__inner {
        align-items: flex-start;
        padding: 8px 12px;
      }
      .base-action-card__content {
        flex-direction: row;
        gap: 8px;
        text-align: left;
      }
      .base-action-card__icon {
        flex: none;
        width: 32px;
        height: 32px;
        --mdc-icon-size: 28px;
      }
      .base-action-card__headline {
        -webkit-line-clamp: 1;
        line-clamp: 1;
      }
      .base-action-card__actions {
        display: none;
      }
    }

    /* Small cards (1×1): the icon only; the name stays in the title. */
    @container (max-width: 120px) and (max-height: 120px) {
      .base-action-card__inner {
        align-items: center;
        padding: 0;
      }
      .base-action-card__labels {
        display: none;
      }
    }
  `;
}
