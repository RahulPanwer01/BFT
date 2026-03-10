export const BASE_URL = process.env.SCRAPER_BASE_URL || "https://sanadistributors.com";
export const OUTPUT_DIR = new URL("../output/", import.meta.url);
export const IMAGE_DIR = new URL("../output/images/", import.meta.url);
export const FRONTEND_PRODUCTS_DIR = new URL("../../frontend/public/products/", import.meta.url);
export const MAX_PAGES = Number(process.env.SCRAPER_MAX_PAGES || 250);
