import { expect, test } from "@playwright/test";

test("a learner can open a course, practise a scenario and submit an assessment", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Open Hand hygiene in healthcare/ }).first().click();

  await expect(page.getByRole("heading", { name: "Hand hygiene in healthcare" })).toBeVisible();
  await page.getByRole("button", { name: /Practice/ }).click();
  await expect(page.locator(".practice-question")).toBeVisible();
  await page.locator(".practice-option").nth(1).click();
  await expect(page.locator(".practice-feedback")).toBeVisible();
  await page.getByRole("button", { name: /Continue to assessment/ }).click();

  const answers = page.locator('.assessment-question input[type="radio"]');
  await expect(answers).toHaveCount(9);
  for (let i = 0; i < 3; i += 1) {
    await answers.nth(i * 3).check();
  }
  await page.getByRole("button", { name: /Submit assessment/ }).click();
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

test("course search returns results and gives a useful empty state", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Explore courses" }).click();
  await page.getByRole("button", { name: "All courses" }).click();

  const search = page.getByRole("textbox", { name: "Search courses and skills" });
  await search.fill("Vital signs");
  await expect(page.getByRole("heading", { name: "Vital signs: a guided introduction" })).toBeVisible();

  await search.fill("zz-no-course-matches-this");
  await expect(page.getByText("No courses match that search.")).toBeVisible();
  await page.getByRole("button", { name: /Clear search and filters/ }).click();
  await expect(page.getByText("6 learning paths")).toBeVisible();
});

test("course practice state does not leak into another course", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Open Hand hygiene in healthcare/ }).first().click();
  await page.getByRole("button", { name: /Practice/ }).click();
  await page.locator(".practice-option").first().click();
  await expect(page.locator(".practice-feedback")).toBeVisible();

  await page.getByRole("button", { name: /Back to learning library/ }).click();
  await page.getByRole("button", { name: /Open Clear communication in clinical teams/ }).first().click();
  await page.getByRole("button", { name: /Practice/ }).click();
  await expect(page.locator(".practice-feedback")).toHaveCount(0);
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
