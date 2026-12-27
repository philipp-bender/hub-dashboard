import { html, css, nothing, TemplateResult } from "lit";
import { customElement, query, state } from "lit/decorators.js";
import type { HassEntity } from "home-assistant-js-websocket";
import { supportsFeature } from "../../ha";
import { HdBaseCard } from "../base-card/base-card";
import { setupLocalize } from "../../localize";
import type { HdModal } from "../../shared/modal/modal";
import "../../shared/base-action-card/base-action-card";
import "../../shared/base-button-card/base-button-card";
import "../../shared/modal/modal";

/** LockEntityFeature.OPEN: the lock can open the door, as a door opener. */
export const LOCK_SUPPORT_OPEN = 1;

/** Lock states the card has its own words for; any other state is worded by HA. */
const LOCK_STATES = ["locked", "unlocked", "jammed", "locking", "unlocking", "open", "opening"];

/** States in which the lock is not locked: the card lights up, as the Schloss chip counts them. */
const UNLOCKED_STATES = ["unlocked", "unlocking", "open", "opening", "jammed"];

/** An action that needs a second tap to confirm. */
type ConfirmedAction = "unlock" | "open";

/**
 * Card of a lock (spec section 8). A tap locks it at once. Unlocking, and
 * opening the door if the lock can, need a confirmation in the modal: a tap
 * on a locked lock and the chevron open it.
 */
@customElement("hd-lock-card")
export class HdLockCard extends HdBaseCard {
  @query("hd-modal") private _modal?: HdModal;

  /** The action the modal asks to confirm, if any. */
  @state() private _confirm?: ConfirmedAction;

  private get lockState(): string | undefined {
    return this.entity?.state;
  }

  private get isLocked(): boolean {
    return this.lockState === "locked" || this.lockState === "locking";
  }

  private get supportsOpen(): boolean {
    return !!this.entity && supportsFeature(this.entity as HassEntity, LOCK_SUPPORT_OPEN);
  }

  private callLock(service: "lock" | ConfirmedAction): void {
    this.hass.callService("lock", service, { entity_id: this.config.entity });
  }

  private handleClick(): void {
    if (this.isLocked) {
      this.openModal();
    } else {
      this.callLock("lock");
    }
  }

  private openModal(): void {
    this._confirm = undefined;
    this._modal?.showModal();
  }

  private confirm(): void {
    if (!this._confirm) return;
    this.callLock(this._confirm);
    this._confirm = undefined;
    this._modal?.hideModal();
  }

  private lockFromModal(): void {
    this.callLock("lock");
    this._modal?.hideModal();
  }

  private get statusText(): string {
    const state = this.lockState;
    if (this.unavailable || !state || !LOCK_STATES.includes(state)) return this.stateText;
    return setupLocalize(this.hass)(`card.lock.state.${state}`);
  }

  private renderModalContent(name: string): TemplateResult {
    const localize = setupLocalize(this.hass);
    if (this._confirm) {
      return html`
        <div class="lock-modal">
          <ha-icon class="lock-modal__icon" .icon=${this.icon}></ha-icon>
          <p class="lock-modal__question">${localize(`card.lock.confirm_${this._confirm}`, { name })}</p>
          <div class="lock-modal__buttons">
            <hd-base-button-card
              wide
              icon="mdi:close"
              label=${localize("card.lock.cancel")}
              @click=${() => (this._confirm = undefined)}
            ></hd-base-button-card>
            <hd-base-button-card
              wide
              class="lock-modal__confirm"
              icon=${this._confirm === "open" ? "mdi:door-open" : "mdi:lock-open-variant"}
              label=${localize(`card.lock.${this._confirm}`)}
              @click=${this.confirm}
            ></hd-base-button-card>
          </div>
        </div>
      `;
    }

    const unlocked = this.lockState === "unlocked" || this.lockState === "open";
    return html`
      <div class="lock-modal">
        <ha-icon class="lock-modal__icon" .icon=${this.icon}></ha-icon>
        <p class="lock-modal__status">${this.statusText}</p>
        <div class="lock-modal__buttons">
          ${this.isLocked
            ? nothing
            : html`<hd-base-button-card
                wide
                icon="mdi:lock"
                label=${localize("card.lock.lock")}
                @click=${this.lockFromModal}
              ></hd-base-button-card>`}
          ${unlocked
            ? nothing
            : html`<hd-base-button-card
                wide
                icon="mdi:lock-open-variant"
                label=${localize("card.lock.unlock")}
                @click=${() => (this._confirm = "unlock")}
              ></hd-base-button-card>`}
          ${this.supportsOpen
            ? html`<hd-base-button-card
                wide
                icon="mdi:door-open"
                label=${localize("card.lock.open")}
                @click=${() => (this._confirm = "open")}
              ></hd-base-button-card>`
            : nothing}
        </div>
      </div>
    `;
  }

  protected render(): TemplateResult {
    if (!this.hass || !this.config) {
      return html``;
    }

    const localize = setupLocalize(this.hass);
    const name = this.displayName;
    const state = this.lockState ?? "";

    return html`
      <hd-base-action-card
        class="lock-card ${state === "jammed" ? "lock-card--jammed" : ""}"
        @click=${this.handleClick}
        @chevron-click=${this.openModal}
        .active=${UNLOCKED_STATES.includes(state)}
        .unavailable=${this.unavailable}
        .icon=${this.icon}
        .label=${name}
        .subline=${this.statusText}
        .chevron=${true}
        .chevronLabel=${localize("edit.more_info")}
      >
      </hd-base-action-card>

      <hd-modal .title=${name} .hass=${this.hass} @modal-closed=${() => (this._confirm = undefined)}>
        ${this.renderModalContent(name)}
      </hd-modal>
    `;
  }

  static styles = css`
    .lock-card {
      --base-action-card-active-background: #ffd300;
      --base-action-card-active-color: #17161c;
    }
    .lock-card--jammed {
      --base-action-card-active-background: #e45e65;
      --base-action-card-active-color: #17161c;
    }

    .lock-modal {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
      width: 100%;
      max-width: 360px;
      text-align: center;
    }
    .lock-modal__icon {
      --mdc-icon-size: 64px;
      width: 64px;
      height: 64px;
    }
    .lock-modal__status,
    .lock-modal__question {
      margin: 0;
      font-size: 1.25rem;
    }
    .lock-modal__buttons {
      display: flex;
      flex-direction: column;
      gap: 12px;
      width: 100%;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-lock-card": HdLockCard;
  }
}
