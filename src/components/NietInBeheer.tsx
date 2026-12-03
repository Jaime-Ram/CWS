"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Footer en dergelijke niet tonen in de beheeromgeving op /keystatic. */
export default function NietInBeheer({ children }: { children: ReactNode }) {
  return usePathname()?.startsWith("/keystatic") ? null : <>{children}</>;
}
