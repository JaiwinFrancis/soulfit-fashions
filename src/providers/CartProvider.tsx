"use client";

import { ReactNode } from "react";
// CartProvider is a wrapper to allow SSR hydration for the Zustand cart store
export function CartProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
