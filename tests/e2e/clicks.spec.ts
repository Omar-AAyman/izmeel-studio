import { expect, test, type Page } from "@playwright/test";

const LOCALES = ["en", "ar"] as const;
const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
] as const;

const NAV = ["work", "services", "process", "studio", "contact"] as const;
const WA = "wa.me/966508900221";
const EMAIL = "hello@izmeelstudio.com";

/** Settle after client navigation / hydration. */
async function ready(page: Page) {
  await page.waitForLoadState("domcontentloaded");
  // Wait for hydration so the first click is not lost.
  await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
}

for (const locale of LOCALES) {
  const other = locale === "en" ? "ar" : "en";

  for (const vp of VIEWPORTS) {
    const isMobile = vp.width < 768;

    test.describe(`${locale} @ ${vp.width}x${vp.height}`, () => {
      test.use({ viewport: { width: vp.width, height: vp.height } });

      let errors: Error[] = [];

      test.beforeEach(async ({ page }) => {
        errors = [];
        page.on("pageerror", (e) => errors.push(e));
      });

      test.afterEach(() => {
        expect(
          errors.map((e) => e.message),
          "no uncaught page errors",
        ).toEqual([]);
      });

      if (!isMobile) {
        test("header nav links navigate", async ({ page }) => {
          for (const key of NAV) {
            await page.goto(`/${locale}`);
            await ready(page);
            const link = page
              .locator('header nav[aria-label="Primary"]')
              .locator(`a[href="/${locale}/${key}"]`);
            await expect(link).toBeVisible();
            await link.click();
            await expect(page).toHaveURL(new RegExp(`/${locale}/${key}/?$`));
          }
        });
      }

      test("footer links are clickable (not covered)", async ({ page }) => {
        await page.goto(`/${locale}`);
        await ready(page);

        const footerLinks = page.locator("footer a[href]");
        const count = await footerLinks.count();
        expect(count).toBeGreaterThan(5);

        for (let i = 0; i < count; i++) {
          const link = footerLinks.nth(i);
          if (!(await link.isVisible())) continue;
          const href = await link.getAttribute("href");
          // Poll: the intro loader overlay (z-[9999]) may cover the page briefly.
          // A link that stays covered (e.g. under the WebGL canvas) still fails.
          await expect
            .poll(
              async () =>
                link.evaluate((el) => {
                  el.scrollIntoView({ block: "center", behavior: "instant" });
                  const r = el.getBoundingClientRect();
                  const top = document.elementFromPoint(
                    r.left + r.width / 2,
                    r.top + r.height / 2,
                  );
                  return !!top && (top === el || el.contains(top))
                    ? "ok"
                    : `covered by ${top?.tagName}.${String(top?.className).slice(0, 60)}`;
                }),
              { message: `footer link ${href}`, timeout: 6000 },
            )
            .toBe("ok");
        }

        const target = page.locator(`footer a[href="/${locale}/process"]`);
        await target.click();
        await expect(page).toHaveURL(new RegExp(`/${locale}/process/?$`));
      });

      test("language switch keeps the path", async ({ page }) => {
        await page.goto(`/${locale}/work`);
        await ready(page);

        let sw = page.locator(`header a[hreflang="${other}"]`).first();
        if (!(await sw.isVisible())) {
          // Header switch is hidden on small screens: use the mobile menu.
          await page.locator("header button[aria-controls]").click();
          sw = page.locator(`[role="dialog"] a[hreflang="${other}"]`);
        }
        await expect(sw).toBeVisible();
        await sw.click();
        await expect(page).toHaveURL(new RegExp(`/${other}/work/?$`));
        await expect(page.locator("html")).toHaveAttribute("lang", other);
      });

      test("service quote CTA preselects the service", async ({ page }) => {
        await page.goto(`/${locale}`);
        await ready(page);
        // Packages are hidden (B10); quote CTAs live on service cards.
        const cta = page.locator('a[href*="/contact?service=website"]').first();
        await cta.scrollIntoViewIfNeeded();
        await expect(cta).toBeVisible();
        await cta.click();
        await expect(page).toHaveURL(/\/contact\?service=website/);
        await expect(
          page.locator('input[name="service"][value="website"]'),
        ).toBeChecked();

        await page.goto(`/${locale}/contact?service=website`);
        await ready(page);
        await expect(
          page.locator('input[name="service"][value="website"]'),
        ).toBeChecked();
        await expect(
          page.locator('input[name="service"][value="saas"]'),
        ).not.toBeChecked();
      });

      test("WhatsApp and mailto links use the right values", async ({ page }) => {
        for (const path of [`/${locale}`, `/${locale}/contact`]) {
          await page.goto(path);
          await ready(page);

          const wa = page.locator('a[href*="wa.me"]');
          expect(await wa.count(), `wa.me links on ${path}`).toBeGreaterThan(0);
          for (const href of await wa.evaluateAll((els) =>
            els.map((e) => e.getAttribute("href") ?? ""),
          )) {
            expect(href).toContain(WA);
          }

          const mail = page.locator('a[href^="mailto:"]');
          expect(await mail.count(), `mailto links on ${path}`).toBeGreaterThan(0);
          for (const href of await mail.evaluateAll((els) =>
            els.map((e) => e.getAttribute("href") ?? ""),
          )) {
            expect(href).toContain(EMAIL);
          }
        }
      });

      test("unknown route shows branded 404 with home and work links", async ({ page }) => {
        const res = await page.goto(`/${locale}/this-route-does-not-exist`);
        await ready(page);
        expect(res?.status()).toBe(404);
        await expect(page.locator("h1")).toBeVisible();
        const main = page.locator("main");
        await expect(main.locator(`a[href="/${locale}"]`).first()).toBeAttached();
        const work = main.locator(`a[href="/${locale}/work"]`).first();
        await expect(work).toBeVisible();
        await work.click();
        await expect(page).toHaveURL(new RegExp(`/${locale}/work/?$`));
      });

      test("scrollWidth equals innerWidth (no sideways overflow)", async ({ page }) => {
        for (const path of ["", "/work", "/contact", "/services"]) {
          await page.goto(`/${locale}${path}`);
          await ready(page);
          const ok = await page.evaluate(
            () => document.documentElement.scrollWidth <= window.innerWidth + 1,
          );
          expect(ok, `overflow on /${locale}${path}`).toBe(true);
        }
      });

      test("any canvas lives only inside #top", async ({ page }) => {
        await page.goto(`/${locale}`);
        await ready(page);
        // Wait briefly for idle R3F load on desktop
        await page.waitForTimeout(isMobile ? 200 : 2500);
        const ok = await page.evaluate(() => {
          const canvases = Array.from(document.querySelectorAll("canvas"));
          return canvases.every((c) => Boolean(c.closest("#top")));
        });
        expect(ok).toBe(true);
      });

      test("who-it's-for slider responds to keyboard", async ({ page }) => {
        await page.goto(`/${locale}`);
        await ready(page);
        const who = page.locator("#who");
        await who.scrollIntoViewIfNeeded();
        const handle = who.locator('[role="slider"]');
        // Reduced-motion may hide the handle — skip gracefully
        if ((await handle.count()) === 0) return;
        await handle.focus();
        const before = await handle.getAttribute("aria-valuenow");
        await page.keyboard.press("ArrowRight");
        await page.waitForTimeout(200);
        const after = await handle.getAttribute("aria-valuenow");
        expect(before).not.toBeNull();
        expect(after).not.toBeNull();
        expect(before === after).toBe(false);
      });

      if (!isMobile) {
        test("services rail click advances the deck", async ({ page }) => {
          await page.goto(`/${locale}`);
          await ready(page);
          const section = page.locator("#services");
          await section.scrollIntoViewIfNeeded();
          const second = section.locator(".svc-rail button").nth(1);
          await expect(second).toBeVisible();
          await second.click();
          await page.waitForTimeout(500);
          await expect(second).toHaveAttribute("aria-current", "true");
        });
      }

      test("empty contact form validates client-side with 0 API calls", async ({ page }) => {
        await page.goto(`/${locale}/contact`);
        await ready(page);
        let apiHits = 0;
        await page.route("**/api/contact", async (route) => {
          apiHits += 1;
          await route.abort();
        });
        await page.locator('button[type="submit"]').click();
        await page.waitForTimeout(400);
        expect(apiHits).toBe(0);
        const errors = page.locator('[data-field-error], [role="alert"], .field-error, p.text-edge-teal');
        await expect(errors.first()).toBeVisible({ timeout: 3000 });
      });

      if (isMobile) {
        test("mobile menu: tap targets, Esc, navigation", async ({ page }) => {
          await page.goto(`/${locale}`);
          await ready(page);

          const opener = page.locator("header button[aria-controls]");
          await expect(opener).toBeVisible();
          await expect(opener).toHaveAttribute("aria-expanded", "false");
          await opener.click();
          await expect(opener).toHaveAttribute("aria-expanded", "true");

          const dialog = page.locator('[role="dialog"]');
          await expect(dialog).toBeVisible();

          for (const key of NAV) {
            const link = dialog.locator(`a[href="/${locale}/${key}"]`).first();
            await expect(link).toBeVisible();
            const box = await link.boundingBox();
            expect(box?.height ?? 0, `${key} height`).toBeGreaterThanOrEqual(44);
          }

          // Esc closes
          await page.keyboard.press("Escape");
          await expect(dialog).toBeHidden();
          await expect(opener).toHaveAttribute("aria-expanded", "false");

          // Click a link: navigates and menu closes
          await opener.click();
          await expect(dialog).toBeVisible();
          await dialog.locator(`a[href="/${locale}/services"]`).click();
          await expect(page).toHaveURL(new RegExp(`/${locale}/services/?$`));
          await expect(dialog).toBeHidden();
          await expect(opener).toHaveAttribute("aria-expanded", "false");
        });
      }
    });
  }
}
