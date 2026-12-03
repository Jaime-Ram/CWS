import Image from "next/image";
import Link from "next/link";
import { HeroSmall } from "@/components/heroes";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaSection from "@/components/CtaSection";
import { PrimaryButton, Section } from "@/components/ui";
import { berichten, datumNl } from "@/lib/kennisbank";
import { pageMetadata } from "@/lib/seo";

const titel = "Kennisbank";
const tekst = "Nieuws, tips en achtergrond over legionellapreventie en veilig drinkwater.";

export const metadata = pageMetadata({ title: titel, description: tekst, path: "/kennisbank" });

export default async function Kennisbank() {
  const lijst = await berichten();
  return (
    <>
      <HeroSmall title={titel} text={tekst} actions={<PrimaryButton href="/offerte-aanvragen">Offerte aanvragen</PrimaryButton>} />
      <Section className="pt-12">
        <Breadcrumbs items={[{ label: titel, href: "/kennisbank" }]} />
        {lijst.length === 0 ? (
          <p>Binnenkort vindt u hier onze eerste artikelen.</p>
        ) : (
          <div className="grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
            {lijst.map((b) => (
              <Link key={b.slug} href={`/kennisbank/${b.slug}`} className="card group block p-3">
                {b.foto && (
                  <div className="relative aspect-[3/2] overflow-hidden rounded-[14px]">
                    <Image
                      src={b.foto}
                      alt={b.fotoAlt || b.titel}
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <div className="p-2 pt-5">
                  <p className="text-[14px] text-neutral-500">
                    {datumNl(b.datum)}
                    {b.concept && <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-[12px] font-medium text-amber-800">concept</span>}
                  </p>
                  <h2 className="mt-2 text-[20px]">{b.titel}</h2>
                  <p className="mt-2 text-[15px] leading-[1.6em]">{b.samenvatting}</p>
                  <span className="mt-4 inline-block text-[15px] font-semibold text-primary">Lees meer →</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Section>
      <CtaSection />
    </>
  );
}
