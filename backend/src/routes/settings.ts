import { Router } from "express";
import { getSiteSettings } from "../services/settings";

const router = Router();

router.get("/", async (_req, res) => {
  const settings = await getSiteSettings();
  res.json({ settings });
});

export default router;
