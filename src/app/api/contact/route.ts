import { NextResponse } from "next/server";
import { site } from "@/data/site";

/**
 * Verstuurt het contactformulier via de eigen Microsoft 365-mailbox (Graph sendMail).
 * Zonder app-registratie wordt de aanvraag geweigerd met een duidelijke melding, zodat er
 * nooit stilzwijgend een aanvraag verloren gaat.
 */
export async function POST(request: Request) {
  let body: Record<string, string>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Ongeldige aanvraag." }, { status: 400 });
  }

  if (body.website) {
    // Honeypot gevuld: stil laten mislukken richting bots.
    return NextResponse.json({ message: "Bedankt voor uw bericht." });
  }

  const field = (key: string) => (body[key] ?? "").toString().trim();
  const offerte = body.variant === "offerte";
  const naam = field("naam");
  const email = field("email");

  const required = offerte
    ? ["naam", "straat", "huisnummer", "postcode", "plaats", "telefoon", "email"]
    : ["naam", "email", "bericht"];
  if (required.some((key) => !field(key))) {
    return NextResponse.json(
      {
        error: offerte
          ? "Vul uw naam, adres, telefoonnummer en e-mailadres in."
          : "Vul uw naam, e-mailadres en vraag in.",
      },
      { status: 400 },
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json(
      { error: "Dit e-mailadres lijkt niet te kloppen." },
      { status: 400 },
    );
  }

  const tenant = process.env.MS_TENANT_ID;
  const clientId = process.env.MS_CLIENT_ID;
  const secret = process.env.MS_CLIENT_SECRET;
  const sender = process.env.CONTACT_SENDER ?? site.email;

  if (!tenant || !clientId || !secret) {
    return NextResponse.json(
      {
        error: `Het formulier is nog niet gekoppeld aan een mailserver. Mail uw vraag naar ${site.email} of bel ${site.phone}.`,
      },
      { status: 503 },
    );
  }

  // Zelfde volgorde en opmaak als het voorbeeld van de klant.
  const rows: [string, string][] = offerte
    ? [
        ["Pagina naam", field("pagina")],
        ["Naam", naam],
        ["Bedrijfsnaam", field("bedrijfsnaam")],
        ["Email", email],
        ["Telefoon", field("telefoon")],
        ["Postcode", field("postcode")],
        ["Plaats", field("plaats")],
        ["Straat", field("straat")],
        ["Huisnummer", field("huisnummer")],
        ["Offerte kenmerken", field("kenmerk")],
        ["Toelichting", field("bericht")],
      ]
    : [
        ["Naam", naam],
        ["Bedrijfsnaam", field("bedrijfsnaam")],
        ["Email", email],
        ["Telefoon", field("telefoon")],
        ["Onderwerp", field("onderwerp")],
        ["Bericht", field("bericht")],
      ];
  const subject = offerte
    ? `Offerte aanvraag: ${field("kenmerk") || field("pagina") || "website"} (${naam})`
    : `Website-aanvraag: ${field("onderwerp") || "Contact"} (${naam})`;

  // Token voor de eigen Microsoft 365-omgeving (app-registratie met Mail.Send).
  const tokenRes = await fetch(`https://login.microsoftonline.com/${tenant}/oauth2/v2.0/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: secret,
      scope: "https://graph.microsoft.com/.default",
      grant_type: "client_credentials",
    }),
  });
  const token = tokenRes.ok ? ((await tokenRes.json()) as { access_token?: string }).access_token : undefined;

  const res = token
    ? await fetch(`https://graph.microsoft.com/v1.0/users/${encodeURIComponent(sender)}/sendMail`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          message: {
            subject,
            body: { contentType: "HTML", content: mailHtml(rows) },
            toRecipients: [{ emailAddress: { address: site.email } }],
            replyTo: [{ emailAddress: { address: email, name: naam } }],
          },
          saveToSentItems: false,
        }),
      })
    : tokenRes;

  if (!res.ok) {
    return NextResponse.json(
      { error: `Versturen is niet gelukt. Bel ons gerust op ${site.phone}.` },
      { status: 502 },
    );
  }

  return NextResponse.json({
    message: "Bedankt. Wij nemen binnen één werkdag contact met u op.",
  });
}

const escape = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Mail in de opmaak van het voorbeeld van de klant: blauwe kop, tabel, afsluitregel. */
function mailHtml(rows: [string, string][]) {
  const body = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:2px 24px 2px 0;color:#0b4f9c;font-weight:bold;vertical-align:top;white-space:nowrap">${escape(label)}:</td>` +
        `<td style="padding:2px 0;color:#222">${escape(value || "-").replace(/\n/g, "<br>")}</td></tr>`,
    )
    .join("");
  return `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;max-width:600px;margin:0 auto">
<div style="background:#0b4f9c;color:#fff;font-size:22px;text-align:center;padding:20px">De volgende gegevens zijn ingevuld!</div>
<p style="text-align:center;padding:24px 0;margin:0;border-bottom:1px solid #eee">Hieronder vindt u een overzicht van de verstuurde gegevens.</p>
<table style="margin:24px auto;border-collapse:collapse">${body}</table>
<p style="text-align:center;padding:20px 0;margin:0;border-top:1px solid #eee;border-bottom:1px solid #eee">Neem zo spoedig mogelijk contact op</p>
</div>`;
}
