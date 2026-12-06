# Soulfit Fashions

Separated full-stack architecture:

- `backend/` — Express + TypeScript REST API (`http://localhost:4000`) handling products, categories, search, orders, custom stitching enquiries, settings, image uploads, and admin authentication.
- `frontend/` — Next.js App Router storefront & admin UI (`http://localhost:3000`) communicating with the backend via `NEXT_PUBLIC_API_URL` / `BACKEND_INTERNAL_URL`.

## Running Locally

1. **Backend**
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   Copy `backend/.env.example` to `backend/.env` if configuring Supabase, Cloudinary, or Razorpay. Works out-of-the-box with local JSON/catalog fallback when Supabase is not configured.

2. **Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Copy `frontend/.env.example` to `frontend/.env.local` to customize `NEXT_PUBLIC_API_URL` (defaults to `http://localhost:4000`).
