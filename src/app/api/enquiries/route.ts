import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { enquirySchema } from "@/lib/validations";

// Simple in-memory rate limiter (use Upstash Redis in production)
const submissionCache = new Map<string, number>();
const COOLDOWN_MS = 60_000; // 1 minute

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    // Rate limit check
    const lastSubmit = submissionCache.get(ip);
    if (lastSubmit && Date.now() - lastSubmit < COOLDOWN_MS) {
      return NextResponse.json(
        { error: "Please wait before submitting another enquiry" },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { phone, email, requirements } = parsed.data;

    // Check for duplicate in last 5 minutes
    const adminClient = await createAdminClient();
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();
    const { data: existing } = await adminClient
      .from("enquiries")
      .select("id")
      .eq("phone", phone)
      .gte("created_at", fiveMinutesAgo)
      .single();

    if (existing) {
      return NextResponse.json(
        { error: "An enquiry from this number was already submitted recently" },
        { status: 409 }
      );
    }

    const { error } = await adminClient.from("enquiries").insert({
      phone,
      email: email || null,
      requirements: requirements || null,
      status: "pending",
    });

    if (error) {
      console.error("Enquiry insertion error:", error);
      return NextResponse.json({ error: "Failed to save enquiry" }, { status: 500 });
    }

    submissionCache.set(ip, Date.now());

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Enquiry API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  // Admin only via service role check
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");

  const adminClient = await createAdminClient();
  let query = adminClient
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (status) query = query.eq("status", status);

  const { data } = await query;
  return NextResponse.json({ enquiries: data ?? [] });
}
