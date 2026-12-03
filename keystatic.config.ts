import { collection, config, fields } from "@keystatic/core";

/**
 * Beheeromgeving voor de klant op /keystatic.
 * Lokaal (npm run dev) schrijft Keystatic rechtstreeks in de repo. Online alleen
 * via Keystatic Cloud: zet NEXT_PUBLIC_KEYSTATIC_PROJECT ("team/project") in Vercel.
 * Zonder die variabele staat de beheeromgeving online uit.
 */
export const cloudProject = process.env.NEXT_PUBLIC_KEYSTATIC_PROJECT ?? "";
export const cmsAan = process.env.NODE_ENV === "development" || cloudProject !== "";

export default config({
  storage: cloudProject ? { kind: "cloud" } : { kind: "local" },
  ...(cloudProject ? { cloud: { project: cloudProject } } : {}),
  locale: "nl-NL",
  ui: {
    brand: { name: "Clean Water Systems" },
    navigation: { Website: ["kennisbank"] },
  },
  collections: {
    kennisbank: collection({
      label: "Kennisbank",
      slugField: "titel",
      path: "src/content/kennisbank/*",
      format: { contentField: "tekst" },
      entryLayout: "content",
      columns: ["titel", "datum"],
      schema: {
        titel: fields.slug({
          name: {
            label: "Titel",
            description: "De kop boven het bericht. Kort en duidelijk, met het belangrijkste woord vooraan.",
            validation: { length: { min: 5, max: 90 } },
          },
          slug: {
            label: "Adres",
            description: "Wordt automatisch gemaakt uit de titel. Na publicatie liever niet meer wijzigen.",
          },
        }),
        datum: fields.date({
          label: "Datum",
          defaultValue: { kind: "today" },
          validation: { isRequired: true },
        }),
        concept: fields.checkbox({
          label: "Concept",
          description: "Aangevinkt: alleen zichtbaar op de testsite. Haal het vinkje weg om het bericht te publiceren.",
          defaultValue: true,
        }),
        samenvatting: fields.text({
          label: "Samenvatting",
          description: "Een of twee zinnen. Staat onder de titel, in het overzicht en in Google. Maximaal 160 tekens.",
          multiline: true,
          validation: { length: { min: 50, max: 160 } },
        }),
        foto: fields.image({
          label: "Foto",
          description: "Liggende foto, bij voorkeur minimaal 1200 pixels breed.",
          directory: "public/images/kennisbank",
          publicPath: "/images/kennisbank/",
        }),
        fotoAlt: fields.text({
          label: "Beschrijving van de foto",
          description: "Wat staat er op de foto? Voor slechtzienden en Google.",
        }),
        seoTitel: fields.text({
          label: "Titel in Google (optioneel)",
          description: "Laat leeg om de gewone titel te gebruiken. Maximaal 60 tekens.",
          validation: { length: { max: 60 } },
        }),
        tekst: fields.markdoc({
          label: "Tekst",
          options: {
            heading: [2, 3],
            bold: true,
            italic: true,
            link: true,
            orderedList: true,
            unorderedList: true,
            blockquote: true,
            divider: true,
            table: true,
            strikethrough: false,
            code: false,
            codeBlock: false,
            image: {
              directory: "public/images/kennisbank",
              publicPath: "/images/kennisbank/",
            },
          },
        }),
      },
    }),
  },
});
