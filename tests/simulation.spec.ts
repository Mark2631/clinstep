import { expect, test } from "@playwright/test";

test("simulation studio supports prebrief, guided decisions and formative debrief", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Simulate" }).click();

  await expect(page.getByRole("heading", { name: "Practise the conversation before the pressure." })).toBeVisible();
  await page.getByRole("button", { name: "Begin scenario" }).click();
  await expect(page.getByRole("heading", { name: "Enter the scenario with a clear purpose." })).toBeVisible();
  await expect(page.getByText("This is a fictional learning exercise, not a real patient encounter.")).toBeVisible();
  await page.getByRole("button", { name: "Start simulation" }).click();

  const choices = [
    /Ask for a structured handover/,
    /Name what is unconfirmed/,
    /^A Situation → Background/
  ];
  const headings = ["Clarify the handover", "Make uncertainty visible", "Structure the message"];

  for (let index = 0; index < 3; index += 1) {
    await expect(page.getByRole("heading", { name: headings[index] })).toBeVisible();
    await page.getByRole("button", { name: choices[index] }).click();
    await page.getByRole("button", { name: "Check response" }).click();
    await expect(page.getByText("Aligned with this learning objective")).toBeVisible();
    await page.getByRole("button", { name: index === 2 ? "Finish simulation" : "Next decision" }).click();
  }

  await expect(page.getByRole("heading", { name: "Make the learning carry forward." })).toBeVisible();
  await expect(page.getByText("3 / 3")).toBeVisible();
  await expect(page.getByText(/not a score of competence/i)).toBeVisible();
  await page.getByRole("button", { name: "Back to simulation library" }).click();
  await expect(page.getByText("Completed runs")).toBeVisible();
  await expect(page.getByRole("heading", { name: "The incomplete handover" })).toBeVisible();
  await page.getByRole("button", { name: "My learning" }).first().click();
  await expect(page.getByRole("heading", { name: "Simulation practice" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Open Simulation Studio" })).toBeVisible();
});

test("faculty preview makes clinical review and publication gates explicit", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Simulate" }).click();
  await page.getByRole("button", { name: "Faculty preview" }).click();
  await expect(page.getByRole("heading", { name: "Build practice that can be trusted." })).toBeVisible();
  await expect(page.getByText("This scenario is not approved teaching content.")).toBeVisible();
  await expect(page.getByText("Clinical content review")).toBeVisible();
  await expect(page.getByText("Publication approval")).toBeVisible();
  await page.getByRole("button", { name: "Return to learner view" }).click();
  await expect(page.getByRole("heading", { name: "Practise the conversation before the pressure." })).toBeVisible();
});
