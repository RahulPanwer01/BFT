import fs from "node:fs";
import path from "node:path";
import * as cheerio from "cheerio";
import { chromium } from "playwright";
import { BASE_URL, OUTPUT_DIR } from "./config.js";
import type { ExtractedCategory, ExtractedProduct } from "./types.js";
import { toNumber, toSlug, writeJson } from "./utils.js";

const categorySelectors = [
  ".block-category-navigation a",
  ".category-navigation a",
  ".listbox a",
  ".category-grid a"
];

const productCardSelectors = [
  ".product-item",
  ".item-box"
];

export async function extractData() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto(BASE_URL, { waitUntil: "domcontentloaded", timeout: 45000 });
  const homeHtml = await page.content();
  const $home = cheerio.load(homeHtml);

  const categoriesMap = new Map<string, ExtractedCategory>();

  for (const selector of categorySelectors) {
    $home(selector).each((_index, element) => {
      const name = $home(element).text().trim();
      const href = $home(element).attr("href");
      if (!name || !href) return;
      const url = new URL(href, BASE_URL).toString();
      const slug = toSlug(name);

      categoriesMap.set(slug, {
        name,
        slug,
        parentSlug: null,
        url
      });
    });
  }

  const categories = [...categoriesMap.values()];
  const products: ExtractedProduct[] = [];
  const pages: Record<string, unknown>[] = [];

  for (const category of categories.slice(0, 25)) {
    await page.goto(category.url, { waitUntil: "domcontentloaded", timeout: 45000 });
    const html = await page.content();
    const $ = cheerio.load(html);

    pages.push({
      url: category.url,
      type: "category",
      title: $("title").text().trim() || category.name
    });

    for (const selector of productCardSelectors) {
      $(selector).each((_index, element) => {
        const name = $(element).find(".product-title, .product-name, h2 a").first().text().trim();
        const href = $(element).find("a").first().attr("href");
        const priceText = $(element).find(".price, .prices").first().text().trim();
        const imageUrl = $(element).find("img").first().attr("src");

        if (!name || !href) return;

        products.push({
          name,
          slug: toSlug(name),
          sku: "",
          category: category.name,
          categorySlug: category.slug,
          description: "",
          price: toNumber(priceText),
          imageUrls: imageUrl ? [new URL(imageUrl, BASE_URL).toString()] : [],
          attributes: {},
          sourceUrl: new URL(href, BASE_URL).toString()
        });
      });
    }
  }

  const dedupedProducts = [...new Map(products.map((product) => [product.sourceUrl, product])).values()];

  for (const product of dedupedProducts.slice(0, 150)) {
    await page.goto(product.sourceUrl, { waitUntil: "domcontentloaded", timeout: 45000 });
    const html = await page.content();
    const $ = cheerio.load(html);

    product.description = $(".full-description, .product-review-box, .short-description").first().text().trim();
    product.sku = $(".sku .value, .sku-number, [itemprop='sku']").first().text().trim() || product.sku || product.slug.toUpperCase();

    $(".product-specs-box tr, .attributes tr").each((_index, row) => {
      const key = $(row).find("th, td").first().text().trim();
      const value = $(row).find("td").last().text().trim();
      if (key && value) {
        product.attributes[key] = value;
      }
    });

    const galleryImages = $(".gallery img, .picture img")
      .map((_index, image) => $(image).attr("src"))
      .get()
      .filter(Boolean)
      .map((src) => new URL(src as string, BASE_URL).toString());

    if (galleryImages.length) {
      product.imageUrls = [...new Set(galleryImages)];
    }

    pages.push({
      url: product.sourceUrl,
      type: "product",
      title: $("title").text().trim() || product.name
    });
  }

  const outputDir = path.resolve(new URL(OUTPUT_DIR).pathname);
  fs.mkdirSync(outputDir, { recursive: true });
  writeJson(path.join(outputDir, "categories.json"), categories);
  writeJson(path.join(outputDir, "products.json"), dedupedProducts);
  writeJson(path.join(outputDir, "pages.json"), pages);
  console.log(`Extracted ${categories.length} categories and ${dedupedProducts.length} products`);

  await browser.close();
}
