import { chromium } from "@playwright/test";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
await p.goto("http://localhost:5180/");
await p.waitForTimeout(1500);
console.log(await p.evaluate(() => [...document.querySelectorAll("body *")].filter((e) => e.getBoundingClientRect().right > 400 && !e.closest("svg")).slice(0, 12).map((e) => e.tagName + "." + (e.className?.baseVal ?? e.className) + " " + Math.round(e.getBoundingClientRect().right)).join("\n")));
await b.close();
