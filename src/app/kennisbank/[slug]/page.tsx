import Image from "next/image";
import { notFound } from "next/navigation";
import { HeroSmall } from "@/components/heroes";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaSection from "@/components/CtaSection";
import JsonLd from "@/components/JsonLd";
import { ContentBlocks, SideNav } from "@/components/content";
import { PrimaryButton, SecondaryButton, Section } from "@/components/ui";
import { site } from "@/data/site";
import { bericht, berichten, datumNl } from "@/lib/kennisbank";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await berichten()).map((b) => ({ slug: b.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const b = await bericht((await params).slug);
  if (!b) return {};
  return {
    ...pageMetadata({ title: b.seoTitel || b.titel, description: b.samenvatting, path: `/kennisbank/${b.slug}` }),
    ...(b.concept ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function Bericht({ params }: Props) {
  const b = await bericht((await params).slug);
  if (!b) notFound();
  const href = `/kennisbank/${b.slug}`;

  return (
    <>
      <div hidden data-offerte-pagina={b.titel} data-offerte-kenmerk={`Kennisbank: ${b.titel}`} />
      <HeroSmall
        title={b.titel}
        text={b.samenvatting}
        actions={
          <>
            <PrimaryButton href="/offerte-aanvragen">Offerte aanvragen</PrimaryButton>
            <SecondaryButton href={site.phoneHref} variant="dark">Bel {site.phone}</SecondaryButton>
          </>
        }
      />
      <Section className="pt-12">
        <Breadcrumbs items={[{ label: "Kennisbank", href: "/kennisbank" }, { label: b.titel, href }]} />
        <div className="grid grid-cols-[minmax(0,1fr)_320px] gap-14 max-lg:grid-cols-1 max-lg:gap-10">
          <article className="min-w-0">
            <p className="mb-6 text-[14px] text-neutral-500">
              <time dateTime={b.datum}>{datumNl(b.datum)}</time>
              {b.concept && <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-[12px] font-medium text-amber-800">concept, alleen zichtbaar op de testsite</span>}
            </p>
            {b.foto && (
              <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-[18px]">
                <Image src={b.foto} alt={b.fotoAlt || b.titel} fill priority sizes="(max-width: 1023px) 100vw, 800px" className="object-cover" />
              </div>
            )}
            <ContentBlocks blocks={[{ type: "html", html: b.html }]} />
          </article>
          <SideNav current={href} />
        </div>
      </Section>
      <CtaSection />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: b.titel,
          description: b.samenvatting,
          datePublished: b.datum,
          ...(b.foto ? { image: `${site.url}${b.foto}` } : {}),
          mainEntityOfPage: `${site.url}${href}`,
          author: { "@id": `${site.url}/#organization` },
          publisher: { "@id": `${site.url}/#organization` },
          inLanguage: "nl-NL",
        }}
      />
    </>
  );
}
