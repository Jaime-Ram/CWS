"""
Zet een tekstdocument van de klant (.docx) om naar paginadata voor de site.

Gebruik (alleen standaardbibliotheek, dus draaien met python3 -I):
  python3 -I scripts/docx-naar-pagina.py <docx> <slug> [--h3 "Kop|Kop"] [--skip "tekst|tekst"]
      [--img "bestand.jpg=nieuwe-naam.jpg|alt-tekst"]...

Schrijft src/content/nieuw/<slug>.json met h1, blokken (html), faq en de ruwe
SEO-tekst onderaan het document, zodat die per pagina na te lopen is. Foto's uit
het document zelf moeten met de hand naar public/images/nieuw/ worden gekopieerd.
"""
import argparse, html, json, os, re, zipfile
from xml.etree import ElementTree as ET

W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
A = "{http://schemas.openxmlformats.org/drawingml/2006/main}"
R = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"

CTA = re.compile(r"^(vraag (vrijblijvend een offerte|een vrijblijvende offerte) aan|neem direct contact (met ons )?op)\.?$", re.I)
SEO_START = re.compile(r"^(\d+\.\s*)?(seo[- ]|seo$|seo-instellingen)", re.I)

ap = argparse.ArgumentParser()
ap.add_argument("docx")
ap.add_argument("slug")
ap.add_argument("--h3", default="")
ap.add_argument("--skip", default="")
ap.add_argument("--img", action="append", default=[])
ap.add_argument("--faq-start", default="", help="kop waar de vragensectie begint (standaard de eerste 'Veelgestelde vragen')")
ap.add_argument("--out", default="src/content/nieuw")
args = ap.parse_args()
h3s = {s.strip() for s in args.h3.split("|") if s.strip()}
skips = [s.strip() for s in args.skip.split("|") if s.strip()]
imgmap = {}
for spec in args.img:
    src, rest = spec.split("=", 1)
    name, alt = rest.split("|", 1)
    imgmap[src] = (name, alt)

z = zipfile.ZipFile(args.docx)
rels = ET.fromstring(z.read("word/_rels/document.xml.rels"))
relmap = {r.get("Id"): r.get("Target") for r in rels}
body = ET.fromstring(z.read("word/document.xml")).find(W + "body")


def runs_html(p):
    out = []
    for node in p:
        tag = node.tag.replace(W, "")
        if tag == "r":
            t = "".join((x.text or "") if x.tag == W + "t" else ("<br>" if x.tag == W + "br" else "") for x in node)
            if not t:
                continue
            rpr = node.find(W + "rPr")
            bold = rpr is not None and rpr.find(W + "b") is not None and rpr.find(W + "b").get(W + "val") not in ("0", "false")
            t = html.escape(t, quote=False).replace("&lt;br&gt;", "<br>")
            out.append((t, bold))
        elif tag == "hyperlink":
            for r in node.iter(W + "r"):
                t = "".join(x.text or "" for x in r.iter(W + "t"))
                if t:
                    out.append((html.escape(t, quote=False), False))
    return out


def plain(p):
    return "".join(t.text or "" for t in p.iter(W + "t")).strip()


blocks, faq, seo, outro = [], [], [], []
faq_numbered = False
h1 = None
mode = "body"
ul = None
pending_q = None

for el in body:
    tag = el.tag.replace(W, "")
    if tag == "tbl":
        rows = [[plain(tc) for tc in tr.iter(W + "tc")] for tr in el.iter(W + "tr")]
        rows = [r for r in rows if any(r)]
        if mode == "seo":
            seo.extend(" | ".join(r) for r in rows)
        elif rows:
            ul = None
            head = "".join(f"<th>{html.escape(c, quote=False)}</th>" for c in rows[0])
            body_rows = "".join(
                "<tr>" + "".join(f"<td>{html.escape(c, quote=False)}</td>" for c in r) + "</tr>" for r in rows[1:]
            )
            blocks.append(f"<table><thead><tr>{head}</tr></thead><tbody>{body_rows}</tbody></table>")
        continue
    if tag != "p":
        continue
    text = plain(el)
    imgs = [b.get(R + "embed") for b in el.iter(A + "blip")]
    if mode == "seo":
        if text:
            seo.append(text)
        continue
    if text and SEO_START.match(text):
        mode = "seo"
        seo.append(text)
        continue
    if any(s in text for s in skips):
        continue
    ppr = el.find(W + "pPr")
    is_list = ppr is not None and ppr.find(W + "numPr") is not None
    runs = runs_html(el)
    all_bold = runs and all(b for t, b in runs if t.strip())
    inner = "".join(f"<strong>{t}</strong>" if b and not all_bold else t for t, b in runs).strip()

    for rid in imgs:
        src = os.path.basename(relmap.get(rid, ""))
        if src in imgmap:
            name, alt = imgmap[src]
            blocks.append(f'<p><img src="/images/nieuw/{name}" alt="{html.escape(alt)}"></p>')
    if not text:
        continue

    if is_list:
        if ul is None:
            ul = []
            blocks.append(ul)
        ul.append(inner)
        continue
    ul = None

    if mode == "faq":
        numbered = re.match(r"^\d+\.\s", text)
        if faq and faq_numbered and all_bold and not numbered:
            # Afsluiting na genummerde vragen: komt onder de vragen te staan.
            mode = "outro"
        elif CTA.match(text):
            continue  # de vragensectie heeft een eigen offerteknop
        elif all_bold:
            if not faq:
                faq_numbered = bool(numbered)
            pending_q = {"q": re.sub(r"^\d+\.\s*", "", text).strip(), "a": []}
            faq.append(pending_q)
            continue
        elif pending_q:
            pending_q["a"].append(inner)
            continue
    if mode == "outro":
        if not CTA.match(text):
            outro.append(f"<p><strong>{html.escape(text, quote=False)}</strong></p>" if all_bold else f"<p>{inner}</p>")
        continue

    if h1 is None and all_bold:
        h1 = text
        continue
    if CTA.match(text):
        href = "/contact" if text.lower().startswith("neem") else "/offerte-aanvragen"
        blocks.append(f'<p><a class="cws-cta" href="{href}">{html.escape(text)}</a></p>')
        continue
    if all_bold and (text == args.faq_start if args.faq_start else re.match(r"^veel ?gestelde vragen", text, re.I)):
        mode = "faq"
        faq_title = text
        continue
    if all_bold and (len(text) > 90 or (text.endswith(".") and len(text) > 50)):
        blocks.append(f"<p><strong>{html.escape(text, quote=False)}</strong></p>")
        continue
    if all_bold:
        level = "h3" if text in h3s else "h2"
        blocks.append(f"<{level}>{html.escape(text, quote=False)}</{level}>")
        continue
    blocks.append(f"<p>{inner}</p>")

out_blocks = []
for b in blocks:
    out_blocks.append("<ul>" + "".join(f"<li>{li}</li>" for li in b) + "</ul>" if isinstance(b, list) else b)

# Foto's die direct na elkaar staan komen naast elkaar in één rij.
merged = []
for b in out_blocks:
    if b.startswith("<p><img") and merged and merged[-1].startswith(('<p><img', '<p class="cws-fotos">')):
        prev = merged.pop()
        imgs = re.findall(r"<img[^>]*>", prev) + re.findall(r"<img[^>]*>", b)
        merged.append('<p class="cws-fotos">' + "".join(imgs) + "</p>")
    else:
        merged.append(b)
out_blocks = merged

data = {
    "slug": args.slug,
    "h1": h1,
    "html": "\n".join(out_blocks),
    "faqTitle": locals().get("faq_title"),
    "faq": [{"q": f["q"], "a": "\n".join(f["a"])} for f in faq],
    "faqOutro": "\n".join(outro),
    "seoRaw": seo,
}
os.makedirs(args.out, exist_ok=True)
path = os.path.join(args.out, args.slug.replace("/", "__") + ".json")
json.dump(data, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(path, "| h1:", h1, "| blokken:", len(out_blocks), "| vragen:", len(faq), "| seo-regels:", len(seo))
