/**
 * Geometry of `hd-circular-slider`: a ring of 270° with its gap at the
 * bottom, in SVG coordinates around the centre (y points down). The ring
 * starts bottom left and runs clockwise over the top to bottom right; a
 * fraction of 0 is its start, 1 its end.
 */

/** The degrees the ring spans. */
export const RING_ANGLE = 270;
/** Where the ring starts, in degrees clockwise from the right. */
const START_ANGLE = 90 + (360 - RING_ANGLE) / 2;

/** Radius of the ring in the slider's view box (-160 … 160). */
export const RADIUS = 145;

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

/** The point at `fraction` of the ring with radius `radius`. */
export function pointAt(fraction: number, radius = RADIUS): { x: number; y: number } {
  const angle = toRadians(START_ANGLE + RING_ANGLE * fraction);
  return { x: radius * Math.cos(angle), y: radius * Math.sin(angle) };
}

/**
 * The fraction of the ring in the direction of the point `x`, `y`. A point
 * in the gap at the bottom counts as the nearer end of the ring.
 */
export function fractionAt(x: number, y: number): number {
  const angle = ((((Math.atan2(y, x) * 180) / Math.PI - START_ANGLE) % 360) + 360) % 360;
  if (angle <= RING_ANGLE) return angle / RING_ANGLE;
  return angle < RING_ANGLE + (360 - RING_ANGLE) / 2 ? 1 : 0;
}

/** The fraction of the ring at which `value` lies, clamped to the ring. */
export function fractionOf(value: number, min: number, max: number): number {
  if (max <= min) return 0;
  return Math.min(1, Math.max(0, (value - min) / (max - min)));
}

/** The value at `fraction` of the ring, snapped to `step`. */
export function valueAt(fraction: number, min: number, max: number, step: number): number {
  return snapToStep(min + fraction * (max - min), min, max, step);
}

/** The decimals of `step`, so snapped values carry no floating-point noise such as 21.500000001. */
function decimalsOf(step: number): number {
  const [, decimals = ""] = String(step).split(".");
  return decimals.length;
}

/** `value` on the grid of `step` counted from `min`, within `min` … `max`. */
export function snapToStep(value: number, min: number, max: number, step: number): number {
  const snapped = step > 0 ? min + Math.round((value - min) / step) * step : value;
  const clamped = Math.min(max, Math.max(min, snapped));
  return Number(clamped.toFixed(decimalsOf(step)));
}

const format = (n: number) => String(Number(n.toFixed(2)) || 0);

/** An SVG path along the ring from fraction `from` to fraction `to`, clockwise. */
export function arcPath(from: number, to: number, radius = RADIUS): string {
  const start = pointAt(from, radius);
  const end = pointAt(to, radius);
  const largeArc = (to - from) * RING_ANGLE > 180 ? 1 : 0;
  return `M ${format(start.x)} ${format(start.y)} A ${radius} ${radius} 0 ${largeArc} 1 ${format(end.x)} ${format(end.y)}`;
}
