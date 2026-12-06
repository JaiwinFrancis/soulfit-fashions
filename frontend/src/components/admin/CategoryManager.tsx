"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { categorySchema, type CategoryInput } from "@/lib/validations";
import { toast } from "sonner";
import { slugify } from "@/lib/utils";
import { Plus, Pencil, Trash2, Loader2, Upload, Eye, EyeOff } from "lucide-react";
import { apiUrl } from "@/lib/api";
import type { Category } from "@/types";

interface CategoryWithCount extends Category {
  products?: { id: string }[];
}

export default function CategoryManager({
  initialCategories,
}: {
  initialCategories: CategoryWithCount[];
}) {
  const router = useRouter();
  const [categories, setCategories] = useState(initialCategories);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string>("");
  const [uploadingImage, setUploadingImage] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<any>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: "",
      slug: "",
      description: "",
      image_url: null,
      is_active: true,
      sort_order: 0,
    },
  });

  const openModal = (cat?: Category) => {
    if (cat) {
      setEditingCategory(cat);
      setImageUrl(cat.image_url || "");
      reset({
        name: cat.name,
        slug: cat.slug,
        description: cat.description || "",
        image_url: cat.image_url || null,
        is_active: cat.is_active,
        sort_order: cat.sort_order,
      });
    } else {
      setEditingCategory(null);
      setImageUrl("");
      reset({
        name: "",
        slug: "",
        description: "",
        image_url: null,
        is_active: true,
        sort_order: categories.length,
      });
    }
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setEditingCategory(null);
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setValue("name", val);
    if (!editingCategory) {
      setValue("slug", slugify(val));
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch(apiUrl("/api/admin/upload"), {
        method: "POST",
        credentials: "include",
        body: formData,
      });
      const data = await res.json();
      if (data.url) {
        setImageUrl(data.url);
        setValue("image_url", data.url);
        toast.success("Image uploaded");
      } else {
        toast.error("Failed to upload image");
      }
    } catch {
      toast.error("Error uploading image");
    } finally {
      setUploadingImage(false);
    }
  };

  const onSubmit = async (data: CategoryInput) => {
    setLoading(true);
    try {
      let res;
      if (editingCategory) {
        res = await fetch(apiUrl("/api/admin/categories"), {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ id: editingCategory.id, ...data, image_url: imageUrl || null }),
        });
      } else {
        res = await fetch(apiUrl("/api/admin/categories"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ ...data, image_url: imageUrl || null }),
        });
      }

      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Operation failed");

      toast.success(editingCategory ? "Category updated" : "Category created");
      closeModal();
      router.refresh();

      // Refresh list
      const fetchRes = await fetch(apiUrl("/api/admin/categories"), {
        credentials: "include",
      });
      const listData = await fetchRes.json();
      if (listData.categories) setCategories(listData.categories);
    } catch (err: any) {
      toast.error(err.message || "Failed to save category");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete category "${name}"?`)) return;

    const res = await fetch(apiUrl("/api/admin/categories"), {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ id }),
    });

    if (res.ok) {
      toast.success("Category deleted");
      setCategories((prev) => prev.filter((c) => c.id !== id));
      router.refresh();
    } else {
      toast.error("Failed to delete category");
    }
  };

  return (
    <div>
      <div className="flex justify-end mb-4">
        <button
          onClick={() => openModal()}
          className="btn-gold px-4 py-2.5 rounded-sm flex items-center gap-2 text-sm"
        >
          <Plus size={16} /> Add Category
        </button>
      </div>

      <div className="bg-white shadow-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-[#F8F5EF] border-b border-[#EDE5D8]">
            <tr>
              <th className="text-left px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">
                Category
              </th>
              <th className="text-left px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">
                Slug
              </th>
              <th className="text-left px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">
                Products
              </th>
              <th className="text-left px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">
                Sort Order
              </th>
              <th className="text-left px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">
                Status
              </th>
              <th className="text-right px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EDE5D8]">
            {categories.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-12 text-[#777777]">
                  No categories found. Click &quot;Add Category&quot; to create your first one.
                </td>
              </tr>
            ) : (
              categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-[#F8F5EF] transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {cat.image_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={cat.image_url}
                          alt={cat.name}
                          className="w-10 h-10 rounded-full object-cover bg-[#F8F5EF]"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-[#EDE5D8] flex items-center justify-center font-heading text-xs font-semibold text-[#111111]">
                          {cat.name.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <p className="font-medium text-[#111111]">{cat.name}</p>
                        {cat.description && (
                          <p className="text-xs text-[#777777] line-clamp-1">{cat.description}</p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#777777] font-mono">{cat.slug}</td>
                  <td className="px-4 py-3 font-medium">{cat.products?.length || 0}</td>
                  <td className="px-4 py-3 text-xs text-[#777777]">{cat.sort_order}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                        cat.is_active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {cat.is_active ? "Active" : "Hidden"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openModal(cat)}
                        className="p-1.5 text-[#777777] hover:text-[#111111] transition-colors"
                        title="Edit"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => handleDelete(cat.id, cat.name)}
                        className="p-1.5 text-[#777777] hover:text-red-500 transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white w-full max-w-md p-6 shadow-luxury">
            <h2 className="font-heading text-2xl text-[#111111] mb-4">
              {editingCategory ? "Edit Category" : "Add Category"}
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#777777] uppercase tracking-wider mb-1">
                  Category Name *
                </label>
                <input
                  {...register("name")}
                  onChange={handleNameChange}
                  className="input-luxury"
                  placeholder="e.g. Sarees, Lehengas"
                />
                {errors.name?.message && <p className="text-red-500 text-xs mt-1">{String(errors.name.message)}</p>}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#777777] uppercase tracking-wider mb-1">
                  URL Slug *
                </label>
                <input {...register("slug")} className="input-luxury bg-[#F8F5EF]" />
                {errors.slug?.message && <p className="text-red-500 text-xs mt-1">{String(errors.slug.message)}</p>}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#777777] uppercase tracking-wider mb-1">
                  Description
                </label>
                <textarea
                  {...register("description")}
                  rows={3}
                  className="input-luxury resize-none"
                  placeholder="Brief description for category page"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#777777] uppercase tracking-wider mb-1">
                  Category Banner Image
                </label>
                <div className="flex items-center gap-3">
                  {imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={imageUrl} alt="Category" className="w-12 h-12 rounded object-cover border" />
                  ) : null}
                  <label className="btn-gold px-3 py-1.5 rounded-sm text-xs cursor-pointer inline-flex items-center gap-1.5">
                    {uploadingImage ? <Loader2 size={12} className="animate-spin" /> : <Upload size={12} />}
                    {imageUrl ? "Change Image" : "Upload Image"}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={uploadingImage}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#777777] uppercase tracking-wider mb-1">
                    Sort Order
                  </label>
                  <input
                    {...register("sort_order", { valueAsNumber: true })}
                    type="number"
                    className="input-luxury"
                  />
                </div>
                <div className="flex items-center pt-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      {...register("is_active")}
                      className="w-4 h-4 accent-[#D6B46A]"
                    />
                    <span className="text-sm text-[#111111]">Active in Store</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#EDE5D8]">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 border border-[#EDE5D8] text-sm text-[#777777] hover:bg-[#F8F5EF]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-gold px-5 py-2 rounded-sm text-sm flex items-center gap-2"
                >
                  {loading && <Loader2 size={14} className="animate-spin" />}
                  {editingCategory ? "Save Changes" : "Create Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
