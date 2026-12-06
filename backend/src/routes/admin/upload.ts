import { Router } from "express";
import crypto from "crypto";
import multer from "multer";
import { env, isSupabaseConfigured } from "../../config/env";
import { createAdminClient } from "../../lib/supabase";
import { requireAdmin } from "../../middleware/auth";

const router = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

router.post("/", requireAdmin, upload.single("file"), async (req, res) => {
  try {
    const file = req.file;
    if (!file) {
      res.status(400).json({ error: "No file provided" });
      return;
    }

    const base64Data = `data:${file.mimetype};base64,${file.buffer.toString("base64")}`;

    if (env.cloudinaryCloudName && env.cloudinaryApiKey && env.cloudinaryApiSecret) {
      const timestamp = Math.round(Date.now() / 1000);
      const signatureString = `timestamp=${timestamp}&upload_preset=${env.cloudinaryUploadPreset}${env.cloudinaryApiSecret}`;
      const signature = crypto
        .createHash("sha1")
        .update(signatureString)
        .digest("hex");

      const uploadForm = new FormData();
      uploadForm.append("file", base64Data);
      uploadForm.append("api_key", env.cloudinaryApiKey);
      uploadForm.append("timestamp", timestamp.toString());
      uploadForm.append("upload_preset", env.cloudinaryUploadPreset);
      uploadForm.append("signature", signature);

      const cloudinaryRes = await fetch(
        `https://api.cloudinary.com/v1_1/${env.cloudinaryCloudName}/image/upload`,
        {
          method: "POST",
          body: uploadForm,
        }
      );

      const json = (await cloudinaryRes.json()) as { secure_url?: string };
      if (json.secure_url) {
        res.json({ url: json.secure_url });
        return;
      }
    }

    if (isSupabaseConfigured()) {
      const adminClient = createAdminClient();
      const fileName = `${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9.-]/g, "_")}`;

      const { data: storageData, error: storageError } = await adminClient.storage
        .from("product-images")
        .upload(fileName, file.buffer, {
          contentType: file.mimetype,
          upsert: true,
        });

      if (!storageError && storageData) {
        const {
          data: { publicUrl },
        } = adminClient.storage.from("product-images").getPublicUrl(fileName);
        res.json({ url: publicUrl });
        return;
      }
    }

    res.json({ url: base64Data });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Failed to upload image";
    res.status(500).json({ error: message });
  }
});

export default router;
