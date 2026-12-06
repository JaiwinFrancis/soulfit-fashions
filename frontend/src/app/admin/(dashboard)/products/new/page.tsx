import ProductForm from "@/components/admin/ProductForm";
import { WOMEN_CATEGORIES } from "@/lib/data/catalog";
import { serverApiFetch } from "@/lib/server-api";

export const metadata = { title: "Add Product – Admin" };

export default async function NewProductPage() {
  const res = await serverApiFetch<{
    categories?: { id: string; name: string; is_active?: boolean }[];
  }>("/api/admin/categories");

  let categories: { id: string; name: string }[] =
    res.data?.categories
      ?.filter((c) => c.is_active !== false)
      .map((c) => ({ id: c.id, name: c.name })) ?? [];

  if (categories.length === 0) {
    categories = WOMEN_CATEGORIES.map((c) => ({ id: c.id, name: c.name }));
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading text-3xl text-[#111111]">Add New Product</h1>
        <p className="text-[#777777] text-sm mt-1">
          Create a new product listing in your catalog
        </p>
      </div>

      <ProductForm categories={categories} />
    </div>
  );
}
