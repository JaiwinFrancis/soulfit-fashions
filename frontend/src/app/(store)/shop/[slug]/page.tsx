import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/products/ProductDetailClient";
import { CATALOG_PRODUCTS } from "@/lib/data/catalog";
import { serverApiFetch } from "@/lib/server-api";
import type { Metadata } from "next";
import type { Product } from "@/types";

async function fetchProductBySlug(slug: string): Promise<{
  product: Product | null;
  related: Product[];
}> {
  const res = await serverApiFetch<{ product?: Product; related?: Product[] }>(
    `/api/products/${encodeURIComponent(slug)}`
  );

  if (res.ok && res.data?.product) {
    return {
      product: res.data.product,
      related: res.data.related ?? [],
    };
  }

  const catalogProduct = CATALOG_PRODUCTS.find((p) => p.slug === slug) ?? null;
  const related = catalogProduct
    ? CATALOG_PRODUCTS.filter(
        (p) =>
          p.id !== catalogProduct.id &&
          p.category?.slug === catalogProduct.category?.slug
      ).slice(0, 4)
    : [];

  return { product: catalogProduct, related };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { product } = await fetchProductBySlug(slug);

  if (product) {
    return {
      title: product.meta_title || product.name,
      description: product.meta_description || product.description || "",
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
  const { product, related } = await fetchProductBySlug(slug);

  if (!product) notFound();

  return <ProductDetailClient product={product} relatedProducts={related} />;
}
