import { LitElement, html, css, CSSResultGroup } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { roundButtonStyles } from "../../styles/index";
import { setupLocalize } from "../../localize";

@customElement("hd-modal")
export class HdModal extends LitElement {
  @property({ type: String }) title = "";
  @property({ attribute: false }) hass?: { locale?: { language?: string } };

  @state() private dialog: HTMLDialogElement | null = null;

  protected firstUpdated() {
    this.dialog = this.renderRoot.querySelector("dialog");
    this.dialog?.addEventListener("close", () => {
      this.dispatchEvent(new CustomEvent("modal-closed"));
    });
  }

  public showModal() {
    this.dialog?.showModal();
    this.dispatchEvent(new CustomEvent("modal-opened"));
  }

  public hideModal() {
    this.dialog?.close();
  }

  render() {
    const localize = setupLocalize(this.hass);

    return html`
      <dialog>
        <div class="modal__inner">
          ${this.title ? html`<h2 class="modal__title">${this.title}</h2>` : null}
          <div class="modal__content">
            <slot></slot>
          </div>
          <div class="modal__actions">
            <div class="modal__left">
              <button class="round-button" @click=${this.hideModal} aria-label="${localize("layout.close")}">
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
            </div>
            <div class="modal__pagination">
              <slot name="pagination"></slot>
            </div>
            <div class="modal__right">
              <slot name="actions"></slot>
            </div>
          </div>
        </div>
      </dialog>
    `;
  }

  static get styles(): CSSResultGroup {
    return [
      roundButtonStyles,
      css`
        dialog::backdrop {
          background: rgba(0, 0, 0, 0.3);
          backdrop-filter: blur(30px);
        }
        dialog {
          border: none;
          border-radius: 1.5rem;
          padding: 0;
          width: 100%;
          height: 100%;
          margin: 16px;
          background: linear-gradient(90deg, #0a090d 0%, #201f25 100%);
          color: white;
          position: relative;
          /* Only the content scrolls; the title and the buttons stay in place. */
          overflow: hidden;
        }

        @media (min-width: var(--viewport-md)) {
          dialog {
            margin: 20px;
          }
        }

        .modal__inner {
          display: flex;
          height: calc(100% - 64px - 16px);
          flex-direction: column;
          align-items: center;
          padding: 16px;
          padding-bottom: 64px;
        }

        @media (min-width: var(--viewport-md)) {
          .modal__inner {
            height: calc(100% - 84px - 20px);
            margin: 20px;
          }
        }

        .modal__title {
          font-size: 1.5rem;
          width: 100%;
          margin: 0;
          margin-bottom: 20px;
        }
        .modal__content {
          flex: 1;
          min-height: 0;
          overflow-y: auto;
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: flex-start;
        }
        /* The scrolling area can take the focus, to scroll by keyboard; it needs no ring for that. */
        .modal__content:focus {
          outline: none;
        }
        .modal__actions {
          position: absolute;
          display: inline-flex;
          justify-content: space-between;
          bottom: 16px;
          left: 16px;
          right: 16px;
        }

        @media (min-width: var(--viewport-md)) {
          .modal__actions {
            bottom: 20px;
            left: 20px;
            right: 20px;
          }
        }

        .modal__left,
        .modal__right,
        .modal__pagination {
          width: 33%;
          display: flex;
          align-items: center;
        }
        .modal__right {
          justify-content: flex-end;
        }
        .modal__pagination {
          justify-content: center;
        }
        ::slotted([slot="actions"]) {
          display: flex;
          gap: 0.5rem;
        }
      `,
    ];
  }
}
