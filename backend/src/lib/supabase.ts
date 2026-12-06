import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { env } from "../config/env";

export function createAnonClient(): SupabaseClient {
  return createClient(
    env.supabaseUrl || "https://placeholder.supabase.co",
    env.supabaseAnonKey || "placeholder-key",
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    }
  );
}

export function createAdminClient(): SupabaseClient {
  return createClient(
    env.supabaseUrl || "https://placeholder.supabase.co",
    env.supabaseServiceRoleKey || env.supabaseAnonKey || "placeholder-key",
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    }
  );
}

export function createUserClient(accessToken: string): SupabaseClient {
  return createClient(
    env.supabaseUrl || "https://placeholder.supabase.co",
    env.supabaseAnonKey || "placeholder-key",
    {
      global: {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    }
  );
}
