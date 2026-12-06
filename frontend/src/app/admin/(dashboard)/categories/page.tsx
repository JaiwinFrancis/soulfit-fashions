import CategoryManager from "@/components/admin/CategoryManager";
import { WOMEN_CATEGORIES } from "@/lib/data/catalog";
import { serverApiFetch } from "@/lib/server-api";

export const metadata = { title: "Categories – Admin" };
export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const res = await serverApiFetch<{ categories?: any[] }>(
    "/api/admin/categories"
  );
  let categories: any[] = res.data?.categories ?? [];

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
