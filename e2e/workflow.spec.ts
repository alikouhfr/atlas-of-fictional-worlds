import { expect, test, type Page } from "@playwright/test";

const studio = "http://localhost:3001";
const admin = "http://localhost:3002";
const web = "http://localhost:3000";

const adminEmail = process.env["SEED_ADMIN_EMAIL"] ?? "admin@atlas.local";
const adminPassword = process.env["SEED_ADMIN_PASSWORD"] ?? "atlas-admin-local-2026";
const editorEmail = process.env["SEED_EDITOR_EMAIL"] ?? "editor@atlas.local";
const editorPassword = process.env["SEED_EDITOR_PASSWORD"] ?? "atlas-editor-local-2026";

const login = async (page: Page, base: string, email: string, password: string, label: RegExp): Promise<void> => {
  await page.goto(`${base}/login`);
  await page.locator("#email").fill(email);
  await page.locator("#password").fill(password);
  await page.getByRole("button", { name: label }).click();
  await page.waitForLoadState("networkidle");
};

test.describe("draft → moderation → publication → removal", () => {
  test("an editor drafts a record, an admin publishes it, readers see it, then it is unpublished and deleted", async ({
    page
  }) => {
    const suffix = Date.now().toString(36);
    const slug = `e2e-cartographer-${suffix}`;
    const name = `E2E Cartographer ${suffix}`;
    const summary = "A temporary test entry created by the end-to-end suite to verify the authoring and moderation path.";
    const body =
      "This entry exists only for the duration of one automated check. It travels from the Studio's character editor into the Administration moderation queue and, once approved, onto the public Atlas before being unpublished and removed again.";

    // 1. Draft in the World Studio as an editor.
    await login(page, studio, editorEmail, editorPassword, /Sign in to the Studio/);
    await page.goto(`${studio}/lotr/characters/new`);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/New character/i);
    await page.locator("#name").fill(name);
    await page.locator("#slug").fill(slug);
    await page.locator("#status").selectOption("DRAFT");
    await page.locator("#summary").fill(summary);
    await page.locator("#body").fill(body);
    await page.getByRole("button", { name: "Create character" }).click();
    await expect(page).toHaveURL(new RegExp(`/lotr/characters/${slug}$`));

    const publicDraft = await page.request.get(`${web}/lotr/people/${slug}`);
    expect(publicDraft.status()).toBe(404);

    // 2. It appears in the admin moderation queue and is published there.
    await login(page, admin, adminEmail, adminPassword, /Sign in to Administration/);
    await page.goto(`${admin}/moderation`);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Moderation");
    const queueRow = page.locator("tbody tr", { hasText: name });
    await expect(queueRow).toBeVisible();
    await queueRow.getByRole("button", { name: "Publish" }).click();
    await expect(page.getByRole("status")).toContainText("PUBLISHED");
    await expect(page.locator("tbody tr", { hasText: name })).toHaveCount(0);

    // 3. The entry is now live on the public Atlas.
    await page.goto(`${web}/lotr/people/${slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
    await expect(page.getByText(summary)).toBeVisible();

    // 4. Unpublish from the published view; the public page disappears again.
    await page.goto(`${admin}/moderation?view=published`);
    const publishedRow = page.locator("tbody tr", { hasText: name });
    await expect(publishedRow).toBeVisible();
    await publishedRow.getByRole("button", { name: "Unpublish" }).click();
    await expect(page.getByRole("status")).toContainText("REVIEW");
    const afterUnpublish = await page.request.get(`${web}/lotr/people/${slug}`);
    expect(afterUnpublish.status()).toBe(404);

    // 5. The session already has Studio access (Administrators can author), so the temporary entry is deleted there.
    await page.goto(`${studio}/lotr/characters/${slug}`);
    page.once("dialog", (dialog) => {
      void dialog.accept();
    });
    await page.getByRole("button", { name: "Delete this entry" }).click();
    await expect(page).toHaveURL(/\/lotr\/characters(\?|$)/);
    await page.goto(`${studio}/lotr/characters`);
    await expect(page.getByText(name)).toHaveCount(0);

    // 6. The deletion is recorded in the audit trail.
    await page.goto(`${admin}/revisions?universe=lotr`);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Revision history");
    await expect(page.locator("tbody tr", { hasText: name }).first()).toBeVisible();
  });
});
