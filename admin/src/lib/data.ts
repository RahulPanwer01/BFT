const categories = [
  {
    id: "cat-womenswear",
    name: "Womenswear",
    parentSlug: null,
    description: "Contemporary dresses, sets, and boutique-ready apparel."
  },
  {
    id: "cat-modestwear",
    name: "Modestwear",
    parentSlug: null,
    description: "Premium abayas and modest-fashion assortments."
  },
  {
    id: "cat-bags",
    name: "Bags & Accessories",
    parentSlug: null,
    description: "Handbags, crossbody lines, belts, and gifting accessories."
  },
  {
    id: "cat-clearance",
    name: "Clearance",
    parentSlug: null,
    description: "Short-run overstock and opportunistic case deals."
  }
];

const products = [
  { id: "prod-satin-maxi", sku: "BFT-DR-1001", name: "Satin Maxi Dress", price: 42, inventory: 86 },
  { id: "prod-floral-abaya", sku: "BFT-MW-2001", name: "Floral Embroidered Abaya", price: 54.75, inventory: 49 },
  { id: "prod-structured-tote", sku: "BFT-BG-3003", name: "Structured Signature Tote", price: 29.9, inventory: 120 },
  { id: "prod-pearl-earrings", sku: "BFT-JW-4001", name: "Pearl Drop Earrings", price: 8.75, inventory: 210 }
];

export function getAdminCategories() {
  return categories;
}

export function getAdminProducts() {
  return products;
}
