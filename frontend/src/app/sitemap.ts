import type { MetadataRoute } from "next";
import { getCategories, getProducts } from "../lib/site-data";
import { siteUrl } from "../lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/categories", "/clearance", "/contact", "/login", "/register", "/cart"];

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteUrl}${route}`,
      lastModified: new Date()
    })),
    ...getCategories().map((category) => ({
      url: `${siteUrl}/category/${category.slug}`,
      lastModified: new Date()
    })),
    ...getProducts().map((product) => ({
      url: `${siteUrl}/product/${product.slug}`,
      lastModified: new Date()
    }))
  ];
}
