// ===========================================================
// Shared TypeScript types for Soulfit Fashions
// ===========================================================

export type UserRole = "customer" | "admin";

export interface Profile {
  id: string;
  full_name: string | null;
  phone: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  category_id: string | null;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  sale_price: number | null;
  sku: string | null;
  is_featured: boolean;
  is_published: boolean;
  is_new_arrival: boolean;
  is_best_seller: boolean;
  total_stock: number;
  meta_title: string | null;
  meta_description: string | null;
  tags: string[] | null;
  created_at: string;
  updated_at: string;
  // Joined
  category?: Category;
  images?: ProductImage[];
  variants?: ProductVariant[];
}

export interface ProductImage {
  id: string;
  product_id: string;
  url: string;
  alt_text: string | null;
  sort_order: number;
  is_primary: boolean;
  created_at: string;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  size: string | null;
  colour: string | null;
  colour_hex: string | null;
  stock: number;
  sku: string | null;
  created_at: string;
  updated_at: string;
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export type PaymentMethod = "upi" | "card" | "net_banking" | "cod" | "razorpay";
export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export interface Order {
  id: string;
  order_number: string;
  user_id: string | null;
  status: OrderStatus;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  subtotal: number;
  discount_amount: number;
  delivery_charge: number;
  total: number;
  coupon_code: string | null;
  address_full_name: string;
  address_phone: string;
  address_line1: string;
  address_line2: string | null;
  address_city: string;
  address_state: string;
  address_pincode: string;
  customer_name: string;
  customer_email: string | null;
  customer_phone: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
  // Joined
  items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string | null;
  variant_id: string | null;
  product_name: string;
  size: string | null;
  colour: string | null;
  quantity: number;
  unit_price: number;
  total_price: number;
  image_url: string | null;
  created_at: string;
}

export interface Address {
  id: string;
  user_id: string;
  full_name: string;
  phone: string;
  address_line1: string;
  address_line2: string | null;
  city: string;
  state: string;
  pincode: string;
  is_default: boolean;
  created_at: string;
  updated_at: string;
}

export interface CartItem {
  id: string;
  product: Product;
  variant: ProductVariant | null;
  quantity: number;
}

export type EnquiryStatus = "pending" | "contacted" | "completed";

export interface Enquiry {
  id: string;
  phone: string;
  email: string | null;
  requirements: string | null;
  status: EnquiryStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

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

export interface Review {
  id: string;
  product_id: string;
  user_id: string;
  rating: number;
  title: string | null;
  body: string | null;
  is_approved: boolean;
  created_at: string;
  updated_at: string;
  profile?: Profile;
}

export interface Coupon {
  id: string;
  code: string;
  description: string | null;
  discount_type: "percentage" | "fixed";
  discount_value: number;
  min_order_value: number;
  max_uses: number | null;
  used_count: number;
  is_active: boolean;
  expires_at: string | null;
  created_at: string;
  updated_at: string;
}

// API response types
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

// Cart store type (client-side)
export interface LocalCartItem {
  productId: string;
  variantId: string | null;
  quantity: number;
  // Cached data for display
  name: string;
  price: number;
  salePrice: number | null;
  imageUrl: string;
  size: string | null;
  colour: string | null;
  slug: string;
}
