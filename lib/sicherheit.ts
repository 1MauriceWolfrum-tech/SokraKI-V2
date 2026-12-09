import "server-only";
import { NextResponse } from "next/server";

// Schutzschicht für die API-Routen. Die Schnittstellen sollen nur von dieser Seite aus und nur in
// sinnvoller Größe aufgerufen werden – sonst könnten fremde Webseiten im Hintergrund Anfragen schicken
// und das KI-Guthaben verbrauchen.

const MAX_BYTES = 128 * 1024;
const LOKALER_HOST = /^(localhost|127\.0\.0\.1|\[::1\])(:\d{1,5})?$/i;

function fehler(status: number, text: string) {
  return { antwort: NextResponse.json({ fehler: text }, { status }) };
}

// Liest eine JSON-Anfrage nur, wenn sie von dieser Seite kommt und klein genug ist.
export async function liesJsonAnfrage(request: Request): Promise<{ daten: unknown } | { antwort: NextResponse }> {
  // Nur JSON: Fremde Webseiten können JSON nicht ohne Vorabprüfung (CORS) senden – und die beantwortet der Server nicht.
  const typ = request.headers.get("content-type") ?? "";
  if (!typ.toLowerCase().startsWith("application/json")) return fehler(415, "Nur JSON-Anfragen sind erlaubt.");

  // Browser senden bei solchen Anfragen ihre Herkunft mit. Sie muss zur eigenen Adresse passen.
  const host = request.headers.get("host") ?? "";
  const herkunft = request.headers.get("origin");
  if (herkunft !== null && herkunft !== `http://${host}` && herkunft !== `https://${host}`) {
    return fehler(403, "Anfragen von fremden Seiten sind nicht erlaubt.");
  }

  const laenge = Number(request.headers.get("content-length"));
  if (!Number.isFinite(laenge) || laenge <= 0) return fehler(411, "Die Anfrage braucht eine Längenangabe.");
  if (laenge > MAX_BYTES) return fehler(413, "Die Anfrage ist zu groß.");

  const roh = await request.text();
  if (roh.length > MAX_BYTES) return fehler(413, "Die Anfrage ist zu groß.");
  try {
    return { daten: JSON.parse(roh) };
  } catch {
    return fehler(400, "Ungültige Anfrage.");
  }
}

// Öffentliche Adressen, unter denen die KI genutzt werden darf (z. B. KI_ERLAUBTE_HOSTS=sokraki.example.de).
// Standard: keine – online läuft der Kurs dann mit vorbereiteten Inhalten, ohne Kosten und ohne Datenweitergabe.
const ERLAUBTE_HOSTS = (process.env.KI_ERLAUBTE_HOSTS ?? "")
  .split(",")
  .map((h) => h.trim().toLowerCase())
  .filter(Boolean);

// Die KI wird genutzt, wenn die Anfrage vom eigenen Rechner kommt oder von einer freigeschalteten Adresse.
// Lokal schützt das vor Geräten im WLAN (npm run dev:netzwerk) und vor DNS-Rebinding. Online muss die Anfrage
// zusätzlich aus dem Browser von genau dieser Seite stammen – Skripte ohne Origin-Angabe bekommen keine KI.
export function kiFuerAnfrageErlaubt(request: Request): boolean {
  const host = (request.headers.get("host") ?? "").toLowerCase();
  if (LOKALER_HOST.test(host)) return true;
  return ERLAUBTE_HOSTS.includes(host) && request.headers.get("origin") === `https://${host}`;
}

// Für die Anzeige im Kurs: Ist die KI unter dieser Adresse grundsätzlich freigeschaltet?
export function kiFuerHostFreigeschaltet(request: Request): boolean {
  const host = (request.headers.get("host") ?? "").toLowerCase();
  return LOKALER_HOST.test(host) || ERLAUBTE_HOSTS.includes(host);
}

// Grobe Kennung des Besuchers für das Limit pro Person. Wird nur im Arbeitsspeicher gehalten, nie gespeichert.
// Hinter einem Cloudflare Tunnel hat "cf-connecting-ip" Vorrang: Den Header setzt Cloudflare selbst, der Besucher
// kann ihn nicht fälschen. Bei X-Forwarded-For hängt Cloudflare nur hinten an – der erste Eintrag wäre fälschbar
// und das Limit ließe sich umgehen. Ohne Cloudflare (andere Hoster, lokale Entwicklung) gilt die bisherige Reihenfolge.
export function besucherKennung(request: Request): string {
  const cloudflare = request.headers.get("cf-connecting-ip")?.trim();
  if (cloudflare) return cloudflare;
  const weitergeleitet = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return weitergeleitet || request.headers.get("x-real-ip") || "lokal";
}

export const HINWEIS_NICHT_FREIGESCHALTET = "Die KI ist in dieser Version nicht freigeschaltet.";
