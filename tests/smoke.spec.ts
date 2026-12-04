import { expect, test } from "@playwright/test";

test("a learner can open a skill, rehearse a scenario and complete a knowledge check", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Open Hand hygiene in healthcare/ }).first().click();

  await expect(page.getByRole("heading", { name: "Hand hygiene in healthcare" })).toBeVisible();
  await page.getByRole("button", { name: /Rehearse/ }).click();
  await expect(page.locator(".practice-question")).toBeVisible();
  await page.locator(".practice-option").nth(1).click();
  await page.getByRole("button", { name: "Check answer" }).click();
  await expect(page.locator(".practice-lab-feedback")).toBeVisible();
  await page.getByRole("button", { name: /Continue to knowledge check/ }).click();

  const answers = page.locator('.assessment-question input[type="radio"]');
  await expect(answers).toHaveCount(3);
  for (let i = 0; i < 3; i += 1) {
    await answers.first().check();
    await page.getByRole("button", { name: "Check answer" }).click();
    if (i < 2) await page.getByRole("button", { name: /Next question/ }).click();
    else await page.getByRole("button", { name: /Finish assessment/ }).click();
  }
  await expect(page.locator(".assessment-result")).toContainText("KNOWLEDGE CHECK RESULT");
});

test("lesson progress and assessment results survive a page reload", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Open Hand hygiene in healthcare/ }).first().click();
  await page.getByRole("button", { name: /Mark lesson complete/ }).click();
  await expect(page.locator(".lesson-heading")).toContainText("LESSON 02");

  await page.reload();
  await page.getByRole("button", { name: "Continue learning" }).click();
  await expect(page.locator(".lesson-heading")).toContainText("LESSON 02");
  await page.locator("#primary-navigation").getByRole("button", { name: "My learning" }).click();
  await expect(page.locator(".learning-summary")).toContainText("1");
});

test("skill search returns results and gives a useful empty state", async ({ page }) => {
  await page.goto("/");
  await page.locator("#primary-navigation").getByRole("button", { name: "Explore skills" }).click();

  const search = page.getByRole("textbox", { name: "Search skills, topics and learning resources" });
  await search.fill("Vital signs");
  await expect(page.getByRole("heading", { name: "Vital signs: a guided introduction" })).toBeVisible();

  await search.fill("zz-no-skill-matches-this");
  await expect(page.getByText("No skills match these filters.")).toBeVisible();
  await page.getByRole("button", { name: /Clear search and filters/ }).click();
  await expect(page.getByText("6 skills")).toBeVisible();
});

test("course practice state does not leak into another course", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Open Hand hygiene in healthcare/ }).first().click();
  await page.getByRole("button", { name: /Rehearse/ }).click();
  await page.locator(".practice-option").first().click();
  await page.getByRole("button", { name: "Check answer" }).click();
  await expect(page.locator(".practice-lab-feedback")).toBeVisible();

  await page.getByRole("button", { name: /Back to skill library/ }).click();
  await page.getByRole("button", { name: /Open Clear communication in clinical teams/ }).first().click();
  await page.getByRole("button", { name: /Rehearse/ }).click();
  await expect(page.locator(".practice-lab-feedback")).toHaveCount(0);
});

test("keyboard users can skip to main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip-link")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
});

test("mobile navigation exposes its expanded state", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Toggle navigation" });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#primary-navigation")).toHaveClass(/sidebar-open/);
});

test("student profile is saved locally and restored after reload", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "My profile" }).click();
  await page.getByLabel("Full name").fill("Pilot Student");
  await page.getByLabel("Year of study").selectOption("Year 2");
  await page.getByRole("button", { name: /Save profile/ }).click();

  await expect(page.getByRole("button", { name: "Open profile" })).toContainText("Pilot");
  await page.reload();
  await page.getByRole("button", { name: "Open profile" }).click();
  await expect(page.getByLabel("Full name")).toHaveValue("Pilot Student");
  await expect(page.getByLabel("Year of study")).toHaveValue("Year 2");
});
