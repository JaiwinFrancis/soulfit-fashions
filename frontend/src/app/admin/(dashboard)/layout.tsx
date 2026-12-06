import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { serverApiFetch } from "@/lib/server-api";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const adminCookie = cookieStore.get("soulfit_admin_session")?.value;

  if (adminCookie !== "authenticated") {
    const res = await serverApiFetch<{ authenticated?: boolean }>(
      "/api/auth/admin/session"
    );
    if (!res.ok || !res.data?.authenticated) {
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
