import { test, expect, type Page } from "@playwright/test";
import { content } from "../src/content";

const SECTION_IDS = ["universe", "idea", "ecosystem", "connect", "agents", "showreel", "brand", "academy", "roadmap", "about", "contact"];

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  return errors;
}

const mode = (page: Page) => page.locator("html").getAttribute("data-mode");

async function toMap(page: Page) {
  await page.goto("/");
  await page.getByRole("button", { name: content.journey.skip }).click();
  await expect(page.locator("html")).toHaveAttribute("data-mode", "map", { timeout: 30_000 });
  await expect(page.locator('[data-world="hub"]')).toBeVisible({ timeout: 30_000 });
}

test.describe("journey and universe", () => {
  test("scrolling the runway reaches the map", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-mode", "intro");
    await page.waitForTimeout(800);
    const total = await page.evaluate(() => document.getElementById("universe")!.offsetHeight - innerHeight);
    for (const f of [0.5, 0.9, 1]) {
      await page.evaluate((y) => window.scrollTo(0, y), total * f);
      await page.waitForTimeout(700);
    }
    await expect(page.locator("html")).toHaveAttribute("data-mode", "map", { timeout: 30_000 });
  });

  test("Skip to the universe does it at once", async ({ page }) => {
    await toMap(page);
    expect(await mode(page)).toBe("map");
  });

  test("every world opens its panel, link matches content, Escape returns focus", async ({ page }) => {
    await toMap(page);
    for (const w of content.worlds) {
      const btn = page.locator(`[data-world="${w.id}"]`);
      await expect(btn).toBeVisible();
      await btn.click();
      const panel = page.getByRole("complementary", { name: `${w.name} details` });
      await expect(panel).toBeVisible();
      await expect(panel.getByRole("heading", { name: w.name })).toBeVisible();
      await expect(panel).toContainText(w.state);
      const link = panel.locator("a");
      if (w.href === null) {
        await expect(link).toHaveCount(0);
        await expect(panel).toContainText("Coming soon");
      } else {
        await expect(link).toHaveCount(1);
        await expect(link).toHaveAttribute("href", w.href);
        if (/^https?:/.test(w.href)) await expect(link).toHaveAttribute("target", "_blank");
      }
      await page.keyboard.press("Escape");
      await expect(panel).toHaveCount(0);
      await expect(btn).toBeFocused({ timeout: 5_000 });
    }
  });

  test("Academy has no link", async ({ page }) => {
    await toMap(page);
    await page.locator('[data-world="academy"]').click();
    const panel = page.getByRole("complementary", { name: "Academy details" });
    await expect(panel.locator("a")).toHaveCount(0);
  });

  test("an in-page world link scrolls to its section", async ({ page }) => {
    await toMap(page);
    await page.locator('[data-world="marketing"]').click();
    await page.getByRole("complementary", { name: "Marketing details" }).locator("a").click();
    await expect.poll(() => page.evaluate(() => scrollY), { timeout: 10_000 }).toBeGreaterThan(500);
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("gets the 2D list, no 3D scene", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#worlds")).toBeVisible();
    await expect(page.locator("[data-world]")).toHaveCount(content.worlds.length);
    await expect(page.locator(".universe")).toHaveCount(0);
    await page.locator('[data-world="hub"]').click();
    await expect(page.getByRole("complementary", { name: "Hub details" }).locator("a")).toHaveAttribute("href", content.worlds[0].href!);
  });
});

test.describe("page", () => {
  test("every section renders, no console errors", async ({ page }) => {
    const errors = trackErrors(page);
    await toMap(page);
    const ids = [...SECTION_IDS, ...(content.traction.confirmed ? ["traction"] : [])];
    for (const id of ids) await expect(page.locator(`#${id}`)).toHaveCount(1);
    if (!content.traction.confirmed) await expect(page.locator("#traction")).toHaveCount(0);
    for (const a of content.ecosystem.apps) await expect(page.locator(`#ecosystem-${a.id}`)).toHaveCount(1);
    for (const id of ids.slice(1)) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      await page.waitForTimeout(150);
    }
    expect(errors).toEqual([]);
  });

  test("the showreel player has a source and poster and starts", async ({ page, request }) => {
    await toMap(page);
    const v = page.locator("#showreel video[controls]");
    await v.scrollIntoViewIfNeeded();
    const src = await v.getAttribute("src");
    const poster = await v.getAttribute("poster");
    expect(src).toBeTruthy();
    expect(poster).toBeTruthy();
    expect((await request.get(new URL(src!, page.url()).href)).status()).toBe(200);
    expect((await request.get(new URL(poster!, page.url()).href)).status()).toBe(200);
    const canH264 = await v.evaluate((el) => (el as HTMLVideoElement).canPlayType('video/mp4; codecs="avc1.42E01E"') !== "");
    test.skip(!canH264, "this Chromium build has no H.264 decoder, so playback cannot be asserted");
    await v.evaluate((el) => (el as HTMLVideoElement).play());
    await expect.poll(() => v.evaluate((el) => (el as HTMLVideoElement).currentTime), { timeout: 10_000 }).toBeGreaterThan(0);
  });

  test("arrow keys step beat by beat, then section by section", async ({ page }) => {
    await page.goto("/");
    await page.locator("#universe").waitFor();
    await page.waitForTimeout(1200);
    await page.keyboard.press("ArrowDown");
    await expect.poll(() => page.evaluate(() => scrollY), { timeout: 10_000 }).toBeGreaterThan(100);
    const first = await page.evaluate(() => scrollY);
    await page.keyboard.press("ArrowDown");
    await expect.poll(() => page.evaluate(() => scrollY), { timeout: 10_000 }).toBeGreaterThan(first + 100);
    // through the last beat into the map
    for (let i = 0; i < 3; i++) {
      await page.keyboard.press("ArrowDown");
      await page.waitForTimeout(1800);
    }
    await expect(page.locator("html")).toHaveAttribute("data-mode", "map", { timeout: 30_000 });
    await page.waitForTimeout(500);
    await page.keyboard.press("ArrowDown");
    const idea = () => page.evaluate(() => Math.abs(document.getElementById("idea")!.getBoundingClientRect().top));
    await expect.poll(idea, { timeout: 10_000 }).toBeLessThan(10);
    await page.keyboard.press("ArrowUp");
    await expect.poll(() => page.evaluate(() => scrollY), { timeout: 10_000 }).toBeLessThan(10);
  });

  test("F toggles fullscreen", async ({ page }) => {
    await page.goto("/");
    await page.locator("#universe").waitFor();
    await page.waitForTimeout(1200);
    await page.keyboard.press("f");
    await expect.poll(() => page.evaluate(() => !!document.fullscreenElement), { timeout: 5_000 }).toBe(true);
    await page.keyboard.press("f");
    await expect.poll(() => page.evaluate(() => !!document.fullscreenElement), { timeout: 5_000 }).toBe(false);
  });

  test("every external href in content is well formed", () => {
    const hrefs = [
      ...content.worlds.map((w) => w.href),
      ...content.ecosystem.apps.map((a) => a.href),
      content.contact.site,
    ].filter((h): h is string => !!h && !h.startsWith("#"));
    expect(hrefs.length).toBeGreaterThan(3);
    for (const h of hrefs) {
      const u = new URL(h);
      expect(u.protocol).toBe("https:");
      expect(u.hostname).toMatch(/\.[a-z]{2,}$/);
    }
    // in-page hrefs point at a real section
    const inPage = content.worlds.map((w) => w.href).filter((h): h is string => !!h && h.startsWith("#"));
    for (const h of inPage) expect(h).toMatch(/^#[a-z-]+$/);
  });

  test("not on the page: prices", async ({ page }) => {
    await page.goto("/");
    const text = await page.locator("main").innerText();
    expect(text).not.toMatch(/€\s?\d|\d\s?€|EUR\s?\d/);
  });
});
