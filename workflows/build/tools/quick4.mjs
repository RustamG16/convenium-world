import { chromium, devices } from "@playwright/test";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
await p.goto("http://localhost:5180/");
await p.waitForTimeout(1500);
const hub = p.locator('[data-world="hub"]');
await hub.scrollIntoViewIfNeeded();
await p.waitForTimeout(800);
console.log(await p.evaluate(() => { const e = document.querySelector('[data-world="hub"]'); const r = e.getBoundingClientRect(); const t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return JSON.stringify({ y: scrollY, r, hit: t && (t.className || t.tagName), sh: document.documentElement.scrollHeight }); }));
for (const y of [3000, 4500, 4700]) { await p.evaluate((v) => scrollTo(0, v), y); await p.waitForTimeout(700); console.log("scrollTo", y, "->", await p.evaluate(() => [scrollY, document.getElementById("worlds").getBoundingClientRect().top, document.getElementById("universe-window").getBoundingClientRect().top])); }
await b.close();
