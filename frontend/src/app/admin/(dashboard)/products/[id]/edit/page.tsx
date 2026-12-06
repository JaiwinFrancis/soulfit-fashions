import ProductForm from "@/components/admin/ProductForm";
import { notFound } from "next/navigation";
import { CATALOG_PRODUCTS, WOMEN_CATEGORIES } from "@/lib/data/catalog";
import { serverApiFetch } from "@/lib/server-api";

export const metadata = { title: "Edit Product – Admin" };

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [prodRes, catRes] = await Promise.all([
    serverApiFetch<{ product?: any }>(
      `/api/products/by-id/${encodeURIComponent(id)}`
    ),
    serverApiFetch<{ categories?: { id: string; name: string; is_active?: boolean }[] }>(
      "/api/admin/categories"
    ),
  ]);

  let product: any = prodRes.data?.product ?? null;
  let categories: { id: string; name: string }[] =
    catRes.data?.categories
      ?.filter((c) => c.is_active !== false)
      .map((c) => ({ id: c.id, name: c.name })) ?? [];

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
        <p className="text-[#777777] text-sm mt-1">
          Update product details, pricing, variants, and stock
        </p>
      </div>

      <ProductForm product={product} categories={categories} />
    </div>
  );
}
