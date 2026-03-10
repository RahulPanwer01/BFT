import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { BASE_URL, FRONTEND_PRODUCTS_DIR, IMAGE_DIR, OUTPUT_DIR } from "./config.js";
import { fetchRobots, isPathAllowed } from "./robots.js";
import { ensureDir, writeJson } from "./utils.js";

type ProductRecord = {
  sku: string;
  imageUrls: string[];
};

const GENERIC_HOST_HINTS = ["cdn", "images", "media", "product", "manufacturer"];

export async function handleImages() {
  const productsPath = path.resolve(new URL(OUTPUT_DIR).pathname, "products.json");
  if (!fs.existsSync(productsPath)) {
    throw new Error("Missing crawler/output/products.json. Run extraction first.");
  }

  const robots = await fetchRobots(BASE_URL);
  const products = JSON.parse(fs.readFileSync(productsPath, "utf8")) as ProductRecord[];
  const manifest: Array<Record<string, unknown>> = [];

  ensureDir(path.resolve(new URL(IMAGE_DIR).pathname));
  ensureDir(path.resolve(new URL(FRONTEND_PRODUCTS_DIR).pathname));

  for (const product of products) {
    const imageUrl = product.imageUrls[0];
    if (!imageUrl) {
      manifest.push({ sku: product.sku, status: "placeholder" });
      continue;
    }

    const hostLooksGeneric = GENERIC_HOST_HINTS.some((hint) => new URL(imageUrl).hostname.includes(hint));
    const allowed = isPathAllowed(robots, imageUrl);

    if (!allowed || !hostLooksGeneric) {
      manifest.push({ sku: product.sku, status: "placeholder", imageUrl });
      continue;
    }

    try {
      const response = await fetch(imageUrl);
      if (!response.ok) {
        manifest.push({ sku: product.sku, status: "placeholder", imageUrl });
        continue;
      }

      const buffer = Buffer.from(await response.arrayBuffer());
      const baseName = product.sku.toLowerCase();
      const originalPath = path.resolve(new URL(IMAGE_DIR).pathname, `${baseName}.webp`);
      const publicPath = path.resolve(new URL(FRONTEND_PRODUCTS_DIR).pathname, `${baseName}.webp`);
      const publicSmallPath = path.resolve(new URL(FRONTEND_PRODUCTS_DIR).pathname, `${baseName}-sm.webp`);

      await sharp(buffer).resize(1200, 1200, { fit: "inside", withoutEnlargement: true }).webp({ quality: 82 }).toFile(originalPath);
      await sharp(buffer).resize(600, 600, { fit: "inside", withoutEnlargement: true }).webp({ quality: 76 }).toFile(publicSmallPath);
      fs.copyFileSync(originalPath, publicPath);

      manifest.push({
        sku: product.sku,
        status: "downloaded",
        files: [`/products/${baseName}.webp`, `/products/${baseName}-sm.webp`]
      });
    } catch {
      manifest.push({ sku: product.sku, status: "placeholder", imageUrl });
    }
  }

  writeJson(path.resolve(new URL(OUTPUT_DIR).pathname, "image-manifest.json"), manifest);
  console.log(`Processed image rules for ${products.length} products`);
}
