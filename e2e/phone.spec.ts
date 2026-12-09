import { test, expect } from "@playwright/test";
import { content } from "../src/content";
import { SECTION_IDS } from "./sections";

test("390 px: the 2D list, panels, no console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("/");
  await expect(page.locator("#worlds")).toBeAttached();
  await expect(page.locator(".universe")).toHaveCount(0);
  await expect(page.locator("[data-world]")).toHaveCount(content.worlds.length);
  const hub = page.locator('[data-world="hub"]');
  await hub.scrollIntoViewIfNeeded();
  await hub.click();
  const panel = page.getByRole("complementary", { name: "Hub details" });
  await expect(panel.locator("a")).toHaveAttribute("href", content.worlds[0].href!);
  await page.keyboard.press("Escape");
  await expect(panel).toHaveCount(0);
  await expect(hub).toBeFocused();
  expect(errors).toEqual([]);
});

test("390 px: every section renders and there is no sideways scroll", async ({ page }) => {
  await page.goto("/");
  for (const id of SECTION_IDS) {
    await expect(page.locator(`section#${id}`)).toHaveCount(1);
  }
  await expect(page.getByRole("navigation", { name: "Sections" })).toBeHidden();
  // walk the page so every reveal has fired, then measure
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 700) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(60);
  }
  await page.waitForTimeout(800);
  const res = await page.evaluate(() => {
    const over = [...document.querySelectorAll("main *")]
      .filter((e) => !e.closest("svg") && !e.closest(".stage"))
      .filter((e) => {
        const r = e.getBoundingClientRect();
        return r.width > 0 && (r.right > innerWidth + 1 || r.left < -1);
      })
      .map((e) => String(e.getAttribute("class") || e.tagName))
      .slice(0, 8);
    return { sw: document.documentElement.scrollWidth, bw: document.body.scrollWidth, over, iw: document.documentElement.clientWidth };
  });
  expect(res.sw).toBeLessThanOrEqual(res.iw);
  expect(res.bw).toBeLessThanOrEqual(res.iw);
  expect(res.over).toEqual([]);
});
