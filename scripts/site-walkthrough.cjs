const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "..");
const exportRoot = path.join(root, "out");
const outputRoot = path.resolve(process.env.TPPA_WALKTHROUGH_DIR || path.join(root, "test-results", "site-walkthrough"));
const inventoryPath = path.join(outputRoot, "static-route-inventory.json");
const reportPath = path.join(outputRoot, "visual-walkthrough-results.json");
const imageRoot = path.join(outputRoot, "screenshots");
const viewports = [
  { key: "desktop", width: 1440, height: 1000, capture: true },
  { key: "tablet", width: 768, height: 1024, capture: true },
  { key: "mobile", width: 390, height: 844, capture: true },
  { key: "mobile-320", width: 320, height: 800, capture: true },
];

function htmlRoutes(dir = exportRoot, relative = "") {
  const found = [];
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const childRelative = path.join(relative, item.name);
    const absolute = path.join(dir, item.name);
    if (item.isDirectory()) found.push(...htmlRoutes(absolute, childRelative));
    else if (item.name === "index.html") {
      const route = relative === "" ? "/" : `/${relative.split(path.sep).join("/")}/`;
      if (route !== "/404/") found.push(route === "/_not-found/" ? "/_not-found" : route);
    }
  }
  return found;
}

function fileForRoute(route) {
  return route === "/" ? path.join(exportRoot, "index.html") : path.join(exportRoot, route.replace(/^\//, ""), "index.html");
}

function safeName(route) {
  return route === "/" ? "home" : route.replace(/^\//, "").replace(/\/$/, "").replaceAll("/", "--");
}

function startStaticServer() {
  const mime = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".txt": "text/plain", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".woff2": "font/woff2", ".ico": "image/x-icon" };
  const server = http.createServer((request, response) => {
    let pathname;
    try { pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname); }
    catch { response.writeHead(400).end("Bad request"); return; }
    if (pathname.endsWith("/")) pathname += "index.html";
    const resolved = path.resolve(exportRoot, `.${pathname}`);
    if (!resolved.startsWith(`${exportRoot}${path.sep}`) && resolved !== path.join(exportRoot, "index.html")) { response.writeHead(403).end("Forbidden"); return; }
    if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) { response.writeHead(404).end("Not found"); return; }
    response.writeHead(200, { "Content-Type": mime[path.extname(resolved)] || "application/octet-stream", "Cache-Control": "no-cache" });
    if (request.method === "HEAD") response.end(); else fs.createReadStream(resolved).pipe(response);
  });
  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => resolve({ server, url: `http://127.0.0.1:${server.address().port}` }));
  });
}

async function main() {
  fs.mkdirSync(path.join(imageRoot, "desktop"), { recursive: true });
  fs.mkdirSync(path.join(imageRoot, "mobile"), { recursive: true });
  if (!fs.existsSync(path.join(exportRoot, "index.html"))) throw new Error(`Static export is missing at ${exportRoot}; run npm run build first.`);
  const routes = htmlRoutes().sort((a, b) => a.localeCompare(b));
  const inventory = {
    generatedAt: new Date().toISOString(),
    source: "out/ static export",
    routes,
    icons: ["/icon.png", "/apple-icon.png"].map((route) => ({ path: route, exists: fs.existsSync(path.join(exportRoot, route.slice(1))), bytes: fs.statSync(path.join(exportRoot, route.slice(1))).size })),
    htmlRouteCount: routes.length,
  };
  fs.writeFileSync(inventoryPath, `${JSON.stringify(inventory, null, 2)}\n`);

  const { server, url } = await startStaticServer();
  const errors = [];
  const result = { status: "running", baseUrl: url, routeCount: routes.length, viewportRuns: 0, checks: [], startedAt: new Date().toISOString() };
  let browser;
  try {
    browser = await chromium.launch({ headless: true, ...(process.env.CHROME_BIN ? { executablePath: process.env.CHROME_BIN } : {}), args: ["--no-sandbox"] });
    for (const viewport of viewports) {
      for (const route of routes) {
        const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height }, reducedMotion: "no-preference" });
        const page = await context.newPage();
        const consoleErrors = [];
        page.on("pageerror", (error) => consoleErrors.push(error.message));
        page.on("console", (message) => { if (message.type() === "error") consoleErrors.push(message.text()); });
        let status = 0;
        let title = "";
        let width = {};
        try {
          const response = await page.goto(`${url}${route === "/_not-found" ? "/_not-found/" : route}`, { waitUntil: "domcontentloaded", timeout: 12_000 });
          status = response?.status() ?? 0;
          assert.equal(status, 200, `${route} should return 200 at ${viewport.key}`);
          if (route !== "/_not-found") {
            await page.locator("#main h1").waitFor({ state: "attached", timeout: 8_000 });
            title = (await page.locator("#main h1").first().innerText()).trim();
            assert.ok(title, `${route} should have a non-empty page heading`);
          }
          width = await page.evaluate(() => ({ viewport: innerWidth, document: document.documentElement.scrollWidth, body: document.body.scrollWidth }));
          assert.ok(width.document <= width.viewport + 1 && width.body <= width.viewport + 1, `${route} overflows at ${viewport.key}: ${JSON.stringify(width)}`);
          if (viewport.capture && route !== "/_not-found") {
            const target = path.join(imageRoot, viewport.key, `${safeName(route)}.png`);
            await page.screenshot({ path: target, fullPage: true, animations: "disabled", timeout: 15_000 });
          }
          assert.deepEqual(consoleErrors, [], `${route} console errors at ${viewport.key}: ${JSON.stringify(consoleErrors)}`);
          result.checks.push({ route, viewport: viewport.key, status: "pass", httpStatus: status, heading: title, width, consoleErrors });
        } catch (error) {
          errors.push({ route, viewport: viewport.key, error: String(error?.stack || error) });
          result.checks.push({ route, viewport: viewport.key, status: "fail", httpStatus: status, heading: title, width, consoleErrors, error: String(error?.stack || error) });
        } finally {
          result.viewportRuns += 1;
          await context.close();
          result.passed = result.checks.filter((check) => check.status === "pass").length;
          result.failed = result.checks.length - result.passed;
          result.status = result.failed ? "fail" : "running";
          fs.writeFileSync(reportPath, `${JSON.stringify(result, null, 2)}\n`);
        }
      }
    }
    const iconChecks = await Promise.all(inventory.icons.map(async (icon) => {
      const response = await fetch(`${url}${icon.path}`);
      return { ...icon, httpStatus: response.status, contentType: response.headers.get("content-type"), pass: response.status === 200 && /image\/png/.test(response.headers.get("content-type") || "") };
    }));
    result.icons = iconChecks;
    assert.ok(iconChecks.every((item) => item.pass), `icon route check failed: ${JSON.stringify(iconChecks)}`);
  } finally {
    if (browser) await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }

  result.finishedAt = new Date().toISOString();
  result.passed = result.checks.filter((check) => check.status === "pass").length;
  result.failed = result.checks.length - result.passed;
  result.status = result.failed === 0 ? "pass" : "fail";
  result.inventoryFile = path.basename(inventoryPath);
  result.screenshotDirectory = path.relative(outputRoot, imageRoot);
  fs.writeFileSync(reportPath, `${JSON.stringify(result, null, 2)}\n`);
  console.log(JSON.stringify({ status: result.status, routes: routes.length, viewportRuns: result.viewportRuns, passed: result.passed, failed: result.failed, icons: result.icons, inventoryPath, reportPath, screenshotDirectory: imageRoot, errors }, null, 2));
  if (result.failed) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
