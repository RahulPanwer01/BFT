import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { Category, ContactDetails, HomeSection, NavItem, Product } from "../types/catalog";

function readJson<T>(fileName: string): T {
  const filePath = path.resolve(process.cwd(), `../database/seed-data/${fileName}`);
  return JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
}

export function getCategories(): Category[] {
  return readJson<Category[]>("categories.json");
}

export function getProducts(): Product[] {
  return readJson<Product[]>("products.json");
}

export function getFeaturedProducts(): Product[] {
  return getProducts().filter((product) => product.featured);
}

export function getClearanceProducts(): Product[] {
  return getProducts().filter((product) => product.clearance);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return getCategories().find((category) => category.slug === slug);
}

export function getCategoryChildren(slug: string): Category[] {
  return getCategories().filter((category) => category.parentSlug === slug);
}

export function getCategoryProducts(slug: string): Product[] {
  const directProducts = getProducts().filter((product) => product.categorySlug === slug);
  const childSlugs = getCategoryChildren(slug).map((category) => category.slug);

  return [
    ...directProducts,
    ...getProducts().filter((product) => childSlugs.includes(product.categorySlug))
  ];
}

export function getProductBySlug(slug: string): Product | undefined {
  return getProducts().find((product) => product.slug === slug);
}

export function getNavigation(): NavItem[] {
  return readJson<{ navigation: NavItem[] }>("pages.json").navigation;
}

export function getHomeSections(): HomeSection[] {
  return readJson<{ homeSections: HomeSection[] }>("pages.json").homeSections;
}

export function getContactDetails(): ContactDetails {
  return readJson<{ contactDetails: ContactDetails }>("pages.json").contactDetails;
}
