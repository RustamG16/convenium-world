import { chromium } from "@playwright/test";
const [,, out = "quick", sel = ""] = process.argv;
const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
p.on("console", (m) => m.type() === "error" && console.log("ERR", m.text()));
await p.goto("http://localhost:5180/");
await p.waitForTimeout(800);
await p.getByRole("button", { name: /skip/i }).click();
await p.waitForTimeout(3500);
await p.evaluate(() => document.getElementById("universe-window").scrollIntoView());
await p.waitForTimeout(7000);
await p.screenshot({ path: `${out}-1.png` });
if (sel) {
  await p.locator(`[data-world="${sel}"]`).click();
  await p.waitForTimeout(2500);
  await p.screenshot({ path: `${out}-2.png` });
}
await b.close();
