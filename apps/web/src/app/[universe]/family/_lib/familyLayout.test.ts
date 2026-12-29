import { describe, expect, it } from "vitest";
import { familyTreesByUniverse } from "../_data/familyTrees";
import { layoutFamily } from "./familyLayout";

const trees = Object.entries(familyTreesByUniverse).flatMap(([universe, volume]) =>
  volume.trees.map((tree) => ({ universe, tree }))
);

describe("family tree graphs", () => {
  it("provides at least two stemmata for each of the four universes", () => {
    expect(Object.keys(familyTreesByUniverse)).toEqual(["lotr", "asoiaf", "harry-potter", "shadow-and-bone"]);
    for (const volume of Object.values(familyTreesByUniverse)) {
      expect(volume.trees.length).toBeGreaterThanOrEqual(2);
    }
  });

  it.each(trees.map(({ universe, tree }) => [`${universe}/${tree.id}`, tree] as const))(
    "lays out every person with stable, finite geometry for %s",
    (_label, tree) => {
      const layout = layoutFamily(tree.persons, tree.unions);
      expect(Object.keys(layout.persons).sort()).toEqual(tree.persons.map((person) => person.id).sort());
      for (const person of tree.persons) {
        const box = layout.persons[person.id];
        expect(box.x).toBeGreaterThan(0);
        expect(box.y).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(layout.width);
        expect(box.y + box.height).toBeLessThanOrEqual(layout.height);
        expect(box.generation).toBeGreaterThanOrEqual(0);
      }
      expect(layout.unions.length).toBe(tree.unions.length);
      expect(layout.width).toBeGreaterThan(300);
      expect(layout.height).toBeGreaterThan(150);
    }
  );

  it("keeps generations strictly below their parents in every lineage", () => {
    for (const { tree } of trees) {
      const layout = layoutFamily(tree.persons, tree.unions);
      for (const union of tree.unions) {
        const childGeneration = Math.min(...union.children.map((child) => layout.persons[child].generation));
        const parentGeneration = Math.max(...union.partners.map((partner) => layout.persons[partner].generation));
        expect(childGeneration).toBe(parentGeneration + 1);
      }
    }
  });
});
