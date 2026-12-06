import { Router } from "express";
import { requireAdmin } from "../../middleware/auth";
import { getSiteSettings, saveSiteSetting } from "../../services/settings";

const router = Router();

router.get("/", async (_req, res) => {
  const settings = await getSiteSettings();
  res.json({ settings });
});

router.post("/", requireAdmin, async (req, res) => {
  const { id, value } = req.body;
  if (!id || !value) {
    res.status(400).json({ error: "id and value are required" });
    return;
  }

  const setting = await saveSiteSetting(id, value);
  res.json({ setting });
});

export default router;
