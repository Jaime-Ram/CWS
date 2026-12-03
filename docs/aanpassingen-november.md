# Aanpassingen klant, november 2026

Bron: `Teksten website.zip` (26 nov). Werk op branch `oude-inhoud`, te zien op
https://cleanwatersystems-test.vercel.app. Per stuk afvinken, vragen voor de klant
onderaan.

## Stuk 1: alle pagina's
- [x] Bovenste balk blauw met wit logo (stond al zo op de testsite; de klant keek naar de live site)
- [x] Copyright "Clean Water Systems B.V." (stond al goed op de testsite)
- [x] Linksboven links naar YouTube, Facebook en LinkedIn (Facebook volgt zodra we het adres hebben)
- [x] Menu, footer en zijmenu in de indeling van de klant (blok links, midden, rechts)

## Stuk 2: homepage
- [x] Blauw over de bedrijfsfilm lichter: keuzeknoppen 10 t/m 50% rechtsonder op de testsite (ook via ?lichter=30)
- [x] Knop "Bekijk onze bedrijfsfilm" onder het blauwe vak (film met geluid in een venster)
- [x] Nieuwe tekst "Veilig drinkwater begint bij..." met de twee foto's en 12 veelgestelde vragen
- [x] Linkblokken (links, midden, rechts) met smallere regelafstand
- [x] SEO: titel, description, H1, interne links op zoekwoorden, bestandsnaam en alt-tekst foto

## Stuk 3: offerteformulier
- [x] Velden: bedrijfsnaam, naam, straat en huisnummer, postcode, plaats, telefoon, e-mail, plus vrije toelichting
- [x] Paginanaam (en bij douchekoppen naam en artikelnummer) automatisch in de aanvraag, vanaf elke offerteknop
- [x] Mail binnen in de opmaak van het voorbeeld ("De volgende gegevens zijn ingevuld")
- [x] Kop "Waar kunnen wij u mee helpen?" boven het formulier
- [ ] Koppeling Microsoft 365 (wacht op tenant ID, client ID en geheim)

## Stuk 4 t/m 18: dienstpagina's
Werkwijze per pagina: tekst en veelgestelde vragen letterlijk uit het document
(`scripts/docx-naar-pagina.py`), daarna het SEO-advies uit hetzelfde document: titel,
description, adres, H1, koppen waar die één op één op de tekst passen, interne links
(blok "Gerelateerde diensten") en foto's met beschrijvende bestandsnamen en alt-teksten.
Elke aanpassing op de tekst staat met reden in `src/content/nieuw/index.ts`.
Oude adressen verwijzen permanent (308) door naar het nieuwe adres.

- [x] Risico analyse en beheersplan: /legionella-risicoanalyse-beheersplan (extra alinea uit SEO-advies, 3 koppen)
- [x] Keerklepcontrole: /keerklepcontrole (zin landelijke dekking, 3 koppen, 2 eigen foto's)
- [x] Sediment verwijderen uit boilers: /sediment-verwijderen-uit-boilers (2 koppen, voor/na-foto's)
- [x] Boilers reinigen: /boilerreiniging (H1 en eerste alinea uit SEO-advies, afsluiting toegevoegd)
- [x] Anti-legionella douchekoppen: /anti-legionella-douchekoppen-filters (productvolgorde, verzendkosten € 22,50 op alle producten, eigen foto; productpagina's verhuisd mee)
- [x] Watermonsters legionella: /legionella-watermonsters (H1, tabel meetpunten)
- [x] Watermonsters overig: /watermonsters-koeltorens-overige-installaties (nieuw, in menu)
- [x] Reiniging en desinfectie: /chemische-reiniging-desinfectie-drinkwaterinstallatie (animatie op beide plekken, 2 foto's)
- [x] Stinkend drinkwater: /kraanwater-ruikt-naar-rotte-eieren (animatie, foto)
- [x] Aanpassen drinkwaterinstallatie: /drinkwaterinstallatie-aanpassen (links in intro, 4 eigen foto's)
- [x] Uitvoering beheersmaatregelen: /legionellabeheersplan-uitvoeren (H1, kop, foto)
- [x] Spoedhulp bij uitbraak: /legionella-overschrijding (nieuw, in menu en bovenbalk)
- [x] Thermisch desinfecteren: /thermische-desinfectie-drinkwaterleidingen (foto)
- [x] Legionellapreventie: /legionellapreventie (link waterwerkbladen klikbaar)
- [x] Koeltoren reinigen en desinfecteren: /koeltoren-reinigen-desinfecteren (alleen het hoofddocument)

Technisch, uit de "opdracht voor de websitebouwer": foto's in de tekst als WebP/AVIF in de
juiste maat met lazy loading, canonical, XML-sitemap, kruimelpad met BreadcrumbList,
Service- en FAQ-structured data.

## Stuk 19: overig
- [x] Cookieverklaring: tekst was al gelijk; knop "Cookie instellingen" zonder werking weg

## Correctie 3 dec: alleen wat in het document staat
Teruggedraaid omdat het niet in de tekst van de klant stond:
- Blok "Gerelateerde diensten" onder elke dienstpagina
- SEO-omschrijving als zichtbare tekst in de kop van elke pagina en op de homepage
- Teksten en koppen uit het SEO-advies: andere H1's (boilers, watermonsters, beheersmaatregelen),
  herschreven koppen, extra alinea's (risicoanalyse, keerklepcontrole, boilers)
- Offerteknoppen die niet in het document staan (onder de vragen, thermisch, watermonsters overig)
- Tekst in het blok "Veelgestelde vragen" op de homepage
Blijft staan: tekst letterlijk uit het document, foto's uit de mappen, links die het document noemt,
SEO-titel, description en adres (onzichtbaar in de pagina).

## Bewust niet gedaan
- Foto's bij Boilers reinigen: volgens het document komen ze van een Deense bedrijfssite en
  een Franse blog. Niet gebruikt zonder toestemming.
- Voorbeeldfoto's in het SEO-advies bij Legionellapreventie en Boilers reinigen: van andere
  websites, alleen bedoeld als voorbeeld.
- Koeltoren onderhoud, Natte koeltorens en Informatie over koeltorens: achtergrondmateriaal,
  deels overgenomen van andere sites (Lenntech, een artikel uit 2021). Niet geplaatst.
- Voorgestelde extra secties die niet in de tekst staan (bijv. "Wat staat er in onze
  controlerapportage?", "Keerklepcontrole volgens Waterwerkblad 1.4G").
- Inhoudelijke waarschuwingen uit het SEO-advies (60 °C, BRL-K14032, gezondheidsclaims,
  waterstofperoxide): tekst niet aangepast, wel een vraag hieronder.

## Vragen voor de klant
- Wat is het adres van de Facebookpagina?
- Welk percentage lichter kiest u voor het blauw over de film? (knoppen rechtsonder op de homepage)
- In het SEO-advies staat als url /veilig-drinkwater/. Wij laten de homepage op het hoofdadres
  (cleanwatersystems.nl) staan, dat is voor Google het sterkst. Akkoord?
- De twee foto's bij de homepagetekst zijn klein (ongeveer 500 pixels breed). Zijn er grotere versies?
- Heeft u eigen foto's voor Boilers reinigen en Legionellapreventie?
- Zijn de foto met de petrischalen (watermonsters, spoedhulp), de temperatuurmeting
  (uitvoering beheersplan) en het glas water (stinkend drinkwater) eigen foto's of gekocht?
  De bestandsnaam van die laatste wijst op een andere website.
- Stinkend drinkwater en Uitvoering beheersplan hebben elk twee blokken met vragen; de
  onderwerpen overlappen. Allebei laten staan of één schrappen?
- Het SEO-advies plaatst kanttekeningen bij een paar formuleringen (60 °C bij boilers,
  BRL-K14032 bij legionellapreventie, gezondheid bij rotte-eierengeur, waterstofperoxide,
  NEN 1006 bij sediment). Wilt u die zinnen zelf nalopen?
- De cookieverklaring noemt Google Analytics, Google Ads en een cookiemelder. De nieuwe site
  gebruikt die niet. Laten staan of aanpassen?
- Het contactformulier verstuurt pas mail na de koppeling met Microsoft 365 (tenant ID,
  client ID en geheim, zie eerdere uitleg).
