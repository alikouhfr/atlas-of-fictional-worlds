import type { EntityType } from "@atlas/domain";
import { describe, expect, it } from "vitest";
import type { GraphNodeInput } from "../_types/graph";
import { graphLanes, layoutGraph, laneOfType } from "./graphLayout";

const sample: GraphNodeInput[] = [
  { id: "c1", type: "CHARACTER", name: "Arya", slug: "arya" },
  { id: "c2", type: "CHARACTER", name: "Bran", slug: "bran" },
  { id: "l1", type: "LOCATION", name: "Winterfell", slug: "winterfell" },
  { id: "f1", type: "FACTION", name: "House Stark", slug: "house-stark" },
  { id: "e1", type: "EVENT", name: "Red Wedding", slug: "red-wedding" },
  { id: "a1", type: "ARTIFACT", name: "Ice", slug: "ice" }
];

describe("graph layout", () => {
  it("assigns every entity type to a lane", () => {
    const types: EntityType[] = ["CHARACTER", "LOCATION", "FACTION", "EVENT", "ERA", "ARTIFACT", "SPECIES", "STORY"];
    for (const type of types) {
      expect(laneOfType(type)).toBeGreaterThanOrEqual(0);
      expect(laneOfType(type)).toBeLessThan(graphLanes.length);
    }
  });

  it("places every node and separates lanes horizontally", () => {
    const positions = layoutGraph(sample);
    expect(Object.keys(positions)).toHaveLength(sample.length);
    const xs = new Set(Object.values(positions).map((p) => p.x));
    expect(xs.size).toBe(4);
    expect(positions.c1.y).not.toBe(positions.c2.y);
    expect(positions.c1.x).toBe(positions.c2.x);
    expect(positions.f1.x).toBe(positions.l1.x);
    const coords = Object.values(positions).map((p) => `${p.x}:${p.y}`);
    expect(new Set(coords).size).toBe(sample.length);
  });
});
