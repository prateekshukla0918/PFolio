import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await b.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(12000);
  const errors = [];
  page.on("pageerror", (e) => console.log(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 300));
  });
  page.on("response", (r) => {
    if (r.status() > 399) console.log(r.status(), r.url());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  const origin = process.env.TEST_URL || "http://localhost:3000";
  for (const route of ["/", "/recruiter"]) {
    await page.goto(origin + route);
    if (route === "/") await page.locator(".boot").waitFor({ state: "hidden" });
    else await page.waitForLoadState("networkidle");
    for (const [width, height] of [
      [1440, 900],
      [390, 844],
      [768, 1024],
      [320, 568],
      [844, 390],
    ]) {
      await page.setViewportSize({ width, height });
      await page.waitForTimeout(350);
      const snap = async (name) => {
        await page.screenshot({ path: "/tmp/" + name + width + ".jpg" });
        const overflow = await page.evaluate(() =>
          Array.from(
            document.querySelectorAll(
              "html,dialog[open],.cases,.cv,.profile,.selector,.study,.quick,.wires",
            ),
          )
            .filter((e) => e.scrollWidth > e.clientWidth + 2)
            .map((e) => e.className || e.tagName),
        );
        if (overflow.length) errors.push(name + width + " " + overflow);
      };
      if (route === "/") {
        await snap("studio");
        await page.getByRole("button", { name: "View Projects" }).click();
        await snap("case");
        await page.getByRole("button", { name: "Close", exact: true }).click();
      } else {
        await snap("cv");
        for (const name of ["DeployForge", "Medicare", "InferenceGrid"]) {
          await page.getByRole("button", { name, exact: true }).click();
          const section = page.locator(".study");
          await section.getByRole("button").nth(1).click();
          await section.locator(".wires button").last().click();
          await page
            .locator(".blueprint")
            .evaluate((e) => e.scrollIntoView({ block: "center" }));
          await snap(name);
          await page.evaluate(() => window.scrollTo(0, 0));
        }
      }
      console.log(route, width);
    }
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
