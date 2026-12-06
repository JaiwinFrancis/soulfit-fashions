"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productSchema, type ProductInput } from "@/lib/validations";
import { toast } from "sonner";
import { slugify } from "@/lib/utils";
import { Upload, X, Plus, Trash2, Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { apiUrl } from "@/lib/api";
import type { Product, ProductVariant } from "@/types";

interface ProductFormProps {
  product?: Product;
  categories: { id: string; name: string }[];
}

export default function ProductForm({ product, categories }: ProductFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<string[]>(
    product?.images?.map((img) => img.url) ?? []
  );
  const [uploadingImage, setUploadingImage] = useState(false);

  // Variants state (sizes + colours + stock)
  const [variants, setVariants] = useState<{ size: string; colour: string; stock: number; sku?: string }[]>(
    product?.variants?.map((v) => ({
      size: v.size || "",
      colour: v.colour || "",
      stock: v.stock || 0,
      sku: v.sku || "",
    })) ?? []
  );

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<any>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      category_id: product?.category_id || undefined,
      name: product?.name || "",
      slug: product?.slug || "",
      description: product?.description || "",
      price: product ? Number(product.price) : 0,
      sale_price: product?.sale_price ? Number(product.sale_price) : null,
      sku: product?.sku || "",
      is_featured: product?.is_featured ?? false,
      is_published: product?.is_published ?? true,
      is_new_arrival: product?.is_new_arrival ?? false,
      is_best_seller: product?.is_best_seller ?? false,
      total_stock: product ? Number(product.total_stock) : 0,
      meta_title: product?.meta_title || "",
      meta_description: product?.meta_description || "",
      tags: product?.tags || [],
    },
  });

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    setValue("name", name);
    if (!product) {
      setValue("slug", slugify(name));
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadingImage(true);
    try {
      for (let i = 0; i < files.length; i++) {
        const formData = new FormData();
        formData.append("file", files[i]);

        const res = await fetch(apiUrl("/api/admin/upload"), {
          method: "POST",
          credentials: "include",
          body: formData,
        });

        const data = await res.json();
        if (data.url) {
          setImages((prev) => [...prev, data.url]);
        } else {
          toast.error("Failed to upload an image");
        }
      }
      toast.success("Image(s) uploaded successfully");
    } catch {
      toast.error("Error uploading image");
    } finally {
      setUploadingImage(false);
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const addVariant = () => {
    setVariants((prev) => [...prev, { size: "M", colour: "Gold", stock: 10 }]);
  };

  const removeVariant = (index: number) => {
    setVariants((prev) => prev.filter((_, i) => i !== index));
  };

  const updateVariant = (index: number, field: string, value: any) => {
    setVariants((prev) =>
      prev.map((v, i) => (i === index ? { ...v, [field]: value } : v))
    );
  };

  const onSubmit = async (data: ProductInput) => {
    setLoading(true);
    try {
      const payload = {
        ...data,
        images: images.map((url, i) => ({
          url,
          is_primary: i === 0,
          sort_order: i,
        })),
        variants,
      };

      let res;
      if (product) {
        res = await fetch(apiUrl("/api/admin/products"), {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ id: product.id, ...payload }),
        });
      } else {
        res = await fetch(apiUrl("/api/admin/products"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(payload),
        });
      }

      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Operation failed");

      toast.success(product ? "Product updated successfully" : "Product created successfully");
      router.push("/admin/products");
      router.refresh();
    } catch (err: any) {
      toast.error(err.message || "Failed to save product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 max-w-5xl">
      <div className="flex items-center justify-between">
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-2 text-sm text-[#777777] hover:text-[#111111]"
        >
          <ArrowLeft size={16} /> Back to Products
        </Link>
        <button
          type="submit"
          disabled={loading}
          className="btn-gold px-6 py-2.5 rounded-sm flex items-center gap-2 text-sm font-medium"
        >
          {loading && <Loader2 size={16} className="animate-spin" />}
          {product ? "Update Product" : "Publish Product"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: General info, images, variants */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="bg-white p-6 shadow-card space-y-4">
            <h2 className="font-heading text-xl text-[#111111]">Basic Details</h2>

            <div>
              <label className="block text-xs font-medium text-[#777777] uppercase tracking-wider mb-1">
                Product Title *
              </label>
              <input
                {...register("name")}
                onChange={handleNameChange}
                className="input-luxury"
                placeholder="e.g. Royal Silk Anarkali Suit"
              />
              {errors.name?.message && <p className="text-red-500 text-xs mt-1">{String(errors.name.message)}</p>}
            </div>

            <div>
              <label className="block text-xs font-medium text-[#777777] uppercase tracking-wider mb-1">
                URL Slug *
              </label>
              <input
                {...register("slug")}
                className="input-luxury bg-[#F8F5EF]"
                placeholder="royal-silk-anarkali-suit"
              />
              {errors.slug?.message && <p className="text-red-500 text-xs mt-1">{String(errors.slug.message)}</p>}
            </div>

            <div>
              <label className="block text-xs font-medium text-[#777777] uppercase tracking-wider mb-1">
                Description
              </label>
              <textarea
                {...register("description")}
                rows={5}
                className="input-luxury resize-none"
                placeholder="Describe fabric, craftsmanship, styling tips, etc."
              />
            </div>
          </div>

          {/* Product Images */}
          <div className="bg-white p-6 shadow-card space-y-4">
            <h2 className="font-heading text-xl text-[#111111]">Product Images</h2>
            <p className="text-xs text-[#777777]">
              First image will be used as the primary catalog cover photo.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {images.map((url, index) => (
                <div key={index} className="relative aspect-[3/4] bg-[#F8F5EF] overflow-hidden border border-[#EDE5D8] group">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={url} alt="Product" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={14} />
                  </button>
                  {index === 0 && (
                    <span className="absolute bottom-2 left-2 bg-[#111111] text-[#D6B46A] text-[10px] px-2 py-0.5 font-medium tracking-wider">
                      PRIMARY
                    </span>
                  )}
                </div>
              ))}

              <label className="border-2 border-dashed border-[#EDE5D8] hover:border-[#D6B46A] transition-colors aspect-[3/4] flex flex-col items-center justify-center p-4 cursor-pointer text-center">
                {uploadingImage ? (
                  <Loader2 size={24} className="animate-spin text-[#D6B46A]" />
                ) : (
                  <>
                    <Upload size={24} className="text-[#A09080] mb-2" />
                    <span className="text-xs text-[#777777] font-medium">Upload Photos</span>
                  </>
                )}
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploadingImage}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Variants & Stock */}
          <div className="bg-white p-6 shadow-card space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-heading text-xl text-[#111111]">Size & Colour Variants</h2>
                <p className="text-xs text-[#777777]">Define size, colour combinations and stock counts</p>
              </div>
              <button
                type="button"
                onClick={addVariant}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D6B46A] border border-[#D6B46A]/40 px-3 py-1.5 hover:bg-[#D6B46A]/10"
              >
                <Plus size={14} /> Add Variant
              </button>
            </div>

            {variants.length === 0 ? (
              <p className="text-xs text-[#777777] italic py-2">
                No variants configured. Product will use the total stock quantity.
              </p>
            ) : (
              <div className="space-y-3">
                {variants.map((variant, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-[#F8F5EF] border border-[#EDE5D8]">
                    <div className="flex-1">
                      <label className="block text-[10px] text-[#777777] uppercase">Size</label>
                      <input
                        type="text"
                        value={variant.size}
                        onChange={(e) => updateVariant(index, "size", e.target.value)}
                        className="w-full bg-white border border-[#EDE5D8] px-2 py-1 text-sm outline-none"
                        placeholder="e.g. S, M, L, XL"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="block text-[10px] text-[#777777] uppercase">Colour</label>
                      <input
                        type="text"
                        value={variant.colour}
                        onChange={(e) => updateVariant(index, "colour", e.target.value)}
                        className="w-full bg-white border border-[#EDE5D8] px-2 py-1 text-sm outline-none"
                        placeholder="e.g. Maroon, Emerald"
                      />
                    </div>
                    <div className="w-24">
                      <label className="block text-[10px] text-[#777777] uppercase">Stock</label>
                      <input
                        type="number"
                        value={variant.stock}
                        onChange={(e) => updateVariant(index, "stock", parseInt(e.target.value) || 0)}
                        className="w-full bg-white border border-[#EDE5D8] px-2 py-1 text-sm outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeVariant(index)}
                      className="p-1.5 text-[#777777] hover:text-red-500 mt-4"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Pricing, Category, Visibility */}
        <div className="space-y-6">
          {/* Organization */}
          <div className="bg-white p-6 shadow-card space-y-4">
            <h2 className="font-heading text-lg text-[#111111]">Classification</h2>

            <div>
              <label className="block text-xs font-medium text-[#777777] uppercase tracking-wider mb-1">
                Category
              </label>
              <select
                {...register("category_id")}
                className="input-luxury bg-white"
              >
                <option value="">Select Category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#777777] uppercase tracking-wider mb-1">
                SKU (Stock Keeping Unit)
              </label>
              <input
                {...register("sku")}
                className="input-luxury"
                placeholder="SF-KUR-001"
              />
            </div>
          </div>

          {/* Pricing & Stock */}
          <div className="bg-white p-6 shadow-card space-y-4">
            <h2 className="font-heading text-lg text-[#111111]">Pricing & Stock</h2>

            <div>
              <label className="block text-xs font-medium text-[#777777] uppercase tracking-wider mb-1">
                Regular Price (₹) *
              </label>
              <input
                {...register("price", { valueAsNumber: true })}
                type="number"
                step="0.01"
                className="input-luxury"
                placeholder="2499"
              />
              {errors.price?.message && <p className="text-red-500 text-xs mt-1">{String(errors.price.message)}</p>}
            </div>

            <div>
              <label className="block text-xs font-medium text-[#777777] uppercase tracking-wider mb-1">
                Sale Price (₹) (Optional)
              </label>
              <input
                {...register("sale_price", { valueAsNumber: true })}
                type="number"
                step="0.01"
                className="input-luxury"
                placeholder="1999"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#777777] uppercase tracking-wider mb-1">
                Total Stock Quantity *
              </label>
              <input
                {...register("total_stock", { valueAsNumber: true })}
                type="number"
                className="input-luxury"
                placeholder="50"
              />
              {errors.total_stock?.message && (
                <p className="text-red-500 text-xs mt-1">{String(errors.total_stock.message)}</p>
              )}
            </div>
          </div>

          {/* Badges & Visibility */}
          <div className="bg-white p-6 shadow-card space-y-3">
            <h2 className="font-heading text-lg text-[#111111]">Status & Highlights</h2>

            <label className="flex items-center gap-3 cursor-pointer py-1">
              <input
                type="checkbox"
                {...register("is_published")}
                className="w-4 h-4 accent-[#D6B46A]"
              />
              <span className="text-sm font-medium text-[#111111]">Published on Store</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer py-1">
              <input
                type="checkbox"
                {...register("is_featured")}
                className="w-4 h-4 accent-[#D6B46A]"
              />
              <span className="text-sm text-[#777777]">Featured Collection</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer py-1">
              <input
                type="checkbox"
                {...register("is_new_arrival")}
                className="w-4 h-4 accent-[#D6B46A]"
              />
              <span className="text-sm text-[#777777]">Mark as New Arrival</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer py-1">
              <input
                type="checkbox"
                {...register("is_best_seller")}
                className="w-4 h-4 accent-[#D6B46A]"
              />
              <span className="text-sm text-[#777777]">Mark as Best Seller</span>
            </label>
          </div>
        </div>
      </div>
    </form>
  );
}
