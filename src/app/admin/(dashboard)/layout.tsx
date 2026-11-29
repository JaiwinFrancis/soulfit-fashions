import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const adminCookie = cookieStore.get("soulfit_admin_session")?.value;

  if (adminCookie !== "authenticated") {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;

    if (url && !url.includes("your-project")) {
      const supabase = await createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) redirect("/admin/login");

      const { data: role } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id)
        .single();

      if (role?.role !== "admin") redirect("/admin/login");
    } else {
      // Must log in first
      redirect("/admin/login");
    }
  }

  return (
    <div className="flex min-h-screen bg-[#F8F5EF]">
      <AdminSidebar />
      <div className="flex-1 ml-0 md:ml-64 min-h-screen">
        <div className="p-6 max-w-7xl mx-auto">{children}</div>
      </div>
    </div>
  );
}
