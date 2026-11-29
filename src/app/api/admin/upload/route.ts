import { NextRequest, NextResponse } from "next/server";
import { createAdminClient, createClient } from "@/lib/supabase/server";

async function verifyAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const adminClient = await createAdminClient();
  const { data: role } = await adminClient.from("user_roles").select("role").eq("user_id", user.id).single();
  if (role?.role !== "admin") return null;
  return user;
}

export async function POST(request: NextRequest) {
  const admin = await verifyAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "soulfit-fashions";

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64Data = `data:${file.type};base64,${buffer.toString("base64")}`;

    if (cloudName && apiKey && apiSecret) {
      // Direct Cloudinary API upload via fetch
      const timestamp = Math.round(new Date().getTime() / 1000);
      // Generate SHA1 signature
      const crypto = await import("crypto");
      const signatureString = `timestamp=${timestamp}&upload_preset=${uploadPreset}${apiSecret}`;
      const signature = crypto.createHash("sha1").update(signatureString).digest("hex");

      const uploadForm = new FormData();
      uploadForm.append("file", base64Data);
      uploadForm.append("api_key", apiKey);
      uploadForm.append("timestamp", timestamp.toString());
      uploadForm.append("upload_preset", uploadPreset);
      uploadForm.append("signature", signature);

      const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: "POST",
        body: uploadForm,
      });

      const json = await res.json();
      if (json.secure_url) {
        return NextResponse.json({ url: json.secure_url });
      }
    }

    // Fallback: If Cloudinary keys are placeholders, store image in Supabase Storage or return placeholder
    const adminClient = await createAdminClient();
    const fileName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
    
    // Check/upload to supabase storage 'product-images' bucket
    const { data: storageData, error: storageError } = await adminClient.storage
      .from("product-images")
      .upload(fileName, buffer, { contentType: file.type, upsert: true });

    if (!storageError && storageData) {
      const { data: { publicUrl } } = adminClient.storage
        .from("product-images")
        .getPublicUrl(fileName);
      return NextResponse.json({ url: publicUrl });
    }

    // Fallback to data URL
    return NextResponse.json({ url: base64Data });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to upload image" }, { status: 500 });
  }
}
