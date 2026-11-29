import { createAdminClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Plus } from "lucide-react";
import { formatPrice, getPrimaryImage } from "@/lib/utils";
import AdminProductActions from "@/components/admin/AdminProductActions";
import ProductHomeToggles from "@/components/admin/ProductHomeToggles";
import { CATALOG_PRODUCTS } from "@/lib/data/catalog";
import { getMergedCatalogProducts, getLocalProductOverrides } from "@/lib/productOverrides";

export const metadata = { title: "Products – Admin" };
export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  let products: any[] = [];

  const localOverrides = getLocalProductOverrides();

  if (url && !url.includes("your-project")) {
    try {
      const admin = await createAdminClient();
      const { data } = await admin
        .from("products")
        .select("*, images:product_images(*), category:categories(name)")
        .order("created_at", { ascending: false });
      if (data && data.length > 0) {
        products = data.map((p) => {
          const ov = localOverrides[p.id];
          return ov ? { ...p, ...ov } : p;
        });
      }
    } catch {
      // fallback
    }
  }

  // Fallback to merged catalog products
  if (products.length === 0) {
    products = getMergedCatalogProducts().map((p) => ({
      ...p,
      category: { name: p.category?.name || "Apparel" },
    }));
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading text-3xl text-[#111111]">Products</h1>
          <p className="text-[#777777] text-sm mt-1">{products?.length ?? 0} products total</p>
        </div>
        <Link href="/admin/products/new" className="btn-gold px-4 py-2.5 rounded-sm flex items-center gap-2 text-sm">
          <Plus size={16} /> Add Product
        </Link>
      </div>

      <div className="bg-white shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#F8F5EF] border-b border-[#EDE5D8]">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">Product</th>
                <th className="text-left px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">Category</th>
                <th className="text-left px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">Price</th>
                <th className="text-left px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">Stock</th>
                <th className="text-left px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">Homepage Showcase</th>
                <th className="text-left px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">Status</th>
                <th className="text-right px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDE5D8]">
              {(!products || products.length === 0) ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-[#777777]">
                    No products yet. <Link href="/admin/products/new" className="text-[#D6B46A] hover:underline">Add your first product</Link>
                  </td>
                </tr>
              ) : products.map((product) => {
                const primaryImg = getPrimaryImage(product.images, product.category?.name || product.name);
                return (
                  <tr key={product.id} className="hover:bg-[#F8F5EF] transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {primaryImg ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={primaryImg} alt={product.name} className="w-10 h-12 object-cover bg-[#F8F5EF] flex-shrink-0" />
                        ) : (
                          <div className="w-10 h-12 bg-[#F8F5EF] flex-shrink-0" />
                        )}
                        <div>
                          <p className="font-medium text-[#111111] line-clamp-1">{product.name}</p>
                          <p className="text-xs text-[#777777]">{product.sku || "No SKU"}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[#777777]">
                      {(product.category as { name: string } | null)?.name ?? "—"}
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-medium text-[#111111]">{formatPrice(product.sale_price ?? product.price)}</span>
                      {product.sale_price && (
                        <span className="text-xs text-[#777777] line-through ml-1">{formatPrice(product.price)}</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className={product.total_stock === 0 ? "text-red-500" : product.total_stock < 5 ? "text-orange-500" : "text-green-600"}>
                        {product.total_stock}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <ProductHomeToggles
                        productId={product.id}
                        isNewArrival={Boolean(product.is_new_arrival)}
                        isBestSeller={Boolean(product.is_best_seller)}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-medium px-2 py-1 rounded-full ${
                        product.is_published ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"
                      }`}>
                        {product.is_published ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <AdminProductActions productId={product.id} isPublished={product.is_published} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
