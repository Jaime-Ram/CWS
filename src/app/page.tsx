import Hero from "@/components/Hero";
import Image from "next/image";
import FilmButton from "@/components/FilmButton";
import HeroVideo from "@/components/HeroVideo";
import GoogleReviews from "@/components/GoogleReviews";
import Certifications from "@/components/Certifications";
import CtaSection from "@/components/CtaSection";
import JsonLd from "@/components/JsonLd";
import { AccordionTabs, NumberedAccordion } from "@/components/Tabs";
import {
  FeaturedCard,
  ImageLeftItem,
  IndustryCard,
  PortfolioCard,
  TestimonialGrid,
} from "@/components/blocks";
import {
  Eyebrow,
  PrimaryButton,
  SecondaryButton,
  Section,
  SectionHead,
} from "@/components/ui";
import { site } from "@/data/site";
import { services, featuredServices } from "@/data/services";
import { branches } from "@/data/branches";
import { articles } from "@/data/articles";
import { faqSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Legionellapreventie & BRL 6010 | Clean Watersystems",
  description:
    "Specialist in legionellapreventie en BRL 6010 risicoanalyses. Inspectie, beheersplannen, desinfectie en watermonsters. Landelijk, sinds 2008.",
  path: "/",
  absolute: true,
  keywords: [
    "legionellapreventie",
    "BRL 6010 risicoanalyse",
    "legionella beheersplan",
    "keerklepcontrole",
    "reiniging en desinfectie drinkwaterinstallatie",
    "legionella watermonsters",
    "adviesbureau waterinstallaties",
  ],
});

const homeFaqs = [
  {
    q: "Welke werkzaamheden voeren jullie uit?",
    a: "Wij houden ons bezig met legionellapreventie en het reinigen, controleren en verbeteren van drinkwaterinstallaties. Onze werkzaamheden bestaan onder andere uit keerklepcontroles, boilerreiniging, waterleidingreiniging, desinfectiewerkzaamheden en technische aanpassingen aan drinkwaterinstallaties.",
  },
  {
    q: "Voor welke bedrijven en instellingen werken jullie?",
    a: "Wij werken voor uiteenlopende opdrachtgevers, waaronder bedrijven, zorginstellingen, vastgoedbeheerders, hotels, winkels, kantoren en andere utiliteitsgebouwen. Onze werkzaamheden worden afgestemd op de technische situatie en de specifieke behoeften van de opdrachtgever.",
  },
  {
    q: "In welke regio zijn jullie werkzaam?",
    a: "Wij voeren werkzaamheden uit door heel Nederland. Afhankelijk van de aard en omvang van de opdracht verzorgen wij zowel eenmalige werkzaamheden als terugkerende controles en onderhoud.",
  },
  {
    q: "Wat kan ik doen bij een legionellaoverschrijding?",
    a: "Wanneer legionellabacteriën worden aangetoond in een watermonster, is het belangrijk om snel en gericht te handelen. De benodigde maatregelen zijn afhankelijk van de aangetroffen concentratie, de installatie en de geldende voorschriften. Wij kunnen de situatie beoordelen, mogelijke oorzaken onderzoeken en passende reinigings- en desinfectiewerkzaamheden uitvoeren.",
  },
  {
    q: "Waarom is het reinigen en desinfecteren van drinkwaterleidingen belangrijk?",
    a: "In drinkwaterleidingen kunnen zich na verloop van tijd biofilm, sediment en andere vervuilingen ophopen. Deze kunnen de waterkwaliteit negatief beïnvloeden en omstandigheden creëren waarin bacteriën zich kunnen ontwikkelen. Een grondige reiniging en passende desinfectie helpen om deze vervuiling te verwijderen en de hygiënische staat van de installatie te verbeteren.",
  },
  {
    q: "Wat is een keerklepcontrole en waarom is deze belangrijk?",
    a: "Een keerklepcontrole is een controle van terugstroombeveiligingen die voorkomen dat verontreinigd water terugstroomt naar het drinkwaterleidingnet. Tijdens de controle beoordelen wij de werking, technische staat en geschiktheid van de aanwezige beveiligingen. Na afloop ontvangt u een rapportage met de bevindingen.",
  },
  {
    q: "Wanneer moet een boiler worden gereinigd?",
    a: "Wanneer spuien onvoldoende resultaat oplevert, kan een grondige inwendige boilerreiniging noodzakelijk zijn. Hierbij worden kalkaanslag, sediment en biofilm verwijderd. Indien nodig wordt het boilerreservoir aanvullend gedesinfecteerd.",
  },
  {
    q: "Kunnen jullie ook technische gebreken aan drinkwaterinstallaties herstellen?",
    a: "Ja. Naast controles en reinigingswerkzaamheden kunnen wij ook technische gebreken beoordelen en waar mogelijk herstellen. Denk bijvoorbeeld aan het verwijderen van dode leidingdelen, het aanpassen van onjuiste aansluitingen en het verbeteren van bestaande leidingconfiguraties.",
  },
  {
    q: "Hoe weet ik of mijn drinkwaterinstallatie aan de geldende voorschriften voldoet?",
    a: "Dit kan worden beoordeeld aan de hand van onder andere de aanleg, het leidingverloop, de toegepaste terugstroombeveiligingen, de temperatuurbeheersing en de technische staat van de installatie. Wij kunnen de situatie onderzoeken, eventuele tekortkomingen signaleren en adviseren over passende verbetermaatregelen.",
  },
  {
    q: "Kan ik jullie inschakelen voor een eenmalige opdracht?",
    a: "Ja. U kunt ons inschakelen voor zowel eenmalige werkzaamheden als terugkerende controles en onderhoud. Ook bij acute problemen, zoals een legionellaoverschrijding of ernstige vervuiling van een drinkwaterinstallatie, kunt u contact met ons opnemen.",
  },
  {
    q: "Ontvang ik na de werkzaamheden een rapportage?",
    a: "Ja. Afhankelijk van de uitgevoerde werkzaamheden ontvangt u een rapportage met de uitgevoerde werkzaamheden, relevante bevindingen, eventuele foto's en geconstateerde aandachtspunten. Zo beschikt u over een overzicht voor uw technische administratie.",
  },
  {
    q: "Hoe kan ik een offerte aanvragen?",
    a: "U kunt vrijblijvend een offerte aanvragen via ons offerteformulier. Omschrijf kort de situatie en de gewenste werkzaamheden. Indien beschikbaar kunt u aanvullende informatie of foto's meesturen. Op basis daarvan nemen wij contact met u op om de mogelijkheden te bespreken.",
  },
];

const approach = [
  {
    number: "01",
    title: "Inventarisatie",
    text: "We brengen uw installatie en uw verplichtingen in kaart en bepalen samen wat er werkelijk nodig is.",
    image: "/images/fotos/inspectie-clipboard.jpg",
    imageAlt: "Inventarisatie van een drinkwaterinstallatie",
  },
  {
    number: "02",
    title: "Analyse op locatie",
    text: "Een BRL 6010 adviseur loopt de installatie na, meet temperaturen en legt elk tappunt vast.",
    image: "/images/fotos/keerklep-detail.jpg",
    imageAlt: "Meetopstelling tijdens een analyse op locatie",
  },
  {
    number: "03",
    title: "Rapport en beheersplan",
    text: "U krijgt de risico's met een prioritering en per punt een concrete maatregel, plus een werkbaar spoelschema.",
    image: "/images/fotos/bedieningspaneel.jpg",
    imageAlt: "Registratie van meetwaarden op locatie",
  },
  {
    number: "04",
    title: "Uitvoering en nazorg",
    text: "Desgewenst voeren wij de maatregelen uit, bemonsteren wij periodiek en actualiseren wij de analyse.",
    image: "/images/fotos/watermonster-lab.jpg",
    imageAlt: "Analyse van watermonsters in het laboratorium",
  },
];

const guarantees = [
  {
    stat: "100%",
    statLabel: "Resultaatgarantie",
    text: "Voldoet uw leidingsysteem aan de eisen uit de BRL 6010, dan geven wij garantie op de desinfectie. Blijkt uit de controlemonsters dat het resultaat niet is behaald, dan komen wij terug.",
    author: "Garantie op desinfectie",
    role: "Bij een systeem conform BRL 6010",
  },
  {
    stat: "24u",
    statLabel: "Responstijd",
    text: "Bij een aangetoonde overschrijding voeren wij indien nodig binnen 24 uur een desinfectie uit, ook in het weekend.",
    author: "Snelle inzet",
    role: "Landelijk, buiten kantooruren",
  },
  {
    stat: "1-1000",
    statLabel: "Tappunten",
    text: "Of het nu om één douche gaat of om een compleet ziekenhuis: snel, vakkundig en volledig geregistreerd.",
    author: "Elke schaal",
    role: "Van B&B tot productielocatie",
  },
  {
    stat: "100%",
    statLabel: "Tevredenheid",
    text: "Is iets niet gegaan zoals afgesproken, dan lossen wij dat op zonder discussie over de factuur.",
    author: "Tevredenheidsgarantie",
    role: "Op elke opdracht",
  },
];

const dateFormat = new Intl.DateTimeFormat("nl-NL", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export default function HomePage() {
  const [featuredArticle, ...restArticles] = articles;

  return (
    <>
      <Hero
        eyebrow={`Adviesbureau waterinstallaties sinds ${site.founded}`}
        title="Legionellapreventie en BRL 6010 risicoanalyse in heel Nederland"
        text="Wij helpen bedrijven en instellingen aan een veilige drinkwaterinstallatie en een aantoonbaar legionellabeheer dat de inspectie doorstaat."
        actions={
          <>
            <PrimaryButton href="/contact">Vrijblijvend advies</PrimaryButton>
            <GoogleReviews />
          </>
        }
        footnote={<Certifications scale={1.1} />}
        background={
          <HeroVideo
            videoId="iE9gWUet-lM"
            poster="/images/fotos/video-bedrijfsimpressie.jpg"
            posterAlt="Clean Watersystems aan het werk aan een drinkwaterinstallatie"
          />
        }
      />

      {/* Filmknop onder de hero (wens klant) */}
      <div className="container-default pt-8 max-md:pt-6">
        <FilmButton videoId="iE9gWUet-lM" label="Bekijk onze bedrijfsfilm" variant="licht" />
      </div>

      {/* Tekst van de klant met de twee foto's (dec 2026) */}
      <Section>
        <div className="grid grid-cols-[1fr_1.15fr] items-start gap-14 max-lg:grid-cols-1 max-lg:gap-10">
          <div className="grid grid-cols-2 gap-4 lg:sticky lg:top-8">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[18px]">
              <Image
                src="/images/fotos/douche-veilig-drinkwater.jpg"
                alt="Man onder een douche met schoon drinkwater"
                fill
                sizes="(max-width: 1023px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative mt-12 aspect-[4/5] overflow-hidden rounded-[18px] max-sm:mt-6">
              <Image
                src="/images/fotos/handen-wassen-kraanwater.jpg"
                alt="Handen wassen onder de kraan met schoon kraanwater"
                fill
                sizes="(max-width: 1023px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <h2>Veilig drinkwater begint bij een goed functionerende drinkwaterinstallatie</h2>
            <div className="mt-6 grid gap-4 leading-[1.65em]">
              <p>
                Tussen de watermeter en de kraan bevindt zich een complete drinkwaterinstallatie. Een installatie
                die veilig moet functioneren en volgens de geldende voorschriften moet worden aangelegd,
                onderhouden en beheerd. Achterstallig onderhoud, vervuiling, verkeerde aansluitingen of technische
                gebreken kunnen de waterkwaliteit in gevaar brengen en gezondheidsrisico&apos;s veroorzaken.
              </p>
              <p>
                Clean Water Systems houdt zich sinds 2008 bezig met legionellapreventie en het reinigen, controleren
                en verbeteren van drinkwaterinstallaties. Dankzij onze ruime praktijkervaring herkennen wij
                mogelijke risico&apos;s en weten wij hoe deze technisch kunnen worden onderzocht en aangepakt.
              </p>
              <p>
                Wij kijken verder dan alleen de controle. We beoordelen de technische situatie, signaleren mogelijke
                tekortkomingen en adviseren over passende maatregelen. Waar nodig voeren wij de werkzaamheden zelf
                uit.
              </p>
            </div>
            <h3 className="mt-10 text-[24px]">Complete ondersteuning op het gebied van waterveiligheid</h3>
            <div className="mt-4 grid gap-4 leading-[1.65em]">
              <p>
                Van het controleren van terugstroombeveiligingen en het reinigen en desinfecteren van waterleidingen
                tot het opsporen van risicovolle situaties en het aanpassen van drinkwaterinstallaties.
              </p>
              <p>
                Wij ondersteunen bedrijven, instellingen en vastgoedeigenaren bij uiteenlopende vraagstukken rondom
                de veiligheid en kwaliteit van drinkwater.
              </p>
              <p>
                Of het nu gaat om een periodieke controle, een bestaande legionellaoverschrijding, vervuiling in de
                leidingen of het oplossen van technische gebreken: wij denken met u mee en stemmen onze
                werkzaamheden af op de situatie.
              </p>
              <p className="font-semibold text-neutral-800">
                Eén aanspreekpunt voor praktische oplossingen en een veilige drinkwaterinstallatie.
              </p>
            </div>
            <div className="mt-8">
              <PrimaryButton href="/contact">Vraag vrijblijvend een offerte aan</PrimaryButton>
            </div>
          </div>
        </div>
      </Section>

      {/* Diensten, in de opzet van de portfolio-sectie */}
      <Section className="pt-0">
        <SectionHead
          center
          eyebrow="Onze diensten"
          title="Complete ondersteuning op het gebied van waterveiligheid"
          text="Van de verplichte risicoanalyse tot de uitvoering van de beheersmaatregelen. U kunt bij ons terecht voor het hele traject of voor precies dat ene onderdeel."
          cta={
            <>
              <PrimaryButton href="/contact">Offerte aanvragen</PrimaryButton>
              <SecondaryButton href="/diensten">Alle diensten</SecondaryButton>
            </>
          }
        />
        <div className="mt-12 grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {featuredServices.slice(0, 3).map((s) => (
            <PortfolioCard
              key={s.slug}
              href={`/diensten/${s.slug}`}
              title={s.name}
              text={s.summary}
              badge={s.eyebrow}
              image={s.image}
              imageAlt={s.imageAlt}
            />
          ))}
        </div>
      </Section>

      {/* Aanpak */}
      <Section className="pt-0">
        <SectionHead
          center
          eyebrow="Onze aanpak"
          title="Van eerste inventarisatie tot aantoonbaar beheer"
        />
        <div className="mt-12">
          <AccordionTabs items={approach} />
        </div>
      </Section>

      {/* Branches, in de opzet van de industries-sectie */}
      <Section className="pt-0">
        <div className="grid grid-cols-[1fr_1.6fr] gap-16 max-lg:grid-cols-1 max-lg:gap-10">
          <div>
            <SectionHead
              eyebrow="Voor wie werken wij"
              title="Elke branche heeft een eigen risicoprofiel"
              text="Wij vertalen de regels naar maatregelen die passen bij uw gebouw en uw gebruikspatroon."
            />
            <div className="mt-8">
              <SecondaryButton href="/branches">Alle branches</SecondaryButton>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1">
            {branches.slice(0, 4).map((b) => (
              <IndustryCard
                key={b.slug}
                href={`/branches/${b.slug}`}
                title={b.shortName}
                text={b.name}
                badge={b.priority ? "Prioritair" : "Zorgplicht"}
              />
            ))}
          </div>
        </div>
      </Section>

      <CtaSection />

      {/* Garanties, in de testimonial-opzet */}
      <Section className="pt-0">
        <div className="rounded-[24px] bg-neutral-200/60 p-10 max-lg:p-6 max-md:rounded-[18px] max-sm:p-4">
          <div className="flex flex-wrap items-start justify-between gap-8">
            <div>
              <Eyebrow>Onze garanties</Eyebrow>
              <h2>Waar u ons aan mag houden</h2>
            </div>
            <p className="max-w-[380px] leading-[1.6em]">
              Geen kleine lettertjes. Dit leggen wij vast in elke opdracht, ongeacht de
              omvang van uw installatie.
            </p>
          </div>
          <div className="mt-10">
            <TestimonialGrid items={guarantees} />
          </div>
        </div>
      </Section>

      {/* Kenniscentrum */}
      <Section className="pt-0">
        <SectionHead
          center
          eyebrow="Kenniscentrum"
          title="Praktische kennis uit Nederlandse installaties"
        />
        <div className="mt-12 grid grid-cols-[1.2fr_1fr] gap-8 max-lg:grid-cols-1">
          <FeaturedCard
            href={`/kenniscentrum/${featuredArticle.slug}`}
            title={featuredArticle.title}
            badge={featuredArticle.category}
            meta={dateFormat.format(new Date(featuredArticle.date))}
            image={featuredArticle.image}
            imageAlt={featuredArticle.imageAlt}
          />
          <div className="grid content-start gap-7">
            {restArticles.map((a) => (
              <ImageLeftItem
                key={a.slug}
                href={`/kenniscentrum/${a.slug}`}
                title={a.title}
                badge={a.category}
                meta={a.readingTime}
                image={a.image}
                imageAlt={a.imageAlt}
              />
            ))}
          </div>
        </div>
      </Section>

      {/* Veelgestelde vragen */}
      <Section className="pt-0">
        <SectionHead
          title="Veelgestelde vragen over drinkwaterinstallaties en legionellapreventie"
          cta={<SecondaryButton href="/veelgestelde-vragen">Alle vragen</SecondaryButton>}
        />
        <div className="mt-12">
          <NumberedAccordion items={homeFaqs} />
        </div>
        <div className="mt-10">
          <PrimaryButton href="/contact">Vraag vrijblijvend een offerte aan</PrimaryButton>
        </div>
      </Section>

      <JsonLd data={faqSchema(homeFaqs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Diensten van Clean Watersystems",
          itemListElement: services.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: s.name,
            url: `${site.url}/diensten/${s.slug}`,
          })),
        }}
      />
    </>
  );
}
