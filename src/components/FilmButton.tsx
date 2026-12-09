"use client";

import { useEffect, useRef, useState } from "react";

/** Knop die de bedrijfsfilm met geluid opent in een venster over de pagina. */
export default function FilmButton({ videoId, label }: { videoId: string; label: string }) {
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
        className="group inline-flex items-center gap-2.5 text-[15px] font-medium text-white transition-opacity hover:opacity-80"
      >
        <span className="flex size-8 items-center justify-center rounded-full bg-white text-primary transition-transform group-hover:scale-105">
          <svg width="10" height="12" viewBox="0 0 20 24" fill="currentColor" aria-hidden="true">
            <path d="M19 12 0 24V0l19 12z" />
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
