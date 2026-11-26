"use client";

import { useEffect, useState } from "react";
import { OFFERTE_KEY } from "./OfferteBron";
import { ArrowIcon } from "./ui";

type Status = "idle" | "sending" | "ok" | "error";

const subjects = [
  "Offerte aanvragen",
  "Afspraak maken",
  "Contact",
  "Risicoanalyse en beheersplan (BRL 6010)",
  "Reiniging en desinfectie",
  "Keerklepcontrole",
  "Watermonsters",
  "Boiler of sediment",
  "Spoed: legionella-overschrijding",
  "Anders",
];

export default function ContactForm({
  defaultSubject,
  variant = "contact",
}: {
  defaultSubject?: string;
  variant?: "contact" | "offerte";
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [bron, setBron] = useState({ pagina: "", kenmerk: "" });
  const offerte = variant === "offerte";

  // Paginanaam en onderwerp van de pagina waar op "Offerte aanvragen" is geklikt.
  useEffect(() => {
    if (!offerte) return;
    try {
      const saved = JSON.parse(sessionStorage.getItem(OFFERTE_KEY) ?? "null");
      if (saved) setBron({ pagina: saved.pagina ?? "", kenmerk: saved.kenmerk ?? "" });
    } catch {
      // Geen opslag beschikbaar: velden blijven leeg en zijn zelf in te vullen.
    }
  }, [offerte]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    // Honeypot tegen spam
    if (data.website) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, variant }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Er ging iets mis.");
      setStatus("ok");
      setMessage(json.message ?? "Bedankt, wij nemen zo snel mogelijk contact op.");
      form.reset();
      setBron({ pagina: "", kenmerk: "" });
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error
          ? err.message
          : "Versturen is niet gelukt. Bel ons gerust op 0182-607675.",
      );
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      {offerte ? (
        <>
          <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1">
            <Field label="Bedrijfsnaam" name="bedrijfsnaam" autoComplete="organization" />
            <Field label="Naam" name="naam" required autoComplete="name" />
          </div>
          <div className="grid grid-cols-[1fr_140px] gap-5 max-sm:grid-cols-[1fr_110px]">
            <Field label="Straat" name="straat" required autoComplete="address-line1" />
            <Field label="Huisnummer" name="huisnummer" required />
          </div>
          <div className="grid grid-cols-[160px_1fr] gap-5 max-sm:grid-cols-1">
            <Field label="Postcode" name="postcode" required autoComplete="postal-code" />
            <Field label="Plaats" name="plaats" required autoComplete="address-level2" />
          </div>
          <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1">
            <Field label="Telefoon" name="telefoon" type="tel" required autoComplete="tel" />
            <Field label="E-mail" name="email" type="email" required autoComplete="email" />
          </div>
          <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1">
            <Field
              label="Pagina"
              name="pagina"
              value={bron.pagina}
              onChange={(v) => setBron((b) => ({ ...b, pagina: v }))}
            />
            <Field
              label="Offerte voor"
              name="kenmerk"
              placeholder="Bijv. keerklepcontrole of een douchekop"
              value={bron.kenmerk}
              onChange={(v) => setBron((b) => ({ ...b, kenmerk: v }))}
            />
          </div>
          <input type="hidden" name="onderwerp" value="Offerte aanvragen" />
        </>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1">
            <Field label="Naam" name="naam" required autoComplete="name" />
            <Field label="Bedrijfsnaam" name="bedrijfsnaam" autoComplete="organization" />
          </div>
          <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1">
            <Field label="E-mailadres" name="email" type="email" required autoComplete="email" />
            <Field label="Telefoonnummer" name="telefoon" type="tel" autoComplete="tel" />
          </div>

          <label className="grid gap-2">
            <span className="text-[15px] font-medium text-neutral-800">Onderwerp</span>
            <select
              name="onderwerp"
              className="h-[52px] rounded-[10px] border border-neutral-200 bg-white px-4 text-[15px] text-neutral-800 outline-none transition-colors focus:border-primary"
              defaultValue={defaultSubject ?? subjects[0]}
            >
              {subjects.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
        </>
      )}

      <label className="grid gap-2">
        <span className="text-[15px] font-medium text-neutral-800">
          {offerte ? "Toelichting" : "Uw vraag of situatie"}
          {!offerte && <span className="text-primary"> *</span>}
        </span>
        <textarea
          name="bericht"
          rows={5}
          required={!offerte}
          placeholder="Om wat voor gebouw gaat het, hoeveel tappunten ongeveer, en wat is uw vraag?"
          className="rounded-[10px] border border-neutral-200 bg-white px-4 py-3 text-[15px] leading-[1.6em] text-neutral-800 outline-none transition-colors placeholder:text-neutral-400 focus:border-primary"
        />
      </label>

      {/* Honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center rounded-[300px] bg-cta py-2 pl-6 pr-2 font-semibold text-white disabled:opacity-60"
        >
          <span className="text-[15px]">
            {status === "sending" ? "Versturen..." : "Verstuur aanvraag"}
          </span>
          <span className="ml-4 flex size-[38px] shrink-0 items-center justify-center rounded-full bg-white text-cta transition-transform duration-300 group-hover:rotate-45">
            <ArrowIcon />
          </span>
        </button>
        <p className="text-[14px] text-neutral-500">
          Wij reageren binnen één werkdag.
        </p>
      </div>

      {status === "ok" && (
        <p className="rounded-[10px] bg-system-green-100 px-4 py-3 text-[15px] text-neutral-700">
          {message}
        </p>
      )}
      {status === "error" && (
        <p className="rounded-[10px] bg-system-red-100 px-4 py-3 text-[15px] text-neutral-700">
          {message}
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  autoComplete,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <label className="grid min-w-0 gap-2">
      <span className="text-[15px] font-medium text-neutral-800">
        {label}
        {required && <span className="text-primary"> *</span>}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        {...(onChange ? { value: value ?? "", onChange: (e) => onChange(e.target.value) } : {})}
        className="h-[52px] w-full min-w-0 rounded-[10px] border border-neutral-200 bg-white px-4 text-[15px] text-neutral-800 outline-none transition-colors placeholder:text-neutral-400 focus:border-primary"
      />
    </label>
  );
}
