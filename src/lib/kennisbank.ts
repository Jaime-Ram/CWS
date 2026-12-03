import Markdoc from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import config from "../../keystatic.config";

const reader = createReader(process.cwd(), config);

/** Concepten alleen op de testsite en lokaal, nooit op productie. */
export const toonConcepten = process.env.VERCEL_ENV !== "production";

export type Bericht = {
  slug: string;
  titel: string;
  datum: string;
  concept: boolean;
  samenvatting: string;
  foto: string | null;
  fotoAlt: string;
  seoTitel: string;
};

export async function berichten(): Promise<Bericht[]> {
  const alle = await reader.collections.kennisbank.all();
  return alle
    .map(({ slug, entry }) => ({
      slug,
      titel: entry.titel,
      datum: entry.datum ?? "",
      concept: entry.concept,
      samenvatting: entry.samenvatting,
      foto: entry.foto ?? null,
      fotoAlt: entry.fotoAlt,
      seoTitel: entry.seoTitel,
    }))
    .filter((b) => toonConcepten || !b.concept)
    .sort((a, b) => b.datum.localeCompare(a.datum));
}

export async function bericht(slug: string) {
  const entry = await reader.collections.kennisbank.read(slug);
  if (!entry || (entry.concept && !toonConcepten)) return null;
  const { node } = await entry.tekst();
  const html = Markdoc.renderers.html(Markdoc.transform(node)).replace(/^<article>|<\/article>$/g, "");
  return { ...(await berichten()).find((b) => b.slug === slug)!, html };
}

export function datumNl(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });
}
