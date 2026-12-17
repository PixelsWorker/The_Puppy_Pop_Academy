const assert = require("node:assert/strict");
const { spawn, spawnSync } = require("node:child_process");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { setTimeout: delay } = require("node:timers/promises");

const projectRoot = process.env.TPPA_PROJECT_ROOT || path.resolve(__dirname, "..");
const { chromium } = require(path.join(projectRoot, "node_modules/playwright"));
const evidenceDir = path.resolve(process.env.TPPA_EVIDENCE_DIR || path.join(projectRoot, "test-results", "motion"));
fs.mkdirSync(evidenceDir, { recursive: true });
const resultFile = path.join(evidenceDir, "carousel-check-results.json");
const videoFile = path.join(evidenceDir, "carousel-check-e2e.webm");
const exportMode = process.argv.includes("--export") || process.env.MOTION_TEST_TARGET === "export";
let baseUrl = process.env.BASE_URL || (exportMode ? "" : "http://127.0.0.1:3000");
const report = { status: "running", target: exportMode ? "static-export" : "development-server", startedAt: new Date().toISOString(), baseUrl, checks: [], artifacts: {} };
let server;
let browser;
let activeVideoDir;

function findSystemBrowser() {
  if (process.env.CHROME_BIN) return process.env.CHROME_BIN;
  const names = process.platform === "win32" ? ["chrome.exe", "msedge.exe"] : process.platform === "darwin" ? ["Google Chrome", "Chromium"] : ["google-chrome", "chromium", "chromium-browser", "microsoft-edge"];
  for (const name of names) {
    const result = spawnSync(process.platform === "win32" ? "where.exe" : "which", [name], { encoding: "utf8" });
    if (result.status === 0 && result.stdout.trim()) return result.stdout.trim().split(/\r?\n/)[0];
  }
  return undefined;
}

function saveReport() {
  report.finishedAt = new Date().toISOString();
  report.passed = report.checks.filter((check) => check.status === "pass").length;
  report.failed = report.checks.filter((check) => check.status === "fail").length + (report.setupError ? 1 : 0);
  report.status = report.failed === 0 && report.checks.length > 0 ? "pass" : "fail";
  report.artifacts.results = path.basename(resultFile);
  if (fs.existsSync(videoFile)) report.artifacts.endToEndVideo = path.basename(videoFile);
  fs.writeFileSync(resultFile, `${JSON.stringify(report, null, 2)}\n`);
}

async function check(name, run) {
  const startedAt = new Date().toISOString();
  try {
    const details = await run();
    report.checks.push({ name, status: "pass", startedAt, finishedAt: new Date().toISOString(), details: details ?? null });
  } catch (error) {
    report.checks.push({ name, status: "fail", startedAt, finishedAt: new Date().toISOString(), error: String(error?.stack || error) });
  }
  saveReport();
}

async function startServer() {
  if (process.env.BASE_URL) return;
  if (exportMode) {
    const exportRoot = path.resolve(projectRoot, "out");
    if (!fs.existsSync(path.join(exportRoot, "index.html"))) {
      throw new Error(`Static export not found at ${exportRoot}; run npm run build first.`);
    }
    const mime = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".txt": "text/plain; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".woff2": "font/woff2", ".ico": "image/x-icon" };
    server = http.createServer((request, response) => {
      let pathname;
      try { pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname); }
      catch { response.writeHead(400).end("Bad request"); return; }
      if (pathname.endsWith("/")) pathname += "index.html";
      let file = path.resolve(exportRoot, `.${pathname}`);
      if (!file.startsWith(`${exportRoot}${path.sep}`) && file !== path.join(exportRoot, "index.html")) { response.writeHead(403).end("Forbidden"); return; }
      if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
      if (!fs.existsSync(file) || !fs.statSync(file).isFile()) { response.writeHead(404).end("Not found"); return; }
      response.writeHead(200, { "Content-Type": mime[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-cache" });
      if (request.method === "HEAD") response.end(); else fs.createReadStream(file).pipe(response);
    });
    await new Promise((resolve, reject) => { server.once("error", reject); server.listen(0, "127.0.0.1", resolve); });
    baseUrl = `http://127.0.0.1:${server.address().port}`;
    report.baseUrl = baseUrl;
    return;
  }
  try {
    const existing = await fetch(baseUrl);
    if (existing.ok) return;
  } catch {}
  const nextBin = path.join(projectRoot, "node_modules/.bin/next");
  const logPath = path.join(evidenceDir, "carousel-check-server.log");
  const log = fs.createWriteStream(logPath, { flags: "w" });
  const port = new URL(baseUrl).port || "3000";
  server = spawn(nextBin, ["dev", "--hostname", "127.0.0.1", "--port", port], {
    cwd: projectRoot,
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
    stdio: ["ignore", "pipe", "pipe"],
  });
  server.stdout.pipe(log); server.stderr.pipe(log);
  const deadline = Date.now() + 60_000;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) throw new Error(`Next dev server exited (${server.exitCode}); see ${logPath}`);
    try { if ((await fetch(baseUrl)).ok) return; } catch {}
    await delay(400);
  }
  throw new Error(`Next dev server did not become ready; see ${logPath}`);
}

async function openFeatures(page, query = "") {
  await page.goto(`${baseUrl}/features/${query}`, { waitUntil: "domcontentloaded" });
  const viewport = page.locator(".carousel-viewport");
  await viewport.waitFor({ state: "visible" });
  await page.waitForFunction(() => document.documentElement.dataset.motionAllowed !== undefined);
  await page.waitForFunction(() => document.querySelector(".carousel-viewport")?.dataset.enhanced === "true");
  await viewport.scrollIntoViewIfNeeded();
  return viewport;
}

async function visibleCard(page, index = 0) {
  return page.locator(".carousel-copy:not([aria-hidden='true']) .page-card").nth(index);
}

async function installTransitionProof(page) {
  await page.evaluate(() => {
    const proof = (window.__routeProof = { sourcePath: location.pathname, sourceHeading: document.querySelector("main h1")?.textContent?.trim() });
    document.addEventListener("animationend", (event) => {
      if (event.target instanceof Element && event.target.classList.contains("route-wipe-circle") && event.animationName === "wipe-cover") {
        proof.wipeCoveredAt = performance.now();
      }
    }, true);
    for (const method of ["pushState", "replaceState"]) {
      const original = history[method].bind(history);
      history[method] = (...args) => {
        if (args[2] && new URL(args[2], location.href).pathname !== proof.sourcePath) proof.historyUpdatedAt = performance.now();
        return original(...args);
      };
    }
    new MutationObserver(() => {
      const heading = document.querySelector("main h1")?.textContent?.trim();
      if (heading && heading !== proof.sourceHeading && proof.routeContentUpdatedAt === undefined) {
        proof.routeContentUpdatedAt = performance.now();
        proof.destinationHeading = heading;
      }
      const overlay = document.querySelector(".route-wipe");
      if (overlay?.dataset.transitionPhase === "covered" && proof.coveredAt === undefined) proof.coveredAt = performance.now();
      if (overlay?.dataset.transitionPhase === "opening" && proof.circularRevealStartedAt === undefined) {
        proof.circularRevealStartedAt = performance.now();
        proof.openingMask = getComputedStyle(overlay).maskImage || getComputedStyle(overlay).webkitMaskImage;
        proof.openingRadiusAtStart = getComputedStyle(overlay).getPropertyValue("--opening-radius").trim();
      }
      if (document.documentElement.dataset.routeReveal === "true" && proof.childRevealStartedAt === undefined) {
        proof.childRevealStartedAt = performance.now();
      }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-route-reveal", "data-transition-phase", "class"], childList: true, subtree: true, characterData: true });
  });
}

async function dragCarousel(page, distance = 150) {
  const card = await visibleCard(page);
  await card.scrollIntoViewIfNeeded();
  const box = await card.boundingBox();
  assert.ok(box, "carousel card must be visible");
  const start = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  await page.mouse.move(start.x - distance, start.y, { steps: 12 });
  await page.mouse.move(start.x, start.y, { steps: 12 });
  await page.mouse.up();
}

async function testLoopSeams() {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
  const page = await context.newPage();
  await openFeatures(page);
  await page.waitForFunction(() => document.querySelector(".carousel-viewport")?.dataset.ready === "true");
  await page.waitForTimeout(350);

  const geometry = await page.evaluate(() => {
    const viewport = document.querySelector(".carousel-viewport");
    const copies = document.querySelectorAll(".carousel-copy");
    const period = copies[1].offsetLeft - copies[0].offsetLeft;
    window.__carouselMotionTrace = [];
    const sample = (time) => {
      const current = document.querySelector(".carousel-viewport");
      const groups = document.querySelectorAll(".carousel-copy");
      const copyPeriod = groups[1].offsetLeft - groups[0].offsetLeft;
      const phase = ((current.scrollLeft - copyPeriod) % copyPeriod + copyPeriod) % copyPeriod;
      window.__carouselMotionTrace.push({ time, scrollLeft: current.scrollLeft, phase, period: copyPeriod });
      if (window.__carouselMotionSampling) requestAnimationFrame(sample);
    };
    window.__carouselMotionSampling = true;
    requestAnimationFrame(sample);
    return { period, scrollLeft: viewport.scrollLeft };
  });
  assert.ok(geometry.period > 0, `expected a positive loop period, got ${geometry.period}`);

  const box = await page.locator(".carousel-viewport").boundingBox();
  assert.ok(box);
  await page.mouse.move(box.x + box.width * 0.65, box.y + box.height / 2);
  const burstsPerDirection = 18;
  async function shiftWheelBursts(delta) {
    await page.keyboard.down("Shift");
    for (let burst = 0; burst < burstsPerDirection; burst += 1) {
      await page.mouse.wheel(0, delta);
      await page.waitForTimeout(250);
    }
    await page.keyboard.up("Shift");
    await page.waitForTimeout(500);
  }
  await shiftWheelBursts(200);
  await shiftWheelBursts(-200);
  const samples = await page.evaluate(() => {
    window.__carouselMotionSampling = false;
    return window.__carouselMotionTrace;
  });
  await context.close();

  assert.ok(samples.length > 80, `expected sustained frame samples; got ${samples.length}`);
  const deltaAt = (from, to) => {
    let delta = to.phase - from.phase;
    if (delta > geometry.period / 2) delta -= geometry.period;
    if (delta < -geometry.period / 2) delta += geometry.period;
    return delta;
  };
  const seams = [];
  let positiveFrames = 0;
  let negativeFrames = 0;
  for (let index = 1; index < samples.length; index += 1) {
    const raw = samples[index].phase - samples[index - 1].phase;
    const delta = deltaAt(samples[index - 1], samples[index]);
    const elapsed = samples[index].time - samples[index - 1].time;
    const velocity = elapsed > 0 ? delta / elapsed : 0;
    if (velocity > 0.01) positiveFrames += 1;
    if (velocity < -0.01) negativeFrames += 1;
    if (Math.abs(raw) > geometry.period / 2) {
      const beforeTime = samples[index - 1].time - samples[index - 2].time;
      const afterTime = samples[index + 2].time - samples[index + 1].time;
      const beforeVelocity = deltaAt(samples[index - 2], samples[index - 1]) / beforeTime;
      const afterVelocity = deltaAt(samples[index + 1], samples[index + 2]) / afterTime;
      const expected = ((beforeVelocity + afterVelocity) / 2) * elapsed;
      const excessPx = Math.abs(delta - expected);
      seams.push({ index, direction: delta > 0 ? "forward" : "backward", elapsedMs: elapsed, observedPx: delta, expectedFromNeighborVelocityPx: expected, excessPx, neighboringSamples: samples.slice(index - 2, index + 3) });
    }
  }
  const forwardSeams = seams.filter((seam) => seam.direction === "forward").length;
  const backwardSeams = seams.filter((seam) => seam.direction === "backward").length;
  assert.ok(forwardSeams >= 2, `expected at least two forward wraps, got ${forwardSeams}; period=${geometry.period}`);
  assert.ok(backwardSeams >= 2, `expected at least two backward wraps, got ${backwardSeams}; period=${geometry.period}`);
  assert.ok(positiveFrames > 8 && negativeFrames > 8, "both directions must contain sustained frame-normalized motion");
  const maxExcessPx = Math.max(...seams.map((seam) => seam.excessPx));
  assert.ok(maxExcessPx <= 2, `loop seam exceeded neighboring velocity by ${maxExcessPx.toFixed(3)}px (limit 2px); wraps=${JSON.stringify(seams)}`);
  return { periodPx: geometry.period, burstsPerDirection, samples: samples.length, frameNormalized: true, forwardWraps: forwardSeams, backwardWraps: backwardSeams, maxSeamExcessPx: maxExcessPx, seams };
}

async function testDragClickSuppressed() {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
  const page = await context.newPage();
  await openFeatures(page);
  const startUrl = page.url();
  await dragCarousel(page);
  await page.waitForTimeout(150);
  assert.equal(page.url(), startUrl, "dragging across a card must not navigate");
  assert.equal(await page.locator(".route-wipe").count(), 0, "drag must not start a route wipe");
  await context.close();
  return { urlStayed: startUrl, dragPx: 150, routeWipeCount: 0 };
}

async function clickCardAndWaitForRoute(page) {
  const card = await visibleCard(page);
  const href = await card.getAttribute("href");
  assert.ok(href, "carousel card needs an href");
  await installTransitionProof(page);
  await card.click();
  await page.waitForSelector(".route-wipe--covering", { timeout: 2_000 });
  await page.waitForTimeout(150);
  assert.equal(new URL(page.url()).pathname.replace(/\/$/, ""), "/features", "the old route must stay visible while the wipe is still expanding");
  await page.waitForURL((url) => url.pathname.replace(/\/$/, "") === href.replace(/\/$/, ""), { timeout: 5_000 });
  await page.waitForSelector("html[data-route-reveal='true']", { timeout: 3_000 });
  const proof = await page.evaluate(() => window.__routeProof);
  assert.ok(Number.isFinite(proof.wipeCoveredAt), "wipe must finish expanding before route change");
  assert.ok(Number.isFinite(proof.routeContentUpdatedAt), "child content should replace the source route");
  assert.ok(proof.routeContentUpdatedAt >= proof.wipeCoveredAt, `destination must not commit before the viewport is covered: ${JSON.stringify(proof)}`);
  assert.ok(proof.circularRevealStartedAt >= proof.routeContentUpdatedAt, `destination circular opening must wait for committed content: ${JSON.stringify(proof)}`);
  assert.match(proof.openingMask, /radial-gradient/i, `destination must be exposed through an inverse circular mask: ${JSON.stringify(proof)}`);
  assert.equal(proof.openingRadiusAtStart, "0px", `opening must begin at the transition origin: ${JSON.stringify(proof)}`);
  assert.ok(proof.childRevealStartedAt >= proof.circularRevealStartedAt, `child entrance should overlap the circular reveal: ${JSON.stringify(proof)}`);
  assert.ok(proof.circularRevealStartedAt - proof.routeContentUpdatedAt < 100, `destination opening should follow its committed DOM promptly: ${JSON.stringify(proof)}`);
  return { href, proof };
}

async function testClickWipeAndChildReveal() {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
  const page = await context.newPage();
  await openFeatures(page);
  const { href: destination, proof } = await clickCardAndWaitForRoute(page);
  await page.waitForSelector("html[data-route-reveal='true']", { timeout: 3_000 });
  const timing = await page.evaluate(() => {
    const read = (selector) => {
      const node = document.querySelector(selector);
      if (!node) return null;
      const style = getComputedStyle(node);
      return { opacity: Number(style.opacity), delay: Number.parseFloat(style.animationDelay) * 1000, animationName: style.animationName };
    };
    return { header: read(".site-header"), headline: read(".detail-page > header h1, .content-hero h1"), paragraph: read(".detail-page > header .detail-deck, .content-hero > p"), button: read(".detail-page > header .button, .detail-page > header .text-link, .article-cta .button") };
  });
  assert.ok(timing.header && timing.headline && timing.paragraph && timing.button, "child page reveal targets should exist");
  assert.equal(timing.header.animationName, "child-page-reveal");
  assert.ok(timing.header.delay < timing.headline.delay && timing.headline.delay < timing.paragraph.delay && timing.paragraph.delay < timing.button.delay, "reveal order should be header, headline, paragraph, then button");
  await context.close();
  return { destination, wipeObserved: true, circularDestinationReveal: true, routeRevealObserved: true, stagedAnimationDelaysMs: timing, transitionTimeline: proof };
}

async function testBackReturnsToCarousel() {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
  const page = await context.newPage();
  await openFeatures(page);
  await clickCardAndWaitForRoute(page);
  await page.waitForSelector("html[data-route-reveal='true']");
  await page.waitForTimeout(500);
  await page.goBack({ waitUntil: "domcontentloaded" });
  await page.waitForURL((url) => url.pathname.replace(/\/$/, "") === "/features", { timeout: 5_000 });
  await page.locator(".carousel-viewport").waitFor({ state: "visible" });
  await page.waitForTimeout(400);
  assert.equal(await page.locator(".route-wipe").count(), 0, "Back should return without a stranded wipe overlay");
  assert.equal(await page.locator(".carousel-copy:not([aria-hidden='true']) .page-card").count(), 5, "carousel should be restored with its five cards");
  await page.goForward({ waitUntil: "domcontentloaded" });
  await page.waitForURL((url) => url.pathname.replace(/\/$/, "") !== "/features", { timeout: 5_000 });
  await page.locator("main h1").waitFor({ state: "visible" });
  assert.equal(await page.locator(".route-wipe").count(), 0, "Forward should restore the child page without a stranded wipe");
  await context.close();
  return { forwardUrl: page.url(), backUrl: `${baseUrl}/features/`, carouselCards: 5, routeWipeCount: 0 };
}

async function testCarouselControlsAndResponsive() {
  const context = await browser.newContext({ viewport: { width: 320, height: 800 }, reducedMotion: "no-preference", hasTouch: true });
  const page = await context.newPage();
  const consoleErrors = [];
  page.on("pageerror", (error) => consoleErrors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") consoleErrors.push(message.text()); });
  await openFeatures(page);
  const viewport = page.locator(".carousel-viewport");
  const controls = await page.evaluate(() => {
    const node = document.querySelector(".carousel-viewport");
    const scrubber = document.querySelector("input.carousel-timeline");
    return {
      scrollbarWidth: getComputedStyle(node).scrollbarWidth,
      webkitScrollbarDisplay: getComputedStyle(node, "::-webkit-scrollbar").display,
      arrows: document.querySelectorAll(".carousel-controls button").length,
      scrubberRole: scrubber?.getAttribute("type"),
      scrubberTabIndex: scrubber?.tabIndex,
      sliderLabel: scrubber?.getAttribute("aria-label"),
    };
  });
  assert.equal(controls.scrollbarWidth, "none", "carousel viewport should hide its native scrollbar");
  assert.equal(controls.webkitScrollbarDisplay, "none", "WebKit scrollbar should be hidden only inside carousel viewport");
  assert.equal(controls.arrows, 0, "carousel should not render arrow buttons");
  assert.equal(controls.scrubberRole, "range", "timeline should be an input range");
  assert.ok(controls.scrubberTabIndex >= 0 && controls.sliderLabel, "timeline must have an accessible keyboard-operable label");
  const initial = await page.locator("input.carousel-timeline").inputValue();
  await page.locator("input.carousel-timeline").focus();
  await page.keyboard.press("ArrowRight");
  await page.waitForFunction((value) => document.querySelector("input.carousel-timeline")?.value !== value, initial);
  const next = await page.locator("input.carousel-timeline").inputValue();
  assert.notEqual(next, initial, "ArrowRight should move the timeline and active card");
  await page.locator("input.carousel-timeline").press("Home");
  assert.equal(await page.locator("input.carousel-timeline").inputValue(), "0", "Home should move scrubber to first card");
  const touchBox = await viewport.boundingBox();
  const touchStart = { x: touchBox.x + touchBox.width * 0.72, y: touchBox.y + touchBox.height / 2 };
  const beforeTouchScrollLeft = await viewport.evaluate((node) => node.scrollLeft);
  const touch = await context.newCDPSession(page);
  await touch.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ id: 1, ...touchStart }] });
  for (let step = 1; step <= 8; step += 1) {
    await touch.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ id: 1, x: touchStart.x - step * 22, y: touchStart.y }] });
  }
  await touch.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await page.waitForTimeout(350);
  const touchScrollLeft = await viewport.evaluate((node) => node.scrollLeft);
  assert.notEqual(touchScrollLeft, beforeTouchScrollLeft, `touch drag should move the carousel at 320px, before=${beforeTouchScrollLeft}, after=${touchScrollLeft}`);
  const pageWidth = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, viewport: innerWidth }));
  assert.ok(pageWidth.scrollWidth <= pageWidth.viewport, `320px layout should not create page-level horizontal overflow: ${JSON.stringify(pageWidth)}`);
  await page.evaluate(() => window.scrollTo(0, 0));
  const beforeScroll = await page.evaluate(() => window.scrollY);
  const box = await viewport.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + 20);
  await page.mouse.wheel(0, 160);
  await page.waitForTimeout(150);
  const afterScroll = await page.evaluate(() => window.scrollY);
  assert.ok(afterScroll > beforeScroll, "vertical wheel input should continue to scroll the page");
  assert.deepEqual(consoleErrors, [], `no console or runtime errors expected: ${JSON.stringify(consoleErrors)}`);
  await context.close();
  return { viewport: "320x800", scrollbar: controls, keyboard: { initial, afterArrowRight: next, home: "0" }, touchDragScrollLeft: touchScrollLeft, pageWidth, verticalPageScroll: { beforeScroll, afterScroll }, consoleErrors };
}

async function testNoJavascriptCarouselFallback() {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(`${baseUrl}/features/`, { waitUntil: "domcontentloaded" });
  const carousel = page.locator(".carousel-viewport");
  await carousel.waitFor({ state: "visible" });
  assert.equal(await page.locator(".carousel-copy").count(), 1, "no-JS output should contain a single card set");
  assert.equal(await page.locator(".carousel-copy[aria-hidden='true']").count(), 0, "no-JS output must not hide its only card set from assistive technology");
  assert.equal(await page.locator(".carousel-controls").evaluate((node) => node.hidden), true, "JavaScript-only range controls should not be presented as functional without JavaScript");
  assert.equal(await carousel.evaluate((node) => getComputedStyle(node).scrollbarWidth), "thin", "no-JS fallback should retain a visible native scrollbar");
  assert.match(await page.locator("noscript").innerText(), /scrolling horizontally/i, "fallback should explain how to browse the cards");
  const link = await visibleCard(page);
  const destination = await link.getAttribute("href");
  await link.click();
  await page.waitForURL((url) => url.pathname.replace(/\/$/, "") === destination.replace(/\/$/, ""));
  assert.ok(await page.locator("main h1").textContent(), "no-JS card anchor should navigate to its static route");
  await context.close();
  return { cardCopies: 1, linksWork: true, nativeScrollbar: "thin", timelineHidden: true };
}

async function cardAtVisibleClone(page, copyIndex) {
  return page.evaluate((copyIndex) => {
    const viewport = document.querySelector(".carousel-viewport").getBoundingClientRect();
    const links = [...document.querySelectorAll(`.carousel-copy[data-copy-index="${copyIndex}"] .page-card`)];
    const found = links.find((link) => {
      const rect = link.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0 && rect.left >= viewport.left && rect.right <= viewport.right && rect.top < viewport.bottom && rect.bottom > viewport.top;
    });
    return found ? { index: links.indexOf(found), href: found.getAttribute("href"), tabIndex: found.tabIndex, inert: found.closest(".carousel-copy").inert, ariaHidden: found.closest(".carousel-copy").getAttribute("aria-hidden") } : null;
  }, copyIndex);
}

async function crossLoop(page, direction, bursts = 22) {
  const viewport = page.locator(".carousel-viewport");
  const box = await viewport.boundingBox();
  await page.mouse.move(box.x + box.width * 0.65, box.y + box.height / 2);
  await page.keyboard.down("Shift");
  for (let burst = 0; burst < bursts; burst += 1) {
    await page.mouse.wheel(0, direction * 200);
    await page.waitForTimeout(120);
  }
  await page.keyboard.up("Shift");
  await page.waitForTimeout(900);
}

async function testVisibleLoopCloneClicks() {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
  const page = await context.newPage();
  await openFeatures(page);
  await page.waitForFunction(() => document.querySelectorAll(".carousel-copy").length === 3);

  await crossLoop(page, 1);
  const forward = await cardAtVisibleClone(page, 2);
  assert.ok(forward, "a repeated card from the forward loop copy should be visible after forward movement");
  assert.equal(forward.inert, false, "visible repeated card must not be inert");
  assert.equal(forward.tabIndex, -1, "repeated card should not add a duplicate keyboard stop");
  assert.equal(forward.ariaHidden, "true", "repeated cards should not duplicate screen-reader content");
  await page.locator(`.carousel-copy[data-copy-index="2"] .page-card`).nth(forward.index).click();
  await page.waitForURL((url) => url.pathname.replace(/\/$/, "") === forward.href.replace(/\/$/, ""), { timeout: 6_000 });
  await page.waitForFunction(() => !document.querySelector(".route-wipe"), null, { timeout: 3_000 });
  await page.goBack({ waitUntil: "domcontentloaded" });
  await page.waitForURL((url) => url.pathname.replace(/\/$/, "") === "/features", { timeout: 5_000 });
  await page.waitForFunction(() => document.querySelectorAll(".carousel-copy").length === 3);

  await crossLoop(page, 1);
  const centralCards = page.locator('.carousel-copy[data-copy-index="1"] .page-card');
  const keyboardStops = [];
  await centralCards.first().focus();
  const logicalCardCount = await centralCards.count();
  for (let index = 0; index < logicalCardCount; index += 1) {
    keyboardStops.push(await page.evaluate(() => ({ href: document.activeElement?.getAttribute("href"), copy: document.activeElement?.closest(".carousel-copy")?.getAttribute("data-copy-index") })));
    if (index < logicalCardCount - 1) await page.keyboard.press("Tab");
  }
  await page.waitForTimeout(350);
  assert.equal(keyboardStops.length, 5, "keyboard focus should reach each logical card once after looping");
  const expectedKeyboardHrefs = await centralCards.evaluateAll((links) => links.map((link) => link.getAttribute("href")));
  assert.ok(keyboardStops.every((stop, index) => stop.copy === "1" && stop.href === expectedKeyboardHrefs[index]), `keyboard focus should stay on the single semantic copy: ${JSON.stringify(keyboardStops)}`);
  const timelineSync = await page.evaluate(() => {
    const viewport = document.querySelector(".carousel-viewport");
    const copies = document.querySelectorAll(".carousel-copy");
    const period = copies[1].offsetLeft - copies[0].offsetLeft;
    const phase = ((viewport.scrollLeft - period) % period + period) % period;
    const count = document.querySelectorAll('.carousel-copy[data-copy-index="1"] .carousel-item').length;
    return { scrollLeft: viewport.scrollLeft, expected: Math.round(phase / period * count) % count, actual: Number(document.querySelector(".carousel-timeline").value) };
  });
  assert.equal(timelineSync.actual, timelineSync.expected, `native focus scroll should synchronize the timeline: ${JSON.stringify(timelineSync)}`);
  assert.equal(await page.locator('.carousel-copy[aria-hidden="true"] .page-card[tabindex="-1"]').count(), 10, "repeated copies must remain out of tab order");

  await crossLoop(page, -1, 18);
  const backwardCopy = (await cardAtVisibleClone(page, 0)) ? 0 : 2;
  const backward = await cardAtVisibleClone(page, backwardCopy);
  assert.ok(backward, "a repeated card should be visible after backward loop movement");
  assert.notEqual(backward.href, undefined);
  await page.locator(`.carousel-copy[data-copy-index="${backwardCopy}"] .page-card`).nth(backward.index).click();
  await page.waitForURL((url) => url.pathname.replace(/\/$/, "") === backward.href.replace(/\/$/, ""), { timeout: 6_000 });
  await page.waitForFunction(() => !document.querySelector(".route-wipe"), null, { timeout: 3_000 });
  await context.close();
  return { forwardCloneClick: forward, backwardCloneIndex: backwardCopy, backwardCloneClick: backward, keyboardStops, timelineSync, duplicatesRemainNonTabbableAndAriaHidden: true };
}

async function testGlobalLinkBehaviorAndKeyboard() {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "no-preference" });
  const page = await context.newPage();
  await openFeatures(page);
  await page.locator(".menu-toggle").click();
  assert.equal(await page.locator(".menu-toggle").getAttribute("aria-expanded"), "true");
  await page.getByRole("link", { name: "How it works", exact: true }).click();
  await page.waitForURL((url) => url.pathname.replace(/\/$/, "") === "/how-it-works", { timeout: 6_000 });
  assert.equal(await page.locator(".menu-toggle").getAttribute("aria-expanded"), "false", "Link onClick handlers should still close the mobile menu");
  await page.goBack({ waitUntil: "domcontentloaded" });
  await page.waitForURL((url) => url.pathname.replace(/\/$/, "") === "/features", { timeout: 5_000 });
  await page.evaluate(() => {
    const link = document.createElement("a");
    link.id = "native-target-link";
    link.href = "/features/personalised-training/";
    link.target = "_blank";
    link.textContent = "Open child in new tab";
    document.body.append(link);
  });
  const [popup] = await Promise.all([page.waitForEvent("popup"), page.locator("#native-target-link").click()]);
  await popup.waitForLoadState("domcontentloaded");
  assert.match(popup.url(), /features\/personalised-training/, "target=_blank should keep native new-tab behavior");
  await popup.close();
  const card = await visibleCard(page);
  const href = await card.getAttribute("href");
  await card.focus();
  await page.keyboard.press("Enter");
  await page.waitForURL((url) => url.pathname.replace(/\/$/, "") === href.replace(/\/$/, ""), { timeout: 6_000 });
  await page.waitForFunction(() => !document.querySelector(".route-wipe"), null, { timeout: 3_000 });
  await context.close();
  return { customLinkClickRan: true, keyboardEnterNavigated: true, nativeBackWorks: true, targetBlankOpensNewTab: true };
}

async function testDelayedDestinationAndTimeoutRecovery() {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
  const page = await context.newPage();
  await openFeatures(page);
  const card = await visibleCard(page);
  const href = await card.getAttribute("href");
  const uniqueHref = `${href}?motion_delay=${Date.now()}`;
  await card.evaluate((node, value) => node.setAttribute("href", value), uniqueHref);
  const targetPath = new URL(uniqueHref, baseUrl).pathname;
  let release;
  const gate = new Promise((resolve) => { release = resolve; });
  await page.route((url) => (url.pathname === targetPath || url.pathname.startsWith(targetPath)) && (url.searchParams.has("_rsc") || url.pathname.endsWith(".txt")), async (route) => { await gate; await route.continue(); });
  await installTransitionProof(page);
  await card.click();
  await page.waitForSelector(".route-wipe--covered", { timeout: 3_000 });
  await page.waitForTimeout(220);
  assert.equal(new URL(page.url()).pathname.replace(/\/$/, ""), "/features", "source route should remain while destination request is delayed");
  assert.equal(await page.locator(".route-wipe--opening").count(), 0, "destination opening must wait for ready content");
  release();
  await page.waitForURL((url) => url.pathname.replace(/\/$/, "") === targetPath.replace(/\/$/, ""), { timeout: 6_000 });
  await page.waitForSelector(".route-wipe--opening", { timeout: 4_000 });
  await page.waitForSelector("html:not([data-route-reveal='true'])", { timeout: 2_000 }).catch(() => {});
  await page.waitForFunction(() => !document.querySelector(".route-wipe"), null, { timeout: 3_000 });
  await context.close();
  return { delayedRsc: true, sourceStayedCovered: true, openingWaitedForDestination: true, overlayRecovered: true };
}

async function testFailedNavigationRecovery() {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
  const page = await context.newPage();
  await openFeatures(page);
  const card = await visibleCard(page);
  const uniqueHref = `${await card.getAttribute("href")}?motion_fail=${Date.now()}`;
  await card.evaluate((node, value) => node.setAttribute("href", value), uniqueHref);
  const targetPath = new URL(uniqueHref, baseUrl).pathname;
  await page.route((url) => (url.pathname === targetPath || url.pathname.startsWith(targetPath)) && (url.searchParams.has("_rsc") || url.pathname.endsWith(".txt")), (route) => route.abort("failed").catch(() => {}));
  await card.click();
  await page.waitForFunction(() => !document.querySelector(".route-wipe"), null, { timeout: 10_000 });
  assert.ok(await page.locator("body").textContent(), "the document should remain usable after a failed route request");
  await context.close();
  return { failedRsc: true, overlayRecovered: true, documentUsable: true, finalUrl: page.url() };
}

async function testRepeatedClickResizeAndCancelledCover() {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
  const page = await context.newPage();
  await openFeatures(page);
  const card = await visibleCard(page);
  await card.click();
  await page.waitForSelector(".route-wipe--covering", { timeout: 2_000 });
  const secondClickPrevented = await page.evaluate(() => {
    const second = [...document.querySelectorAll(".page-card")].find((link) => link.getAttribute("href")?.includes("video-analysis"));
    if (!second) return false;
    const event = new MouseEvent("click", { bubbles: true, cancelable: true, button: 0 });
    second.dispatchEvent(event);
    return event.defaultPrevented;
  });
  assert.equal(secondClickPrevented, true, "a repeated click during the active wipe should be blocked");
  await page.setViewportSize({ width: 1180, height: 760 });
  await page.waitForFunction(() => parseFloat(getComputedStyle(document.querySelector(".route-wipe-circle")).width) >= Math.hypot(innerWidth, innerHeight));
  const circleSize = await page.locator(".route-wipe-circle").evaluate((node) => parseFloat(getComputedStyle(node).width));
  assert.ok(circleSize >= Math.hypot(1180, 760), `cover circle should still span viewport after resize, size=${circleSize}`);
  await page.waitForURL((url) => url.pathname.replace(/\/$/, "") !== "/features", { timeout: 5_000 });
  await page.waitForFunction(() => !document.querySelector(".route-wipe"), null, { timeout: 5_000 });

  await page.goto(`${baseUrl}/features/`);
  await page.waitForSelector(".carousel-viewport");
  await (await visibleCard(page)).click();
  await page.waitForSelector(".route-wipe--covering", { timeout: 2_000 });
  await page.evaluate(() => window.dispatchEvent(new PopStateEvent("popstate")));
  await page.waitForFunction(() => !document.querySelector(".route-wipe"), null, { timeout: 2_000 });
  assert.equal(new URL(page.url()).pathname.replace(/\/$/, ""), "/features", "cancelled cover should leave the source route intact");
  await context.close();
  return { repeatedClickPrevented: secondClickPrevented, resizeViewport: "1180x760", resizedCircleDiameter: circleSize, cancelledCoverCleared: true };
}

async function testReducedMotion() {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  await openFeatures(page);
  await page.waitForFunction(() => document.documentElement.dataset.motionAllowed === "false");
  assert.equal(await page.locator(".carousel-copy").count(), 1, "reduced motion should render one non-looping carousel copy");
  const motion = await page.evaluate(() => ({
    itemTransform: getComputedStyle(document.querySelector(".carousel-item")).transform,
    cardBackground: getComputedStyle(document.querySelector(".page-card")).backgroundImage,
  }));
  const card = await visibleCard(page);
  await card.scrollIntoViewIfNeeded();
  const titleBeforeHover = await card.locator("h3").evaluate((title) => getComputedStyle(title).color);
  const cardBox = await card.boundingBox();
  await page.mouse.move(cardBox.x + cardBox.width / 2, cardBox.y + cardBox.height / 2);
  const reducedMotionHover = await card.evaluate((node) => ({
    title: getComputedStyle(node.querySelector("h3")).color,
    background: getComputedStyle(node).backgroundImage,
  }));
  assert.notEqual(reducedMotionHover.title, titleBeforeHover, "hover should still give visible title feedback with reduced motion enabled");
  assert.match(reducedMotionHover.background, /radial-gradient/i, "reduced motion should retain a static hover highlight");
  assert.match(reducedMotionHover.background, /circle at 50% 0(?:%|px)/, "reduced motion highlight should not follow the pointer");
  const href = await card.getAttribute("href");
  await card.click();
  await page.waitForURL((url) => url.pathname.replace(/\/$/, "") === href.replace(/\/$/, ""), { timeout: 5_000 });
  assert.equal(await page.locator(".route-wipe").count(), 0, "reduced motion should navigate without a wipe");
  await context.close();
  assert.equal(motion.itemTransform, "none", "reduced motion should disable card tilt");
  assert.equal(motion.cardBackground, "none", "reduced motion should disable pointer glow");
  return { allowed: false, linksWork: true, wipeCount: 0, ...motion, hoverFeedback: reducedMotionHover };
}

async function testMotionOverride() {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  await openFeatures(page, "?motion=full");
  await page.waitForFunction(() => document.documentElement.dataset.motion === "full" && document.documentElement.dataset.motionAllowed === "true");
  assert.equal(await page.locator(".carousel-copy").count(), 3, "motion override should re-enable the seamless carousel");
  const viewport = page.locator(".carousel-viewport");
  const box = await viewport.boundingBox();
  await page.mouse.move(box.x + box.width * 0.7, box.y + box.height / 2);
  await page.keyboard.down("Shift");
  await page.mouse.wheel(0, 650);
  await page.keyboard.up("Shift");
  await page.waitForTimeout(350);
  const rotation = await page.locator(".carousel-item").first().evaluate((item) => {
    const transform = getComputedStyle(item).transform;
    const matrix = new DOMMatrix(transform === "none" ? undefined : transform);
    return Math.atan2(matrix.b, matrix.a) * 180 / Math.PI;
  });
  assert.ok(Math.abs(rotation) > 0.5, `motion override should force carousel tilt, got ${rotation}`);
  const { href: destination, proof } = await clickCardAndWaitForRoute(page);
  await page.waitForSelector("html[data-route-reveal='true']");
  await page.goto(`${baseUrl}/features/?motion=system`, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.documentElement.dataset.motion === "user" && document.documentElement.dataset.motionAllowed === "false");
  assert.equal(new URL(page.url()).searchParams.has("motion"), false, "motion=system should clear the override query");
  assert.equal(await page.evaluate(() => sessionStorage.getItem("tppa-motion")), null, "motion=system should clear the session override");
  await context.close();
  return { forced: true, resetToSystem: true, rotationDegrees: rotation, destination, wipeObserved: true, motionConfig: "never" };
}

async function testUnavailableSessionStorage() {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  await context.addInitScript(() => Object.defineProperty(window, "sessionStorage", { configurable: true, get() { throw new DOMException("Storage disabled", "SecurityError"); } }));
  const page = await context.newPage();
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.goto(`${baseUrl}/features/?motion=full`, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.documentElement.dataset.motion === "full" && document.documentElement.dataset.motionAllowed === "true");
  await page.goto(`${baseUrl}/features/?motion=system`, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.documentElement.dataset.motion === "user" && document.documentElement.dataset.motionAllowed === "false");
  assert.deepEqual(pageErrors, [], `unavailable sessionStorage should not break motion preference: ${JSON.stringify(pageErrors)}`);
  await context.close();
  return { storageUnavailable: true, queryOverrideStillWorks: true, queryResetUsesSystemPreference: true, pageErrors };
}

async function testLiveMotionPreferenceChange() {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
  const page = await context.newPage();
  await openFeatures(page);
  const viewport = page.locator(".carousel-viewport");
  const box = await viewport.boundingBox();
  await page.mouse.move(box.x + box.width * 0.7, box.y + box.height / 2);
  await page.keyboard.down("Shift");
  await page.mouse.wheel(0, 700);
  await page.keyboard.up("Shift");
  await page.waitForFunction(() => {
    const transform = getComputedStyle(document.querySelector(".carousel-item")).transform;
    if (transform === "none") return false;
    const matrix = new DOMMatrix(transform);
    return Math.abs(Math.atan2(matrix.b, matrix.a) * 180 / Math.PI) > 0.5;
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForFunction(() => document.documentElement.dataset.motionAllowed === "false" && document.querySelectorAll(".carousel-copy").length === 1);
  const reduced = await page.locator(".carousel-item").first().evaluate((item) => getComputedStyle(item).transform);
  const settledScroll = await viewport.evaluate((node) => node.scrollLeft);
  await page.waitForTimeout(180);
  const laterScroll = await viewport.evaluate((node) => node.scrollLeft);
  assert.equal(reduced, "none", "a live switch to reduced motion should remove carousel tilt");
  assert.ok(Math.abs(laterScroll - settledScroll) < 1, `carousel should stop moving after reduced motion is enabled (${settledScroll} -> ${laterScroll})`);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.waitForFunction(() => document.documentElement.dataset.motionAllowed === "true" && document.querySelectorAll(".carousel-copy").length === 3);
  await context.close();
  return { changedWhileMoving: true, reducedMotionStoppedTiltAndMomentum: true, restoredFullCarouselCopies: 3, scrollAtPreferenceChange: settledScroll, scrollAfterSettle: laterScroll };
}

async function testPreRouterNavigationRemainsNative() {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "no-preference" });
  const page = await context.newPage();
  await page.route("**/*", (route) => route.request().resourceType() === "script" && route.request().url().includes("/_next/") ? route.abort() : route.continue());
  await page.goto(`${baseUrl}/features/`, { waitUntil: "domcontentloaded" });
  const card = page.locator(".page-card").first();
  const href = await card.getAttribute("href");
  assert.ok(href, "server-rendered card should have a destination even before hydration");
  assert.notEqual(await page.locator("html").getAttribute("data-router-ready"), "true", "the App Router should remain uninitialized while its scripts are blocked");
  await card.click();
  await page.waitForURL((url) => url.pathname.replace(/\/$/, "") === href.replace(/\/$/, ""), { timeout: 5_000 });
  await page.locator("#main h1").waitFor({ state: "visible" });
  assert.equal(await page.locator(".route-wipe").count(), 0, "early link navigation should use the native route without dispatching an uninitialized router action");
  const heading = (await page.locator("#main h1").innerText()).trim();
  await context.close();
  return { scriptsBlockedUntilNavigation: true, destination: href, destinationHeading: heading, routeWipeCount: 0, nativeLinkWorked: true };
}

async function testCardHover() {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
  const page = await context.newPage();
  await openFeatures(page);
  const card = await visibleCard(page);
  await card.scrollIntoViewIfNeeded();
  const before = await card.locator("h3").evaluate((title) => getComputedStyle(title).color);
  const box = await card.boundingBox();
  await page.mouse.move(box.x + box.width * 0.25, box.y + box.height * 0.35);
  await page.waitForTimeout(220);
  const first = await card.evaluate((node) => ({
    x: node.style.getPropertyValue("--mx"),
    y: node.style.getPropertyValue("--my"),
    background: getComputedStyle(node).backgroundImage,
    title: getComputedStyle(node.querySelector("h3")).color,
  }));
  await page.mouse.move(box.x + box.width * 0.78, box.y + box.height * 0.7);
  await page.waitForTimeout(220);
  const second = await card.evaluate((node) => ({ x: node.style.getPropertyValue("--mx"), y: node.style.getPropertyValue("--my"), title: getComputedStyle(node.querySelector("h3")).color }));
  await context.close();
  assert.ok(first.x && first.y && second.x && second.y, "card should store pointer-relative glow coordinates");
  assert.notEqual(first.x, second.x, "glow x position should follow the pointer");
  assert.notEqual(first.y, second.y, "glow y position should follow the pointer");
  assert.notEqual(first.title, before, "hover should change the card title color");
  assert.equal(first.title, second.title, "title hover color should remain consistent as the glow moves");
  assert.match(first.background, /radial-gradient/i, "card should render the pointer-following radial glow");
  return { pointerStart: { x: first.x, y: first.y }, pointerEnd: { x: second.x, y: second.y }, titleBefore: before, titleOnHover: first.title, background: first.background };
}

async function testRecordedEndToEnd() {
  activeVideoDir = fs.mkdtempSync(path.join(evidenceDir, ".carousel-check-video-"));
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "no-preference",
    recordVideo: { dir: activeVideoDir, size: { width: 1440, height: 900 } },
  });
  const page = await context.newPage();
  await openFeatures(page);
  const startUrl = page.url();
  await dragCarousel(page, 190);
  await page.waitForTimeout(180);
  assert.equal(page.url(), startUrl, "the recorded drag should stay on the carousel page");
  const { href: destination, proof } = await clickCardAndWaitForRoute(page);
  await page.waitForSelector("html[data-route-reveal='true']");
  const reveal = await page.evaluate(() => ({
    header: getComputedStyle(document.querySelector(".site-header")).animationName,
    headline: getComputedStyle(document.querySelector(".detail-page > header h1, .content-hero h1")).animationDelay,
    paragraph: getComputedStyle(document.querySelector(".detail-page > header .detail-deck, .content-hero > p")).animationDelay,
    button: getComputedStyle(document.querySelector(".detail-page > header .button, .detail-page > header .text-link, .article-cta .button")).animationDelay,
  }));
  await page.waitForTimeout(850);
  await page.goBack({ waitUntil: "domcontentloaded" });
  await page.waitForURL((url) => url.pathname.replace(/\/$/, "") === "/features", { timeout: 5_000 });
  await page.locator(".carousel-viewport").waitFor({ state: "visible" });
  await page.waitForTimeout(400);
  assert.equal(await page.locator(".route-wipe").count(), 0, "recorded Back should leave no wipe overlay");
  assert.deepEqual(reveal, { header: "child-page-reveal", headline: "0.09s", paragraph: "0.18s", button: "0.27s" }, "recorded child page should reveal in the required order");
  const finalUrl = page.url();
  const video = page.video();
  await context.close();
  const generatedVideo = await video.path();
  fs.copyFileSync(generatedVideo, videoFile);
  fs.rmSync(activeVideoDir, { recursive: true, force: true });
  activeVideoDir = undefined;
  report.artifacts.endToEndVideo = path.basename(videoFile);
  return { sequence: ["drag carousel", "click card", "green wipe", "staged child reveal", "Back to carousel"], destination, finalUrl, noStrandedWipe: true, stagedReveal: reveal, transitionTimeline: proof, video: path.basename(videoFile) };
}

(async () => {
  try {
    await startServer();
    const systemBrowser = findSystemBrowser();
    report.browser = systemBrowser || "Playwright-managed Chromium";
    try {
      browser = await chromium.launch({ headless: true, ...(systemBrowser ? { executablePath: systemBrowser } : {}), args: ["--no-sandbox"] });
    } catch (error) {
      throw new Error(`Could not launch Chromium. Install it with 'npx playwright install chromium' or set CHROME_BIN. ${String(error)}`);
    }
    const checks = [
      ["loop seam is smooth across at least 6 Shift+Wheel bursts in each direction", testLoopSeams],
      ["no-JavaScript fallback has one visible native-scroll carousel and working links", testNoJavascriptCarouselFallback],
      ["visible repeated cards remain clickable after forward and backward loops", testVisibleLoopCloneClicks],
      ["global route handler preserves mobile Link callbacks and keyboard Enter navigation", testGlobalLinkBehaviorAndKeyboard],
      ["drag-generated click does not navigate", testDragClickSuppressed],
      ["card click without drag plays wipe and changes URL; child content reveals in stages", testClickWipeAndChildReveal],
      ["Back restores the carousel cleanly", testBackReturnsToCarousel],
      ["carousel has no scrollbar or arrows; range scrubber works by keyboard; mobile layout and vertical scroll work", testCarouselControlsAndResponsive],
      ["delayed destination waits under cover, then reveals only when ready and clears overlay", testDelayedDestinationAndTimeoutRecovery],
      ["failed destination request recovers without a stuck overlay", testFailedNavigationRecovery],
      ["repeated clicks are blocked; cover resizes; cancelled transition clears", testRepeatedClickResizeAndCancelledCover],
      ["reduced motion removes tilt and wipe while retaining static hover feedback and working links", testReducedMotion],
      ["?motion=full forces carousel, wipe and MotionConfig animations on", testMotionOverride],
      ["forced motion preference resets and survives unavailable sessionStorage safely", testUnavailableSessionStorage],
      ["live reduced-motion changes stop carousel movement and restore correctly", testLiveMotionPreferenceChange],
      ["navigation before App Router initialization remains native", testPreRouterNavigationRemainsNative],
      ["card hover glow tracks pointer and changes title color", testCardHover],
      ["recorded end-to-end: drag, card click, wipe, child reveal, Back", testRecordedEndToEnd],
    ];
    const only = process.env.ONLY_MOTION_CHECK?.toLowerCase();
    for (const [name, run] of checks) {
      if (!only || name.toLowerCase().includes(only)) await check(name, run);
    }
  } catch (error) {
    report.setupError = String(error?.stack || error);
  } finally {
    if (browser) await browser.close().catch(() => {});
    if (server && exportMode) {
      await new Promise((resolve) => server.close(resolve));
    } else if (server && server.exitCode === null) {
      server.kill("SIGTERM");
      await new Promise((resolve) => server.once("exit", resolve));
    }
    if (activeVideoDir) fs.rmSync(activeVideoDir, { recursive: true, force: true });
    saveReport();
    process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
    if (report.status !== "pass") process.exitCode = 1;
  }
})();
