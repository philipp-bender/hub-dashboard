import { LitElement, html, css, CSSResultGroup } from "lit";
import { customElement, property, state, query } from "lit/decorators.js";
import { roundButtonStyles, viewportStyles } from "../styles/index";
import { HdModal } from "../shared/modal/modal";
import { setupLocalize } from "../localize";
import { NAVIGATE_EVENT } from "../navigation/navigate";
import "../shared/modal/modal";

/**
 * The hub layout: sidebar with the menu button and the quick navigation,
 * header, horizontally scrolling sections and a footer for status chips.
 *
 * Content comes in through slots:
 * - `quick-navigation`: buttons below the menu button
 * - `header`: shown next to the heading
 * - `header-end`: at the far right of the header, such as ⚙ for the Einstellungen
 * - default slot: the sections
 * - `chips`: the status chips in the footer
 * - `navigation`: the content of the navigation menu
 * - `sidebar-bottom`: buttons at the bottom of the sidebar, such as the one for the Bearbeitungsmodus
 * - `edit-bar`: the bar of the Bearbeitungsmodus, floating at the top
 *
 * The navigation menu closes when anything inside the layout navigates.
 */
@customElement("hd-layout")
export class HdLayout extends LitElement {
  @property({ attribute: false }) public hass?: { locale?: { language?: string } };
  @property({ type: String }) public heading = "";

  @state() private leftShadow = false;
  @state() private rightShadow = false;

  @query("#navigationModal") private _modal!: HdModal;
  @query(".scroll") private scrollContainer!: HTMLDivElement;
  @query(".hd-layout") private layoutEl!: HTMLDivElement;

  private _resizeObserver?: ResizeObserver;

  constructor() {
    super();
    this.addEventListener(NAVIGATE_EVENT, () => this._modal?.hideModal());
  }

  protected firstUpdated() {
    this.scrollContainer.addEventListener("scroll", () => this.handleScroll());
    this._resizeObserver = new ResizeObserver(() => this.handleResize());
    this._resizeObserver.observe(this);
    this.handleResize();
  }

  public disconnectedCallback() {
    super.disconnectedCallback();
    this._resizeObserver?.disconnect();
  }

  public openNavigation() {
    this._modal?.showModal?.();
  }

  private handleResize(): void {
    // The scroll shadows are fixed, so they need the offset of Home Assistant's sidebar.
    const sidebarWidth = this.layoutEl?.getBoundingClientRect()?.x ?? 0;
    this.scrollContainer?.style.setProperty("--sidebar-width", `${sidebarWidth}px`);
    this.handleScroll();
  }

  private handleScroll(): void {
    const el = this.scrollContainer;
    if (!el) return;

    const scrollLeft = el.scrollLeft;
    const maxScrollLeft = el.scrollWidth - el.clientWidth;

    this.leftShadow = scrollLeft > 0;
    this.rightShadow = scrollLeft < maxScrollLeft;
  }

  protected render() {
    const localize = setupLocalize(this.hass);

    return html`
      <div class="hd-layout">
        <aside class="sidebar">
          <nav class="nav nav--main">
            <button class="round-button" @click="${this.openNavigation}" aria-label="${localize("layout.menu")}">
              <ha-icon icon="mdi:menu"></ha-icon>
            </button>

            <div class="quick-navigation"><slot name="quick-navigation"></slot></div>
          </nav>
          <nav class="nav">
            <slot name="sidebar-bottom"></slot>
          </nav>
        </aside>

        <div class="body">
          <div class="edit-bar"><slot name="edit-bar"></slot></div>
          <header>
            <div>${this.heading || localize("layout.default_title")}</div>
            <div class="header-end">
              <slot name="header"></slot>
              <slot name="header-end"></slot>
            </div>
          </header>

          <main>
            <div
              class="scroll ${this.leftShadow ? "scroll__left-shadow" : ""} ${this.rightShadow
                ? "scroll__right-shadow"
                : ""}"
            >
              <div class="inner">
                <slot @slotchange="${this.handleScroll}"></slot>
              </div>
            </div>
          </main>

          <footer><slot name="chips"></slot></footer>
        </div>
      </div>

      <hd-modal id="navigationModal" .hass=${this.hass} title="${localize("layout.menu")}">
        <slot name="navigation"></slot>
      </hd-modal>
    `;
  }

  static get styles(): CSSResultGroup {
    return [
      roundButtonStyles,
      viewportStyles,
      css`
        :host {
          display: block;
          height: 100%;
        }

        .hd-layout {
          display: flex;
          height: 100%;
          background: linear-gradient(90deg, #0a090d 0%, #201f25 100%);
          color: white;
          font-family: sans-serif;
        }

        .sidebar {
          width: 80px;
          display: flex;
          flex: none;
          flex-direction: column;
          justify-content: space-between;
          gap: 1rem;
          padding: 1rem 0;
          overflow: hidden;
        }

        @media (min-width: var(--viewport-md)) {
          .sidebar {
            width: 104px;
          }
        }

        .nav {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          align-items: center;
        }

        .nav--main {
          flex: 1;
          min-height: 0;
        }

        /* The Schnellnavigation scrolls below the menu button, which stays in place. */
        .quick-navigation {
          flex: 1;
          min-height: 0;
          width: 100%;
          overflow-y: auto;
          scrollbar-width: none;
        }

        .edit-bar {
          position: fixed;
          top: 12px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 3;
        }

        .body {
          flex: 1;
          display: flex;
          flex-direction: column;
          height: 100%;
          width: calc(100% - 104px);
          overflow: hidden;
        }

        .scroll {
          position: relative;
          display: flex;
          overflow: auto;
          height: 100%;
          padding-right: 40px;
        }

        .scroll__left-shadow::before {
          content: "";
          position: fixed;
          left: calc(var(--sidebar-width) + 80px);
          top: 0;
          height: calc(100% - 104px);
          width: 150px;
          z-index: 2;
          box-shadow: inset 40px 0 40px -7px #0a090d;
          pointer-events: none;
        }

        .scroll__right-shadow::after {
          content: "";
          position: fixed;
          right: 0;
          top: 0;
          height: calc(100% - 104px);
          width: 150px;
          z-index: 2;
          box-shadow: inset -40px 0 40px -7px #201f25;
          pointer-events: none;
        }

        .inner {
          display: flex;
          gap: 40px;
        }

        header {
          padding: 20px 20px 0 0;
          font-size: 1.5rem;
          font-weight: bold;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .header-end {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        main {
          flex: 1;
          overflow: auto;
        }

        footer {
          height: 64px;
          width: 100%;
          padding: 20px 20px 20px 0;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          gap: 20px;
        }

        @media (min-width: var(--viewport-md)) {
          .scroll__left-shadow::before {
            left: calc(var(--sidebar-width) + 104px);
          }
        }
      `,
    ];
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-layout": HdLayout;
  }
}
