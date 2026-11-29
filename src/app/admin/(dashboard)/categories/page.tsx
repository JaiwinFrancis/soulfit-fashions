import { createAdminClient } from "@/lib/supabase/server";
import CategoryManager from "@/components/admin/CategoryManager";
import { WOMEN_CATEGORIES } from "@/lib/data/catalog";

export const metadata = { title: "Categories – Admin" };

export default async function AdminCategoriesPage() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  let categories: any[] = [];

  if (url && !url.includes("your-project")) {
    try {
      const admin = await createAdminClient();
      const { data } = await admin
        .from("categories")
        .select("*, products:products(id)")
        .order("sort_order", { ascending: true });
      if (data && data.length > 0) {
        categories = data;
      }
    } catch {
      // fallback
    }
  }

  if (categories.length === 0) {
    categories = WOMEN_CATEGORIES.map((cat, idx) => ({
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      description: cat.description,
      image_url: cat.image,
      is_active: true,
      sort_order: idx + 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      products: [],
    }));
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading text-3xl text-[#111111]">Categories</h1>
        <p className="text-[#777777] text-sm mt-1">
          Organize your product catalogue, create categories, and configure navigation ({categories.length} categories)
        </p>
      </div>

      <CategoryManager initialCategories={categories} />
    </div>
  );
}
