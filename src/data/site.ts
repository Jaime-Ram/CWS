export const site = {
  name: "Clean Watersystems",
  legalName: "Clean Watersystems B.V.",
  tagline: "Adviesbureau voor waterinstallaties",
  url: "https://www.cleanwatersystems.nl",
  founded: "2008",
  description:
    "Clean Watersystems is specialist in legionellapreventie, BRL 6010 risicoanalyses, beheersplannen en waterveiligheid. Sinds 2008 actief in heel Nederland.",
  address: {
    street: "Parelhoenhof 3",
    postalCode: "2872 BC",
    city: "Schoonhoven",
    country: "NL",
  },
  phone: "0182-607675",
  phoneHref: "tel:+31182607675",
  mobile: "06 44 94 87 99",
  mobileHref: "tel:+31644948799",
  email: "info@cleanwatersystems.nl",
  routeUrl: "https://maps.google.com/?q=Parelhoenhof+3,+2872+BC+Schoonhoven",
  // Vul rating en count in zodra de actuele cijfers bekend zijn; zolang ze leeg
  // zijn toont de badge alleen de sterren, net als op de bestaande site.
  reviews: {
    url: "https://www.google.com/search?q=Clean+Water+Systems+-+Adviesbureau+voor+waterinstallaties",
    rating: "",
    count: "",
  },
  socials: {
    linkedin:
      "https://www.linkedin.com/in/clean-water-systems-viktoriya-copier-761ab63b0/",
    youtube: "https://www.youtube.com/channel/UCmJ5oT7GAlu6drtkdvx1WRQ",
    facebook: "https://www.facebook.com/p/Clean-Water-Systems-100064131571091/" as string,
  },
  stats: [
    { value: 2008, suffix: "", label: "Actief sinds" },
    { value: 100, suffix: "%", label: "Landelijke dekking" },
    { value: 24, suffix: "u", label: "Respons bij een uitbraak" },
  ],
  certifications: [
    "BRL 6010",
    "BRL-K14032",
    "NEN 1006",
    "Waterwerkblad 1.4G",
    "Kiwa-ATA middelen",
    "Drinkwaterbesluit",
    "Geaccrediteerd laboratorium",
  ],
} as const;

export const nav = [
  { label: "Legionellapreventie", href: "/legionellapreventie" },
  { label: "Diensten", href: "/diensten" },
  { label: "Branches", href: "/branches" },
  { label: "Kenniscentrum", href: "/kenniscentrum" },
  { label: "Over ons", href: "/over-ons" },
  { label: "Contact", href: "/contact" },
] as const;

/**
 * Indeling van het menu Diensten volgens de klant (dec 2026): blok links, blok midden,
 * blok rechts. Watermonsters overig en Koeltoren reinigen volgen zodra die pagina's er zijn.
 */
export const dienstenMenu: { label: string; href: string }[][] = [
  [
    { label: "Risico inventarisatie en beheersplan", href: "/diensten/risicoanalyse-en-beheersplan" },
    { label: "Keerklepcontrole", href: "/diensten/keerklepcontrole" },
    { label: "Sediment verwijderen uit boilers", href: "/diensten/sediment-verwijderen-uit-boilers" },
    { label: "Boilers reinigen", href: "/diensten/boilerreiniging" },
    { label: "Anti-legionella douchekoppen", href: "/diensten/legionella-douchekoppen" },
    { label: "Watermonsters legionella", href: "/diensten/legionella-watermonsters" },
  ],
  [
    { label: "Reiniging en desinfectie", href: "/diensten/reiniging-en-desinfectie" },
    { label: "Stinkend drinkwater verhelpen", href: "/diensten/stinkend-drinkwater-verhelpen" },
    { label: "Aanpassen drinkwaterinstallatie", href: "/diensten/aanpassen-drinkwaterinstallatie" },
    { label: "Uitvoering beheersmaatregelen", href: "/diensten/uitvoering-beheersmaatregelen" },
    { label: "Spoedhulp bij uitbraak", href: "/diensten/legionella-uitbraak" },
    { label: "Thermisch desinfecteren", href: "/diensten/thermische-desinfectie" },
  ],
  [{ label: "Veelgestelde vragen", href: "/veelgestelde-vragen" }],
];
