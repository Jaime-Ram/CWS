"use client";

import { useEffect, useState } from "react";

const steps = [0, 10, 20, 30, 40, 50];

/**
 * Alleen op de testsite: laat de klant kiezen hoeveel lichter het blauw over
 * de bedrijfsfilm wordt. De keuze staat ook in de url (?lichter=30), zodat een
 * link naar een variant te delen is.
 */
export default function HeroDimPicker() {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const fromUrl = Number(new URLSearchParams(window.location.search).get("lichter"));
    if (steps.includes(fromUrl)) setValue(fromUrl);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty("--hero-dim", String(1 - value / 100));
    const url = new URL(window.location.href);
    if (value) url.searchParams.set("lichter", String(value));
    else url.searchParams.delete("lichter");
    window.history.replaceState(null, "", url);
  }, [value]);

  return (
    <div className="fixed bottom-5 right-5 z-[1001] rounded-[16px] bg-white p-4 shadow-[0_12px_40px_rgba(0,16,53,0.25)] max-sm:inset-x-4 max-sm:bottom-4">
      <p className="text-[14px] font-semibold text-neutral-800">Voorbeeld: blauw over de film lichter</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {steps.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setValue(s)}
            aria-pressed={value === s}
            className={`rounded-full px-3 py-1.5 text-[14px] font-medium transition-colors ${
              value === s ? "bg-primary text-white" : "bg-neutral-200 text-neutral-700 hover:bg-neutral-300"
            }`}
          >
            {s ? `${s}%` : "Nu"}
          </button>
        ))}
      </div>
    </div>
  );
}
