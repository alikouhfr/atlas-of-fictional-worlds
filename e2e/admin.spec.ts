import { expect, test, type Page } from "@playwright/test";

const studio = "http://localhost:3001";
const admin = "http://localhost:3002";
const web = "http://localhost:3000";

const adminEmail = process.env["SEED_ADMIN_EMAIL"] ?? "admin@atlas.local";
const adminPassword = process.env["SEED_ADMIN_PASSWORD"] ?? "atlas-admin-local-2026";
const editorEmail = process.env["SEED_EDITOR_EMAIL"] ?? "editor@atlas.local";
const editorPassword = process.env["SEED_EDITOR_PASSWORD"] ?? "atlas-editor-local-2026";

const signIn = async (page: Page, base: string, email: string, password: string, button: RegExp): Promise<void> => {
  await page.goto(`${base}/login`);
  await page.locator("#email").fill(email);
  await page.locator("#password").fill(password);
  await page.getByRole("button", { name: button }).click();
  await page.waitForLoadState("networkidle");
};

test.describe("World Studio", () => {
  test("requires a session", async ({ page }) => {
    await page.goto(`${studio}/lotr`);
    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByRole("button", { name: /Sign in/ })).toBeVisible();
  });

  test("editor signs in and browses workspace structures", async ({ page }) => {
    await signIn(page, studio, editorEmail, editorPassword, /Sign in to the Studio/);
    await expect(page).not.toHaveURL(/\/login/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: "The Lord of the Rings" }).first()).toBeVisible();
    await page.getByRole("link", { name: "The Lord of the Rings" }).first().click();
    await expect(page).toHaveURL(/\/lotr$/);
    await expect(page.getByRole("navigation", { name: /Workspace for/ })).toBeVisible();
    await page.getByRole("link", { name: "Map plate" }).click();
    await expect(page).toHaveURL(/\/lotr\/map$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.getByRole("link", { name: "Relations" }).click();
    await expect(page).toHaveURL(/\/lotr\/relations$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.getByRole("link", { name: "Sources & references" }).click();
    await expect(page).toHaveURL(/\/lotr\/sources$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.getByRole("link", { name: "Revision history" }).click();
    await expect(page).toHaveURL(/\/lotr\/revisions$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("editor cannot enter Administration", async ({ page }) => {
    await signIn(page, admin, editorEmail, editorPassword, /Sign in to Administration/);
    await page.waitForTimeout(1200);
    const allowed = await page.locator("text=The state of the atlas.").count();
    expect(allowed).toBe(0);
    await expect(page.getByText(/Administrator access is required|Only administrators|cannot sign in here/i).first()).toBeVisible();
  });
});

test.describe("Administration", () => {
  test("requires an administrator session", async ({ page }) => {
    await page.goto(`${admin}/`);
    await expect(page).toHaveURL(/\/login/);
  });

  test("administrator sees dashboard, users and universes", async ({ page }) => {
    await signIn(page, admin, adminEmail, adminPassword, /Sign in to Administration/);
    await expect(page).toHaveURL(new RegExp(`${admin}/?$`));
    await expect(page.getByRole("heading", { level: 1 })).toContainText("The state of the atlas.");
    await expect(page.getByRole("link", { name: "Users & roles" })).toBeVisible();

    await page.getByRole("link", { name: "Users & roles" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Users & permissions");
    await expect(page.getByText(adminEmail).first()).toBeVisible();
    await expect(page.getByRole("button", { name: "Create account" })).toBeVisible();

    await page.getByRole("link", { name: "Universes" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Collection configurations");
    await expect(page.locator("main li", { hasText: "The Lord of the Rings" }).first()).toBeVisible();
    await expect(page.locator("main li", { hasText: "A Song of Ice and Fire" }).first()).toBeVisible();

    await page.getByRole("link", { name: "Revisions" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Revision history");
    await expect(page.getByRole("link", { name: "All collections" })).toBeVisible();
  });

  test("collection visibility hides and restores public pages", async ({ page, request }) => {
    await signIn(page, admin, adminEmail, adminPassword, /Sign in to Administration/);
    await page.goto(`${admin}/universes`);
    const row = page.locator("main li", { hasText: "Harry Potter" }).first();

    await row.getByRole("button", { name: "In review" }).click();
    await expect(page.getByRole("status")).toContainText("REVIEW");
    const hidden = await request.get(`${web}/harry-potter`);
    expect(hidden.status()).toBe(404);

    const restoreRow = page.locator("main li", { hasText: "Harry Potter" }).first();
    await restoreRow.getByRole("button", { name: "Publish" }).click();
    await expect(page.getByRole("status")).toContainText("PUBLISHED");
    const visible = await request.get(`${web}/harry-potter`);
    expect(visible.status()).toBe(200);
  });
});
