import { describe, expect, it } from "vitest";
import { arcPath, fractionAt, fractionOf, pointAt, snapToStep, valueAt } from "./circular-slider-geometry";

const close = (point: { x: number; y: number }) => ({ x: Math.round(point.x) || 0, y: Math.round(point.y) || 0 });

describe("circular slider geometry", () => {
  it("runs the ring clockwise over 270°, from bottom left over the top to bottom right", () => {
    expect(close(pointAt(0, 100))).toEqual({ x: -71, y: 71 });
    expect(close(pointAt(0.5, 100))).toEqual({ x: 0, y: -100 });
    expect(close(pointAt(1, 100))).toEqual({ x: 71, y: 71 });
  });

  it("finds the fraction of the ring under a point", () => {
    expect(fractionAt(-71, 71)).toBeCloseTo(0);
    expect(fractionAt(-100, 0)).toBeCloseTo(1 / 6);
    expect(fractionAt(0, -100)).toBeCloseTo(0.5);
    expect(fractionAt(100, 0)).toBeCloseTo(5 / 6);
  });

  it("snaps a point in the gap at the bottom to the nearer end", () => {
    expect(fractionAt(-10, 100)).toBe(0);
    expect(fractionAt(10, 100)).toBe(1);
  });

  it("converts between values and fractions of the ring, within its range", () => {
    expect(fractionOf(20, 10, 30)).toBe(0.5);
    expect(fractionOf(5, 10, 30)).toBe(0);
    expect(fractionOf(40, 10, 30)).toBe(1);
    expect(fractionOf(20, 20, 20)).toBe(0);
    expect(valueAt(0.25, 10, 30, 0.5)).toBe(15);
  });

  it("snaps values to the step, counted from the minimum", () => {
    expect(snapToStep(21.26, 7, 30, 0.5)).toBe(21.5);
    expect(snapToStep(21.24, 7, 30, 0.5)).toBe(21);
    expect(snapToStep(21.3, 7, 30, 0.1)).toBe(21.3);
    expect(snapToStep(15.4, 5, 35, 1)).toBe(15);
    expect(snapToStep(31, 7, 30, 0.5)).toBe(30);
    expect(snapToStep(2, 7, 30, 0.5)).toBe(7);
  });

  it("draws an arc between two fractions, the long way round past half the ring", () => {
    expect(arcPath(0, 0.5, 100)).toBe("M -70.71 70.71 A 100 100 0 0 1 0 -100");
    expect(arcPath(0, 1, 100)).toBe("M -70.71 70.71 A 100 100 0 1 1 70.71 70.71");
  });
});
