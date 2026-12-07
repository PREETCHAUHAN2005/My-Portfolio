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
  const overflow = await page.evaluate(() => {
    if (document.documentElement.scrollWidth <= innerWidth) return [];
    return ["document " + document.documentElement.scrollWidth + "px", ...Array.from(document.body.querySelectorAll("*")).filter((el) =>
      el.getBoundingClientRect().right > innerWidth + 1 && getComputedStyle(el).position !== "fixed"
    ).slice(0, 12).map((el) => el.tagName + "." + el.className + " (" + Math.round(el.getBoundingClientRect().right) + "px)")];
  });
  assert.deepEqual(overflow, [], "Horizontal overflow at " + page.viewportSize().width + "px: " + overflow.join(", "));
}

async function checkAccessibility(page) {
  await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
  const violations = await page.evaluate(async () => {
    const result = await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] });
    return result.violations.map(({ id, nodes }) => [id, nodes.map((node) => node.target)]);
  });
  assert.deepEqual(violations, []);
}

async function checkCurrentSection(page, id) {
  const current = page.locator('#primary-navigation a[aria-current="location"]');
  if (!id) {
    await current.waitFor({ state: "detached", timeout: 5000 });
    return;
  }
  await page.locator(`#primary-navigation a[href="/#${id}"][aria-current="location"]`)
    .waitFor({ state: "attached", timeout: 5000 });
  assert.equal(await current.count(), 1);
  assert.equal(await current.evaluate((link) => getComputedStyle(link).textDecorationLine), "underline");
}

async function navigate(page, label, id, mobile) {
  if (mobile) await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: label, exact: true }).click();
  await page.waitForFunction((id) => location.hash === "#" + id && document.activeElement.id === id, id);
  await checkCurrentSection(page, id);
}

async function checkSectionTracking(browser) {
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  await page.goto(origin + "/#about");
  await checkCurrentSection(page, "about");
  await navigate(page, "Coursework", "skills", false);
  await navigate(page, "Contact", "contact", false);
  await page.goBack();
  await checkCurrentSection(page, "skills");
  await page.goForward();
  await checkCurrentSection(page, "contact");
  await page.reload();
  await checkCurrentSection(page, "contact");

  // Manual reading changes the underline even while the URL still says #contact.
  for (const id of ["work", "about", "prompts"]) {
    await page.locator("#" + id).evaluate((section) => section.scrollIntoView());
    await checkCurrentSection(page, id);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await checkCurrentSection(page, "");

  // On a tall display the final two links can land at the same scroll position.
  await page.setViewportSize({ width: 1366, height: 1700 });
  await navigate(page, "Contact", "contact", false);
  const bottom = await page.evaluate(() => window.scrollY);
  await navigate(page, "Coursework", "skills", false);
  assert.equal(await page.evaluate(() => window.scrollY), bottom);
  await page.evaluate(() => window.scrollTo(0, 0));
  await checkCurrentSection(page, "");
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await checkCurrentSection(page, "contact");
  await page.close();
  console.log("Navbar underlines passed for direct links, history, manual scrolling and shared bottom-of-page targets");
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

async function screenshot(page, name) {
  if (!process.env.SCREENSHOT_DIR) return;
  await mkdir(process.env.SCREENSHOT_DIR, { recursive: true });
  await page.screenshot({ path: path.join(process.env.SCREENSHOT_DIR, page.viewportSize().width + "-" + name + ".png") });
}

async function checkPixelLens(page, mobile) {
  const slider = page.getByRole("slider", { name: /Compare the photograph/ });
  await slider.waitFor();
  const photo = page.locator(".lens-stage img");
  assert.equal(await photo.evaluate((element) => element.naturalWidth), 451);
  async function checkReadout() {
    const expected = await photo.evaluate((element) => {
      const source = document.createElement("canvas");
      source.width = source.height = 64;
      const context = source.getContext("2d");
      context.drawImage(element, 0, 0, 64, 64);
      const pct = Number(document.querySelector(".lens-range").value);
      const column = Math.min(63, Math.floor(pct * 64 / 100));
      const data = context.getImageData(column, 32, 1, 1).data;
      return { column, rgb: Array.from(data).slice(0, 3).map((v) => (v / 255).toFixed(2)) };
    });
    assert.deepEqual(await page.locator(".lens-readout dd").allTextContents(), expected.rgb);
    assert.equal(await page.locator(".pixel-coordinate").innerText(), "Pixel (" + expected.column + ", 32)");
    return expected.rgb;
  }
  await checkReadout();
  await slider.focus();
  await page.keyboard.press("Home");
  assert.equal(await slider.inputValue(), "0");
  const left = await checkReadout();
  assert.equal(await page.getByText("Photograph", { exact: true }).isVisible(), false);
  await page.keyboard.press("End");
  assert.equal(await slider.inputValue(), "100");
  assert.notDeepEqual(await checkReadout(), left);
  assert.equal(await page.getByText("64 × 64 input", { exact: true }).isVisible(), false);
  await page.keyboard.press("ArrowLeft");
  assert.equal(await slider.inputValue(), "99");
  await slider.scrollIntoViewIfNeeded();
  const bounds = await slider.boundingBox();
  const x = Math.round(bounds.x + bounds.width * .25);
  const y = Math.round(bounds.y + bounds.height * .5);
  if (mobile) await page.touchscreen.tap(x, y);
  else {
    await page.mouse.move(bounds.x + bounds.width * .7, y);
    await page.mouse.down();
    await page.mouse.move(x, y, { steps: 5 });
    await page.mouse.up();
  }
  const value = Number(await slider.inputValue());
  assert.ok(value >= 23 && value <= 27, "Pointer/touch changed divider to " + value);
  await checkReadout();
}

async function checkFinder(page) {
  const trigger = page.getByRole("button", { name: "Find portfolio evidence" });
  await trigger.click();
  const finder = page.getByRole("dialog", { name: "Find portfolio evidence" });
  const input = finder.getByRole("searchbox");
  assert.ok(await input.evaluate((el) => document.activeElement === el));
  await input.fill("no-such-portfolio-entry");
  assert.equal(await finder.getByRole("link").count(), 0);
  await input.fill("deepfake");
  const role = finder.getByRole("link", { name: /XproAI at Xproguard/ });
  await role.waitFor();
  await checkAccessibility(page);
  await screenshot(page, "evidence-search");
  await input.press("ArrowDown");
  assert.ok(await role.evaluate((el) => document.activeElement === el));
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => location.hash === "#about" && document.activeElement.id === "about");
  await checkCurrentSection(page, "about");
  await trigger.focus();
  await page.keyboard.press("Control+k");
  assert.equal(await input.inputValue(), "");
  await input.fill("coursework");
  await finder.getByRole("link", { name: /Coursework & skills/ }).waitFor();
  await page.keyboard.press("Escape");
  await finder.waitFor({ state: "hidden" });
  assert.ok(await trigger.evaluate((el) => document.activeElement === el));
}

async function checkPrompts(page) {
  const risk = page.getByRole("article", { name: "AnnotateIQ" });
  for (const [label, field] of [["Device", "device_risk"], ["Behavior", "behavioral_pattern"], ["Transaction", "transaction_risk"]]) {
    const button = risk.getByRole("button", { name: label });
    await button.focus();
    await page.keyboard.press("Space");
    assert.equal(await button.getAttribute("aria-pressed"), "true");
    assert.equal(await risk.locator(".trace-output code").innerText(), field);
  }
  const slack = page.getByRole("article", { name: "OM Claw" });
  for (const [label, tool] of [["Latest messages", "get_channel_history"], ["Find a doc", "notion_search"], ["Past decision", "search_knowledge_base"]]) {
    await slack.getByRole("button", { name: label }).click();
    assert.equal(await slack.locator(".trace-output code").innerText(), tool);
  }
  await page.locator("#prompts").evaluate((el) => el.scrollIntoView());
  await screenshot(page, "prompt-projects");
}

async function checkViewport(browser, viewport, mobile) {
  const page = await browser.newPage({ viewport, reducedMotion: "reduce", hasTouch: mobile, isMobile: mobile, deviceScaleFactor: mobile ? 2 : 1 });
  const runtimeErrors = [];
  page.on("pageerror", (error) => runtimeErrors.push(error.message));
  // The smallest layout is also exercised with web fonts unavailable below.
  await page.goto(origin);
  await page.getByRole("heading", { name: "Preet Chauhan." }).waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.getByRole("slider", { name: /Compare the photograph/ }).waitFor();
  const firstScreen = await page.evaluate(() => ({
    role: document.querySelector(".hero-experience").getBoundingClientRect().bottom,
    cta: document.querySelector(".hero-copy .primary").getBoundingClientRect().bottom,
    image: document.querySelector(".lens-stage").getBoundingClientRect().top,
    height: innerHeight,
  }));
  assert.ok(firstScreen.role <= firstScreen.height && firstScreen.cta <= firstScreen.height && firstScreen.image + 80 <= firstScreen.height,
    "Internship contribution, case-study link and photograph appear on the first screen " + JSON.stringify(firstScreen));
  await checkLayout(page);
  await checkAccessibility(page);
  assert.equal(await page.getByRole("link", { name: "Résumé", exact: true }).getAttribute("href"), sources.resume);
  assert.equal(await page.getByRole("link", { name: "Kaggle notebook", exact: true }).getAttribute("href"), sources.notebook);

  if (!mobile) await reportEvidenceAccess(page);
  await screenshot(page, "home");
  await page.keyboard.press("Tab");
  assert.equal(await page.locator(":focus").innerText(), "Skip to content");
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => document.activeElement.id === "main");

  await checkPixelLens(page, mobile);
  await page.locator(".test-results summary").click();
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
  await checkCurrentSection(page, "");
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
  await checkFinder(page);
  await navigate(page, "Prompts", "prompts", mobile);
  await checkPrompts(page);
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
  console.log(viewport.width + " × " + viewport.height + ": first-screen evidence, pixel samples, touch/pointer and keyboard comparison, six prompt scenarios, evidence search, six deep links, contact, overflow and axe checks passed");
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
    await checkSectionTracking(browser);
    await checkViewport(browser, { width: 1440, height: 900 }, false);
    await checkViewport(browser, { width: 390, height: 844 }, true);
    for (const width of [320, 768, 1024]) {
      const page = await browser.newPage({ viewport: { width, height: 800 } });
      if (width === 320) await page.route("https://fonts.googleapis.com/**", (route) => route.abort());
      await page.goto(origin, { waitUntil: "domcontentloaded" });
      await page.getByRole("slider").waitFor();
      await checkLayout(page);
      await page.close();
    }
    const fallback = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await fallback.route("**/chelsea.png", (route) => route.abort());
    await fallback.goto(origin);
    await fallback.getByText(/The interactive image is unavailable/).waitFor();
    await fallback.locator(".test-results summary").click();
    await fallback.getByRole("button", { name: "2 layers" }).click();
    assert.match(await fallback.locator(".score").innerText(), /72%/);
    await fallback.close();
    console.log("320px, 768px and 1024px intermediate and narrow layouts passed, with the model comparison also usable when the image is blocked");
  } finally {
    if (browser) await browser.close();
    server.kill();
  }
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
