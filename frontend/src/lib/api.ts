const PUBLIC_API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export function getApiBaseUrl(): string {
  if (typeof window === "undefined") {
    return process.env.BACKEND_INTERNAL_URL || PUBLIC_API_URL;
  }
  return PUBLIC_API_URL;
}

export function apiUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${getApiBaseUrl().replace(/\/$/, "")}${normalized}`;
}

export async function clientApiFetch<T = unknown>(
  path: string,
  init: RequestInit = {}
): Promise<{ ok: boolean; status: number; data: T }> {
  const res = await fetch(apiUrl(path), {
    ...init,
    credentials: "include",
  });
  const data = (await res.json().catch(() => ({}))) as T;
  return { ok: res.ok, status: res.status, data };
}
