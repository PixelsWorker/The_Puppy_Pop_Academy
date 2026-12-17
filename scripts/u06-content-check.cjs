const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "..");
const exportRoot = path.join(root, "out");
const outputFile = path.resolve(process.env.TPPA_U06_REPORT || path.join(root, "test-results", "u06-content-reconciliation.json"));
const sourceFile = path.join(root, "src/content/longform.ts");
const aliases = { "/our-story/meet-lux": "/meet-lux", "/our-story/training-philosophy": "/training-philosophy", "/training/calm-behaviour": "/training/behaviour-and-calmness" };
const sourceText = fs.readFileSync(sourceFile, "utf8");
const jsonStart = sourceText.indexOf(" = {", sourceText.indexOf("export const longform")) + 3;
const jsonEnd = sourceText.indexOf("\n};", jsonStart) + 2;
const pages = JSON.parse(sourceText.slice(jsonStart, jsonEnd));
const routePath = (route) => path.join(exportRoot, route.replace(/^\//, ""), "index.html");

function routes(dir = exportRoot, relative = "") {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const rel = path.join(relative, entry.name);
    if (entry.isDirectory()) return routes(path.join(dir, entry.name), rel);
    if (entry.name === "index.html") return [relative ? `/${relative.split(path.sep).join("/")}/` : "/"];
    return [];
  });
}
function serverFor(rootDir) {
  const server = http.createServer((req, res) => {
    let pathname; try { pathname = decodeURIComponent(new URL(req.url, "http://local").pathname); } catch { res.writeHead(400).end(); return; }
    if (pathname.endsWith("/")) pathname += "index.html";
    const file = path.resolve(rootDir, `.${pathname}`);
    if (!file.startsWith(`${rootDir}${path.sep}`) || !fs.existsSync(file)) { res.writeHead(404).end(); return; }
    const ext = path.extname(file); const types = { ".html":"text/html", ".js":"text/javascript", ".css":"text/css", ".png":"image/png", ".webp":"image/webp", ".svg":"image/svg+xml", ".woff2":"font/woff2" };
    res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream" }); fs.createReadStream(file).pipe(res);
  });
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve({ server, url: `http://127.0.0.1:${server.address().port}` })));
}
function normalized(value) {
  return value.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\*\*/g, "").replace(/&nbsp;/g, " ").replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g," ").trim().toLowerCase();
}
function held(value) {
  return /\$\s?\d|\b\d+[- ]day free trial\b|the puppy pop (?:academy )?pty ltd|\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b|privacy policy|terms (?:of|and) (?:use|service)|account deletion|usage (?:allowances?|limits?)|unlimited|prices? in (?:your )?local currency|App Store and Google Play show prices/i.test(value);
}
function bodyBits(page, route) {
  const values = [];
  const holdCommercial = ["/premium/free-trial", "/subscription-information"].includes(route);
  for (const section of page.sections || []) {
    values.push(section.heading);
    if (holdCommercial) { for (const faq of section.faqs || []) values.push(faq.question); continue; }
    for (const block of section.blocks || []) {
      if (block.kind === "paragraph") values.push(block.text);
      if (block.kind === "ordered" || block.kind === "bullet") values.push(...block.items);
      if (block.kind === "table") values.push(...block.rows.flat());
    }
    for (const faq of section.faqs || []) values.push(faq.question, faq.answer);
  }
  for (const block of (holdCommercial || route === "/faqs" ? [] : page.opening || [])) if (block.kind === "paragraph") values.push(block.text);
  for (const group of page.faqGroups || []) for (const faq of group.items) values.push(faq.question, faq.answer);
  return values.filter(Boolean);
}

async function main() {
  assert.ok(fs.existsSync(path.join(exportRoot, "index.html")), "Run npm run build before source reconciliation.");
  const allRoutes = routes();
  const sourcePaths = Object.keys(pages);
  const results = { status: "running", sourceDocumentCount: sourcePaths.length, pages: [], internalLinks: [], duplicateFaqs: [], metadata: [], startedAt: new Date().toISOString() };
  const { server, url } = await serverFor(exportRoot); const browser = await chromium.launch({ headless: true, ...(process.env.CHROME_BIN ? { executablePath: process.env.CHROME_BIN } : {}), args: ["--no-sandbox"] });
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
    for (const route of sourcePaths) {
      const pageData = pages[route]; const page = await context.newPage();
      const response = await page.goto(`${url}${route}/`.replace(/\/\/$/, "/"), { waitUntil: "domcontentloaded" });
      assert.equal(response.status(), 200, `${route} exported route should return 200`);
      const heading = (await page.locator("h1").first().innerText()).trim();
      const body = normalized(await page.locator("body").textContent());
      const missing = []; const heldItems = [];
      assert.equal(normalized(heading), normalized(pageData.title), `${route} h1 should match source`);
      for (const expected of bodyBits(pageData, route)) {
        let needle = normalized(expected);
        if (route === "/how-it-works" && /^\d+\.\s/.test(needle)) needle = needle.replace(/^\d+\.\s*/, "");
        if (body.includes(needle)) continue;
        if (held(expected)) { heldItems.push(expected.slice(0, 160)); continue; }
        // Tables and source copy can be typeset with line breaks; check a useful text span before failing.
        const compact = needle.slice(0, Math.min(90, needle.length));
        if (compact.length > 18 && body.includes(compact)) continue;
        missing.push(expected.slice(0, 180));
      }
      const title = await page.title(); const description = await page.locator('meta[name="description"]').getAttribute("content");
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      const robots = await page.locator('meta[name="robots"]').getAttribute("content");
      assert.equal(title, pageData.seoTitle, `${route} SEO title should match supplied source title`);
      assert.equal(description, pageData.seoDescription, `${route} description should match supplied source description`);
      assert.match(robots || "", /noindex/i, `${route} should retain demo noindex metadata`);
      assert.equal(canonical ? new URL(canonical).pathname.replace(/\/$/, "") : null, route.replace(/\/$/, ""), `${route} should retain source canonical slug (${canonical})`);
      const faqQuestions = (pageData.faqGroups || []).flatMap((group) => group.items.map((item) => item.question));
      if (route === "/faqs") {
        const renderedQuestions = (await page.locator(".faq-groups details summary").allInnerTexts()).map((value) => value.replace(/\s*\+\s*$/, "").trim());
        assert.equal(renderedQuestions.length, 32, "Rendered FAQ accordion should contain all 32 supplied questions");
        assert.deepEqual(renderedQuestions, faqQuestions, "Rendered FAQ questions must match the supplied group order and wording");
        const renderedGroups = await page.locator(".faq-groups .faq-group-heading h2").allInnerTexts();
        assert.deepEqual(renderedGroups, pages["/faqs"].faqGroups.map((group) => group.title), "Rendered FAQ categories must retain the five supplied labels and order");
      }
      const duplicates = faqQuestions.filter((question, index) => faqQuestions.indexOf(question) !== index);
      if (duplicates.length) results.duplicateFaqs.push({ route, duplicates });
      assert.deepEqual(duplicates, [], `${route} must not duplicate source FAQs`);
      const anchors = await page.locator("a[href]").evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href")).filter(Boolean));
      for (const href of anchors) {
        if (href.startsWith("#")) {
          const id = decodeURIComponent(href.slice(1));
          if (!(await page.evaluate((value) => Boolean(document.getElementById(value)), id))) results.internalLinks.push({ source: route, href, pass: false, reason: "missing fragment" });
        } else if (href.startsWith("/")) {
          const target = aliases[href.split(/[?#]/)[0]] || href.split(/[?#]/)[0];
          const normalizedPath = target.endsWith("/") ? target : `${target}/`;
          const exists = allRoutes.includes(normalizedPath) || fs.existsSync(routePath(target));
          results.internalLinks.push({ source: route, href, target, pass: exists });
        } else if (/^https?:/i.test(href) && /utm_source=chatgpt\.com/i.test(href)) results.internalLinks.push({ source: route, href, pass: false, reason: "unwanted tracking query" });
      }
      if (missing.length) results.pages.push({ route, status: "fail", h1: heading, missingSourceContent: missing, heldSourceContent: heldItems, seo: { title, description, canonical, robots } });
      else results.pages.push({ route, status: "pass", h1: heading, sourceContentItems: bodyBits(pageData, route).length - heldItems.length, intentionallyHeldItems: heldItems.length, seo: { title, description, canonical, robots } });
      await page.close();
    }
    // Include source-authored links even where the renderer converts an unverified legal URL into a pending label.
    for (const route of sourcePaths) {
      const raw = JSON.stringify(pages[route]);
      for (const match of raw.matchAll(/\]\((\/[^)]+)\)/g)) {
        const href = match[1]; if (/^\/(privacy|terms|contact|account-deletion)/i.test(href)) continue;
        const target = aliases[href.split(/[?#]/)[0]] || href.split(/[?#]/)[0];
        const exists = allRoutes.includes(target.endsWith("/") ? target : `${target}/`) || fs.existsSync(routePath(target));
        results.internalLinks.push({ source: route, href, target, pass: exists, kind: "source" });
      }
    }
    results.internalLinkCount = results.internalLinks.length;
    results.brokenInternalLinks = results.internalLinks.filter((item) => !item.pass);
    assert.deepEqual(results.brokenInternalLinks, [], "All rendered and supplied internal destinations must resolve.");
    const questions = (pages["/faqs"].faqGroups || []).flatMap((group) => group.items.map((item) => item.question));
    assert.equal(questions.length, 32, "Source FAQ count must remain 32"); assert.equal(new Set(questions).size, 32, "Source FAQ questions must be unique");
    results.faqs = { count: questions.length, unique: new Set(questions).size, categories: pages["/faqs"].faqGroups.map((g) => ({ title: g.title, count: g.items.length })) };
    results.passed = results.pages.filter((entry) => entry.status === "pass").length;
    results.failed = results.pages.length - results.passed; results.status = results.failed ? "fail" : "pass";
  } finally { await browser.close(); await new Promise((resolve) => server.close(resolve)); }
  results.finishedAt = new Date().toISOString(); fs.mkdirSync(path.dirname(outputFile), { recursive: true }); fs.writeFileSync(outputFile, `${JSON.stringify(results, null, 2)}\n`);
  console.log(JSON.stringify({ status: results.status, sourceDocuments: results.sourceDocumentCount, passed: results.passed, failed: results.failed, faqCount: results.faqs?.count, internalLinks: results.internalLinkCount, brokenLinks: results.brokenInternalLinks?.length, report: outputFile }, null, 2));
  if (results.failed) process.exitCode = 1;
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
