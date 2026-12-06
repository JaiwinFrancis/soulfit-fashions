"use client";

import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { apiUrl } from "@/lib/api";

export default function AdminProductActions({
  productId,
  isPublished,
}: {
  productId: string;
  isPublished: boolean;
}) {
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this product? This cannot be undone.")) return;
    const res = await fetch(apiUrl("/api/admin/products"), {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ id: productId }),
    });
    if (res.ok) {
      toast.success("Product deleted");
      router.refresh();
    } else {
      toast.error("Failed to delete product");
    }
  };

  const handleTogglePublish = async () => {
    const res = await fetch(apiUrl("/api/admin/products"), {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ id: productId, is_published: !isPublished }),
    });
    if (res.ok) {
      toast.success(isPublished ? "Product unpublished" : "Product published");
      router.refresh();
    } else {
      toast.error("Failed to update product");
    }
  };

  return (
    <div className="flex items-center justify-end gap-2">
      <button
        onClick={handleTogglePublish}
        className="p-1.5 text-[#777777] hover:text-[#D6B46A] transition-colors"
        title={isPublished ? "Unpublish" : "Publish"}
      >
        {isPublished ? "Unpublish" : "Publish"}
      </button>
      <Link href={`/admin/products/${productId}/edit`} className="p-1.5 text-[#777777] hover:text-[#111111] transition-colors">
        <Pencil size={15} />
      </Link>
      <button onClick={handleDelete} className="p-1.5 text-[#777777] hover:text-red-500 transition-colors">
        <Trash2 size={15} />
      </button>
    </div>
  );
}
