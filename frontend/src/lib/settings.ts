import { serverApiFetch } from "./server-api";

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

export async function getSiteSettings(): Promise<SiteSettings> {
  const res = await serverApiFetch<{ settings?: Partial<SiteSettings> }>(
    "/api/settings"
  );
  const remote = res.data?.settings;
  if (!remote) return DEFAULT_SITE_SETTINGS;

  return {
    general: { ...DEFAULT_SITE_SETTINGS.general, ...(remote.general || {}) },
    shipping: {
      ...DEFAULT_SITE_SETTINGS.shipping,
      ...(remote.shipping || {}),
    },
    payment: { ...DEFAULT_SITE_SETTINGS.payment, ...(remote.payment || {}) },
  };
}
