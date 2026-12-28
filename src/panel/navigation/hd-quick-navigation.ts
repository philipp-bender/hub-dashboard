import { LitElement, css, html, nothing, TemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";
import { roundButtonStyles } from "../styles/index";
import { shownTopicPages, type NavigationFloor, type NavigationTopicPage } from "./derive-navigation";
import { fireNavigate } from "./navigate";
import { isSamePage, topicPageRef, type PageRef } from "./page-route";

/**
 * The Schnellnavigation (spec section 6): the Startseite, if a free
 * Themenseite is marked as one, then one round button per Raumansicht,
 * floors set apart by small dividers, then the other Themenseiten, hidden
 * ones left out.
 */
@customElement("hd-quick-navigation")
export class HdQuickNavigation extends LitElement {
  @property({ attribute: false }) public navigation: NavigationFloor[] = [];
  @property({ attribute: false }) public topicPages: NavigationTopicPage[] = [];
  /** The page shown. */
  @property({ attribute: false }) public page?: PageRef;

  private renderButton(target: PageRef, label: string, icon: string) {
    const active = isSamePage(target, this.page);
    return html`<button
      class="round-button ${active ? "active" : ""}"
      title=${label}
      aria-label=${label}
      aria-current=${active ? "page" : "false"}
      @click=${() => fireNavigate(this, target)}
    >
      <ha-icon .icon=${icon}></ha-icon>
    </button>`;
  }

  private renderTopicPage(page: NavigationTopicPage) {
    return this.renderButton(topicPageRef(page), page.title, page.icon);
  }

  protected render() {
    const topicPages = shownTopicPages(this.topicPages);
    const start = topicPages.find((page) => page.start);
    const others = topicPages.filter((page) => !page.start);
    const groups: TemplateResult[][] = [
      ...(start ? [[this.renderTopicPage(start)]] : []),
      ...this.navigation.map((floor) =>
        floor.rooms.map((room) => this.renderButton({ type: "room", areaId: room.areaId }, room.name, room.icon)),
      ),
      ...(others.length ? [others.map((page) => this.renderTopicPage(page))] : []),
    ];
    return groups.map((group, index) => html`${index > 0 ? html`<hr class="divider" />` : nothing}${group}`);
  }

  static styles = [
    roundButtonStyles,
    css`
      :host {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
      }

      .round-button {
        flex: none;
      }

      .round-button.active {
        background-color: #ffd300;
      }

      .round-button.active ha-icon {
        color: #17161c;
      }

      .divider {
        width: 24px;
        margin: 0;
        border: 0;
        border-top: 1px solid rgba(255, 255, 255, 0.2);
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-quick-navigation": HdQuickNavigation;
  }
}
