import { chromium } from "playwright";
const b = await chromium.launch({ channel: "chrome" });
const page = await b.newPage();
await page.goto((process.env.TEST_URL || "http://localhost:3000") + "/recruiter");
await page.waitForLoadState("networkidle");
const links = new Set();
for (const name of ["InferenceGrid", "DeployForge", "Medicare"]) {
  await page.getByRole("button", { name, exact: true }).click();
  await page.locator(".study").waitFor();
  for (const u of await page
    .locator('a[href^="https"]')
    .evaluateAll((nodes) => nodes.map((n) => n.href)))
    links.add(u);
}
for (const u of links) {
  try {
    const r = await page.request.get(u, { timeout: 8000 });
    console.log(u, r.status(), r.url().split("?")[0]);
    if (r.ok() && u.endsWith("vercel.app/")) {
      const tab = await b.newPage();
      await tab.goto(u, { timeout: 15000, waitUntil: "domcontentloaded" });
      await tab.waitForTimeout(2500);
      await tab.screenshot({
        path: "/tmp/" + u.split("//")[1].split(".")[0] + ".jpg",
      });
      await tab.close();
    }
  } catch {
    console.log("No response", u);
  }
}
await b.close();
