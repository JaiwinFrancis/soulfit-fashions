import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  const validUrl =
    url && !url.includes("your-project")
      ? url
      : "https://placeholder.supabase.co";
  const validKey =
    anonKey && !anonKey.includes("your-supabase")
      ? anonKey
      : "placeholder-key";

  return createBrowserClient(validUrl, validKey);
}
