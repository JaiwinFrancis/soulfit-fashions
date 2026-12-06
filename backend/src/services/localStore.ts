import fs from "fs";
import path from "path";
import { CATALOG_PRODUCTS, WOMEN_CATEGORIES } from "../data/catalog";
import type { Category, Enquiry, Order, Product } from "../types";

const DATA_DIR = process.cwd();
const OVERRIDES_FILE = path.join(DATA_DIR, ".local_product_overrides.json");
const CUSTOM_PRODUCTS_FILE = path.join(DATA_DIR, ".local_products.json");
const DELETED_PRODUCTS_FILE = path.join(DATA_DIR, ".local_deleted_products.json");
const CATEGORIES_FILE = path.join(DATA_DIR, ".local_categories.json");
const ORDERS_FILE = path.join(DATA_DIR, ".local_orders.json");
const ENQUIRIES_FILE = path.join(DATA_DIR, ".local_enquiries.json");

export interface ProductOverride {
  is_new_arrival?: boolean;
  is_best_seller?: boolean;
  is_published?: boolean;
  is_featured?: boolean;
  [key: string]: unknown;
}

function readJson<T>(filePath: string, fallback: T): T {
  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, "utf-8")) as T;
    }
  } catch (err) {
    console.error(`Failed to read ${path.basename(filePath)}:`, err);
  }
  return fallback;
}

function writeJson(filePath: string, data: unknown): void {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error(`Failed to write ${path.basename(filePath)}:`, err);
  }
}

export function getLocalProductOverrides(): Record<string, ProductOverride> {
  return readJson<Record<string, ProductOverride>>(OVERRIDES_FILE, {});
}

export function saveLocalProductOverride(productId: string, updates: ProductOverride): ProductOverride {
  const current = getLocalProductOverrides();
  current[productId] = { ...(current[productId] || {}), ...updates };
  writeJson(OVERRIDES_FILE, current);
  return current[productId];
}

export function getLocalCustomProducts(): Product[] {
  return readJson<Product[]>(CUSTOM_PRODUCTS_FILE, []);
}

export function addLocalCustomProduct(product: Product): Product {
  const current = getLocalCustomProducts();
  current.unshift(product);
  writeJson(CUSTOM_PRODUCTS_FILE, current);
  return product;
}

export function markLocalProductDeleted(productId: string): void {
  const deleted = readJson<string[]>(DELETED_PRODUCTS_FILE, []);
  if (!deleted.includes(productId)) {
    deleted.push(productId);
    writeJson(DELETED_PRODUCTS_FILE, deleted);
  }
  const custom = getLocalCustomProducts().filter((p) => p.id !== productId);
  writeJson(CUSTOM_PRODUCTS_FILE, custom);
}

export function getMergedCatalogProducts(): Product[] {
  const overrides = getLocalProductOverrides();
  const custom = getLocalCustomProducts();
  const deleted = new Set(readJson<string[]>(DELETED_PRODUCTS_FILE, []));

  return [...custom, ...CATALOG_PRODUCTS]
    .filter((prod) => !deleted.has(prod.id))
    .map((prod) => {
      const override = overrides[prod.id];
      return override ? { ...prod, ...override } : prod;
    });
}

export function getLocalCategories(): (Category & { products?: { id: string }[] })[] {
  const stored = readJson<(Category & { products?: { id: string }[] })[] | null>(
    CATEGORIES_FILE,
    null
  );
  if (stored) return stored;

  return WOMEN_CATEGORIES.map((cat, idx) => ({
    id: cat.id,
    name: cat.name,
    slug: cat.slug,
    description: cat.description,
    image_url: cat.image,
    is_active: true,
    sort_order: idx + 1,
    created_at: "2026-01-01T00:00:00.000Z",
    updated_at: "2026-01-01T00:00:00.000Z",
    products: [],
  }));
}

export function saveLocalCategories(
  categories: (Category & { products?: { id: string }[] })[]
): void {
  writeJson(CATEGORIES_FILE, categories);
}

export function getLocalOrders(): Order[] {
  return readJson<Order[]>(ORDERS_FILE, []);
}

export function saveLocalOrders(orders: Order[]): void {
  writeJson(ORDERS_FILE, orders);
}

export function getLocalEnquiries(): Enquiry[] {
  return readJson<Enquiry[]>(ENQUIRIES_FILE, []);
}

export function saveLocalEnquiries(enquiries: Enquiry[]): void {
  writeJson(ENQUIRIES_FILE, enquiries);
}
