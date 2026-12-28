import { LitElement, html, css, CSSResultGroup } from "lit";
import { customElement, property } from "lit/decorators.js";
import { ContainerGroupConfig } from "./container-group.types";
import { HomeAssistant } from "../../ha";

/**
 * Space left free below the grid, so the cards do not run into the footer.
 * Four rows with the former `height / rows - 20` and gaps of 12px left 44px.
 */
const FREE_SPACE = 44;

@customElement("hd-container-group")
export class HdContainerGroup extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @property({ type: Object }) public config!: ContainerGroupConfig;
  @property({ type: Array, attribute: false }) public cards: any[] = [];

  async setConfig(config: any) {
    this.config = config;
  }

  protected updated(changed: Map<string, unknown>) {
    if (!changed.has("config")) return;
    const el = this.renderRoot.querySelector(".container-group__inner") as HTMLElement;
    if (!el) return;

    const height = el.offsetHeight;
    const rows = this.config?.rows || 4;
    const gap = parseFloat(getComputedStyle(el).rowGap) || 0;
    // Rows and the gaps between them leave FREE_SPACE below the grid.
    const rowHeight = (height - FREE_SPACE - (rows - 1) * gap) / rows;
    el.style.setProperty("--grid-size", `${rowHeight}px`);
    el.style.setProperty("--grid-rows", `${rows}`);
    el.style.setProperty("--grid-columns", `${this.config?.columns || 4}`);
  }

  render() {
    return html`
      <div class="container-group">
        <div class="container-group__track">
          <div class="container-group__headline">
            <h3 class="text-size-lg">${this.config?.heading || ""}</h3>
            <div class="container-group__actions">
              <slot name="actions"></slot>
            </div>
          </div>
        </div>
        <div class="container-group__inner">
          <slot>
            ${this.cards?.map(
              (card, index) => html`
                <div
                  style="
                            grid-column: span ${this.config.cards?.[index]?.column_span || 1};
                            grid-row: span ${this.config.cards?.[index]?.row_span || 1};
                        "
                >
                  ${card}
                </div>
              `,
            )}
          </slot>
        </div>
      </div>
    `;
  }

  static get styles(): CSSResultGroup {
    return [
      css`
        .container-group {
          display: flex;
          flex-direction: column;
          position: relative;
          color: var(--color-white, #fff);
          height: 100%;
          border-radius: 28px;
        }
        .container-group__actions {
          display: inline-flex;
          gap: 10px;
          margin-left: 20px;
        }
        .container-group__track {
          display: flex;
          align-items: center;
          position: relative;
          min-height: 52px;
        }
        .container-group__headline {
          left: 0;
          position: sticky;
          display: inline-flex;
          align-items: center;
          z-index: 1;
        }
        .container-group__inner {
          display: grid;
          grid-template-columns: repeat(var(--grid-columns), var(--grid-size));
          grid-template-rows: repeat(var(--grid-rows), var(--grid-size));
          /* A card dragged larger than the grid gets cells of the same size. */
          grid-auto-columns: var(--grid-size);
          height: 100%;
          gap: 12px;
        }

        @media (min-width: var(--viewport-md)) {
          .container-group__inner {
            gap: 20px;
          }
        }
      `,
    ];
  }
}
