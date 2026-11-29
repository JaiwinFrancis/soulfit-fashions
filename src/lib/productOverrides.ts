import fs from "fs";
import path from "path";
import { CATALOG_PRODUCTS } from "@/lib/data/catalog";
import { Product } from "@/types";
import { createClient } from "@/lib/supabase/server";

const OVERRIDES_FILE = path.join(process.cwd(), ".local_product_overrides.json");

export interface ProductOverride {
  is_new_arrival?: boolean;
  is_best_seller?: boolean;
  is_published?: boolean;
  is_featured?: boolean;
  [key: string]: any;
}

export function getLocalProductOverrides(): Record<string, ProductOverride> {
  try {
    if (fs.existsSync(OVERRIDES_FILE)) {
      const data = fs.readFileSync(OVERRIDES_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error reading product overrides:", err);
  }
  return {};
}

export function saveLocalProductOverride(productId: string, updates: ProductOverride) {
  try {
    const current = getLocalProductOverrides();
    current[productId] = { ...(current[productId] || {}), ...updates };
    fs.writeFileSync(OVERRIDES_FILE, JSON.stringify(current, null, 2), "utf-8");
    return current[productId];
  } catch (err) {
    console.error("Error saving product override:", err);
  }
}

/**
 * Returns catalog products merged with any manual admin overrides
 */
export function getMergedCatalogProducts(): Product[] {
  const overrides = getLocalProductOverrides();
  return CATALOG_PRODUCTS.map((prod) => {
    const override = overrides[prod.id];
    if (!override) return prod;
    return {
      ...prod,
      ...override,
    };
  });
}
