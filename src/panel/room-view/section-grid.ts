import { cardSpan, type CardSize } from "../config/hub-config";

/**
 * Rows the cards fill in a grid of `columns` columns, placed as CSS grid
 * places them by default (`grid-auto-flow: row`, not dense): each card goes
 * to the first free spot at or after the previous card, so the order stays
 * and gaps can remain.
 */
export function rowsUsed(sizes: readonly (CardSize | undefined)[], columns: number): number {
  const taken: boolean[][] = [];
  const free = (row: number, column: number, width: number, height: number) => {
    for (let r = row; r < row + height; r++) {
      for (let c = column; c < column + width; c++) {
        if (taken[r]?.[c]) return false;
      }
    }
    return true;
  };

  let cursorRow = 0;
  let cursorColumn = 0;
  let height = 0;
  for (const size of sizes) {
    const span = cardSpan(size);
    const width = Math.min(span.columns, columns);
    let row = cursorRow;
    let column = cursorColumn;
    while (column + width > columns || !free(row, column, width, span.rows)) {
      column++;
      if (column + width > columns) {
        row++;
        column = 0;
      }
    }
    for (let r = row; r < row + span.rows; r++) {
      taken[r] ??= [];
      for (let c = column; c < column + width; c++) taken[r][c] = true;
    }
    cursorRow = row;
    cursorColumn = column + width;
    height = Math.max(height, row + span.rows);
  }
  return height;
}

/**
 * The fewest columns a section needs so its cards fit into `rows` rows. A
 * section grows sideways, so it gets as many columns as it takes.
 */
export function sectionColumns(sizes: readonly (CardSize | undefined)[], rows: number): number {
  if (!sizes.length) return 0;
  const spans = sizes.map((size) => cardSpan(size));
  const cells = spans.reduce((sum, span) => sum + span.columns * span.rows, 0);
  let columns = Math.max(Math.ceil(cells / rows), ...spans.map((span) => span.columns));
  while (rowsUsed(sizes, columns) > rows) columns++;
  return columns;
}
