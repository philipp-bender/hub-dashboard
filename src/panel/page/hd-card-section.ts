import { LitElement, css, html, nothing, TemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import { styleMap } from "lit/directives/style-map.js";
import type { HomeAssistant } from "../ha";
import type { HdCardConfig } from "../cards/base-card/base-card";
import { cardSpan, DEFAULT_CARD_SIZE, type CardSize } from "../config/hub-config";
import { cardSizes, nearestSize } from "../cards/card-sizes";
import type { PageCard } from "../room-view/derive-room-view";
import { sectionColumns } from "../room-view/section-grid";
import { setupLocalize } from "../localize";
import { addTileStyles, editHandleStyles } from "../styles/index";
import "../components/container-group/container-group";

/** Rows of grid cells in a section, four cards of the default size 2×2 high; it grows by columns. */
const SECTION_ROWS = 8;

/** How far a pointer moves before a press on a card becomes a drag. */
const DRAG_THRESHOLD = 6;

/** A card being dragged in the Bearbeitungsmodus. */
interface CardDrag {
  pointerId: number;
  entity: string;
  card: HTMLElement;
  startX: number;
  startY: number;
  /** Set once the pointer moved far enough. */
  active: boolean;
  /** The card the dragged card would take the place of. */
  target?: HTMLElement;
}

/** A card being resized by dragging its ⤡ handle. */
interface CardResize {
  pointerId: number;
  card: PageCard;
  element: HTMLElement;
  startX: number;
  startY: number;
  /** The card's size in pixels when the drag started. */
  width: number;
  height: number;
  /** Pixels from one grid cell to the next, gap included. */
  pitchX: number;
  pitchY: number;
  gap: number;
  active: boolean;
  /** The size the card snaps to right now. */
  size: CardSize;
}

export interface CardResizeDetail {
  card: PageCard;
  size: CardSize;
}

export interface CardMove {
  entity: string;
  /** The card whose place it takes. */
  target: string;
}

/**
 * One section of a page, a Raumansicht or a free Themenseite: a heading and
 * its cards in a grid that grows sideways.
 *
 * In the Bearbeitungsmodus the cards wiggle and get handles: ✕, ⚙ and ⤡.
 * They are dragged with Pointer Events, mouse and touch alike, only within
 * the section. A ＋ tile follows the last card. What the handles mean is up
 * to the page; the section only says what was asked for:
 * - `card-remove` with the card, from ✕
 * - `card-settings` with the card, from ⚙
 * - `card-size` with the card, from a tap on ⤡: the next size it offers
 * - `card-resize` with the card and the size it was dragged to by ⤡; while
 *   dragging, the card grows and shrinks with the pointer, snapping to the
 *   sizes it offers
 * - `card-move` with the entity and the card it is dropped on
 * - `card-add`, from the ＋ tile
 *
 * Buttons in the `actions` slot show next to the heading.
 */
@customElement("hd-card-section")
export class HdCardSection extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property() public heading = "";
  @property({ attribute: false }) public cards: PageCard[] = [];
  @property({ type: Boolean, reflect: true, attribute: "edit-mode" }) public editMode = false;

  private _drag?: CardDrag;
  private _resize?: CardResize;
  /** Set when a drag of ⤡ ends, so the click that follows does not switch the size once more. */
  private _resized = false;

  /** Card configs stay the same objects, so cards only update when their entity changes. */
  private _cardConfigs = new Map<string, HdCardConfig>();

  private cardConfig(card: PageCard): HdCardConfig {
    let config = this._cardConfigs.get(card.entity);
    const size = card.size ?? DEFAULT_CARD_SIZE;
    if (!config || config.name !== card.name || config.icon !== card.icon || config.size !== size) {
      config = { entity: card.entity, name: card.name, icon: card.icon, size };
      this._cardConfigs.set(card.entity, config);
    }
    return config;
  }

  private renderCard(card: PageCard): TemplateResult {
    const config = this.cardConfig(card);
    switch (card.card) {
      case "scene":
        return html`<hd-scene-card .hass=${this.hass} .config=${config}></hd-scene-card>`;
      case "light":
        return html`<hd-light-card .hass=${this.hass} .config=${config}></hd-light-card>`;
      case "switch":
        return html`<hd-switch-card .hass=${this.hass} .config=${config}></hd-switch-card>`;
      case "cover":
        return html`<hd-cover-card .hass=${this.hass} .config=${config}></hd-cover-card>`;
      case "climate":
        return html`<hd-climate-card .hass=${this.hass} .config=${config}></hd-climate-card>`;
      case "media":
        return html`<hd-media-card .hass=${this.hass} .config=${config}></hd-media-card>`;
      case "lock":
        return html`<hd-lock-card .hass=${this.hass} .config=${config}></hd-lock-card>`;
      case "weather":
        return html`<hd-weather-card .hass=${this.hass} .config=${config}></hd-weather-card>`;
    }
  }

  private _fire<T>(type: string, detail?: T) {
    this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
  }

  private renderHandles(card: PageCard, localize: ReturnType<typeof setupLocalize>) {
    const button = (className: string, icon: string, label: string, onClick: () => void) =>
      html`<button class="handle ${className}" title=${label} aria-label=${label} @click=${onClick}>
        <ha-icon icon=${icon}></ha-icon>
      </button>`;
    return html`<div class="card-handles" @pointerdown=${(ev: PointerEvent) => this._dragStart(ev, card.entity)}>
      ${button("handle--hide", "mdi:close", localize(card.added ? "edit.remove" : "edit.hide"), () =>
        this._fire("card-remove", card),
      )}
      ${button("handle--settings", "mdi:cog", localize("edit.card_settings"), () => this._fire("card-settings", card))}
      <button
        class="handle handle--size"
        title=${localize("edit.next_size")}
        aria-label=${localize("edit.next_size")}
        @pointerdown=${(ev: PointerEvent) => this._resizeStart(ev, card)}
        @click=${() => {
          if (this._resized) this._resized = false;
          else this._fire("card-size", card);
        }}
      >
        <ha-icon icon="mdi:arrow-top-left-bottom-right"></ha-icon>
      </button>
    </div>`;
  }

  protected render() {
    const localize = setupLocalize(this.hass);
    const config = {
      heading: this.heading,
      rows: SECTION_ROWS,
      // In the Bearbeitungsmodus the ＋ tile takes one more cell after the cards.
      columns: sectionColumns(
        [...this.cards.map((card) => card.size), ...(this.editMode ? (["1x1"] as const) : [])],
        SECTION_ROWS,
      ),
      cards: [],
    };
    const addLabel = localize("edit.add");
    return html`<hd-container-group .hass=${this.hass} .config=${config}>
      <slot name="actions" slot="actions"></slot>
      ${repeat(
        this.cards,
        (card) => card.entity,
        (card) =>
          html`<div class="card" data-entity=${card.entity} style=${styleMap(this.cardGridStyle(card))}>
            ${this.renderCard(card)} ${this.editMode ? this.renderHandles(card, localize) : nothing}
          </div>`,
      )}
      ${this.editMode
        ? html`<button class="add-tile" title=${addLabel} aria-label=${addLabel} @click=${() => this._fire("card-add")}>
            <ha-icon icon="mdi:plus"></ha-icon>
          </button>`
        : nothing}
    </hd-container-group>`;
  }

  private cardGridStyle(card: PageCard) {
    const span = cardSpan(card.size);
    return { "grid-column": `span ${span.columns}`, "grid-row": `span ${span.rows}` };
  }

  /** The gap between the cells of the grid, in pixels. */
  private get _gridGap(): number {
    const grid = this.renderRoot
      .querySelector("hd-container-group")
      ?.shadowRoot?.querySelector<HTMLElement>(".container-group__inner");
    return grid ? parseFloat(getComputedStyle(grid).columnGap) || 0 : 0;
  }

  /** Shows `element` with the span of `size`, until the next render sets it from the configuration. */
  private _showSpan(element: HTMLElement, size: CardSize | undefined) {
    const span = cardSpan(size);
    element.style.gridColumn = `span ${span.columns}`;
    element.style.gridRow = `span ${span.rows}`;
  }

  /**
   * Dragging ⤡: the card's bottom right corner follows the pointer, and the
   * card takes the offered size closest to it. A press without a move stays
   * a tap.
   */
  private _resizeStart(ev: PointerEvent, card: PageCard) {
    if (!ev.isPrimary || ev.button !== 0 || this._resize) return;
    const handle = ev.currentTarget as HTMLElement;
    const element = handle.closest<HTMLElement>(".card");
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const span = cardSpan(card.size);
    const gap = this._gridGap;
    this._resized = false;
    this._resize = {
      pointerId: ev.pointerId,
      card,
      element,
      startX: ev.clientX,
      startY: ev.clientY,
      width: rect.width,
      height: rect.height,
      pitchX: (rect.width + gap) / span.columns,
      pitchY: (rect.height + gap) / span.rows,
      gap,
      active: false,
      size: card.size ?? DEFAULT_CARD_SIZE,
    };
    handle.setPointerCapture(ev.pointerId);
    handle.addEventListener("pointermove", this._resizeMove);
    handle.addEventListener("pointerup", this._resizeEnd);
    handle.addEventListener("pointercancel", this._resizeEnd);
    handle.addEventListener("lostpointercapture", this._resizeEnd);
  }

  private _resizeMove = (ev: PointerEvent) => {
    const resize = this._resize;
    if (!resize || ev.pointerId !== resize.pointerId) return;
    const dx = ev.clientX - resize.startX;
    const dy = ev.clientY - resize.startY;
    if (!resize.active) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
      resize.active = true;
      resize.element.classList.add("resizing");
    }
    const size = nearestSize(
      cardSizes(resize.card.card),
      (resize.width + dx + resize.gap) / resize.pitchX,
      (resize.height + dy + resize.gap) / resize.pitchY,
    );
    if (size === resize.size) return;
    resize.size = size;
    this._showSpan(resize.element, size);
  };

  private _resizeEnd = (ev: PointerEvent) => {
    const resize = this._resize;
    if (!resize || ev.pointerId !== resize.pointerId) return;
    this._resize = undefined;
    const handle = ev.currentTarget as HTMLElement;
    handle.removeEventListener("pointermove", this._resizeMove);
    handle.removeEventListener("pointerup", this._resizeEnd);
    handle.removeEventListener("pointercancel", this._resizeEnd);
    handle.removeEventListener("lostpointercapture", this._resizeEnd);
    if (handle.hasPointerCapture(ev.pointerId)) handle.releasePointerCapture(ev.pointerId);
    if (!resize.active) return;
    resize.element.classList.remove("resizing");
    this._resized = true;
    // Back to the stored span; if the change is saved, the next render shows the new one.
    this._showSpan(resize.element, resize.card.size);
    if (ev.type === "pointerup" && resize.size !== (resize.card.size ?? DEFAULT_CARD_SIZE)) {
      this._fire<CardResizeDetail>("card-resize", { card: resize.card, size: resize.size });
    }
  };

  /**
   * Dragging a card: the card follows the pointer and takes the place of the
   * card it is dropped on.
   */
  private _dragStart(ev: PointerEvent, entity: string) {
    if (!ev.isPrimary || ev.button !== 0 || this._drag) return;
    if ((ev.target as Element).closest("button")) return;
    const handles = ev.currentTarget as HTMLElement;
    const card = handles.parentElement as HTMLElement;
    this._drag = { pointerId: ev.pointerId, entity, card, startX: ev.clientX, startY: ev.clientY, active: false };
    handles.setPointerCapture(ev.pointerId);
    handles.addEventListener("pointermove", this._dragMove);
    handles.addEventListener("pointerup", this._dragEnd);
    handles.addEventListener("pointercancel", this._dragEnd);
    handles.addEventListener("lostpointercapture", this._dragEnd);
  }

  private _dragMove = (ev: PointerEvent) => {
    const drag = this._drag;
    if (!drag || ev.pointerId !== drag.pointerId) return;
    const dx = ev.clientX - drag.startX;
    const dy = ev.clientY - drag.startY;
    if (!drag.active) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
      drag.active = true;
      drag.card.classList.add("dragging");
    }
    drag.card.style.setProperty("--drag-x", `${dx}px`);
    drag.card.style.setProperty("--drag-y", `${dy}px`);

    const target =
      this.shadowRoot
        ?.elementsFromPoint(ev.clientX, ev.clientY)
        .map((element) => element.closest<HTMLElement>(".card"))
        .find((element) => element && element !== drag.card) ?? undefined;
    if (target === drag.target) return;
    drag.target?.classList.remove("drop-target");
    target?.classList.add("drop-target");
    drag.target = target;
  };

  private _dragEnd = (ev: PointerEvent) => {
    const drag = this._drag;
    if (!drag || ev.pointerId !== drag.pointerId) return;
    this._drag = undefined;
    const handles = ev.currentTarget as HTMLElement;
    handles.removeEventListener("pointermove", this._dragMove);
    handles.removeEventListener("pointerup", this._dragEnd);
    handles.removeEventListener("pointercancel", this._dragEnd);
    handles.removeEventListener("lostpointercapture", this._dragEnd);
    if (handles.hasPointerCapture(ev.pointerId)) handles.releasePointerCapture(ev.pointerId);
    drag.card.classList.remove("dragging");
    drag.card.style.removeProperty("--drag-x");
    drag.card.style.removeProperty("--drag-y");
    drag.target?.classList.remove("drop-target");

    const target = drag.target?.dataset.entity;
    if (ev.type === "pointerup" && drag.active && target) {
      this._fire<CardMove>("card-move", { entity: drag.entity, target });
    }
  };

  static styles = [
    editHandleStyles,
    addTileStyles,
    css`
      :host {
        display: block;
        height: 100%;
      }

      .card {
        position: relative;
        grid-column: span 1;
        grid-row: span 1;
      }

      /* The Wetter-Card has no height of its own; here it takes its cell. */
      .card > hd-weather-card {
        height: 100%;
      }

      /* Bearbeitungsmodus: cards wiggle, and their handles take the taps. */
      :host([edit-mode]) .card {
        animation: wiggle 0.35s infinite alternate ease-in-out;
      }

      :host([edit-mode]) .card:nth-child(even) {
        animation-delay: -0.17s;
      }

      @keyframes wiggle {
        from {
          transform: rotate(-0.6deg);
        }
        to {
          transform: rotate(0.6deg);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        :host([edit-mode]) .card {
          animation: none;
        }
      }

      /* Dragging: the handles take the touch, so the page does not scroll under the finger. */
      .card-handles {
        position: absolute;
        inset: 0;
        z-index: 1;
        touch-action: none;
        cursor: grab;
      }

      .handle--hide {
        top: -8px;
        right: -8px;
      }

      .handle--settings {
        bottom: -8px;
        left: -8px;
      }

      .handle--size {
        bottom: -8px;
        right: -8px;
      }

      .handle--size {
        cursor: nwse-resize;
      }

      :host([edit-mode]) .card.resizing {
        z-index: 3;
        animation: none;
        outline: 2px dashed #ffd300;
        outline-offset: 4px;
        border-radius: 28px;
      }

      :host([edit-mode]) .card.dragging {
        z-index: 3;
        animation: none;
        transform: translate(var(--drag-x, 0), var(--drag-y, 0)) scale(1.05);
        cursor: grabbing;
        filter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.6));
      }

      .card.drop-target {
        outline: 2px dashed #ffd300;
        outline-offset: 4px;
        border-radius: 28px;
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-card-section": HdCardSection;
  }
  interface HTMLElementEventMap {
    "card-remove": CustomEvent<PageCard>;
    "card-settings": CustomEvent<PageCard>;
    "card-size": CustomEvent<PageCard>;
    "card-resize": CustomEvent<CardResizeDetail>;
    "card-move": CustomEvent<CardMove>;
    "card-add": CustomEvent<undefined>;
  }
}
