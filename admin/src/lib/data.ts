const categories = [
  {
    id: "cat-electronics",
    name: "ELECTRONICS",
    parentSlug: null,
    description: "Batteries, accessories, and electrical convenience goods."
  },
  {
    id: "cat-kitchen",
    name: "KITCHEN SUPPLIES",
    parentSlug: null,
    description: "Kitchen, storage, and foodservice essentials."
  },
  {
    id: "cat-health",
    name: "HEALTH & BEAUTY",
    parentSlug: null,
    description: "Personal care and wellness products."
  },
  {
    id: "cat-clearance",
    name: "Clearance",
    parentSlug: null,
    description: "Mixed lots and overstock buys."
  }
];

const products = [
  { id: "prod-ba17044", sku: "BA-17044", name: "ENERGIZER ULTIMATE LITHIUM AA(4) [EXP: 2050]", price: 0, inventory: 120 },
  { id: "prod-ba1519", sku: "BA-1519", name: "PANASONIC AA-4 HEAVY DUTY 1.5V", price: 0, inventory: 133 },
  { id: "prod-ha2010", sku: "HB-2010", name: "TRAVEL SIZE MOUTHWASH ASSORTED", price: 19.95, inventory: 69 },
  { id: "prod-kn4102", sku: "KN-4102", name: "FOIL CONTAINERS WITH LIDS", price: 18.3, inventory: 102 }
];

export function getAdminCategories() {
  return categories;
}

export function getAdminProducts() {
  return products;
}
