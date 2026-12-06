import type { NextFunction, Request, Response } from "express";
import { isSupabaseConfigured } from "../config/env";
import { createAdminClient, createUserClient } from "../lib/supabase";

export interface AuthenticatedUser {
  id: string;
  email?: string;
}

export interface RequestWithAuth extends Request {
  user?: AuthenticatedUser;
  accessToken?: string;
}

export function extractBearerToken(req: Request): string | null {
  const auth = req.headers.authorization;
  if (auth && auth.startsWith("Bearer ")) {
    return auth.slice(7).trim();
  }
  return null;
}

export async function resolveUserFromRequest(
  req: Request
): Promise<{ user: AuthenticatedUser; token: string } | null> {
  if (!isSupabaseConfigured()) return null;

  const token = extractBearerToken(req);
  if (!token) return null;

  try {
    const userClient = createUserClient(token);
    const {
      data: { user },
    } = await userClient.auth.getUser(token);
    if (!user) return null;
    return { user: { id: user.id, email: user.email }, token };
  } catch {
    return null;
  }
}

export async function verifyAdminRequest(
  req: Request
): Promise<AuthenticatedUser | null> {
  const adminCookie = req.cookies?.soulfit_admin_session;

  if (!isSupabaseConfigured()) {
    if (adminCookie === "authenticated") {
      return { id: "local-admin", email: "admin@soulfit.com" };
    }
    return null;
  }

  const resolved = await resolveUserFromRequest(req);
  if (resolved) {
    try {
      const adminClient = createAdminClient();
      const { data: role } = await adminClient
        .from("user_roles")
        .select("role")
        .eq("user_id", resolved.user.id)
        .single();
      if (role?.role === "admin") return resolved.user;
    } catch {
      // fall through to cookie check
    }
  }

  if (adminCookie === "authenticated") {
    return { id: "local-admin", email: "admin@soulfit.com" };
  }

  return null;
}

export async function requireAdmin(
  req: RequestWithAuth,
  res: Response,
  next: NextFunction
): Promise<void> {
  const admin = await verifyAdminRequest(req);
  if (!admin) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  req.user = admin;
  next();
}

export async function requireUser(
  req: RequestWithAuth,
  res: Response,
  next: NextFunction
): Promise<void> {
  const resolved = await resolveUserFromRequest(req);
  if (!resolved) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  req.user = resolved.user;
  req.accessToken = resolved.token;
  next();
}
