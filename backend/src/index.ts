import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { env } from "./config/env";
import healthRoutes from "./routes/health";
import authRoutes from "./routes/auth";
import settingsRoutes from "./routes/settings";
import categoriesRoutes from "./routes/categories";
import productsRoutes from "./routes/products";
import searchRoutes from "./routes/search";
import ordersRoutes from "./routes/orders";
import enquiriesRoutes from "./routes/enquiries";
import adminDashboardRoutes from "./routes/admin/dashboard";
import adminProductsRoutes from "./routes/admin/products";
import adminCategoriesRoutes from "./routes/admin/categories";
import adminOrdersRoutes from "./routes/admin/orders";
import adminCustomersRoutes from "./routes/admin/customers";
import adminEnquiriesRoutes from "./routes/admin/enquiries";
import adminSettingsRoutes from "./routes/admin/settings";
import adminUploadRoutes from "./routes/admin/upload";

const app = express();

const allowedOrigins = env.frontendUrl
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Public & customer routes
app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/categories", categoriesRoutes);
app.use("/api/products", productsRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/orders", ordersRoutes);
app.use("/api/enquiries", enquiriesRoutes);

// Admin routes
app.use("/api/admin/dashboard", adminDashboardRoutes);
app.use("/api/admin/products", adminProductsRoutes);
app.use("/api/admin/categories", adminCategoriesRoutes);
app.use("/api/admin/orders", adminOrdersRoutes);
app.use("/api/admin/customers", adminCustomersRoutes);
app.use("/api/admin/enquiries", adminEnquiriesRoutes);
app.use("/api/admin/settings", adminSettingsRoutes);
app.use("/api/admin/upload", adminUploadRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use(
  (
    err: Error,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    console.error("Unhandled backend error:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
);

app.listen(env.port, () => {
  console.log(`Soulfit Fashions backend listening on http://localhost:${env.port}`);
});
