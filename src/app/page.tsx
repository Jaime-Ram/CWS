import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import FilmButton from "@/components/FilmButton";
import HeroDimPicker from "@/components/HeroDimPicker";
import HeroVideo from "@/components/HeroVideo";
import GoogleReviews from "@/components/GoogleReviews";
import Certifications from "@/components/Certifications";
import CtaSection from "@/components/CtaSection";
import JsonLd from "@/components/JsonLd";
import { NumberedAccordion } from "@/components/Tabs";
import {
  ImageCard,
  Quote,
  ReasonsWhy,
  Results,
  ReviewsSection,
  ServiceGuarantees,
  StandingFor,
} from "@/components/content";
import { PrimaryButton, SecondaryButton, Section, SectionHead } from "@/components/ui";
import { home, shared } from "@/content";
import { homeContent } from "@/content/home";
import { menu } from "@/data/site";
import { faqSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: homeContent.seo.title,
  description: homeContent.seo.description,
  path: "/",
  absolute: true,
});

/** De oude homepagetekst opgeknipt per h2, zodat elk deel een eigen sectie krijgt. */
const html = home.blocks.map((b) => (b.type === "html" ? b.html : "")).join("");
const [, ...rest] = html.split(/(?=<h2>)/);
const sections = Object.fromEntries(
  rest.map((s) => {
    const title = s.match(/<h2>(.*?)<\/h2>/)?.[1].replace(/<[^>]+>/g, "") ?? "";
    return [title.replace(/\.$/, ""), { title: title.replace(/\.$/, ""), body: s.replace(/<h2>.*?<\/h2>/, "") }];
  }),
);
const strip = (s: string) => s.replace(/<[^>]+>/g, "").trim();
const items = (body: string) => [...body.matchAll(/<li>(.*?)<\/li>/g)].map((m) => m[1]);
const lead = (body: string) => strip(body.match(/<p>(.*?)<\/p>/)?.[1] ?? "");

const faqs = homeContent.faq;
/** Op de testsite kan de klant de lichtheid van het blauw over de film kiezen. */
const preview = process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";

const projects = [...(sections["Projecten"]?.body ?? "").matchAll(/<a href="([^"]+)">(.*?)<\/a>/g)].map((m) => ({
  href: m[1],
  title: strip(m[2]).replace(/\.$/, ""),
}));

const FILM = "iE9gWUet-lM";

function Prose({ body }: { body: string }) {
  return <div className="prose-cws" dangerouslySetInnerHTML={{ __html: body }} />;
}

export default function HomePage() {
  const voorWie = sections["Voor wie werken wij?"];
  const verwachten = sections["Wat u van ons mag verwachten?"];
  const aanpak = sections["Wat te doen bij legionellarisico of overschrijding?"];
  const contact = sections["Contact"];

  return (
    <>
      <div hidden data-offerte-pagina="Home" />
      <Hero
        eyebrow="Adviesbureau voor waterinstallaties sinds 2008"
        title={homeContent.h1}
        text={homeContent.seo.description}
        actions={
          <>
            <PrimaryButton href="/offerte-aanvragen">Offerte aanvragen</PrimaryButton>
            <GoogleReviews />
          </>
        }
        footnote={<Certifications scale={1.1} />}
        background={
          <HeroVideo
            videoId={FILM}
            poster="/images/oud/clean-water-systems-slide.webp"
            posterAlt="Clean Water Systems aan het werk aan een drinkwaterinstallatie"
          />
        }
      />

      <div className="container-default pt-8 max-md:pt-6">
        <FilmButton videoId={FILM} label="Bekijk onze bedrijfsfilm" />
      </div>

      {/* Tekst van de klant met de twee foto's */}
      <Section>
        <div className="grid grid-cols-[1fr_1.15fr] items-start gap-14 max-lg:grid-cols-1 max-lg:gap-10">
          <div className="grid grid-cols-2 gap-4 lg:sticky lg:top-8">
            {homeContent.photos.map((p, i) => (
              <div
                key={p.src}
                className={`relative aspect-[4/5] overflow-hidden rounded-[18px] ${i === 1 ? "mt-12 max-sm:mt-6" : ""}`}
              >
                <Image src={p.src} alt={p.alt} fill sizes="(max-width: 1023px) 50vw, 22vw" className="object-cover" />
              </div>
            ))}
          </div>
          <div>
          <div className="prose-cws">
            {homeContent.intro.map((p) => (
              <p key={p} dangerouslySetInnerHTML={{ __html: p }} />
            ))}
            <h2>{homeContent.supportTitle}</h2>
            {homeContent.support.map((p) => (
              <p key={p} dangerouslySetInnerHTML={{ __html: p }} />
            ))}
            <p>
              <strong>{homeContent.closing}</strong>
            </p>
          </div>
          <PrimaryButton href="/offerte-aanvragen" className="mt-8">
            Vraag vrijblijvend een offerte aan
          </PrimaryButton>
          </div>
        </div>
      </Section>

      {/* Linkblokken in de indeling van de klant: links, midden, rechts */}
      <Section className="pt-0">
        <div className="grid grid-cols-[1fr_1fr_0.8fr] gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {menu
            .filter((m) => "items" in m)
            .map((m) => (
              <nav key={m.href} aria-label={m.label} className="card p-7 max-sm:p-6">
                <h2 className="text-[22px]">
                  <Link href={m.href} className="transition-colors hover:text-primary">
                    {m.label}
                  </Link>
                </h2>
                <ul className="mt-4 grid">
                  {"items" in m &&
                    m.items.map((l) => (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          className="group flex items-center justify-between gap-3 border-b border-neutral-200 py-2 text-[16px] font-medium text-neutral-800 transition-colors hover:text-primary"
                        >
                          {l.label}
                          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                        </Link>
                      </li>
                    ))}
                </ul>
              </nav>
            ))}
          <div className="card flex flex-col items-start p-7 max-sm:p-6">
            <h2 className="text-[22px]">Veelgestelde vragen</h2>
            <p className="mt-3 text-[15px] leading-[1.6em]">
              Antwoorden op de meest gestelde vragen over legionellapreventie en drinkwaterinstallaties.
            </p>
            <SecondaryButton href="/veelgestelde-vragen" className="mt-auto">
              Bekijk alle vragen
            </SecondaryButton>
          </div>
        </div>
      </Section>

      <Section className="pt-0">
        <div className="grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {[...shared.homeServices, ...shared.homeProducts].map((c) => (
            <ImageCard key={c.title} card={c} cta="Meer info" />
          ))}
        </div>
      </Section>

      {/* Voor wie + wat u mag verwachten */}
      <Section className="pt-0">
        <div className="grid grid-cols-2 gap-5 max-md:grid-cols-1">
          {[voorWie, verwachten].filter(Boolean).map((s) => (
            <div key={s!.title} className="card p-10 max-sm:p-6">
              <h2 className="text-[28px]">{s!.title}</h2>
              <div className="mt-5">
                <Prose body={s!.body} />
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Aanpak bij een overschrijding */}
      {aanpak && (
        <Section className="pt-0">
          <div className="rounded-[24px] bg-primary-dark p-12 text-white max-lg:p-8 max-md:rounded-[18px] max-sm:p-6">
            <div className="max-w-[640px]">
              <h2 className="text-white">{aanpak.title}</h2>
              <p className="mt-3 leading-[1.6em] text-neutral-300">{lead(aanpak.body)}</p>
            </div>
            <ol className="mt-10 grid grid-cols-5 gap-4 max-lg:grid-cols-2 max-sm:grid-cols-1">
              {items(aanpak.body).map((step, i) => (
                <li key={step} className="rounded-[16px] border border-white/12 bg-white/5 p-5">
                  <span className="text-[14px] font-semibold text-secondary-200">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-3 font-medium leading-[1.45em] text-white">{strip(step)}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <PrimaryButton href="/contact">Direct contact</PrimaryButton>
              <a href="tel:+31644948799" className="font-semibold text-white">06 44 94 87 99</a>
            </div>
          </div>
        </Section>
      )}

      <StandingFor />
      <ReasonsWhy />
      <ServiceGuarantees />
      <Results />

      {/* Projecten */}
      {projects.length > 0 && (
        <Section className="pt-0">
          <SectionHead title="Projecten" />
          <div className="mt-10 grid grid-cols-2 gap-5 max-md:grid-cols-1">
            {projects.map((p) => (
              <ImageCard key={p.title} card={{ title: p.title, text: "", image: null, href: p.href }} cta="Bekijk" />
            ))}
          </div>
        </Section>
      )}

      {faqs.length > 0 && (
        <Section className="pt-0">
          <SectionHead
            title={homeContent.faqTitle}
            cta={<SecondaryButton href="/veelgestelde-vragen">Alle vragen</SecondaryButton>}
          />
          <div className="mt-12">
            <NumberedAccordion items={faqs} />
          </div>
          <div className="mt-10">
            <PrimaryButton href="/offerte-aanvragen">Vraag vrijblijvend een offerte aan</PrimaryButton>
          </div>
        </Section>
      )}

      <ReviewsSection />
      <Quote />

      <CtaSection
        eyebrow="Direct contact"
        title="Contact"
        text={contact ? strip(contact.body) : undefined}
      />

      {faqs.length > 0 && <JsonLd data={faqSchema(faqs)} />}
      {preview && <HeroDimPicker />}
    </>
  );
}
