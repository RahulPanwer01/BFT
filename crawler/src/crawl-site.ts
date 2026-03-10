import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { BASE_URL, MAX_PAGES, OUTPUT_DIR } from "./config.js";
import type { CrawlPage } from "./types.js";
import { normalizeUrl, writeJson } from "./utils.js";

function classifyPage(url: string, html: string) {
  const lowerHtml = html.toLowerCase();

  if (url === BASE_URL || url === `${BASE_URL}/`) return "home";
  if (lowerHtml.includes("contact us")) return "contact";
  if (lowerHtml.includes("shopping cart")) return "cart";
  if (lowerHtml.includes("register") && lowerHtml.includes("login")) return "auth";
  if (lowerHtml.includes("sku") && lowerHtml.includes("add to cart")) return "product";
  if (lowerHtml.includes("page size") || lowerHtml.includes("view as")) return "category";
  return "page";
}

export async function crawlSite() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  const queue = [BASE_URL];
  const visited = new Set<string>();
  const results: CrawlPage[] = [];

  while (queue.length > 0 && visited.size < MAX_PAGES) {
    const current = queue.shift();
    if (!current || visited.has(current)) continue;

    visited.add(current);
    await page.goto(current, { waitUntil: "domcontentloaded", timeout: 45000 });
    const html = await page.content();
    const title = await page.title();
    const links = Array.from(new Set(
      (await page.locator("a").evaluateAll((anchors) =>
        anchors
          .map((anchor) => anchor.getAttribute("href"))
          .filter((href): href is string => Boolean(href))
      )).map((href) => new URL(href, document.baseURI).toString())
    )).filter((href) => href.startsWith(BASE_URL));

    for (const link of links) {
      if (!visited.has(link)) {
        queue.push(normalizeUrl(BASE_URL, link));
      }
    }

    results.push({
      url: current,
      title,
      pageType: classifyPage(current, html),
      discoveredLinks: links
    });
  }

  await browser.close();

  const outputDir = path.resolve(new URL(OUTPUT_DIR).pathname);
  fs.mkdirSync(outputDir, { recursive: true });
  writeJson(path.join(outputDir, "site-map.json"), results);
  console.log(`Crawled ${results.length} pages`);
}
