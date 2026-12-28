import { cardSpan, type CardSize } from "../config/hub-config";
import type { CardType } from "../room-view/derive-room-view";

/** The sizes of a card that shows one entity: 1×1 has room for its icon only. */
const ACTION_CARD_SIZES: readonly CardSize[] = ["1x1", "2x1", "2x2"];

/**
 * The Wetter-Card shows more the more room it has: 1×1 the temperature,
 * 2×1 also the condition, 2×2 also wind and humidity, 4×2 also the next
 * hours, 2×4 instead the next days, 4×4 everything.
 */
const WEATHER_CARD_SIZES: readonly CardSize[] = ["1x1", "2x1", "2x2", "4x2", "2x4", "4x4"];

/**
 * The sizes a card of `card` offers, in the order ⤡ steps through them.
 * Each card defines what makes sense for it; all of them offer the default
 * size 2×2.
 */
export function cardSizes(card: CardType): readonly CardSize[] {
  return card === "weather" ? WEATHER_CARD_SIZES : ACTION_CARD_SIZES;
}

/** A stored size, if the card offers it; otherwise the card has its default size. */
export function offeredSize(card: CardType, size: CardSize | undefined): CardSize | undefined {
  return size && cardSizes(card).includes(size) ? size : undefined;
}

/**
 * The size among `sizes` that comes closest to `columns` × `rows` cells, as
 * dragging ⤡ asks for: the smallest distance in cells, on a tie the
 * smaller size.
 */
export function nearestSize(sizes: readonly CardSize[], columns: number, rows: number): CardSize {
  const distance = (size: CardSize) => {
    const span = cardSpan(size);
    return (span.columns - columns) ** 2 + (span.rows - rows) ** 2;
  };
  const area = (size: CardSize) => cardSpan(size).columns * cardSpan(size).rows;
  return [...sizes].sort((a, b) => distance(a) - distance(b) || area(a) - area(b))[0];
}
