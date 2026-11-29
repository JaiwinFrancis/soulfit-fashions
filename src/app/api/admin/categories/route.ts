import { NextRequest, NextResponse } from "next/server";
import { createAdminClient, createClient } from "@/lib/supabase/server";
import { categorySchema } from "@/lib/validations";

async function verifyAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const adminClient = await createAdminClient();
  const { data: role } = await adminClient.from("user_roles").select("role").eq("user_id", user.id).single();
  if (role?.role !== "admin") return null;
  return user;
}

export async function GET() {
  const adminClient = await createAdminClient();
  const { data: categories, error } = await adminClient
    .from("categories")
    .select("*, products:products(id)")
    .order("sort_order", { ascending: true });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ categories });
}

export async function POST(request: NextRequest) {
  const admin = await verifyAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const parsed = categorySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid data", details: parsed.error.flatten() }, { status: 400 });

  const adminClient = await createAdminClient();
  const { data: category, error } = await adminClient
    .from("categories")
    .insert(parsed.data)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ category }, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const admin = await verifyAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const { id, ...categoryData } = body;
  if (!id) return NextResponse.json({ error: "Category ID is required" }, { status: 400 });

  const parsed = categorySchema.partial().safeParse(categoryData);
  if (!parsed.success) return NextResponse.json({ error: "Invalid data" }, { status: 400 });

  const adminClient = await createAdminClient();
  const { data: category, error } = await adminClient
    .from("categories")
    .update(parsed.data)
    .eq("id", id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ category });
}

export async function DELETE(request: NextRequest) {
  const admin = await verifyAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await request.json();
  if (!id) return NextResponse.json({ error: "Category ID is required" }, { status: 400 });

  const adminClient = await createAdminClient();
  const { error } = await adminClient.from("categories").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}
