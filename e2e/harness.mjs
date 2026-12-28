// Small test harness shared by the end-to-end checks in this folder.
// - Starts `vite preview` on the production build (unless a URL is given).
// - Launches Chromium through Playwright.
// - Prints PASS/FAIL per check and sets a non-zero exit code on failure.
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/** Base URL to test. Pass one as argument or BASE_URL to test a deployed site. */
export async function startSite(basePath) {
  const given = process.argv[2] || process.env.BASE_URL;
  if (given) return { base: given.endsWith("/") ? given : given + "/", stop: () => {} };

  const port = Number(process.env.PORT || 4300);
  const vite = path.join(root, "node_modules", "vite", "bin", "vite.js");
  const server = spawn(process.execPath, [vite, "preview", "--port", String(port), "--strictPort"], { cwd: root, stdio: "ignore" });
  const base = `http://localhost:${port}${basePath}`;
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(base)).ok) return { base, stop: () => server.kill() }; } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  server.kill();
  throw new Error(`Preview server did not start on ${base}. Run "npm run build" first.`);
}

/** Uses Playwright's Chromium, or a local Chrome when CHROME_PATH is set. */
export const launch = () =>
  chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});

/** `t(name, fn)` runs an async check, `check(name, pass, info)` records a result, `ok` asserts. */
export function runner() {
  let pass = 0, fail = 0;
  const report = (name, passed, info = "") => {
    passed ? pass++ : fail++;
    console.log(`${passed ? "PASS" : "FAIL"}  ${name}${!passed && info ? "  - " + info : ""}`);
  };
  const t = async (name, fn) => {
    try { await fn(); report(name, true); } catch (e) { report(name, false, e.message.split("\n")[0]); }
  };
  const ok = (cond, msg) => { if (!cond) throw new Error(msg); };
  const done = () => {
    console.log(`\n${pass} passed, ${fail} failed`);
    if (fail) process.exitCode = 1;
  };
  return { t, ok, check: report, done };
}

/** Presses Tab on a fresh page and waits for the skip link to slide into view. */
export async function skipLinkShows(p) {
  await p.bringToFront();
  await p.keyboard.press("Tab");
  return p.waitForFunction(() => {
    const a = document.activeElement;
    return a && a.textContent.includes("Skip") && a.getBoundingClientRect().top >= 0;
  }, null, { timeout: 2000 }).then(() => true, () => false);
}

/** Checks every one-page site gets: one h1, skip link, anchors, images. */
export async function commonDesktop(p, t, ok) {
  await t("single h1", async () => ok((await p.locator("h1").count()) === 1, "h1 count"));
  await t("skip link visible on first Tab", async () => {
    ok(await skipLinkShows(p), "skip link not focused or still off screen");
  });
  await t("in-page links point to existing sections", async () => {
    const hrefs = await p.$$eval("a[href^='#']", (as) => [...new Set(as.map((a) => a.getAttribute("href")))]);
    for (const h of hrefs) ok((await p.locator(h).count()) === 1, "missing " + h);
  });
  await t("all images load (including lazy ones)", async () => {
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 100)); } scrollTo(0, 0); });
    await p.waitForTimeout(800);
    const broken = await p.$$eval("img", (imgs) => imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src));
    ok(broken.length === 0, broken.join(", "));
  });
}

/** Phone checks: overflow, menu behaviour, touch targets, reduced motion. */
export async function commonMobile(b, base, t, ok) {
  const m = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const mp = await m.newPage();
  await mp.goto(base, { waitUntil: "load" }); await mp.waitForSelector("h1");
  await t("phone: no horizontal overflow at 390px", async () => {
    const w = await mp.evaluate(() => document.documentElement.scrollWidth); ok(w <= 390, "scrollWidth " + w);
  });
  if (await mp.locator("#menu-button").count()) await t("phone: menu sets aria-expanded, Esc closes, focus returns", async () => {
    await mp.click("#menu-button");
    ok((await mp.getAttribute("#menu-button", "aria-expanded")) === "true", "expanded");
    await mp.keyboard.press("Escape");
    ok((await mp.locator("#mobile-menu").count()) === 0, "closed");
    ok((await mp.evaluate(() => document.activeElement.id)) === "menu-button", "focus");
  });
  await t("phone: touch targets at least 44px", async () => {
    const small = await mp.$$eval("a, button, select, input:not(.sr-only)", (els) => els.filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.height < 44 && !e.textContent.includes("Skip"); }).map((e) => `${(e.textContent || e.id).trim().slice(0, 20)} ${Math.round(e.getBoundingClientRect().height)}`));
    ok(small.length === 0, small.join(", "));
  });
  await m.close();
  const rm = await b.newContext({ reducedMotion: "reduce" });
  const rp = await rm.newPage(); await rp.goto(base, { waitUntil: "load" });
  await t("reduced motion: heading visible immediately", async () => {
    await rp.waitForSelector("h1"); await rp.waitForTimeout(100);
    ok((await rp.$eval("h1", (h) => getComputedStyle(h).opacity)) === "1", "opacity");
  });
  await rm.close();
}
