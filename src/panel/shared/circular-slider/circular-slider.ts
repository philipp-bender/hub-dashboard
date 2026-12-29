import { LitElement, css, html, nothing, PropertyValues, svg, unsafeCSS } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { arcPath, fractionAt, fractionOf, pointAt, RADIUS, snapToStep, valueAt } from "./circular-slider-geometry";

/**
 * Which part of the ring is filled: from its start up to the value (heating),
 * from the value to its end (cooling), or none, only the handle (any other mode).
 */
export type CircularSliderMode = "start" | "end" | "full";

/**
 * The view box holds what is drawn and no more: the ring with its stroke and
 * the handle (radius 16) all round, and below only down to the ends of the
 * ring, where the gap leaves nothing. So the ring looks centred wherever the
 * slider is centred, and nothing reaches past its edge.
 */
const VIEW_SIDE = 165;
const VIEW_BOTTOM = Math.ceil(pointAt(0, RADIUS).y) + 20;
const VIEW_WIDTH = 2 * VIEW_SIDE;
const VIEW_HEIGHT = VIEW_SIDE + VIEW_BOTTOM;

/**
 * A ring of 270° with its gap at the bottom, on which a handle sets a value
 * (spec section 8, ADR 0003): our own stand-in for HA's
 * `ha-control-circular-slider`, in its look.
 *
 * Dragging the handle, or pressing anywhere on the ring, moves the value with
 * the pointer, mouse and touch alike; the arrow keys step it. Only the ring
 * takes the pointer: a tap in its middle goes to what lies beneath, such as
 * the card. While the value moves it fires `value-changing`, when it is let
 * go `value-changed`, both with `{ value }`; the slider keeps showing the new
 * value until `value` is set again.
 *
 * Colours: `--circular-slider-color` for the filled arc and the handle's
 * border, `--circular-slider-background` and
 * `--circular-slider-background-opacity` for the ring, `--circular-slider-handle`
 * for the handle and `--circular-slider-current` for the mark of `current`.
 */
@customElement("hd-circular-slider")
export class HdCircularSlider extends LitElement {
  @property({ type: Number }) value = 0;
  @property({ type: Number }) min = 0;
  @property({ type: Number }) max = 100;
  @property({ type: Number }) step = 1;
  /** A second value marked on the ring, such as the measured temperature. */
  @property({ type: Number }) current?: number;
  @property({ type: String }) mode: CircularSliderMode = "full";
  @property({ type: Boolean, reflect: true }) disabled = false;
  /** Name of the slider for screen readers. */
  @property({ type: String }) label = "";
  /** How a screen reader speaks the value, such as "21,5 °C". */
  @property({ type: String }) valueText = "";

  /** The value shown while the user moves it, until `value` is set again. */
  @state() private _pending?: number;

  @query("svg") private _svg?: SVGSVGElement;

  /** The pointer that drags the handle, and the fraction it was at last. */
  private _pointerId?: number;
  private _lastFraction = 0;
  /** Set when a press on the ring started, so the click that ends it goes no further. */
  private _swallowClick = false;
  /**
   * Set while the value moved since the pointer or key went down; `value-changed`
   * then follows when it is let go, even if the owner already set `value` to it
   * during `value-changing`.
   */
  private _moved = false;

  connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener("click", this._onClick, true);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener("click", this._onClick, true);
  }

  protected willUpdate(changed: PropertyValues<this>): void {
    if (changed.has("value") && this._pointerId === undefined) this._pending = undefined;
  }

  protected firstUpdated(): void {
    // Safari scrolls on touch unless the touch start is cancelled; that needs a listener that is not passive.
    this.renderRoot
      .querySelector(".hit")
      ?.addEventListener("touchstart", (ev) => ev.cancelable && ev.preventDefault(), { passive: false });
  }

  private get shownValue(): number {
    return this._pending ?? snapToStep(this.value, this.min, this.max, this.step);
  }

  /** The point under the pointer, in the view box. */
  private pointerPoint(ev: PointerEvent): { x: number; y: number } | undefined {
    const box = this._svg?.getBoundingClientRect();
    if (!box?.width || !box.height) return undefined;
    return {
      x: ((ev.clientX - box.left) / box.width) * VIEW_WIDTH - VIEW_SIDE,
      y: ((ev.clientY - box.top) / box.height) * VIEW_HEIGHT - VIEW_SIDE,
    };
  }

  private moveTo(ev: PointerEvent): void {
    const point = this.pointerPoint(ev);
    if (!point) return;
    let fraction = fractionAt(point.x, point.y);
    // Across the gap the pointer would jump from one end to the other: it stays at the end it came from.
    if (Math.abs(fraction - this._lastFraction) > 0.5) fraction = this._lastFraction > 0.5 ? 1 : 0;
    this._lastFraction = fraction;
    this.setPending(valueAt(fraction, this.min, this.max, this.step));
  }

  private setPending(value: number): void {
    if (value === this.shownValue) return;
    this._pending = value;
    this._moved = true;
    this.fire("value-changing", value);
  }

  /** Ends a move: `value-changed` with the value shown, if it moved. */
  private commit(): void {
    if (!this._moved) return;
    this._moved = false;
    this.fire("value-changed", this.shownValue);
  }

  private fire(type: "value-changing" | "value-changed", value: number): void {
    this.dispatchEvent(new CustomEvent(type, { detail: { value }, bubbles: true, composed: true }));
  }

  private _onPointerDown(ev: PointerEvent): void {
    // Only the ring (.hit) takes the pointer, so every press that arrives here is on the ring.
    if (this.disabled || this._pointerId !== undefined) return;
    ev.preventDefault();
    ev.stopPropagation();
    this._swallowClick = true;
    this._pointerId = ev.pointerId;
    // Captured by the ring, the moves keep coming when the pointer leaves it, and bubble up to the svg.
    (ev.target as Element).setPointerCapture(ev.pointerId);
    this._lastFraction = fractionOf(this.shownValue, this.min, this.max);
    this.moveTo(ev);
  }

  private _onPointerMove(ev: PointerEvent): void {
    if (ev.pointerId !== this._pointerId) return;
    ev.preventDefault();
    this.moveTo(ev);
  }

  private _onPointerUp(ev: PointerEvent): void {
    if (ev.pointerId !== this._pointerId) return;
    this._pointerId = undefined;
    const target = ev.target as Element;
    if (target.hasPointerCapture?.(ev.pointerId)) target.releasePointerCapture(ev.pointerId);
    // A cancelled press keeps where it got to, as the owner already shows it.
    this.commit();
  }

  private _onClick = (ev: Event): void => {
    if (!this._swallowClick) return;
    this._swallowClick = false;
    ev.stopPropagation();
  };

  private _onKeyDown(ev: KeyboardEvent): void {
    if (this.disabled) return;
    const big = Math.max(this.step, (this.max - this.min) / 10);
    const keys: Record<string, number> = {
      ArrowUp: this.shownValue + this.step,
      ArrowRight: this.shownValue + this.step,
      ArrowDown: this.shownValue - this.step,
      ArrowLeft: this.shownValue - this.step,
      PageUp: this.shownValue + big,
      PageDown: this.shownValue - big,
      Home: this.min,
      End: this.max,
    };
    if (!(ev.key in keys)) return;
    ev.preventDefault();
    this.setPending(snapToStep(keys[ev.key], this.min, this.max, this.step));
  }

  private _onKeyUp(ev: KeyboardEvent): void {
    if (ev.key !== "Tab") this.commit();
  }

  protected render() {
    const value = this.shownValue;
    const fraction = fractionOf(value, this.min, this.max);
    const handle = pointAt(fraction, RADIUS);
    const filled =
      this.mode === "start" && fraction > 0
        ? arcPath(0, fraction)
        : this.mode === "end" && fraction < 1
          ? arcPath(fraction, 1)
          : undefined;
    const current =
      this.current !== undefined && Number.isFinite(this.current)
        ? pointAt(fractionOf(this.current, this.min, this.max), RADIUS)
        : undefined;

    return html`<svg
      viewBox="${-VIEW_SIDE} ${-VIEW_SIDE} ${VIEW_WIDTH} ${VIEW_HEIGHT}"
      role="slider"
      tabindex=${this.disabled ? -1 : 0}
      aria-label=${this.label || nothing}
      aria-valuemin=${this.min}
      aria-valuemax=${this.max}
      aria-valuenow=${value}
      aria-valuetext=${this.valueText || nothing}
      aria-disabled=${this.disabled ? "true" : "false"}
      @pointerdown=${this._onPointerDown}
      @pointermove=${this._onPointerMove}
      @pointerup=${this._onPointerUp}
      @pointercancel=${this._onPointerUp}
      @keydown=${this._onKeyDown}
      @keyup=${this._onKeyUp}
    >
      <path class="background" d=${arcPath(0, 1)}></path>
      ${filled ? svg`<path class="filled" d=${filled}></path>` : nothing}
      ${current ? svg`<circle class="current" cx=${current.x} cy=${current.y} r="4"></circle>` : nothing}
      <circle class="handle-border" cx=${handle.x} cy=${handle.y} r="16"></circle>
      <circle class="handle" cx=${handle.x} cy=${handle.y} r="10"></circle>
      <path class="hit" d=${arcPath(0, 1)}></path>
    </svg>`;
  }

  static styles = css`
    :host {
      display: block;
      aspect-ratio: ${unsafeCSS(`${VIEW_WIDTH} / ${VIEW_HEIGHT}`)};
      --circular-slider-color: #ff9800;
    }

    svg {
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
      outline: none;
      /* Only the ring takes the pointer; its middle belongs to what lies beneath. */
      pointer-events: none;
    }

    path {
      fill: none;
      stroke-linecap: round;
      stroke-width: 24px;
    }

    .background {
      stroke: var(--circular-slider-background, var(--circular-slider-color));
      opacity: var(--circular-slider-background-opacity, 0.3);
    }

    .filled {
      stroke: var(--circular-slider-color);
    }

    .current {
      fill: var(--circular-slider-current, rgba(255, 255, 255, 0.8));
    }

    .handle-border {
      fill: var(--circular-slider-color);
    }

    .handle {
      fill: var(--circular-slider-handle, #fff);
    }

    .handle,
    .handle-border {
      transition: none;
    }

    svg:focus-visible .handle-border {
      stroke: var(--circular-slider-handle, #fff);
      stroke-width: 4px;
    }

    /* A wide, invisible stroke along the ring that takes the pointer; touches on it do not scroll the page. */
    .hit {
      stroke: transparent;
      stroke-width: 72px;
      stroke-linecap: butt;
      pointer-events: stroke;
      touch-action: none;
      cursor: pointer;
    }

    :host([disabled]) .hit {
      pointer-events: none;
    }

    :host([disabled]) .handle,
    :host([disabled]) .handle-border {
      display: none;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-circular-slider": HdCircularSlider;
  }
}
