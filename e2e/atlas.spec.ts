import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const universes = [
  { slug: "lotr", title: "The Lord of the Rings", marker: "Bag End" },
  { slug: "asoiaf", title: "A Song of Ice and Fire", marker: "Winterfell" },
  { slug: "harry-potter", title: "Harry Potter", marker: "Hogwarts" },
  { slug: "shadow-and-bone", title: "Shadow and Bone", marker: "Os Alta" }
];

const overflowWidth = async (page: import("@playwright/test").Page): Promise<number> =>
  page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test.describe("public Atlas", () => {
  test("landing presents exactly the four volumes", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Four invented worlds");
    const links = page.locator('a[href^="/"]').filter({ has: page.locator("h3") });
    for (const universe of universes) {
      await expect(page.locator(`a[href="/${universe.slug}"]`).first()).toBeVisible();
    }
    await expect(page.getByText("The Lord of the Rings").first()).toBeVisible();
    await expect(page.getByText("Shadow and Bone").first()).toBeVisible();
    expect(await links.count()).toBeGreaterThanOrEqual(4);
    await expect(page.locator('[href="/marvel"], [href="/star-wars"], [href="/dune"]')).toHaveCount(0);
  });

  for (const universe of universes) {
    test(`${universe.title}: overview, tabs and index pages render`, async ({ page }) => {
      await page.goto(`/${universe.slug}`);
      await expect(page.getByRole("heading", { level: 1 })).toContainText(universe.title.split(" ").slice(-1)[0] === "Fire" ? "Song of Ice and Fire" : universe.title);
      const nav = page.getByRole("navigation", { name: /Volume sections|Sections/i });
      if (await nav.count()) {
        await expect(nav.getByRole("link", { name: /Map/i }).first()).toBeVisible();
      }
      for (const section of ["people", "places", "factions", "timeline", "graph", "map", "archive"]) {
        const response = await page.goto(`/${universe.slug}/${section}`);
        expect(response?.status(), `/${universe.slug}/${section}`).toBe(200);
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      }
    });
  }

  test("entity detail, relations and sources are linked", async ({ page }) => {
    await page.goto("/lotr/people");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.getByRole("link", { name: "Frodo Baggins" }).first().click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Frodo Baggins");
    await expect(page.getByRole("heading", { name: "Sources" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Connections" })).toBeVisible();
    const sourceLink = page.locator('section[aria-labelledby="sources-title"] a[target="_blank"]').first();
    if (await sourceLink.count()) {
      await expect(sourceLink).toHaveAttribute("href", /^https?:\/\//);
    }
    await page.getByRole("link", { name: /^Samwise Gamgee/ }).first().click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Samwise Gamgee");
  });

  test("search finds entries across the atlases", async ({ page }) => {
    await page.goto("/search?q=Frodo");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: /Frodo Baggins/ }).first()).toBeVisible();
    await page.locator('input[name="q"]').fill("Winterfell");
    await page.getByRole("button", { name: /Search/i }).click();
    await expect(page).toHaveURL(/\/search\?q=Winterfell/);
    await expect(page.getByRole("link", { name: /Winterfell/ }).first()).toBeVisible();
  });

  test("family trees render a genealogy graph for every volume", async ({ page }) => {
    for (const [slug, title] of [
      ["lotr", "The Lord of the Rings"],
      ["asoiaf", "A Song of Ice and Fire"],
      ["harry-potter", "Harry Potter"],
      ["shadow-and-bone", "Shadow and Bone"]
    ]) {
      await page.goto(`/${slug}/family`);
      await expect(page.getByRole("heading", { level: 1, name: "Family trees" })).toBeVisible();
      await expect(page.getByText(`Family trees · ${title}`)).toBeVisible();
      const trees = page.locator('section[id^="tree-"]');
      expect(await trees.count()).toBeGreaterThanOrEqual(2);
      expect(await page.locator(".family-node").count()).toBeGreaterThanOrEqual(7);
      expect(await page.locator(".family-tree-svg").count()).toBeGreaterThanOrEqual(2);
      await page.locator(".family-node").first().click();
      await expect(page.getByText("Selected person").first()).toBeVisible();
    }
  });

  test("family tree selection updates the reading note", async ({ page }) => {
    await page.goto("/harry-potter/family");
    const firstTree = page.locator('section[id^="tree-"]').first();
    await firstTree.getByRole("button", { name: /Ginny Weasley/ }).click();
    await expect(firstTree).toContainText("Ginny Weasley");
    await expect(firstTree.locator(".family-tree-detail")).toContainText("Only daughter");
  });

  test("map renders originals markers and a selected place panel", async ({ page }) => {
    await page.goto("/lotr/map");
    await expect(page.getByRole("heading", { name: "Illustrated plate" })).toBeVisible();
    await expect(page.locator(".atlas-plate-label").first()).toBeVisible({ timeout: 25_000 });
    expect(await page.locator(".atlas-plate-label").count()).toBeGreaterThanOrEqual(8);
    await expect(page.locator(".atlas-plate-frame canvas")).toHaveCount(1);
    const region = page.locator('[aria-label^="Interactive map"]');
    await expect(region).toBeVisible();
    await expect(page.locator(".atlas-place-marker").first()).toBeVisible({ timeout: 20_000 });
    expect(await page.locator(".atlas-place-marker").count()).toBeGreaterThanOrEqual(8);
    const marker = page.locator(`.atlas-place-marker[aria-label^="The Shire"]`);
    await marker.locator(".dot").click();
    await expect(page.getByRole("heading", { name: "Selected place" })).toBeVisible();
    await expect(page.locator("aside h3").first()).toHaveText("The Shire");
    await expect(page.getByRole("link", { name: /Open the entry/ }).first()).toBeVisible();
    await expect(page.getByText(/Original cartography/i).first()).toBeVisible();
  });

  test("relation graph selects entries and filters threads", async ({ page }) => {
    await page.goto("/lotr/graph");
    await expect(page.locator(".react-flow__node").first()).toBeVisible({ timeout: 20_000 });
    expect(await page.locator(".react-flow__node").count()).toBeGreaterThanOrEqual(25);
    await page.locator("#graph-jump").selectOption({ label: "Frodo Baggins" });
    await expect(page.getByRole("heading", { name: "Selected entry" })).toBeVisible();
    await expect(page.locator("aside h3")).toHaveText("Frodo Baggins");
    await expect(page.getByRole("link", { name: /Open the entry/ })).toHaveAttribute("href", "/lotr/people/frodo-baggins");
    const status = page.getByText(/entries shown/);
    const before = await status.textContent();
    await page.getByRole("button", { name: /^Place & region$/ }).click();
    await expect(status).not.toHaveText(before ?? "");
    await page.getByRole("button", { name: "Reset view" }).click();
    await page.locator("#relation-kind").selectOption("KINSHIP");
    await expect(status).toContainText("threads shown");
  });

  test("timeline groups events under eras", async ({ page }) => {
    await page.goto("/lotr/timeline");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const eras = page.locator('section[id^="era-"]');
    expect(await eras.count()).toBeGreaterThanOrEqual(4);
    await expect(page.getByRole("link", { name: /All eras/ }).first()).toBeVisible();
  });

  test("mobile widths do not overflow horizontally", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const path of ["/", "/lotr", "/lotr/map", "/lotr/graph", "/lotr/timeline", "/asoiaf", "/harry-potter", "/shadow-and-bone", "/search?q=ring"]) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      await page.locator("h1").first().waitFor();
      if (path.endsWith("/map") || path.endsWith("/graph")) {
        await page.locator(".atlas-place-marker, .react-flow__node").first().waitFor({ timeout: 25_000 }).catch(() => undefined);
      }
      await page.waitForTimeout(400);
      const overflow = await overflowWidth(page);
      expect(overflow, `${path} at 390px`).toBeLessThanOrEqual(2);
    }
  });

  test("landing and one overview pass critical accessibility checks", async ({ page }) => {
    for (const path of ["/", "/lotr"]) {
      await page.goto(path);
      const results = await new AxeBuilder({ page }).analyze();
      const critical = results.violations.filter((violation) => violation.impact === "critical");
      expect(critical, `${path}: ${critical.map((v) => v.id).join(", ")}`).toEqual([]);
    }
  });
});
