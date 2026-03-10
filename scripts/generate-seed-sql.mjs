import fs from "node:fs";
import path from "node:path";

const baseDir = new URL("../database/seed-data/", import.meta.url);
const products = JSON.parse(fs.readFileSync(path.resolve(baseDir.pathname, "products.json"), "utf8"));
const categories = JSON.parse(fs.readFileSync(path.resolve(baseDir.pathname, "categories.json"), "utf8"));

let sql = "-- Generated product/category seed statements\n";

for (const category of categories) {
  sql += `INSERT INTO "Category" ("id","name","slug","description","featured","heroImage","createdAt","updatedAt") VALUES ('${category.id}','${category.name.replace(/'/g, "''")}','${category.slug}','${category.description.replace(/'/g, "''")}',${category.featured ? "true" : "false"},'${category.heroImage}',NOW(),NOW()) ON CONFLICT ("slug") DO NOTHING;\n`;
}

for (const product of products) {
  sql += `INSERT INTO "Product" ("id","name","slug","sku","shortDescription","description","price","unit","inventory","imageUrls","attributes","featured","clearance","categoryId","createdAt","updatedAt") SELECT '${product.id}','${product.name.replace(/'/g, "''")}','${product.slug}','${product.sku}','${product.shortDescription.replace(/'/g, "''")}','${product.description.replace(/'/g, "''")}',${product.price},'${product.unit}',${product.inventory},'${JSON.stringify(product.imageUrls)}','${JSON.stringify(product.attributes)}',${product.featured ? "true" : "false"},${product.clearance ? "true" : "false"},"id",NOW(),NOW() FROM "Category" WHERE "slug"='${product.categorySlug}' ON CONFLICT ("sku") DO NOTHING;\n`;
}

const output = path.resolve(baseDir.pathname, "../seed.sql");
fs.writeFileSync(output, sql);
console.log(`Wrote ${output}`);
