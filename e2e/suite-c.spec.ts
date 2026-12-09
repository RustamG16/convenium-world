import { test, expect, type Page } from "@playwright/test";
import { content } from "../src/content";
import { SECTION_IDS } from "./sections";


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
  await expect(page.locator(`#${content.universeWindow.id}`)).toBeInViewport({ timeout: 30_000 });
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
    const before = await page.evaluate(() => scrollY);
    await page.locator('[data-world="intake"]').click();
    await page.getByRole("complementary", { name: "Intake details" }).locator("a").click();
    await expect.poll(() => page.evaluate(() => scrollY), { timeout: 10_000 }).toBeGreaterThan(before + 500);
  });

  test("an in-page link inside the expanded window closes it first, then scrolls", async ({ page }) => {
    await toMap(page);
    await page.getByRole("button", { name: content.universeWindow.expand }).click();
    await expect(page.locator(".uw-frame[data-expanded]")).toHaveCount(1);
    await page.locator('[data-world="intake"]').click();
    await page.getByRole("complementary", { name: "Intake details" }).locator("a").click();
    await expect(page.locator(".uw-frame[data-expanded]")).toHaveCount(0);
    await expect
      .poll(() => page.evaluate(() => Math.abs(document.getElementById("ecosystem-intake")!.getBoundingClientRect().top)), { timeout: 10_000 })
      .toBeLessThan(200);
  });

  test("Marketing opens ./marketing/ in a new tab and the demo loads, same origin only", async ({ page, context }) => {
    await toMap(page);
    const m = content.worlds.find((w) => w.id === "marketing")!;
    expect(m.href).toBe("./marketing/");
    await page.locator('[data-world="marketing"]').click();
    const link = page.getByRole("complementary", { name: "Marketing details" }).locator("a");
    await expect(link).toHaveAttribute("href", "./marketing/");
    await expect(link).toHaveAttribute("target", "_blank");
    const [tab] = await Promise.all([context.waitForEvent("page"), link.click()]);
    const foreign: string[] = [];
    const origin = new URL(page.url()).origin;
    tab.on("request", (r) => { if (!r.url().startsWith(origin) && !/^(data|blob):/.test(r.url())) foreign.push(r.url()); });
    await tab.waitForLoadState("domcontentloaded");
    expect(new URL(tab.url()).pathname).toBe("/marketing/");
    await expect(tab.getByText("Demo: sample data").first()).toBeVisible({ timeout: 30_000 });
    await expect(tab.locator("canvas").first()).toBeVisible({ timeout: 30_000 });
    await tab.waitForTimeout(1500);
    await tab.close();
    expect(foreign).toEqual([]);
  });

  test("coming-soon worlds have no link", async ({ page }) => {
    await toMap(page);
    for (const w of content.worlds.filter((x) => x.state === "Coming soon" && x.href === null)) {
      await page.locator(`[data-world="${w.id}"]`).click();
      await expect(page.getByRole("complementary", { name: `${w.name} details` }).locator("a")).toHaveCount(0);
      await page.keyboard.press("Escape");
    }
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
    for (const id of SECTION_IDS) await expect(page.locator(`section#${id}`)).toHaveCount(1);
    if (!content.traction.confirmed) await expect(page.locator("#traction")).toHaveCount(0);
    for (const a of content.ecosystem.apps) await expect(page.locator(`#ecosystem-${a.id}`)).toHaveCount(1);
    for (const id of SECTION_IDS.slice(2)) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      await page.waitForTimeout(120);
    }
    expect(errors).toEqual([]);
  });

  test("window: Expand fills the screen, Close returns to the same scroll position", async ({ page }) => {
    await toMap(page);
    await page.evaluate(() => document.getElementById("universe-window")!.scrollIntoView());
    await page.waitForTimeout(400);
    // bring the bar into view first (a real visitor clicks a visible button), then note where the page stands
    await page.getByRole("button", { name: content.universeWindow.expand }).scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const y = await page.evaluate(() => scrollY);
    await page.getByRole("button", { name: content.universeWindow.expand }).click();
    const frame = page.locator(".uw-frame");
    await expect(frame).toHaveAttribute("data-expanded");
    const box = await frame.boundingBox();
    expect(box!.width).toBeGreaterThanOrEqual(1270);
    expect(box!.height).toBeGreaterThanOrEqual(710);
    await page.locator('[data-world="design"]').click();
    await expect(page.getByRole("complementary", { name: "Design details" })).toBeVisible();
    await page.locator(".uw-bar").getByRole("button", { name: content.universeWindow.close }).click();
    await expect(frame).not.toHaveAttribute("data-expanded");
    await expect.poll(() => page.evaluate(() => scrollY), { timeout: 5_000 }).toBeGreaterThan(y - 4);
    expect(Math.abs((await page.evaluate(() => scrollY)) - y)).toBeLessThanOrEqual(4);
    // Escape does the same (first Escape closes the panel, the next the window)
    await page.getByRole("button", { name: content.universeWindow.expand }).click();
    await expect(frame).toHaveAttribute("data-expanded");
    await page.keyboard.press("Escape"); // closes the open panel
    await page.keyboard.press("Escape"); // closes the window
    await expect(frame).not.toHaveAttribute("data-expanded", { timeout: 5_000 });
    expect(Math.abs((await page.evaluate(() => scrollY)) - y)).toBeLessThanOrEqual(4);
  });

  test("window: Open on convenium.at is a new-tab link", async ({ page }) => {
    await toMap(page);
    const link = page.getByRole("link", { name: content.universeWindow.openLabel });
    await expect(link).toHaveAttribute("href", content.universeWindow.link);
    await expect(link).toHaveAttribute("target", "_blank");
  });

  test("FAQ items open with the keyboard", async ({ page }) => {
    await page.goto("/");
    const first = page.locator(`#${content.faq.id} button[aria-expanded]`).first();
    await first.scrollIntoViewIfNeeded();
    await first.focus();
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await page.keyboard.press("Enter");
    await expect(first).toHaveAttribute("aria-expanded", "true");
    const region = page.getByRole("region", { name: content.faq.items[0].q });
    await expect(region).toBeVisible();
    await expect(region).toContainText(content.faq.items[0].a);
    await page.keyboard.press("Space");
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await expect(region).toBeHidden();
  });

  test("ecosystem: More opens the detail of an app", async ({ page }) => {
    await page.goto("/");
    const row = page.locator("#ecosystem-hub");
    await row.scrollIntoViewIfNeeded();
    const more = row.locator("button.more-btn");
    await more.focus();
    await page.keyboard.press("Enter");
    await expect(more).toHaveAttribute("aria-expanded", "true");
    await expect(row).toContainText(content.ecosystem.apps[0].detail.what);
  });

  test("ecosystem: the screenshot aligns to the top of every row", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");
    await page.locator("#ecosystem").scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    for (const a of content.ecosystem.apps) {
      const d = await page.evaluate((id) => {
        const row = document.getElementById(`ecosystem-${id}`)!;
        return row.querySelector(".shot")!.getBoundingClientRect().top - row.getBoundingClientRect().top;
      }, a.id);
      expect(d).toBeLessThan(40);
    }
  });

  test("the section index lists every section and jumps", async ({ page }) => {
    await toMap(page);
    const nav = page.getByRole("navigation", { name: "Sections" });
    await expect(nav.locator("a")).toHaveCount(SECTION_IDS.length);
    await nav.getByRole("link", { name: "Risks" }).click();
    await expect.poll(() => page.evaluate((id) => Math.abs(document.getElementById(id)!.getBoundingClientRect().top), content.risks.id), { timeout: 10_000 }).toBeLessThan(40);
    await expect(nav.getByRole("link", { name: "Risks" })).toHaveAttribute("aria-current", "location");
  });

  test("risks are paired rows", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(`#${content.risks.id} .risk-row`)).toHaveCount(content.risks.items.length);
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
    test.setTimeout(120_000);
    await page.goto("/");
    await page.locator("#universe").waitFor();
    await page.waitForTimeout(1200);
    await page.keyboard.press("ArrowDown");
    await expect.poll(() => page.evaluate(() => scrollY), { timeout: 10_000 }).toBeGreaterThan(100);
    const first = await page.evaluate(() => scrollY);
    await page.keyboard.press("ArrowDown");
    await expect.poll(() => page.evaluate(() => scrollY), { timeout: 10_000 }).toBeGreaterThan(first + 100);
    // through the last beat into the map
    for (let i = 0; i < 2; i++) {
      await page.keyboard.press("ArrowDown");
      await page.waitForTimeout(1800);
    }
    await expect(page.locator("html")).toHaveAttribute("data-mode", "map", { timeout: 30_000 });
    await page.waitForTimeout(500);
    await page.keyboard.press("ArrowDown");
    const top = (id: string) => () => page.evaluate((i) => Math.abs(document.getElementById(i)!.getBoundingClientRect().top), id);
    await expect.poll(top(content.summary.id), { timeout: 10_000 }).toBeLessThan(10);
    await page.keyboard.press("PageDown");
    await expect.poll(top(content.universeWindow.id), { timeout: 10_000 }).toBeLessThan(10);
    await page.keyboard.press("PageDown");
    await expect.poll(top(content.problem.id), { timeout: 10_000 }).toBeLessThan(10);
    await page.keyboard.press("PageUp");
    await expect.poll(top(content.universeWindow.id), { timeout: 10_000 }).toBeLessThan(10);
    await page.keyboard.press("ArrowUp");
    await expect.poll(top(content.summary.id), { timeout: 10_000 }).toBeLessThan(10);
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
      content.universeWindow.link,
      content.contact.site,
    ].filter((h): h is string => !!h && !h.startsWith("#") && !h.startsWith("."));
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
