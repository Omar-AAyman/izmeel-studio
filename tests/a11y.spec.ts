import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

test.use({ viewport: { width: 1440, height: 900 } });

const PAGES = [
  "/en",
  "/ar",
  "/en/contact",
  "/en/work",
  "/en/work/concept-nakheel-dental",
] as const;

async function ready(page: Page) {
  await page.waitForLoadState("domcontentloaded");
  await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
}

for (const path of PAGES) {
  test(`a11y: no serious/critical violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    await ready(page);

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();

    // Serious/critical only: minor/moderate are reported but do not fail the run.
    const blocking = results.violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical",
    );

    expect(
      blocking.map((v) => ({
        id: v.id,
        impact: v.impact,
        help: v.help,
        nodes: v.nodes.slice(0, 3).map((n) => n.target.join(" ")),
      })),
    ).toEqual([]);
  });
}
