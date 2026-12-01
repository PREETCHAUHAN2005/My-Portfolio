const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const { mkdir } = require("node:fs/promises");
const path = require("node:path");
const { setTimeout: delay } = require("node:timers/promises");
const { chromium } = require("playwright-core");

const origin = "http://127.0.0.1:4173";
const sources = {
  notebook: "https://www.kaggle.com/code/preetchauhan19/cat-classifier",
  resume: "https://drive.google.com/file/d/17MQ_y2X0O305tj8a9m7PQmO9gVA3HRSW/view",
};
const slugs = ["cat-image-classifier", "annotateiq", "omclaw-bot", "stellaris-hackathon", "devtinder", "open-source"];

async function checkLayout(page) {
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    "Page overflows horizontally at " + page.viewportSize().width + "px");
}

async function checkAccessibility(page) {
  await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
  const violations = await page.evaluate(async () => {
    const result = await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] });
    return result.violations.map(({ id, nodes }) => [id, nodes.map((node) => node.target)]);
  });
  assert.deepEqual(violations, []);
}

async function navigate(page, label, id, mobile) {
  if (mobile) await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: label, exact: true }).click();
  await page.waitForFunction((id) => location.hash === "#" + id && document.activeElement.id === id, id);
}

async function reportEvidenceAccess(page) {
  // External providers can challenge CI traffic. Report their responses independently of UI assertions.
  const urls = await page.locator(".resume-link, #prompts a[target], #work a[target], #skills a[target]")
    .evaluateAll((links) => [...new Set(links.map((link) => link.href))]);
  await Promise.all(urls.map(async (url) => {
    try {
      const response = await page.request.get(url, { timeout: 15000 });
      const title = (await response.text()).match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1];
      console.log("Evidence", response.status(), url, (title || "").trim().replace(/\s+/g, " ").slice(0,130));
    } catch {
      console.log("Evidence request unavailable", url);
    }
  }));
}

async function checkViewport(browser, viewport, mobile) {
  const page = await browser.newPage({ viewport, reducedMotion: "reduce", hasTouch: mobile });
  const runtimeErrors = [];
  page.on("pageerror", (error) => runtimeErrors.push(error.message));
  // The smallest layout is also exercised with web fonts unavailable below.
  await page.goto(origin);
  await page.getByRole("heading", { name: "Preet Chauhan." }).waitFor();
  await page.evaluate(() => document.fonts.ready);
  await checkLayout(page);
  await checkAccessibility(page);
  assert.equal(await page.getByRole("link", { name: "Résumé", exact: true }).getAttribute("href"), sources.resume);
  assert.equal(await page.getByRole("link", { name: "Kaggle notebook", exact: true }).getAttribute("href"), sources.notebook);

  if (!mobile) await reportEvidenceAccess(page);
  if (process.env.SCREENSHOT_DIR) {
    await mkdir(process.env.SCREENSHOT_DIR, { recursive: true });
    await page.screenshot({ path: path.join(process.env.SCREENSHOT_DIR, viewport.width + "-home.png") });
  }
  await page.keyboard.press("Tab");
  assert.equal(await page.locator(":focus").innerText(), "Skip to content");
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => document.activeElement.id === "main");

  const compare = page.getByRole("group", { name: "Compare classifier models" });
  assert.equal(await page.locator(".sample-grid .correct").count(), 40);
  await compare.getByRole("button", { name: "2 layers" }).focus();
  await page.keyboard.press("Space");
  assert.match(await page.locator(".score").innerText(), /72%/);
  assert.equal(await page.locator(".sample-grid .correct").count(), 36);
  await page.getByRole("link", { name: "Read the classifier case study" }).click();
  await page.getByRole("heading", { name: "Cat Image Classifier", exact: true, level: 1 }).waitFor();
  assert.match(await page.locator(".case-metrics").innerText(), /98\.6%/);
  await page.reload();
  await page.getByRole("heading", { name: "My contribution" }).waitFor();
  await checkLayout(page);
  await checkAccessibility(page);

  const note = page.getByRole("button", { name: "Expand Prepare the inputs" });
  await note.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  await dialog.waitFor();
  await page.keyboard.press("ArrowRight");
  assert.equal(await dialog.locator("#note-title").innerText(), "Compare the networks");
  await page.keyboard.press("Escape");
  assert.equal(await dialog.count(), 0);
  assert.equal(await note.evaluate((el) => el === document.activeElement), true);

  if (mobile) {
    const open = page.getByRole("button", { name: "Open menu" });
    await open.focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Escape");
    assert.equal(await open.evaluate((el) => el === document.activeElement), true);
  }
  await navigate(page, "Prompts", "prompts", mobile);
  assert.equal(await page.locator("#prompts article").count(), 2);
  assert.match(await page.getByRole("link", { name: "Read the prompt source for AnnotateIQ" }).getAttribute("href"), /src\/lib\/agents\.ts#L64-L148$/);
  assert.match(await page.getByRole("link", { name: "Read the prompt source for OM Claw" }).getAttribute("href"), /src\/agents\/agent\.ts#L85-L115$/);
  await navigate(page, "Experience", "about", mobile);
  await navigate(page, "Projects", "work", mobile);
  const filters = page.getByRole("group", { name: "Filter projects" });
  await filters.getByRole("button", { name: "Full stack" }).click();
  assert.equal(await page.locator(".project-list li").count(), 2);
  await filters.getByRole("button", { name: "All", exact: true }).click();
  assert.equal(await page.locator(".project-list li").count(), slugs.length);
  await navigate(page, "Coursework", "skills", mobile);
  assert.equal(await page.getByRole("link", { name: /certificate$/ }).count(), 3);
  await navigate(page, "Contact", "contact", mobile);
  await page.locator(".contact-form summary").click();
  await page.getByRole("button", { name: "Open email draft" }).click();
  assert.equal(await page.locator("input[name=name]").evaluate((el) => el.validity.valueMissing), true);
  await checkLayout(page);
  for (const slug of slugs) {
    await page.goto(origin + "/work/" + slug);
    await page.getByRole("heading", { name: "My contribution" }).waitFor();
    await checkLayout(page);
  }
  assert.deepEqual(runtimeErrors, []);
  console.log(viewport.width + " × " + viewport.height + ": navigation, evidence links, six deep links, keyboard, dialog, contact validation, overflow and axe checks passed");
  await page.close();
}

async function main() {
  const server = spawn(process.execPath, ["node_modules/vite/bin/vite.js", "preview", "--host", "127.0.0.1", "--port", "4173", "--strictPort"], { stdio: "inherit" });
  let browser;
  try {
    let ready = false;
    for (let attempt = 0; attempt < 50 && !ready; attempt++) {
      ready = await fetch(origin).then((response) => response.ok).catch(() => false);
      if (!ready) await delay(100);
    }
    assert.ok(ready, "The built portfolio did not start");
    browser = await chromium.launch({ executablePath: process.env.CHROME_BIN || "/usr/bin/google-chrome" });
    await checkViewport(browser, { width: 1440, height: 900 }, false);
    await checkViewport(browser, { width: 390, height: 844 }, true);
    for (const width of [320, 768, 1024]) {
      const page = await browser.newPage({ viewport: { width, height: 800 } });
      if (width === 320) await page.route("https://fonts.googleapis.com/**", (route) => route.abort());
      await page.goto(origin, { waitUntil: "domcontentloaded" });
      await page.locator(".evaluation").waitFor();
      await checkLayout(page);
      await page.close();
    }
    console.log("320px, 768px and 1024px intermediate and narrow layouts passed");
  } finally {
    if (browser) await browser.close();
    server.kill();
  }
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
