import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ProductDetailClient from "@/components/products/ProductDetailClient";
import { CATALOG_PRODUCTS } from "@/lib/data/catalog";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;

  if (url && !url.includes("your-project")) {
    try {
      const supabase = await createClient();
      const { data: product } = await supabase
        .from("products")
        .select("name, description, meta_title, meta_description")
        .eq("slug", slug)
        .eq("is_published", true)
        .single();

      if (product) {
        return {
          title: product.meta_title || product.name,
          description: product.meta_description || product.description || "",
        };
      }
    } catch {}
  }

  const catalogProduct = CATALOG_PRODUCTS.find((p) => p.slug === slug);
  if (catalogProduct) {
    return {
      title: catalogProduct.meta_title || catalogProduct.name,
      description: catalogProduct.meta_description || catalogProduct.description || "",
    };
  }

  return { title: "Product Not Found" };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  let product: any = null;
  let related: any[] = [];

  if (url && !url.includes("your-project")) {
    try {
      const supabase = await createClient();
      const { data } = await supabase
        .from("products")
        .select(
          `*, images:product_images(*), variants:product_variants(*), category:categories(name, slug)`
        )
        .eq("slug", slug)
        .eq("is_published", true)
        .single();
      product = data;

      if (product) {
        const { data: rel } = await supabase
          .from("products")
          .select("*, images:product_images(*), variants:product_variants(*), category:categories(name, slug)")
          .eq("is_published", true)
          .eq("category_id", product.category_id ?? "")
          .neq("id", product.id)
          .limit(4);
        related = rel ?? [];
      }
    } catch {}
  }

  if (!product) {
    product = CATALOG_PRODUCTS.find((p) => p.slug === slug);
    if (product) {
      related = CATALOG_PRODUCTS.filter(
        (p) => p.id !== product.id && p.category?.slug === product.category?.slug
      ).slice(0, 4);
    }
  }

  if (!product) notFound();

  return (
    <ProductDetailClient
      product={product}
      relatedProducts={related}
    />
  );
}
