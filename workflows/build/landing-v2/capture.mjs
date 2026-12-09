import { chromium } from "@playwright/test";
import { fileURLToPath } from "node:url";
import path from "node:path";

const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../../public/media/screens");
const shots = [
  ["rayda", "https://rustamg16.github.io/rayda-concept/"],
  ["homerizz", "https://rustamg16.github.io/homerizz/"],
  ["uske", "https://rustamg16.github.io/uske/"],
  ["homerizz-team", "https://rustamg16.github.io/homerizz/team/"],
  ["homerizz-hub", "https://rustamg16.github.io/homerizz/hub"],
  ["universe", "https://convenium.at/universe/"],
];
const browser = await chromium.launch({ headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
for (const [name, url] of shots) {
  for (const wait of [4000, 9000]) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
    const page = await ctx.newPage();
    try {
      await page.goto(url, { waitUntil: "load", timeout: 45000 });
      await page.waitForTimeout(wait);
      await page.screenshot({ path: path.join(out, `${name}.jpg`), type: "jpeg", quality: 82 });
      console.log("ok", name, wait);
      await ctx.close();
      break;
    } catch (e) {
      console.log("fail", name, wait, String(e).slice(0, 120));
      await ctx.close();
    }
  }
}
await browser.close();
