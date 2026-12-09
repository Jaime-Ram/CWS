"use client";

import Link from "next/link";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { dienstenMenu, site } from "@/data/site";
import { branches } from "@/data/branches";
import { PrimaryButton } from "./ui";

const mainLinks = [
  { label: "Legionellapreventie", href: "/legionellapreventie" },
  { label: "Kenniscentrum", href: "/kenniscentrum" },
  { label: "Over ons", href: "/over-ons" },
];

export default function Header({ variant = "light" }: { variant?: "light" | "dark" }) {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState<"diensten" | "branches" | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
    setDropdown(null);
  }, [pathname]);

  // Overlay = over de donkere hero van de homepage. Op de andere pagina's een blauwe balk
  // met wit logo en witte tekst (wens klant, dec 2026).
  const overlay = variant === "dark";
  const dark = true;
  const linkColor = "text-white/85 hover:text-white";

  const header = (
    <header
      className={
        overlay
          ? "absolute inset-x-5 top-5 z-[999] max-lg:inset-x-4 max-lg:top-4"
          : "relative z-[999] rounded-[24px] bg-neutral-800 bg-grid-lines max-md:rounded-[18px]"
      }
    >
      <div className="container-default">
        <div className="flex items-center justify-between gap-6 py-6">
          <Logo variant={dark ? "dark" : "light"} markSize={36} wordHeight={32} className="shrink-0" />

          {/* Desktop-navigatie */}
          <nav className="flex items-center gap-8 max-lg:hidden" aria-label="Hoofdnavigatie">
            <ul className="flex items-center gap-7">
              <NavDropdown
                label="Diensten"
                href="/diensten"
                open={dropdown === "diensten"}
                onOpen={() => setDropdown("diensten")}
                onClose={() => setDropdown(null)}
                linkColor={linkColor}
                width="w-[860px]"
                cols="grid-cols-[1fr_1fr_0.7fr] gap-x-6"
                columns={dienstenMenu}
              />
              <NavDropdown
                label="Branches"
                href="/branches"
                open={dropdown === "branches"}
                onOpen={() => setDropdown("branches")}
                onClose={() => setDropdown(null)}
                linkColor={linkColor}
                width="w-[340px]"
                cols="gap-1"
                items={branches.map((b) => ({ label: b.name, href: `/branches/${b.slug}` }))}
              />
              {mainLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={`text-[15px] font-medium transition-colors ${linkColor}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <PrimaryButton href="/contact">Offerte aanvragen</PrimaryButton>
          </nav>

          {/* Mobiele toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Navigatie openen"
            aria-controls="mobile-navigation"
            aria-haspopup="dialog"
            className={`hidden size-11 shrink-0 items-center justify-center rounded-full border max-lg:flex ${
              dark ? "border-white/25 text-white" : "border-neutral-200 text-neutral-800"
            }`}
          >
            <span className="grid gap-[5px]">
              <span className="block h-[2px] w-5 bg-current" />
              <span className="block h-[2px] w-5 bg-current" />
            </span>
          </button>
        </div>
      </div>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  );

  // Zelfde afgeronde blauwe kaart en marges als de hero op de homepage, zodat elke
  // pagina bovenaan hetzelfde oogt.
  if (overlay) return header;
  return <div className="relative z-[999] mx-auto max-w-[1440px] px-5 pt-5 max-lg:px-4 max-lg:pt-4">{header}</div>;
}

function NavDropdown({
  label,
  href,
  open,
  onOpen,
  onClose,
  linkColor,
  width,
  cols,
  items,
  columns,
}: {
  label: string;
  href: string;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  linkColor: string;
  width: string;
  cols: string;
  items?: { label: string; href: string }[];
  /** Losse blokken naast elkaar (links, midden, rechts) */
  columns?: { label: string; href: string }[][];
}) {
  return (
    <li onMouseEnter={onOpen} onMouseLeave={onClose} className="relative">
      <Link
        href={href}
        className={`flex items-center gap-1.5 text-[15px] font-medium transition-colors ${linkColor}`}
        aria-expanded={open}
      >
        {label}
        <Chevron className={open ? "rotate-180" : ""} />
      </Link>
      <div
        inert={!open}
        className={`absolute left-1/2 top-full ${width} pt-4 transition-[opacity,translate] duration-300 ease-out ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        style={{ translate: open ? "-50% 0" : "-50% -8px" }}
      >
        <div className={`card grid p-6 ${cols}`}>
          {(columns ?? [items ?? []]).map((col, i) => (
            <div key={i} className={`grid content-start ${columns && i > 0 ? "border-l border-neutral-200 pl-6" : ""}`}>
              {col.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-[6px] px-3 py-[4px] text-[14px] text-neutral-600 transition-colors hover:bg-neutral-200 hover:text-neutral-800"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </li>
  );
}

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg
      width="10"
      height="6"
      viewBox="0 0 10 6"
      fill="none"
      aria-hidden="true"
      className={`transition-transform duration-300 ${className}`}
    >
      <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
