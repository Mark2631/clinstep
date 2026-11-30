import { expect, test } from "@playwright/test";

async function openCommunicationSkill(page: import("@playwright/test").Page) {
  await page.goto("/");
  await page.getByRole("button", { name: /Open Clear communication in clinical teams/ }).first().click();
  await expect(page.getByRole("heading", { name: "Clear communication in clinical teams" })).toBeVisible();
}

test("communication skill shows honest governance and a separate preparation tab", async ({ page }) => {
  await openCommunicationSkill(page);

  await expect(page.getByText("Student preview · not clinically reviewed")).toBeVisible();
  await page.getByRole("button", { name: /Procedure/ }).click();

  await expect(page.getByRole("heading", { name: "Procedure and preparation" })).toBeVisible();
  await expect(page.getByText(/not an institution-approved checklist/)).toBeVisible();
  await expect(page.getByText("Situation — state what is happening now.")).toBeVisible();
  await expect(page.getByText(/SBAR is a communication framework/)).toBeVisible();
});

test("SBAR practice supports branching, sequence reconstruction and spot-the-error", async ({ page }) => {
  await openCommunicationSkill(page);
  await page.getByRole("button", { name: /Practice/ }).click();

  await page.getByRole("button", { name: "Scenario" }).click();
  await page.getByRole("button", { name: /I need help with something when you have time/ }).click();
  await expect(page.getByText("What should follow a clear Situation statement in SBAR?")).toBeVisible();

  await page.getByRole("button", { name: "Sequence" }).click();
  await page.getByRole("button", { name: "Check sequence" }).click();
  await expect(page.getByText("Review the order")).toBeVisible();

  await page.getByRole("button", { name: "Spot the error" }).click();
  await page.getByRole("button", { name: /Opening/ }).click();
  await expect(page.getByText("You found the error")).toBeVisible();
});

test("assessment results map missed questions to outcomes without a pass label", async ({ page }) => {
  await openCommunicationSkill(page);
  await page.getByRole("button", { name: /Assess/ }).click();

  await page.locator(".assessment-question").nth(0).locator("label").nth(0).click();
  await page.locator(".assessment-question").nth(1).locator("label").nth(0).click();
  await page.locator(".assessment-question").nth(2).locator("label").nth(0).click();
  await page.getByRole("button", { name: /Submit assessment/ }).click();

  await expect(page.getByText("Revisit these outcomes:")).toBeVisible();
  await expect(page.getByText(/This is a knowledge check only. It is not a pass/)).toBeVisible();
  await expect(page.getByText("Not classified")).toBeVisible();
});

test("student can prepare a separate clinical content concern report", async ({ page }) => {
  await openCommunicationSkill(page);
  await page.getByRole("button", { name: /Report a clinical content concern/ }).click();

  await expect(page.getByText(/Do not include patient names/)).toBeVisible();
  await expect(page.getByLabel("Urgency")).toBeVisible();
  await expect(page.getByLabel("Where is the issue?")).toBeVisible();
  await page.getByLabel("Urgency").selectOption("urgent");
  await page.getByLabel("Describe the concern").fill("The linked source appears to have changed and needs checking.");
  await expect(page.getByRole("button", { name: "Prepare report" })).toBeEnabled();
});

test("My Learning keeps per-skill lesson, practice and assessment history locally", async ({ page }) => {
  await openCommunicationSkill(page);
  await page.getByRole("button", { name: /Mark lesson complete/ }).click();
  await page.getByRole("button", { name: /Practice/ }).click();
  await page.getByRole("button", { name: "Spot the error" }).click();
  await page.getByRole("button", { name: /Opening/ }).click();
  await page.getByRole("button", { name: /Assess/ }).click();
  await page.locator(".assessment-question").nth(0).locator("label").nth(0).click();
  await page.locator(".assessment-question").nth(1).locator("label").nth(0).click();
  await page.locator(".assessment-question").nth(2).locator("label").nth(0).click();
  await page.getByRole("button", { name: /Submit assessment/ }).click();
  await page.locator("#primary-navigation").getByRole("button", { name: "My learning" }).click();

  await expect(page.getByRole("heading", { name: "Skill Passport" })).toBeVisible();
  await expect(page.locator(".skill-passport")).toContainText("Knowledge checked");
  await expect(page.locator(".skill-passport")).toContainText("1 lesson");
  await expect(page.locator(".skill-passport")).toContainText("1 practice attempt");
  await expect(page.locator(".skill-passport")).toContainText("1 knowledge check");
  await expect(page.locator(".skill-passport")).toContainText("No educator observation recorded");
  await expect(page.getByText(/not a clinical competency logbook or credential/)).toBeVisible();

  await page.reload();
  await page.locator("#primary-navigation").getByRole("button", { name: "My learning" }).click();
  await expect(page.locator(".skill-passport")).toContainText("1 practice attempt");
  await expect(page.locator(".skill-passport")).toContainText("1 knowledge check");
});

test("browser-local data cannot award educator-observed mastery", async ({ page }) => {
  await page.addInitScript(() => {
    window.localStorage.setItem("clinstep-mvp-v1", JSON.stringify({
      completed: [],
      lastCourse: null,
      lastLesson: 0,
      scores: {},
      savedCourses: [],
      skillProgress: {
        "clinical-communication": {
          masteryState: "educator_observed",
          updatedAt: "2026-11-30T00:00:00.000Z",
          lessonsCompleted: [],
          practiceAttempts: [],
          assessmentAttempts: [],
          educatorSignoff: {
            by: "Student entered name",
            qualification: "Student entered qualification",
            date: "2026-11-30"
          }
        }
      }
    }));
  });
  await page.goto("/");
  await page.locator("#primary-navigation").getByRole("button", { name: "My learning" }).click();

  const row = page.locator(".skill-passport-row").filter({ hasText: "Clear communication in clinical teams" });
  await expect(row).toContainText("Knowledge checked");
  await expect(row).not.toContainText("Educator observed");
  await expect(row).toContainText("No educator observation recorded");
});
