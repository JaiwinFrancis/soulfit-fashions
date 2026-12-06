import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/admin")) {
    if (!request.nextUrl.pathname.startsWith("/admin/login")) {
      const adminCookie = request.cookies.get("soulfit_admin_session")?.value;
      if (adminCookie !== "authenticated") {
        const url = request.nextUrl.clone();
        url.pathname = "/admin/login";
        return NextResponse.redirect(url);
      }
    }
    return NextResponse.next({ request });
  }

  return await updateSession(request);
}

export const config = {
  matcher: ["/admin/:path*", "/account/:path*"],
};
