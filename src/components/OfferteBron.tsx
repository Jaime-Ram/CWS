"use client";

import { useEffect } from "react";

export const OFFERTE_KEY = "cws-offerte";

/**
 * Onthoudt vanaf welke pagina iemand op een offerteknop klikt, zodat het
 * offerteformulier de paginanaam en het onderwerp (bij een douchekop ook
 * naam en artikelnummer) al heeft ingevuld. De pagina geeft die door via
 * een element met data-offerte-pagina en data-offerte-kenmerk.
 */
export default function OfferteBron() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest("a");
      if (!link || new URL(link.href, location.href).pathname !== "/offerte-aanvragen") return;
      if (location.pathname === "/offerte-aanvragen") return;
      const bron = document.querySelector<HTMLElement>("[data-offerte-pagina]");
      const pagina = bron?.dataset.offertePagina || document.querySelector("h1")?.textContent?.trim() || "";
      const kenmerk = bron?.dataset.offerteKenmerk || "";
      try {
        sessionStorage.setItem(OFFERTE_KEY, JSON.stringify({ pagina, kenmerk }));
      } catch {
        // Zonder opslag vult de bezoeker het zelf in.
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
