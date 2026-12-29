import { describe, expect, it } from "vitest";
import {
  entityHref,
  entityTypeMeta,
  isSafeRelativePath,
  normalizeSearchQuery,
  slugify,
  splitLines,
  toParagraphs
} from "./lib";

describe("slugify", () => {
  it("normalises accents, punctuation and spacing", () => {
    expect(slugify("Thé Lord of the Rings!")).toBe("the-lord-of-the-rings");
    expect(slugify("  --Malkier's  Hope--  ")).toBe("malkier-s-hope");
    expect(slugify("a".repeat(120)).length).toBe(80);
  });

  it("keeps already valid slugs stable", () => {
    expect(slugify("shadow-and-bone")).toBe("shadow-and-bone");
  });
});

describe("isSafeRelativePath", () => {
  it("accepts same-origin paths only", () => {
    expect(isSafeRelativePath("/admin/users")).toBe(true);
    expect(isSafeRelativePath("/")).toBe(true);
    expect(isSafeRelativePath("//evil.example")).toBe(false);
    expect(isSafeRelativePath("https://evil.example")).toBe(false);
    expect(isSafeRelativePath("/\\evil")).toBe(false);
    expect(isSafeRelativePath(undefined)).toBe(false);
  });
});

describe("text helpers", () => {
  it("splits blank-line separated paragraphs and drops empties", () => {
    expect(toParagraphs("One.\n\nTwo.\n\n\n\nThree.  ")).toEqual(["One.", "Two.", "Three."]);
    expect(toParagraphs("   ")).toEqual([]);
  });

  it("normalises search queries", () => {
    expect(normalizeSearchQuery("  The   SHIRE ")).toBe("the shire");
  });

  it("splits non-empty lines for list inputs", () => {
    expect(splitLines("one\n  two  \n\nthree")).toEqual(["one", "two", "three"]);
  });
});

describe("entity routes", () => {
  it("builds public urls per entity type", () => {
    expect(entityHref("lotr", "CHARACTER", "frodo-baggins")).toBe("/lotr/people/frodo-baggins");
    expect(entityHref("asoiaf", "LOCATION", "winterfell")).toBe("/asoiaf/places/winterfell");
    expect(entityHref("harry-potter", "EVENT", "battle-of-hogwarts")).toBe("/harry-potter/events/battle-of-hogwarts");
    expect(entityHref("shadow-and-bone", "ERA", "the-fold-years")).toBe("/shadow-and-bone/timeline#era-the-fold-years");
    expect(entityHref("lotr", "ARTIFACT", "the-one-ring")).toBe("/lotr/artifacts/the-one-ring");
  });
});

describe("entity route map", () => {
  it("gives every entity type a distinct public segment", () => {
    const segments = Object.values(entityTypeMeta).map((meta) => meta.segment);
    expect(new Set(segments).size).toBe(segments.length);
    expect(entityTypeMeta.CHARACTER.segment).toBe("people");
    expect(entityTypeMeta.LOCATION.segment).toBe("places");
  });
});
