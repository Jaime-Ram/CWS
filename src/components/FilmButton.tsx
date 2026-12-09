"use client";

import { useEffect, useRef, useState } from "react";

/** Knop die de bedrijfsfilm met geluid opent in een venster over de pagina. */
export default function FilmButton({
  videoId,
  label,
  variant = "donker",
}: {
  videoId: string;
  label: string;
  /** donker = op de blauwe hero, licht = op een witte achtergrond */
  variant?: "donker" | "licht";
}) {
  const licht = variant === "licht";
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) dialog.showModal();
    else dialog.close();
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`group inline-flex items-center gap-3 text-[15px] font-semibold ${licht ? "text-neutral-800 hover:text-primary" : "text-white"}`}
      >
        <span className={`flex size-10 items-center justify-center rounded-full transition-colors ${licht ? "bg-primary text-white group-hover:bg-primary-dark" : "border border-white/30 bg-white/10 backdrop-blur-sm group-hover:bg-white/20"}`}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="translate-x-[1.5px]">
            <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.79-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z" />
          </svg>
        </span>
        {label}
      </button>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false);
        }}
        aria-label={label}
        className="m-auto w-[min(1100px,92vw)] bg-transparent p-0 backdrop:bg-neutral-800/80"
      >
        <div className="relative overflow-hidden rounded-[18px] bg-black" style={{ aspectRatio: "16/9" }}>
          {open && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
              title={label}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 size-full"
            />
          )}
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="mx-auto mt-4 flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-[15px] font-semibold text-neutral-800"
        >
          Sluiten <span aria-hidden="true" className="text-xl font-normal">×</span>
        </button>
      </dialog>
    </>
  );
}
