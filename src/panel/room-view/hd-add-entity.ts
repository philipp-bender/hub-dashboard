import { LitElement, css, html } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import type { HomeAssistant } from "../ha";
import { setupLocalize } from "../localize";
import type { HdModal } from "../shared/modal/modal";
import { filterAddable, type AddableEntity, type AddableGroup } from "./addable-entities";
import "../shared/modal/modal";
import "../shared/text-field/text-field";
import "../shared/base-button-card/base-button-card";

/**
 * The dialog behind the ＋ tile of a section in the Bearbeitungsmodus: the
 * entities the page can add, grouped by Raum, with a search.
 *
 * Fires `add-entity` with the chosen entity and closes.
 */
@customElement("hd-add-entity")
export class HdAddEntity extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  /** The icon an entity shows in the list. */
  @property({ attribute: false }) public iconFor: (entity: string) => string = () => "";

  @state() private _groups: AddableGroup[] = [];
  @state() private _search = "";

  @query("hd-modal") private _modal?: HdModal;

  public async open(groups: AddableGroup[]) {
    this._groups = groups;
    this._search = "";
    await this.updateComplete;
    this._modal?.showModal();
  }

  public close() {
    this._modal?.hideModal();
  }

  private _choose(entity: AddableEntity) {
    this.dispatchEvent(new CustomEvent<AddableEntity>("add-entity", { detail: entity, bubbles: true, composed: true }));
    this.close();
  }

  protected render() {
    const localize = setupLocalize(this.hass);
    const groups = filterAddable(this._groups, this._search);
    return html`<hd-modal .hass=${this.hass} title=${localize("edit.add_title")}>
      <div class="add">
        <hd-text-field
          .label=${localize("edit.search")}
          .value=${this._search}
          .translations=${{
            optional: localize("edit.optional"),
            moreInfo: localize("edit.more_info"),
            clear: localize("edit.clear"),
          }}
          with-clear
          @value-changed=${(ev: CustomEvent<string>) => (this._search = ev.detail)}
        ></hd-text-field>
        ${groups.length
          ? repeat(
              groups,
              (group) => group.areaId ?? "",
              (group) =>
                html`<section class="add__group">
                  <h3 class="add__room">${group.name ?? localize("edit.no_room")}</h3>
                  <div class="add__list">
                    ${repeat(
                      group.entities,
                      (entity) => entity.entity,
                      (entity) =>
                        html`<hd-base-button-card
                          wide
                          .icon=${this.iconFor(entity.entity)}
                          .label=${entity.name}
                          .subline=${entity.entity}
                          @click=${() => this._choose(entity)}
                        ></hd-base-button-card>`,
                    )}
                  </div>
                </section>`,
            )
          : html`<p class="add__empty">${localize("edit.add_none")}</p>`}
      </div>
    </hd-modal>`;
  }

  static styles = css`
    .add {
      width: 100%;
      max-width: 960px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      max-height: 100%;
      overflow-y: auto;
    }

    .add__room {
      margin: 8px 0 12px;
      font-size: 1rem;
      opacity: 0.7;
    }

    .add__list {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 12px;
    }

    .add__empty {
      opacity: 0.7;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-add-entity": HdAddEntity;
  }
  interface HTMLElementEventMap {
    "add-entity": CustomEvent<AddableEntity>;
  }
}
