import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: Number(process.env.PORT || 4000),
  frontendUrl: process.env.FRONTEND_URL || "http://localhost:3000",
  supabaseUrl: process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  supabaseAnonKey:
    process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || "",
  cloudinaryCloudName:
    process.env.CLOUDINARY_CLOUD_NAME || process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "",
  cloudinaryApiKey: process.env.CLOUDINARY_API_KEY || "",
  cloudinaryApiSecret: process.env.CLOUDINARY_API_SECRET || "",
  cloudinaryUploadPreset:
    process.env.CLOUDINARY_UPLOAD_PRESET ||
    process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET ||
    "soulfit-fashions",
  adminEmail: process.env.ADMIN_EMAIL || "admin@soulfit.com",
  adminPassword: process.env.ADMIN_PASSWORD || "admin123",
};

export function isSupabaseConfigured(): boolean {
  return Boolean(
    env.supabaseUrl &&
      !env.supabaseUrl.includes("your-project") &&
      env.supabaseServiceRoleKey &&
      !env.supabaseServiceRoleKey.includes("your-service-role")
  );
}
