export type CrawlPage = {
  url: string;
  title: string;
  pageType: string;
  discoveredLinks: string[];
};

export type ExtractedCategory = {
  name: string;
  slug: string;
  parentSlug: string | null;
  url: string;
};

export type ExtractedProduct = {
  name: string;
  slug: string;
  sku: string;
  category: string;
  categorySlug: string;
  description: string;
  price: number | null;
  imageUrls: string[];
  attributes: Record<string, string>;
  sourceUrl: string;
};
