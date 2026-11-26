import keerklep from "./keerklepcontrole.json";
import risico from "./legionella-risicoanalyse-beheersplan.json";
import sediment from "./sediment-verwijderen-uit-boilers.json";
import boiler from "./boilerreiniging.json";
import douchekoppen from "./anti-legionella-douchekoppen-filters.json";
import watermonsters from "./legionella-watermonsters.json";
import watermonstersOverig from "./watermonsters-koeltorens-overige-installaties.json";
import reiniging from "./chemische-reiniging-desinfectie-drinkwaterinstallatie.json";
import stinkend from "./kraanwater-ruikt-naar-rotte-eieren.json";
import aanpassen from "./drinkwaterinstallatie-aanpassen.json";
import beheer from "./legionellabeheersplan-uitvoeren.json";
import spoed from "./legionella-overschrijding.json";
import thermisch from "./thermische-desinfectie-drinkwaterleidingen.json";
import preventie from "./legionellapreventie.json";
import koeltoren from "./koeltoren-reinigen-desinfecteren.json";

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
  faqOutro?: string;
};

/** Zoek-en-vervang op de tekst; `alle` vervangt elke keer dat de tekst voorkomt. */
type Bewerking = { find: string; replace: string; why: string; alle?: boolean };

export type NieuwePagina = {
  bron: Bron;
  /** Adres van de pagina op de oude site; verwijst voortaan door. Leeg bij een nieuwe pagina. */
  oudeSlug?: string;
  navName: string;
  /** Alleen als het SEO-advies een andere H1 voorstelt dan het document. */
  h1?: string;
  faqTitle?: string;
  seo: { title: string; description: string };
  image?: string;
  bewerkingen?: Bewerking[];
  /** Interne links uit het SEO-advies, met beschrijvende linkteksten. */
  gerelateerd?: { label: string; href: string }[];
};

export const nieuwePaginas: NieuwePagina[] = [
  {
    bron: koeltoren,
    oudeSlug: "koeltoren-reinigen-en-desinfecteren",
    navName: "Koeltoren reinigen en desinfecteren",
    seo: {
      title: "Koeltoren reinigen en desinfecteren tegen legionella",
      description:
        "Koeltoren reinigen en desinfecteren? Voorkom legionellagroei met grondige reiniging, biofilmverwijdering en periodieke legionellacontrole.",
    },
    image: "/images/nieuw/koeltoren-reinigen-desinfecteren.jpg",
    gerelateerd: [
      { label: "Legionellapreventie", href: "/legionellapreventie" },
      { label: "Reinigen en desinfecteren van drinkwaterinstallaties", href: "/reiniging-en-desinfectie-van-een-drinkwaterleidingsysteem" },
      { label: "Legionellaonderzoek en watermonstername", href: "/legionella-watermonsters" },
      { label: "Watermonsters voor koeltorens", href: "/watermonsters-koeltorens-overige-installaties" },
    ],
  },
  {
    bron: preventie,
    oudeSlug: "legionellapreventie",
    navName: "Legionellapreventie",
    seo: {
      title: "Legionellapreventie en legionellabeheer | Clean Water Systems",
      description:
        "Legionellapreventie voor bedrijven en instellingen. Van controles en spoelwerkzaamheden tot reiniging, desinfectie en verbetering van drinkwaterinstallaties.",
    },
    bewerkingen: [
      {
        find: "<p>Meer informatie over de waterwerkbladen?  klik op onderstaande link    https://www.infodwi.nl/waterwerkbladen/</p>",
        replace: "<p>Meer informatie over de waterwerkbladen? Klik op onderstaande link:<br><a href=\"https://www.infodwi.nl/waterwerkbladen/\" target=\"_blank\" rel=\"noopener noreferrer\">www.infodwi.nl/waterwerkbladen</a></p>",
        why: "Het webadres van de waterwerkbladen als klikbare link.",
      },
    ],
    gerelateerd: [
      { label: "Chemische reiniging en desinfectie", href: "/reiniging-en-desinfectie-van-een-drinkwaterleidingsysteem" },
      { label: "Keerklepcontrole", href: "/keerklepcontrole" },
      { label: "Dode leidingdelen verwijderen", href: "/aanpassen-drinkwaterinstallatie" },
      { label: "Boilerreiniging", href: "/boiler-reiniging" },
      { label: "Watermonstername", href: "/legionella-watermonsters" },
      { label: "Spoedhulp bij een legionella-overschrijding", href: "/legionella-overschrijding" },
    ],
  },
  {
    bron: thermisch,
    oudeSlug: "thermisch-desinfecteren-van-een-drinkwaterleidingsysteem",
    navName: "Thermisch desinfecteren",
    seo: {
      title: "Thermische desinfectie drinkwaterleidingen | Legionella bestrijden",
      description:
        "Legionella bestrijden met thermische desinfectie? Lees hoe drinkwaterleidingen met hoge temperaturen worden behandeld en wanneer deze methode geschikt is.",
    },
    image: "/images/nieuw/thermische-desinfectie-drinkwaterleidingen.jpg",
    bewerkingen: [
      {
        find: "Wilt u weten of thermische desinfectie geschikt is voor uw drinkwaterinstallatie? Neem contact met ons op voor advies of een vrijblijvende offerte.</strong></p>",
        replace: "Wilt u weten of thermische desinfectie geschikt is voor uw drinkwaterinstallatie? Neem contact met ons op voor advies of een vrijblijvende offerte.</strong></p>\n<p><a class=\"cws-cta\" href=\"/offerte-aanvragen\">Vraag vrijblijvend een offerte aan</a></p>",
        why: "Offerteknop onder de afsluiting, zoals op de andere dienstpagina's.",
      },
    ],
    gerelateerd: [
      { label: "Chemische desinfectie van drinkwaterleidingen", href: "/reiniging-en-desinfectie-van-een-drinkwaterleidingsysteem" },
      { label: "Legionella bestrijden", href: "/legionella-overschrijding" },
      { label: "Waterleiding reinigen en desinfecteren", href: "/reiniging-en-desinfectie-van-een-drinkwaterleidingsysteem" },
      { label: "Legionella risicoanalyse en beheersplan", href: "/legionella-risicoanalyse-beheersplan" },
    ],
  },
  {
    bron: spoed,
    navName: "Spoedhulp bij uitbraak",
    seo: {
      title: "Legionella-overschrijding? Snel hulp en desinfectie",
      description:
        "Legionella-overschrijding in uw drinkwaterinstallatie? Wij helpen bij brononderzoek, monstername, reiniging en desinfectie. Indien mogelijk binnen 24 uur.",
    },
    image: "/images/nieuw/legionella-watermonster-laboratoriumonderzoek.jpg",
    bewerkingen: [
      {
        find: "<h2>Legionella-overschrijding? Neem direct contact op</h2>",
        replace: "<p><strong>Legionella-overschrijding? Neem direct contact op</strong></p>",
        why: "Afsluitende contactoproep, geen tussenkop.",
      },
    ],
    gerelateerd: [
      { label: "Legionellapreventie", href: "/legionellapreventie" },
      { label: "Legionella desinfectie", href: "/reiniging-en-desinfectie-van-een-drinkwaterleidingsysteem" },
      { label: "Thermische desinfectie", href: "/thermisch-desinfecteren-van-een-drinkwaterleidingsysteem" },
      { label: "Legionella watermonsters", href: "/legionella-watermonsters" },
      { label: "Anti-legionella douchekoppen", href: "/legionella-douchekoppen" },
    ],
  },
  {
    bron: beheer,
    oudeSlug: "uitvoering-beheersmaatregelen",
    navName: "Uitvoering beheersmaatregelen",
    h1: "Uitvoering legionellabeheersplan",
    seo: {
      title: "Legionellabeheersplan uitvoeren | Legionellabeheer uitbesteden",
      description:
        "Laat uw legionellabeheersplan uitvoeren. Wij verzorgen periodiek spoelen, temperatuurmetingen, controles en registratie door heel Nederland.",
    },
    image: "/images/nieuw/legionella-temperatuurcontrole-tappunt.jpg",
    bewerkingen: [
      {
        find: "<h2>Welke beheersmaatregelen voeren wij uit?</h2>",
        replace: "<h2>Welke legionellabeheersmaatregelen voeren wij uit?</h2>",
        why: "Kop uit het SEO-advies.",
      },
      {
        find: "etingen, controles, analyserapporten en eventuele corrigerende maatregelen.</p>\n<h2>Waarom legionellabeheer uitbesteden?</h2>",
        replace: "etingen, controles, analyserapporten en eventuele corrigerende maatregelen.</p>\n<h3>Waarom legionellabeheer uitbesteden?</h3>",
        why: "Vraag binnen het blok veelgestelde vragen, geen hoofdkop.",
      },
      {
        find: "<h2>Legionellabeheersmaatregelen laten uitvoeren?</h2>",
        replace: "<p><strong>Legionellabeheersmaatregelen laten uitvoeren?</strong></p>",
        why: "Afsluitende vraag, geen tussenkop.",
      },
    ],
    gerelateerd: [
      { label: "Legionella risicoanalyse en beheersplan volgens BRL 6010", href: "/legionella-risicoanalyse-beheersplan" },
      { label: "Legionellapreventie en beheersmaatregelen", href: "/legionellapreventie" },
      { label: "Thermische desinfectie van drinkwaterleidingen", href: "/thermisch-desinfecteren-van-een-drinkwaterleidingsysteem" },
      { label: "Keerklepcontrole en terugstroombeveiliging", href: "/keerklepcontrole" },
      { label: "Waterleiding reinigen en desinfecteren", href: "/reiniging-en-desinfectie-van-een-drinkwaterleidingsysteem" },
    ],
  },
  {
    bron: aanpassen,
    oudeSlug: "aanpassen-drinkwaterinstallatie",
    navName: "Aanpassen drinkwaterinstallatie",
    seo: {
      title: "Drinkwaterinstallatie aanpassen en herstellen | CWS",
      description:
        "Gebreken aan uw drinkwaterinstallatie? Wij verwijderen dode leidingdelen, plaatsen keerkleppen en herstellen technische gebreken. Vraag vrijblijvend een offerte aan.",
    },
    image: "/images/nieuw/drinkwaterinstallatie-aanpassen.jpg",
    bewerkingen: [
      {
        find: "Tijdens een risicoanalyse, brononderzoek of keerklepcontrole kunnen",
        replace: "Tijdens een <a href=\"/legionella-risicoanalyse-beheersplan\">risicoanalyse</a>, brononderzoek of <a href=\"/keerklepcontrole\">keerklepcontrole</a> kunnen",
        why: "Interne links in de introductie, uit het SEO-advies.",
      },
      {
        find: "Sinds 2008 houden wij ons bezig met legionellapreventie en",
        replace: "Sinds 2008 houden wij ons bezig met <a href=\"/legionellapreventie\">legionellapreventie</a> en",
        why: "Interne link naar legionellapreventie, uit het SEO-advies.",
      },
      {
        find: "kan de doorstroming binnen de drinkwaterinstallatie worden verbeterd.</p>",
        replace: "kan de doorstroming binnen de drinkwaterinstallatie worden verbeterd.</p>\n<p class=\"cws-fotos\"><img src=\"/images/nieuw/dode-leidingdelen-verwijderen.jpg\" alt=\"Dode leiding in een drinkwaterinstallatie, voor het verwijderen\"><img src=\"/images/nieuw/dode-leiding-verwijderd-afgedopt.jpg\" alt=\"Leidingwerk na het verwijderen van een dode leiding\"></p>",
        why: "Foto's van de klant bij dode leidingdelen, met bestandsnamen uit het SEO-advies.",
      },
    ],
    gerelateerd: [
      { label: "Waterleidingen reinigen", href: "/reiniging-en-desinfectie-van-een-drinkwaterleidingsysteem" },
      { label: "Legionella desinfectie", href: "/reiniging-en-desinfectie-van-een-drinkwaterleidingsysteem" },
      { label: "Thermische desinfectie", href: "/thermisch-desinfecteren-van-een-drinkwaterleidingsysteem" },
      { label: "Keerklepcontrole", href: "/keerklepcontrole" },
    ],
  },
  {
    bron: stinkend,
    oudeSlug: "stinkend-drinkwater-uit-uw-waterleidingsysteem-verhelpen",
    navName: "Stinkend drinkwater verhelpen",
    seo: {
      title: "Kraanwater ruikt naar rotte eieren? Oorzaak en oplossing",
      description:
        "Ruikt uw kraan- of douchewater naar rotte eieren? Ontdek de oorzaak van waterstofsulfide en zwavelbacteriën en lees hoe reiniging en desinfectie helpen.",
    },
    image: "/images/nieuw/kraanwater-ruikt-naar-rotte-eieren.jpg",
    bewerkingen: [
      {
        find: "<h2>Klik op de link om onze animatie te bekijken!</h2>\n<p>Reiniging en desinfectie van een drinkwatersysteem</p>",
        replace: "<p><strong>Bekijk onze animatie: reiniging en desinfectie van een drinkwatersysteem.</strong></p>\n<div data-video=\"3jzL90m1dvs\"></div>",
        why: "Eerste verwijzing naar de animatie: de animatie zelf staat hier, dus geen link nodig.",
      },
      {
        find: "<h2>Klik op de link om onze animatie te bekijken!</h2>\n<p>Reiniging en desinfectie van een drinkwatersysteem</p>",
        replace: "<p><strong>Klik op de link om onze animatie te bekijken!</strong><br><a href=\"https://www.youtube.com/watch?v=3jzL90m1dvs\" target=\"_blank\" rel=\"noopener noreferrer\">Reiniging en desinfectie van een drinkwatersysteem</a></p>",
        alle: true,
        why: "Latere verwijzingen: link naar de animatie op YouTube (in het document stond er geen adres bij).",
      },
      {
        find: "<h2>Last van een rotte-eierengeur in uw water?</h2>",
        replace: "<p><strong>Last van een rotte-eierengeur in uw water?</strong></p>",
        why: "Afsluitende vraag, geen tussenkop.",
      },
    ],
    gerelateerd: [
      { label: "Drinkwaterleidingen reinigen en desinfecteren", href: "/reiniging-en-desinfectie-van-een-drinkwaterleidingsysteem" },
      { label: "Boiler reinigen", href: "/boiler-reiniging" },
      { label: "Legionella watermonsters", href: "/legionella-watermonsters" },
    ],
  },
  {
    bron: reiniging,
    oudeSlug: "reiniging-en-desinfectie-van-een-drinkwaterleidingsysteem",
    navName: "Reiniging en desinfectie",
    seo: {
      title: "Chemische reiniging en desinfectie drinkwaterinstallatie | CWS",
      description:
        "Chemische reiniging en desinfectie van drinkwaterinstallaties bij legionella, vervuiling of biofilm. Clean Water Systems helpt u met een effectieve aanpak.",
    },
    image: "/images/nieuw/chemische-reiniging-drinkwaterinstallatie.jpg",
    bewerkingen: [
      {
        find: "<p><strong>Bekijk onze animatie over de reiniging en desinfectie van een drinkwatersysteem.</strong></p>",
        replace: "<p><strong>Bekijk onze animatie over de reiniging en desinfectie van een drinkwatersysteem.</strong></p>\n<div data-video=\"3jzL90m1dvs\"></div>",
        alle: true,
        why: "De animatie van de oude pagina op de plekken waar de tekst ernaar verwijst.",
      },
      {
        find: "<h2>Wanneer is chemische reiniging en desinfectie nodig?</h2>",
        replace: "<p class=\"cws-fotos\"><img src=\"/images/nieuw/chemische-reiniging-drinkwaterinstallatie.jpg\" alt=\"Chemische reiniging van een drinkwaterinstallatie door Clean Water Systems\"><img src=\"/images/nieuw/desinfectie-waterleiding.jpg\" alt=\"Desinfectie van drinkwaterleidingen tegen legionella\"></p>\n<h2>Wanneer is chemische reiniging en desinfectie nodig?</h2>",
        why: "De twee foto's uit de map, met bestandsnamen en alt-teksten uit het SEO-advies.",
      },
    ],
    gerelateerd: [
      { label: "Legionellapreventie", href: "/legionellapreventie" },
      { label: "Thermische desinfectie", href: "/thermisch-desinfecteren-van-een-drinkwaterleidingsysteem" },
      { label: "Boiler reinigen", href: "/boiler-reiniging" },
      { label: "Legionella watermonsters", href: "/legionella-watermonsters" },
    ],
  },
  {
    bron: watermonstersOverig,
    navName: "Watermonsters overig",
    seo: {
      title: "Watermonsters voor koeltorens en waterinstallaties | Clean Water Systems",
      description:
        "Watermonsters van koeltorens, koelwater en proceswater laten onderzoeken? Wij coördineren monstername en analyse door een geaccrediteerd laboratorium.",
    },
    bewerkingen: [
      {
        find: "zorgen voor een passende aanpak.</strong></p>",
        replace:
          'zorgen voor een passende aanpak.</strong></p>\n<p><a class="cws-cta" href="/offerte-aanvragen">Vraag vrijblijvend een offerte aan</a></p>',
        why: "Offerteknop onder de afsluiting, zoals op de andere dienstpagina's.",
      },
    ],
    gerelateerd: [
      { label: "Legionella watermonsters", href: "/legionella-watermonsters" },
      { label: "Koeltoren reinigen en desinfecteren", href: "/koeltoren-reinigen-en-desinfecteren" },
    ],
  },
  {
    bron: watermonsters,
    oudeSlug: "legionella-watermonsters",
    navName: "Watermonsters legionella",
    h1: "Legionella watermonsters laten nemen en onderzoeken",
    seo: {
      title: "Legionella watermonsters | Wateronderzoek en analyse",
      description:
        "Legionella watermonsters laten nemen en onderzoeken? Wij verzorgen de monstername, laboratoriumanalyse en ondersteuning bij normoverschrijdingen.",
    },
    image: "/images/nieuw/legionella-watermonster-laboratoriumonderzoek.jpg",
    bewerkingen: [
      {
        find: "<p>Legionella watermonsters laten onderzoeken</p>",
        replace: "<h2>Legionella watermonsters laten onderzoeken</h2>",
        why: "Tussenkop die in het document als gewone tekst stond; het SEO-advies noemt hem als H2.",
      },
    ],
    gerelateerd: [
      { label: "Legionella risicoanalyse en beheersplan", href: "/legionella-risicoanalyse-beheersplan" },
      { label: "Uitvoering legionellabeheersplan", href: "/uitvoering-beheersmaatregelen" },
      { label: "Thermische desinfectie van drinkwaterleidingen", href: "/thermisch-desinfecteren-van-een-drinkwaterleidingsysteem" },
      { label: "Waterleiding reinigen en desinfecteren", href: "/reiniging-en-desinfectie-van-een-drinkwaterleidingsysteem" },
    ],
  },
  {
    bron: douchekoppen,
    oudeSlug: "legionella-douchekoppen",
    navName: "Anti-legionella douchekoppen",
    faqTitle: "Veelgestelde vragen",
    seo: {
      title: "Anti-legionelladouchekoppen en filters kopen",
      description:
        "Anti-legionellafilters en douchekoppen bij legionellaoverschrijding. Beperk blootstelling aan legionella met tijdelijke bescherming en deskundig advies.",
    },
    image: "/images/nieuw/anti-legionella-douchekop-monteren.jpg",
    bewerkingen: [
      {
        find: "<h2>(let op, verzendkosten Nederland en België € 22,50 ex btw)</h2>",
        replace: '<div data-producten></div>\n<p class="cws-noot">(let op, verzendkosten Nederland en België € 22,50 ex btw)</p>',
        why: "Douchekoppen op de plek en in de volgorde van het document; de verzendkostenregel eronder.",
      },
      {
        find: "<p><a class=\"cws-cta\" href=\"/offerte-aanvragen\">Vraag vrijblijvend een offerte aan</a></p>\n<h2>Waarom een anti-legionelladouchekop of filter?</h2>",
        replace: "<p><a class=\"cws-cta\" href=\"/offerte-aanvragen\">Vraag vrijblijvend een offerte aan</a></p>\n<p><img src=\"/images/nieuw/anti-legionella-douchekop-monteren.jpg\" alt=\"Anti-legionelladouchekop met filter wordt gemonteerd\"></p>\n<h2>Waarom een anti-legionelladouchekop of filter?</h2>",
        why: "Foto van de klant uit de map, met beschrijvende bestandsnaam.",
      },
    ],
  },
  {
    bron: boiler,
    oudeSlug: "boiler-reiniging",
    navName: "Boilers reinigen",
    h1: "Boiler reinigen en ontkalken",
    seo: {
      title: "Boiler reinigen en ontkalken | Professionele boilerreiniging",
      description:
        "Boiler vervuild door kalk, sediment of biofilm? Wij reinigen en ontkalken boilers en verzorgen indien nodig aanvullende desinfectie. Vraag een offerte aan.",
    },
    bewerkingen: [
      {
        find: "<p>Wanneer het spuien van sediment niet meer voldoende is, gaan we een stap verder. Tijdens een boilerreiniging verwijderen we chemisch de inwendige kalkaanslag en biofilm. Vervolgens desinfecteren we het vat, zodat de boiler weer schoon en hygiënisch in gebruik kan worden genomen.</p>",
        replace: "<p>Wanneer spuien van een boiler niet meer voldoende is om sediment en vervuiling te verwijderen, kan een grondige inwendige reiniging noodzakelijk zijn. Tijdens een professionele boilerreiniging verwijderen we kalkaanslag, biofilm en andere hardnekkige afzettingen uit het boilerreservoir. Indien nodig verzorgen we aansluitend een desinfectie, zodat het toestel weer hygiënisch in gebruik kan worden genomen.</p>",
        why: "Sterkere eerste alinea met het zoekwoord, voorstel uit het SEO-advies.",
      },
      {
        find: "<h2>Wanneer is reiniging en/of desinfectie nodig in plaats van spuien?</h2>",
        replace: "<h2>Wanneer is spuien niet meer voldoende?</h2>",
        why: "Kop uit het SEO-advies.",
      },
      {
        find: "<h2>Wat kunt u van ons verwachten?</h2>",
        replace: "<h2>Hoe verloopt een professionele boilerreiniging?</h2>",
        why: "Kop uit het SEO-advies.",
      },
      {
        find: "<h2>Wat krijgt u van ons?</h2>",
        replace: "<h2>Wat krijgt u van ons bij een boilerreiniging?</h2>",
        why: "Kop uit het SEO-advies.",
      },
      {
        find: "</li></ul>\n<p><a class=\"cws-cta\" href=\"/offerte-aanvragen\">Vraag vrijblijvend een offerte aan</a></p>",
        replace: "</li></ul>\n<h2>Boiler laten reinigen of ontkalken?</h2>\n<p>Heeft uw boiler last van kalkaanslag, sediment, biofilm of teruglopende prestaties? Wij beoordelen de situatie en adviseren welke reinigings- of desinfectiemethode geschikt is voor uw installatie.</p>\n<p><a class=\"cws-cta\" href=\"/offerte-aanvragen\">Vraag vrijblijvend een offerte aan</a></p>",
        why: "Afsluiting met het zoekwoord, voorstel uit het SEO-advies.",
      },
    ],
    gerelateerd: [
      { label: "Legionella desinfectie", href: "/reiniging-en-desinfectie-van-een-drinkwaterleidingsysteem" },
      { label: "Thermische desinfectie", href: "/thermisch-desinfecteren-van-een-drinkwaterleidingsysteem" },
      { label: "Legionellapreventie", href: "/legionellapreventie" },
      { label: "Sediment verwijderen uit boilers", href: "/sediment-verwijderen-uit-boilers" },
    ],
  },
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
  nieuwePaginas
    .filter((p) => p.oudeSlug && p.oudeSlug !== p.bron.slug)
    .map((p) => [`/${p.oudeSlug}`, `/${p.bron.slug}`]),
);

/** Zet links naar verhuisde pagina's (en de pagina's eronder) om naar het nieuwe adres. */
export function nieuwAdres(href: string) {
  for (const [oud, nieuw] of Object.entries(verhuisd)) {
    if (href === oud) return nieuw;
    if (href.startsWith(`${oud}/`)) return nieuw + href.slice(oud.length);
  }
  return href;
}

/** Volgorde van de douchekoppen zoals de klant die opgaf (nov 2026), op oude slug. */
export const productVolgorde = [
  "handdouche-magna-pro-chroom",
  "handdouche-magna-pro-vervangfilter",
  "handdouche-magna-pro-dummy",
  "handdouche-cblue-sc-3-incl-filter",
  "cbluessc-3-vervang-filter",
  "handdouche-cblue-sc-5-incl-filter",
  "cbluesc-5-vervang-filter",
  "handdouche-comfort-incl-filter",
  "handdouche-comfort-vervang-filter",
  "handdouche-chroom-wegwerp",
  "handdouche-wit-wegwerp",
  "as-wallshower-comp",
  "as-tube-mf5-excl-cartridge",
  "as-tube-mf5-vervang-cartridge",
  "flush-2-0",
];

/** Nieuwe verzendkosten uit het document van de klant (was € 20,-). */
export const verzendkosten = "Verzendkosten Nederland en België € 22,50 excl. btw";

export function herschrijfLinks(html: string) {
  return html.replace(/href="(\/[^"#?]*)/g, (m, path: string) => `href="${nieuwAdres(path)}`);
}

export function pasToe(p: NieuwePagina) {
  let html = p.bron.html;
  for (const b of p.bewerkingen ?? []) {
    if (!html.includes(b.find)) throw new Error(`Bewerking niet gevonden op ${p.bron.slug}: ${b.find.slice(0, 60)}`);
    html = b.alle ? html.split(b.find).join(b.replace) : html.replace(b.find, b.replace);
  }
  return html;
}
