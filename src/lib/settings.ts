import fs from "fs";
import path from "path";
import { createAdminClient, createClient } from "@/lib/supabase/server";

export interface SiteSettings {
  general: {
    business_name: string;
    business_email: string;
    business_phone: string;
    business_whatsapp: string;
    business_address: string;
    social_instagram: string;
    social_facebook: string;
    announcement: string;
    announcement_active: boolean;
  };
  shipping: {
    free_shipping_threshold: number;
    standard_shipping_charge: number;
    shipping_enabled: boolean;
  };
  payment: {
    cod_enabled: boolean;
    razorpay_enabled: boolean;
  };
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  general: {
    business_name: "Soulfit Fashions",
    business_email: "soulfit.fashions@gmail.com",
    business_phone: "+91 93459 77432",
    business_whatsapp: "919345977432",
    business_address: "Soulfit Fashions Boutique, Bangalore",
    social_instagram: "https://www.instagram.com/soulfit.fashions?cnvx=MW9rcWNhNXU5NDRidw==",
    social_facebook: "",
    announcement: "Free Shipping on Orders Above ₹999 | Cash on Delivery Available",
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

function getStoredLocalSettings(): Record<string, any> {
  try {
    if (fs.existsSync(LOCAL_SETTINGS_FILE)) {
      const data = fs.readFileSync(LOCAL_SETTINGS_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    // Ignore read error
  }
  return {};
}

/**
 * Fetch unified site settings from Supabase, local persisted storage, or defaults
 */
export async function getSiteSettings(): Promise<SiteSettings> {
  const localMap = getStoredLocalSettings();

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url || url.includes("your-project")) {
    return {
      general: { ...DEFAULT_SITE_SETTINGS.general, ...(localMap.general || {}) },
      shipping: { ...DEFAULT_SITE_SETTINGS.shipping, ...(localMap.shipping || {}) },
      payment: { ...DEFAULT_SITE_SETTINGS.payment, ...(localMap.payment || {}) },
    };
  }

  try {
    const supabase = await createClient();
    const { data: settingsData } = await supabase.from("site_settings").select("*");

    const map: Record<string, any> = { ...localMap };
    if (settingsData && settingsData.length > 0) {
      settingsData.forEach((s) => {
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
      shipping: { ...DEFAULT_SITE_SETTINGS.shipping, ...(localMap.shipping || {}) },
      payment: { ...DEFAULT_SITE_SETTINGS.payment, ...(localMap.payment || {}) },
    };
  }
}
