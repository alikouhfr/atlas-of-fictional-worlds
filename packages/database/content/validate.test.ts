import { describe, expect, it } from "vitest";
import { seedUniverses } from "./index";
import { validateSeed } from "./validateSeed";

describe("seed universes", () => {
  it("contains exactly the four launch collections in order", () => {
    expect(seedUniverses.map((seed) => seed.slug)).toEqual(["lotr", "asoiaf", "harry-potter", "shadow-and-bone"]);
    expect(seedUniverses.map((seed) => seed.ordinal)).toEqual([1, 2, 3, 4]);
  });

  it.each(seedUniverses.map((seed) => [seed.slug, seed] as const))("%s passes content validation", (_slug, seed) => {
    const errors = validateSeed(seed);
    expect(errors).toEqual([]);
  });
});
