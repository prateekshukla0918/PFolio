import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({ viewport: { width: 1360, height: 820 } });
  p.setDefaultTimeout(10000);
  const errors = [];
  p.on("pageerror", (e) => {
    console.error(e);
    errors.push(e);
  });
  const url = process.env.TEST_URL || "http://localhost:3000";
  await p.goto(url);
  const click = (name) =>
    p.getByRole("button", { name, exact: true }).first().click();
  const key = (k) => p.keyboard.press(k);
  await p.locator(".boot").waitFor({ state: "hidden" });
  await p.locator("canvas").waitFor();
  await p.waitForTimeout(1900);
  console.log(
    "Chrome frame sample",
    await p.evaluate(async () => {
      let count = 0;
      const start = performance.now();
      while (performance.now() - start < 1200) {
        await new Promise(requestAnimationFrame);
        count++;
      }
      return {
        fps: Math.round((count * 1000) / (performance.now() - start)),
        heapMB: Math.round(performance.memory.usedJSHeapSize / 1048576),
      };
    }),
  );
  await click("View Projects");
  await click("DeployForge");
  await click("Traffic switch");
  await click("Promote green →");
  await click("Simulate failure →");
  await key("Escape");
  await click("Studio settings");
  await click("Cyberpunk");
  assert.equal(await p.evaluate(() => localStorage.getItem("studio")), "1");
  await click("Luxury");
  await click("Close");
  const file = p.waitForEvent("download");
  await p.locator("article a[download]").click();
  assert.match((await file).suggestedFilename(), /pdf/);
  await p.mouse.click(940, 350);
  await p.locator(".os").waitFor();
  const bar = p.locator(".titlebar strong").first();
  const rect = await bar.boundingBox();
  await p.mouse.move(rect.x + 50, rect.y + 12);
  await p.mouse.down();
  await p.mouse.move(rect.x + 100, rect.y + 40, { steps: 3 });
  await p.mouse.up();
  assert.ok((await bar.boundingBox()).x > rect.x);
  await click("Minimize");
  await click("Restore Projects");
  await click("Maximize");
  await click("Close app");
  await click("Terminal");
  await p.locator("input").fill("whoami");
  await key("Enter");
  await p.getByText("Prateek Shukla", { exact: true }).first().waitFor();
  await key("ArrowUp");
  assert.equal(await p.locator("input").inputValue(), "whoami");
  await click("Exit desktop");
  await click("Explore");
  await p.mouse.move(310, 340);
  await p.mouse.down();
  await p.mouse.move(610, 320);
  await p.mouse.up();
  await click("Tour");
  await click("Enter My World");
  await click("View About");
  await p.locator("dialog[open]").waitFor();
  await key("Escape");
  await key("ArrowRight");
  await click("Open PrateekOS");
  await p.locator(".os").waitFor();
  await key("Escape");
  console.log("desktop OK");
  await p.setViewportSize({ width: 390, height: 844 });
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.reload();
  await p.locator("canvas").waitFor();
  await p.locator(".boot").waitFor({ state: "hidden" });
  await click("View Projects");
  await click("Medicare");
  await click("Consultation");
  await click("Close");
  await p.locator("header a").click();
  await p.locator(".cv").waitFor();
  assert(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  );
  console.log("mobile OK");
  await p.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await p.goto(url);
  await p.locator(".cv").waitFor();
  assert.equal(errors.length, 0);
  console.log("fallback OK");
} finally {
  await b.close();
}
