import fs from "node:fs";
import path from "node:path";

const crawlerOutput = path.resolve(process.cwd(), "../crawler/output/products.json");
const destination = path.resolve(process.cwd(), "../database/seed-data/products.json");

function toSlug(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

if (!fs.existsSync(crawlerOutput)) {
  console.error("Missing crawler/output/products.json. Run the crawler first.");
  process.exit(1);
}

const raw = JSON.parse(fs.readFileSync(crawlerOutput, "utf8")) as Array<Record<string, unknown>>;
const normalized = raw.map((product, index) => ({
  id: `prod-import-${index + 1}`,
  slug: toSlug(String(product.name || `product-${index + 1}`)),
  sku: String(product.sku || `SKU-${index + 1}`),
  name: String(product.name || `Product ${index + 1}`),
  categorySlug: String(product.categorySlug || product.category || "uncategorized"),
  price: Number(product.price || 0),
  unit: String(product.unit || "case"),
  shortDescription: String(product.shortDescription || product.description || ""),
  description: String(product.description || ""),
  attributes: product.attributes || {},
  imageUrls: Array.isArray(product.imageUrls) ? product.imageUrls : [],
  inventory: Number(product.inventory || 0),
  featured: Boolean(product.featured),
  clearance: Boolean(product.clearance)
}));

fs.writeFileSync(destination, `${JSON.stringify(normalized, null, 2)}\n`);
console.log(`Imported ${normalized.length} products into database/seed-data/products.json`);
