import { describe, expect, it } from "vitest";
import { rowsUsed, sectionColumns } from "./section-grid";

describe("sectionColumns", () => {
  it("gives cards of the default size 2×2 two columns per four cards in eight rows", () => {
    expect(sectionColumns([undefined], 8)).toBe(2);
    expect(sectionColumns(Array(4).fill(undefined), 8)).toBe(2);
    expect(sectionColumns(Array(5).fill("2x2"), 8)).toBe(4);
    expect(sectionColumns(Array(9).fill("2x2"), 8)).toBe(6);
  });

  it("needs less room for small and low cards", () => {
    expect(sectionColumns(["1x1"], 8)).toBe(1);
    expect(sectionColumns(Array(8).fill("1x1"), 8)).toBe(1);
    expect(sectionColumns(Array(8).fill("2x1"), 8)).toBe(2);
    expect(sectionColumns(["2x2", "2x2", "2x2", "2x2", "1x1"], 8)).toBe(3);
  });

  it("adds columns while the cards leave gaps, so nothing spills below the section", () => {
    // In two columns, 1×1, 2×2, 1×1, 2×2 need six rows: the 2×2 cards cannot sit beside a 1×1.
    expect(rowsUsed(["1x1", "2x2", "1x1", "2x2"], 2)).toBe(6);
    expect(sectionColumns(["1x1", "2x2", "1x1", "2x2"], 4)).toBe(3);
  });

  it("is 0 without cards", () => {
    expect(sectionColumns([], 8)).toBe(0);
  });
});

describe("rowsUsed", () => {
  it("keeps the order and does not fill gaps behind the previous card", () => {
    // 2×1 in a row of three leaves the third spot free; the next 2×1 starts a new row.
    expect(rowsUsed(["2x1", "2x1", "1x1"], 3)).toBe(2);
    expect(rowsUsed(["1x1", "2x2", "1x1"], 3)).toBe(2);
  });
});
