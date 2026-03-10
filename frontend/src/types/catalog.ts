export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  parentSlug: string | null;
  description: string;
  featured: boolean;
  heroImage: string;
};

export type Product = {
  id: string;
  slug: string;
  sku: string;
  name: string;
  categorySlug: string;
  price: number;
  unit: string;
  shortDescription: string;
  description: string;
  attributes: Record<string, string>;
  imageUrls: string[];
  inventory: number;
  featured?: boolean;
  clearance?: boolean;
};

export type HomeSection = {
  id: string;
  type: "hero" | "banner" | "featuredCategories" | "featuredProducts" | "valueStrip";
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  image?: string;
};

export type ContactDetails = {
  companyName: string;
  phone: string;
  email: string;
  address: string;
  hours: string;
};
