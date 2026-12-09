import Link from "next/link";
import { site } from "@/data/site";

const socials = [
  {
    label: "YouTube",
    href: site.socials.youtube,
    icon: "M23.5 6.2a3 3 0 0 0-2.12-2.13C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.52A3 3 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3 3 0 0 0 2.12 2.13c1.88.52 9.38.52 9.38.52s7.5 0 9.38-.52a3 3 0 0 0 2.12-2.13C24 15.92 24 12 24 12s0-3.92-.5-5.8zM9.6 15.6V8.4l6.24 3.6-6.24 3.6z",
  },
  {
    label: "Facebook",
    href: site.socials.facebook,
    icon: "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z",
  },
  {
    label: "LinkedIn",
    href: site.socials.linkedin,
    icon: "M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0zM.24 8.25h4.5V24h-4.5V8.25zM8.5 8.25h4.31v2.15h.06c.6-1.14 2.07-2.34 4.26-2.34 4.56 0 5.4 3 5.4 6.9V24h-4.5v-7.9c0-1.88-.03-4.3-2.62-4.3-2.62 0-3.02 2.05-3.02 4.16V24H8.5V8.25z",
  },
];

/** Notification bar uit het template, met de contactgegevens van de oude site. */
export default function TopBar() {
  return (
    <div className="relative z-[1000] bg-neutral-800 text-neutral-300">
      <div className="container-default">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-2.5 text-[14px]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
          <ul className="flex items-center gap-3 lg:absolute lg:left-5 lg:top-1/2 lg:-translate-y-1/2" aria-label="Volg ons">
            {socials.map((s) =>
              s.href ? (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex text-neutral-300 transition-colors hover:text-white"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d={s.icon} />
                    </svg>
                  </a>
                </li>
              ) : null,
            )}
          </ul>
          <p className="flex items-center gap-2 whitespace-nowrap">
            <span className="size-1.5 shrink-0 rounded-full bg-secondary-200" />
            Vraag of probleem? Mail{" "}
            <a href={`mailto:${site.email}`} className="text-white underline-offset-4 hover:underline">
              {site.email}
            </a>
          </p>
          </div>
          <p className="flex flex-wrap items-center gap-x-6 gap-y-1 max-sm:hidden">
            <Link href="/diensten/legionella-uitbraak" className="text-white underline-offset-4 hover:underline">
              Spoed bij een uitbraak
            </Link>
            <a href={site.phoneHref} className="hover:text-white">
              {site.phone}
            </a>
            <a href={site.mobileHref} className="hover:text-white">
              {site.mobile}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
