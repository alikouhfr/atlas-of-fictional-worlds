import { describe, expect, it } from "vitest";
import { boundsOfGeometries, collectPositions, pointOf } from "./mapGeo";

describe("map geometry helpers", () => {
  it("collects positions from every nesting depth", () => {
    expect(
      collectPositions([
        [-10, 0],
        [10, 0],
        [10, 5],
        [-10, 0]
      ])
    ).toEqual([
      [-10, 0],
      [10, 0],
      [10, 5],
      [-10, 0]
    ]);
    expect(
      collectPositions([
        [
          [-5, -5],
          [5, -5],
          [5, 5],
          [-5, -5]
        ],
        [
          [20, 20],
          [22, 20],
          [22, 22],
          [20, 20]
        ]
      ])
    ).toHaveLength(8);
    const polygon: number[][][] = [
      [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, -1]
      ]
    ];
    expect(collectPositions(polygon)).toEqual([
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, -1]
    ]);
  });

  it("pads bounds for land geometries", () => {
    const bounds = boundsOfGeometries([
      { type: "Polygon", coordinates: [[[-10, -10], [10, -10], [10, 10], [-10, 10], [-10, -10]]] }
    ]);
    expect(bounds).not.toBeNull();
    if (!bounds) return;
    expect(bounds[0][0]).toBeLessThan(-10);
    expect(bounds[1][0]).toBeGreaterThan(10);
    expect(bounds[0][1]).toBeLessThan(-10);
    expect(bounds[1][1]).toBeGreaterThan(10);
  });

  it("returns null for empty geometry lists and reads points", () => {
    expect(boundsOfGeometries([])).toBeNull();
    expect(pointOf({ type: "Point", coordinates: [4, -2] })).toEqual([4, -2]);
    expect(pointOf({ type: "LineString", coordinates: [[0, 0], [1, 1]] })).toBeNull();
  });
});
