import { chromium } from "playwright";
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
p.on("pageerror", console.error);
p.on("console", (m) => {
  if (m.type() === "error") console.log(m.text().slice(0, 500));
});
await p.goto(process.env.TEST_URL || "http://localhost:3000");
await p.waitForTimeout(4000);
await p.screenshot({ path: "/tmp/studio.jpg" });
await p.setViewportSize({ width: 390, height: 844 });
await p.waitForTimeout(1800);
await p.screenshot({ path: "/tmp/phone.jpg" });
await p.setViewportSize({ width: 1280, height: 780 });
await p.reload();
await p.locator(".boot").waitFor({ state: "hidden" });
for (const [idx, n] of [
  "Projects",
  "Achievements",
  "Sports",
  "Infrastructure",
  "Panorama",
].entries()) {
  await p.locator(".progress button").nth([2, 5, 6, 4, 9][idx]).click();
  await p.waitForTimeout(1600);
  await p.screenshot({ path: "/tmp/studio-" + n + ".jpg" });
}
await b.close();
