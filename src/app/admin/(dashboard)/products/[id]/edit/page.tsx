import { createAdminClient } from "@/lib/supabase/server";
import ProductForm from "@/components/admin/ProductForm";
import { notFound } from "next/navigation";
import { CATALOG_PRODUCTS, WOMEN_CATEGORIES } from "@/lib/data/catalog";

export const metadata = { title: "Edit Product – Admin" };

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;

  let product: any = null;
  let categories: { id: string; name: string }[] = [];

  if (url && !url.includes("your-project")) {
    try {
      const admin = await createAdminClient();
      const [{ data: p }, { data: cats }] = await Promise.all([
        admin
          .from("products")
          .select("*, images:product_images(*), variants:product_variants(*)")
          .eq("id", id)
          .single(),
        admin
          .from("categories")
          .select("id, name")
          .eq("is_active", true)
          .order("name"),
      ]);
      product = p;
      if (cats) categories = cats;
    } catch {
      // fallback
    }
  }

  // Fallback to catalog data
  if (!product) {
    product = CATALOG_PRODUCTS.find((p) => p.id === id);
  }
  if (categories.length === 0) {
    categories = WOMEN_CATEGORIES.map((c) => ({ id: c.id, name: c.name }));
  }

  if (!product) notFound();

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading text-3xl text-[#111111]">Edit Product</h1>
        <p className="text-[#777777] text-sm mt-1">Update product details, pricing, variants, and stock</p>
      </div>

      <ProductForm product={product} categories={categories} />
    </div>
  );
}
