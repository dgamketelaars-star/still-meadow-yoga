// End-to-end checks for the live behaviour of this demo site.
// Run: npm run build && npm run test:e2e   (or: npm run test:e2e -- <deployed url>)
import { startSite, launch, runner, commonDesktop, commonMobile } from "./harness.mjs";
const { base: BASE, stop } = await startSite("/still-meadow-yoga/");
const b = await launch(); const { t, ok, done } = runner();
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
const errors = []; p.on("pageerror", (e) => errors.push(e.message)); p.on("console", (m) => m.type() === "error" && errors.push(m.text()));
await p.goto(BASE, { waitUntil: "load" }); await p.waitForSelector("h1");
await commonDesktop(p, t, ok);
await t("schedule Book fills class + day, focuses name", async () => {
  await p.click("button[aria-label='Book Yin Yoga on Saturday']");
  await p.waitForTimeout(900);
  ok((await p.inputValue("#class")) === "Yin Yoga", "class " + await p.inputValue("#class"));
  ok((await p.inputValue("#day")) === "Saturday", "day");
  ok((await p.evaluate(() => document.activeElement.id)) === "name", "focus");
});
await t("day select disabled until class chosen; options match class", async () => {
  await p.selectOption("#class", "");
  ok(await p.isDisabled("#day"), "disabled");
  await p.selectOption("#class", "Vinyasa Flow");
  const opts = await p.$$eval("#day option", (o) => o.map((x) => x.value).filter(Boolean));
  ok(opts.join() === "Tuesday,Friday", opts.join());
});
await t("validation: errors + focus, then success + reset", async () => {
  await p.selectOption("#class", "");
  await p.click("button[type=submit]");
  ok((await p.locator(".field-error").count()) === 3, "3 errors");
  ok((await p.evaluate(() => document.activeElement.id)) === "name", "focus name");
  await p.fill("#name", "Noor Bakker"); await p.fill("#email", "noor@example.com"); await p.selectOption("#class", "Hatha Yoga");
  ok((await p.locator(".field-error").count()) === 0, "cleared");
  await p.selectOption("#day", "Thursday");
  await p.click("button[type=submit]");
  await p.waitForSelector("text=Thank you, Noor");
  ok((await p.textContent("#book")).includes("Hatha Yoga on Thursday"), "summary");
  await p.click("text=Book another class");
  ok((await p.inputValue("#class")) === "" && (await p.evaluate(() => document.activeElement.id)) === "name", "reset");
});
await t("no console errors", async () => ok(errors.length === 0, errors.join(" | ")));
await commonMobile(b, BASE, t, ok);
await b.close(); stop(); done();
