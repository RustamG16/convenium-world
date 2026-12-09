// Presentation screenshots (run with the dev server on :5180): node workflows/build/tools/shots.mjs
import { chromium } from "@playwright/test";
import { content } from "../../../src/content.ts";
const dir = new URL("../data/presentation-shots/", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const args = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"];
const b = await chromium.launch({ args });
const to = async (p, id, off = 0) => {
  await p.evaluate(([i, o]) => { const e = document.getElementById(i); window.scrollTo(0, e.getBoundingClientRect().top + scrollY - o); }, [id, off]);
  await p.waitForTimeout(1400);
};
const walk = async (p) => { const h = await p.evaluate(() => document.documentElement.scrollHeight); for (let y = 0; y < h; y += 600) { await p.evaluate((v) => scrollTo(0, v), y); await p.waitForTimeout(60); } };

{
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("http://localhost:5180/");
  await p.waitForTimeout(2500);
  await p.evaluate(() => scrollTo(0, innerHeight * 0.6));
  await p.waitForTimeout(1500);
  await p.screenshot({ path: `${dir}01-journey-start.png` });
  await walk(p);
  await to(p, content.universeWindow.id, 0);
  await p.waitForFunction(() => document.querySelector("canvas"), null, { timeout: 30000 });
  await p.waitForTimeout(9000);
  await p.screenshot({ path: `${dir}02-universe-window.png` });
  await p.getByRole("button", { name: content.universeWindow.expand }).click();
  await p.waitForTimeout(9000);
  await p.locator('[data-world="marketing"]').click();
  await p.waitForTimeout(7000);
  await p.screenshot({ path: `${dir}03-window-expanded-ship-panel.png` });
  await p.keyboard.press("Escape");
  await p.getByRole("button", { name: content.universeWindow.close }).click();
  await p.waitForTimeout(800);
  await to(p, content.summary.id);
  await p.screenshot({ path: `${dir}04-summary.png` });
  await to(p, content.howItWorks.id);
  await p.screenshot({ path: `${dir}05-how-it-works.png` });
  await to(p, "ecosystem-marketing", 80);
  await p.locator("#ecosystem-marketing").getByRole("button", { name: /More/ }).click();
  await p.waitForTimeout(900);
  await p.screenshot({ path: `${dir}06-ecosystem-more.png` });
  await to(p, content.businessModel.id);
  await p.screenshot({ path: `${dir}07-business-model.png` });
  await to(p, content.risks.id);
  await p.screenshot({ path: `${dir}08-risks.png` });
  await to(p, content.company.id);
  await p.screenshot({ path: `${dir}09-company.png` });
  await to(p, content.faq.id);
  await p.locator(`#${content.faq.id} button`).nth(1).click();
  await p.waitForTimeout(700);
  await p.screenshot({ path: `${dir}10-faq-open.png` });
}
{
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await p.goto("http://localhost:5180/");
  await p.waitForTimeout(1500);
  await walk(p);
  await to(p, content.summary.id);
  await p.screenshot({ path: `${dir}11-phone-summary.png` });
  await to(p, content.risks.id);
  await p.screenshot({ path: `${dir}12-phone-risks.png` });
}
await b.close();
