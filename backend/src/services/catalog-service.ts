import { seedCategories, seedPages, seedProducts } from "../data/catalog.js";

export function listProducts() {
  return seedProducts;
}

export function listCategories() {
  return seedCategories;
}

export function getPages() {
  return seedPages;
}

export function getProductBySlug(slug: string) {
  return seedProducts.find((product) => product.slug === slug);
}
