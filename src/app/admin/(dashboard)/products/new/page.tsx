import { createAdminClient } from "@/lib/supabase/server";
import ProductForm from "@/components/admin/ProductForm";
import { WOMEN_CATEGORIES } from "@/lib/data/catalog";

export const metadata = { title: "Add Product – Admin" };

export default async function NewProductPage() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  let categories: { id: string; name: string }[] = [];

  if (url && !url.includes("your-project")) {
    try {
      const admin = await createAdminClient();
      const { data } = await admin
        .from("categories")
        .select("id, name")
        .eq("is_active", true)
        .order("name");
      if (data && data.length > 0) {
        categories = data;
      }
    } catch {
      // fallback
    }
  }

  if (categories.length === 0) {
    categories = WOMEN_CATEGORIES.map((c) => ({ id: c.id, name: c.name }));
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading text-3xl text-[#111111]">Add New Product</h1>
        <p className="text-[#777777] text-sm mt-1">Create a new product listing in your catalog</p>
      </div>

      <ProductForm categories={categories} />
    </div>
  );
}
