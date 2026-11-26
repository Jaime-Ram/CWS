import keerklep from "./keerklepcontrole.json";
import risico from "./legionella-risicoanalyse-beheersplan.json";
import sediment from "./sediment-verwijderen-uit-boilers.json";

/**
 * Nieuwe teksten van de klant (Teksten website.zip, nov 2026). De tekst zelf komt
 * letterlijk uit hun document (scripts/docx-naar-pagina.py). Wat wij daarop
 * aanpassen volgt uit het SEO-advies in datzelfde document en staat per pagina
 * bij `bewerkingen`, met de reden erbij, zodat het herleidbaar blijft.
 */

type Bron = {
  slug: string;
  h1: string;
  html: string;
  faqTitle: string | null;
  faq: { q: string; a: string }[];
};

type Bewerking = { find: string; replace: string; why: string };

export type NieuwePagina = {
  bron: Bron;
  /** Adres van de pagina op de oude site; verwijst voortaan door. */
  oudeSlug: string;
  navName: string;
  seo: { title: string; description: string };
  image?: string;
  bewerkingen?: Bewerking[];
  /** Interne links uit het SEO-advies, met beschrijvende linkteksten. */
  gerelateerd?: { label: string; href: string }[];
};

export const nieuwePaginas: NieuwePagina[] = [
  {
    bron: sediment,
    oudeSlug: "sediment-verwijderen-uit-boilers",
    navName: "Sediment verwijderen uit boilers",
    seo: {
      title: "Sediment verwijderen uit boilers | Boiler reinigen",
      description:
        "Sediment verwijderen uit boilers voorkomt ophoping van kalk, slib en corrosieproducten. Lees meer over professioneel boileronderhoud en legionellapreventie.",
    },
    image: "/images/nieuw/sediment-verwijderen-uit-boiler.jpg",
    bewerkingen: [
      {
        find: "<h2>Wat wij doen</h2>",
        replace: "<h2>Wat wij doen bij boileronderhoud</h2>",
        why: "Kop uit het SEO-advies.",
      },
      {
        find: "<h2>Wat u van ons krijgt</h2>",
        replace: "<h2>Wat u krijgt bij periodiek boileronderhoud</h2>",
        why: "Kop uit het SEO-advies.",
      },
      {
        find: "</li></ul>\n<p>De mogelijkheid om de werkzaamheden te combineren met een keerklepcontrole tijdens één bezoek</p>",
        replace: "</li><li>De mogelijkheid om de werkzaamheden te combineren met een keerklepcontrole tijdens één bezoek.</li></ul>",
        why: "Laatste opsommingspunt stond los van de lijst in het document.",
      },
    ],
    gerelateerd: [
      { label: "Legionellapreventie", href: "/legionellapreventie" },
      { label: "Boilerreiniging", href: "/boiler-reiniging" },
      { label: "Waterleidingreiniging", href: "/reiniging-en-desinfectie-van-een-drinkwaterleidingsysteem" },
      { label: "Keerklepcontrole", href: "/keerklepcontrole" },
    ],
  },
  {
    bron: keerklep,
    oudeSlug: "keerklepcontrole",
    navName: "Keerklepcontrole",
    seo: {
      title: "Keerklepcontrole en terugstroombeveiliging | Clean Water Systems",
      description:
        "Keerklepcontrole laten uitvoeren? Clean Water Systems controleert EA- en BA-beveiligingen door heel Nederland. Inclusief rapportage, foto's en advies bij afkeur.",
    },
    image: "/images/nieuw/keerklepcontrole-brandslanghaspel.jpg",
    bewerkingen: [
      {
        find: "<h2>Waarom is een periodieke keerklepcontrole belangrijk?</h2>",
        replace:
          "<p>Wij verzorgen keerklepcontroles bij bedrijven, zorginstellingen, vastgoedbeheerders en utiliteitsgebouwen door heel Nederland.</p>\n<h2>Waarom is een periodieke keerklepcontrole belangrijk?</h2>",
        why: "Zin over landelijke dekking bovenaan de pagina, uit het SEO-advies.",
      },
      {
        find: "<h2>Wat controleren wij?</h2>",
        replace:
          '<p><img src="/images/nieuw/keerklepcontrole-brandslanghaspel.jpg" alt="Keerklepcontrole bij een brandslanghaspel"></p>\n<h2>Welke keerkleppen en terugstroombeveiligingen controleren wij?</h2>',
        why: "Kop uit het SEO-advies; foto van de klant met beschrijvende bestandsnaam.",
      },
      {
        find: "<h2>Iedere keerklep zorgvuldig gecontroleerd</h2>",
        replace: "<h2>Hoe wordt een keerklep gecontroleerd?</h2>",
        why: "Kop uit het SEO-advies.",
      },
      {
        find: "<h2>Afgekeurde keerklep? Wij zorgen voor een snelle oplossing</h2>",
        replace:
          '<p><img src="/images/nieuw/terugstroombeveiliging-drinkwaterinstallatie.jpg" alt="Controle van een terugstroombeveiliging in een drinkwaterinstallatie"></p>\n<h2>Afgekeurde keerklep? Wij verzorgen herstel en vervanging</h2>',
        why: "Kop uit het SEO-advies; tweede foto van de klant.",
      },
    ],
    gerelateerd: [
      { label: "Boiler reinigen en desinfecteren", href: "/boiler-reiniging" },
      { label: "Drinkwaterinstallatie reinigen en desinfecteren", href: "/reiniging-en-desinfectie-van-een-drinkwaterleidingsysteem" },
      { label: "Legionellapreventie", href: "/legionellapreventie" },
      { label: "Watermonstername", href: "/legionella-watermonsters" },
    ],
  },
  {
    bron: risico,
    oudeSlug: "risico-inventarisatie-en-beheersplan",
    navName: "Risico inventarisatie en beheersplan",
    seo: {
      title: "Legionella risicoanalyse en beheersplan | BRL 6010",
      description:
        "Een legionella risicoanalyse en beheersplan voor uw drinkwaterinstallatie. Inzicht in risico's, concrete maatregelen en deskundige begeleiding volgens BRL 6010.",
    },
    image: "/images/nieuw/legionella-risicoanalyse-drinkwaterinstallatie.jpeg",
    bewerkingen: [
      {
        find: "<h2>Wat wij tijdens de analyse beoordelen</h2>",
        replace: "<h2>Wat wordt gecontroleerd tijdens een risicoanalyse?</h2>",
        why: "Kop uit het SEO-advies.",
      },
      {
        find: "<h2>Voor wie is een risicoanalyse verplicht?</h2>",
        replace: "<h2>Wanneer is een legionella risicoanalyse verplicht?</h2>",
        why: "Kop uit het SEO-advies.",
      },
      {
        find: "<h2>Zo werkt het bij ons</h2>",
        replace: "<h2>Hoe wordt een legionella beheersplan opgesteld?</h2>",
        why: "Kop uit het SEO-advies.",
      },
      {
        find: '<p><a class="cws-cta" href="/offerte-aanvragen">Vraag een vrijblijvende offerte aan</a></p>\n<p><img',
        replace:
          '<p>Een professionele legionella risicoanalyse geeft inzicht in de risico\'s binnen uw collectieve drinkwaterinstallatie. Door de installatie systematisch te onderzoeken, kunnen omstandigheden die legionellagroei bevorderen tijdig worden vastgesteld. Op basis van de bevindingen wordt een praktisch legionella beheersplan opgesteld, met concrete maatregelen om de drinkwaterveiligheid te verbeteren en te waarborgen.</p>\n<p><a class="cws-cta" href="/offerte-aanvragen">Vraag een vrijblijvende offerte aan</a></p>\n<p><img',
        why: "Aanvullende alinea na de introductie, uit het SEO-advies.",
      },
    ],
    gerelateerd: [
      { label: "Legionellapreventie", href: "/legionellapreventie" },
      { label: "Legionella watermonsters", href: "/legionella-watermonsters" },
      { label: "Waterleiding reinigen en desinfecteren", href: "/reiniging-en-desinfectie-van-een-drinkwaterleidingsysteem" },
      { label: "Boiler reinigen", href: "/boiler-reiniging" },
      { label: "Keerklepcontrole en terugstroombeveiliging", href: "/keerklepcontrole" },
    ],
  },
];

/** Oude adressen die naar een nieuw adres zijn verhuisd (voor redirects en links). */
export const verhuisd: Record<string, string> = Object.fromEntries(
  nieuwePaginas.filter((p) => p.oudeSlug !== p.bron.slug).map((p) => [`/${p.oudeSlug}`, `/${p.bron.slug}`]),
);

/** Zet links naar verhuisde pagina's om naar het nieuwe adres. */
export function nieuwAdres(href: string) {
  return verhuisd[href] ?? href;
}

export function herschrijfLinks(html: string) {
  return html.replace(/href="(\/[^"#?]*)/g, (m, path: string) => `href="${nieuwAdres(path)}`);
}

export function pasToe(p: NieuwePagina) {
  let html = p.bron.html;
  for (const b of p.bewerkingen ?? []) {
    if (!html.includes(b.find)) throw new Error(`Bewerking niet gevonden op ${p.bron.slug}: ${b.find.slice(0, 60)}`);
    html = html.replace(b.find, b.replace);
  }
  return html;
}
