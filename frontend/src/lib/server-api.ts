import { cookies } from "next/headers";
import { apiUrl } from "./api";

export async function serverApiFetch<T = unknown>(
  path: string,
  init: RequestInit = {}
): Promise<{ ok: boolean; status: number; data: T | null }> {
  try {
    const cookieStore = await cookies();
    const cookieHeader = cookieStore
      .getAll()
      .map((c) => `${c.name}=${c.value}`)
      .join("; ");

    const headers = new Headers(init.headers);
    if (cookieHeader && !headers.has("cookie")) {
      headers.set("cookie", cookieHeader);
    }

    const res = await fetch(apiUrl(path), {
      ...init,
      headers,
      cache: init.cache ?? "no-store",
    });

    if (!res.ok) {
      return { ok: false, status: res.status, data: null };
    }

    const data = (await res.json().catch(() => null)) as T | null;
    return { ok: true, status: res.status, data };
  } catch {
    return { ok: false, status: 503, data: null };
  }
}
