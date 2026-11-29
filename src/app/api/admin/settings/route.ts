import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import fs from "fs";
import path from "path";
import { createAdminClient, createClient } from "@/lib/supabase/server";
import { DEFAULT_SITE_SETTINGS } from "@/lib/settings";

const LOCAL_SETTINGS_FILE = path.join(process.cwd(), ".local_settings.json");

function getStoredLocalSettings(): Record<string, any> {
  try {
    if (fs.existsSync(LOCAL_SETTINGS_FILE)) {
      const data = fs.readFileSync(LOCAL_SETTINGS_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Failed to read local settings file:", err);
  }
  return {
    general: DEFAULT_SITE_SETTINGS.general,
    shipping: DEFAULT_SITE_SETTINGS.shipping,
    payment: DEFAULT_SITE_SETTINGS.payment,
  };
}

function saveStoredLocalSettings(settings: Record<string, any>) {
  try {
    fs.writeFileSync(LOCAL_SETTINGS_FILE, JSON.stringify(settings, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to write local settings file:", err);
  }
}

async function verifyAdmin() {
  const cookieStore = await cookies();
  const adminCookie = cookieStore.get("soulfit_admin_session")?.value;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url || url.includes("your-project")) {
    if (adminCookie === "authenticated") {
      return { id: "local-admin", email: "admin@soulfit.com" };
    }
    return null;
  }

  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      if (adminCookie === "authenticated") return { id: "local-admin" };
      return null;
    }
    const adminClient = await createAdminClient();
    const { data: role } = await adminClient.from("user_roles").select("role").eq("user_id", user.id).single();
    if (role?.role !== "admin" && adminCookie !== "authenticated") return null;
    return user;
  } catch {
    if (adminCookie === "authenticated") return { id: "local-admin" };
    return null;
  }
}

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url || url.includes("your-project")) {
    return NextResponse.json({ settings: getStoredLocalSettings() });
  }

  try {
    const adminClient = await createAdminClient();
    const { data: settings, error } = await adminClient
      .from("site_settings")
      .select("*");

    if (error || !settings || settings.length === 0) {
      return NextResponse.json({ settings: getStoredLocalSettings() });
    }
    
    const formattedSettings: Record<string, any> = {};
    settings.forEach((s) => {
      formattedSettings[s.id] = s.value;
    });

    return NextResponse.json({ settings: formattedSettings });
  } catch {
    return NextResponse.json({ settings: getStoredLocalSettings() });
  }
}

export async function POST(request: NextRequest) {
  const admin = await verifyAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const { id, value } = body;
  if (!id || !value) return NextResponse.json({ error: "id and value are required" }, { status: 400 });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;

  // Always persist locally to ensure immediate fallback and file persistence
  const current = getStoredLocalSettings();
  current[id] = value;
  saveStoredLocalSettings(current);

  if (!url || url.includes("your-project")) {
    return NextResponse.json({ setting: { id, value } });
  }

  try {
    const adminClient = await createAdminClient();
    const { data, error } = await adminClient
      .from("site_settings")
      .upsert({ id, value, updated_at: new Date().toISOString() })
      .select()
      .single();

    if (error) {
      console.warn("Supabase upsert warning, fell back to local file:", error.message);
      return NextResponse.json({ setting: { id, value } });
    }
    return NextResponse.json({ setting: data });
  } catch (err: any) {
    console.warn("Supabase error, fell back to local file:", err?.message);
    return NextResponse.json({ setting: { id, value } });
  }
}
