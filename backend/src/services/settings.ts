import fs from "fs";
import path from "path";
import { isSupabaseConfigured } from "../config/env";
import { createAdminClient, createAnonClient } from "../lib/supabase";
import type { SiteSettings } from "../types";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  general: {
    business_name: "Soulfit Fashions",
    business_email: "soulfit.fashions@gmail.com",
    business_phone: "+91 93459 77432",
    business_whatsapp: "919345977432",
    business_address: "Soulfit Fashions Boutique, Bangalore",
    social_instagram:
      "https://www.instagram.com/soulfit.fashions?cnvx=MW9rcWNhNXU5NDRidw==",
    social_facebook: "",
    announcement:
      "Free Shipping on Orders Above ₹999 | Cash on Delivery Available",
    announcement_active: true,
  },
  shipping: {
    free_shipping_threshold: 999,
    standard_shipping_charge: 99,
    shipping_enabled: true,
  },
  payment: {
    cod_enabled: true,
    razorpay_enabled: false,
  },
};

const LOCAL_SETTINGS_FILE = path.join(process.cwd(), ".local_settings.json");

export function getStoredLocalSettings(): Record<string, Record<string, unknown>> {
  try {
    if (fs.existsSync(LOCAL_SETTINGS_FILE)) {
      const data = fs.readFileSync(LOCAL_SETTINGS_FILE, "utf-8");
      return JSON.parse(data) as Record<string, Record<string, unknown>>;
    }
  } catch (err) {
    console.error("Failed to read local settings file:", err);
  }
  return {};
}

export function saveStoredLocalSettings(
  settings: Record<string, Record<string, unknown>>
): void {
  try {
    fs.writeFileSync(
      LOCAL_SETTINGS_FILE,
      JSON.stringify(settings, null, 2),
      "utf-8"
    );
  } catch (err) {
    console.error("Failed to write local settings file:", err);
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const localMap = getStoredLocalSettings();

  if (!isSupabaseConfigured()) {
    return {
      general: { ...DEFAULT_SITE_SETTINGS.general, ...(localMap.general || {}) },
      shipping: {
        ...DEFAULT_SITE_SETTINGS.shipping,
        ...(localMap.shipping || {}),
      },
      payment: { ...DEFAULT_SITE_SETTINGS.payment, ...(localMap.payment || {}) },
    };
  }

  try {
    const supabase = createAnonClient();
    const { data: settingsData } = await supabase
      .from("site_settings")
      .select("*");

    const map: Record<string, Record<string, unknown>> = { ...localMap };
    if (settingsData && settingsData.length > 0) {
      settingsData.forEach((s: { id: string; value: Record<string, unknown> }) => {
        map[s.id] = s.value;
      });
    }

    return {
      general: { ...DEFAULT_SITE_SETTINGS.general, ...(map.general || {}) },
      shipping: { ...DEFAULT_SITE_SETTINGS.shipping, ...(map.shipping || {}) },
      payment: { ...DEFAULT_SITE_SETTINGS.payment, ...(map.payment || {}) },
    };
  } catch {
    return {
      general: { ...DEFAULT_SITE_SETTINGS.general, ...(localMap.general || {}) },
      shipping: {
        ...DEFAULT_SITE_SETTINGS.shipping,
        ...(localMap.shipping || {}),
      },
      payment: { ...DEFAULT_SITE_SETTINGS.payment, ...(localMap.payment || {}) },
    };
  }
}

export async function saveSiteSetting(
  id: string,
  value: Record<string, unknown>
): Promise<{ id: string; value: Record<string, unknown> }> {
  const current = getStoredLocalSettings();
  current[id] = value;
  saveStoredLocalSettings(current);

  if (!isSupabaseConfigured()) {
    return { id, value };
  }

  try {
    const adminClient = createAdminClient();
    const { data, error } = await adminClient
      .from("site_settings")
      .upsert({ id, value, updated_at: new Date().toISOString() })
      .select()
      .single();

    if (error || !data) {
      return { id, value };
    }
    return data as { id: string; value: Record<string, unknown> };
  } catch {
    return { id, value };
  }
}
