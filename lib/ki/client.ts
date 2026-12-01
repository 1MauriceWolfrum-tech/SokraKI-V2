import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { OPENROUTER_MODELL, OpenRouterFehler, frageOpenRouter } from "@/lib/ki/openrouter";
import type { KiModus } from "@/lib/typen";

// Gemeinsamer Zugang zur KI. Zugangsdaten kommen aus der Umgebung und verlassen nie den Server –
// "server-only" bricht den Build ab, falls diese Datei je in Browser-Code importiert wird.
// KI_MODUS=openrouter → über OpenRouter, KI_MODUS=claude → Claude API direkt, sonst Leitfaden ohne KI.

export const KI_MODUS: KiModus =
  process.env.KI_MODUS === "openrouter" ? "openrouter" : process.env.KI_MODUS === "claude" ? "claude" : "skript";
const MODELL = process.env.KI_MODELL || "claude-opus-5-5";
const EFFORT = (process.env.KI_EFFORT || "low") as "low" | "medium" | "high";

// Für die Kennzeichnung im Kurs: welches Modell auf welchem Weg antwortet. Enthält keine Zugangsdaten.
export function kiBeschreibung(): { modell: string; weg: string } | null {
  if (KI_MODUS === "openrouter" && process.env.OPENROUTER_API_KEY?.trim()) {
    return { modell: modellName(OPENROUTER_MODELL), weg: "über OpenRouter" };
  }
  if (KI_MODUS === "claude") return { modell: modellName(MODELL), weg: "direkt über die Claude API" };
  return null;
}

// "anthropic/claude-haiku-5.5" → "Claude Haiku 5.5", "claude-opus-5-5" → "Claude Opus 5.5"
function modellName(id: string): string {
  return (id.split("/").pop() ?? id)
    .replace(/-(\d+)-(\d+)$/, " $1.$2")
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export type KiNachricht = { role: "user" | "assistant"; content: string };

export type KiAnfrage = {
  system: string;
  nachrichten: KiNachricht[];
  // Anweisung für genau diese Antwort, z. B. die aktuelle Gesprächsphase.
  anweisung?: string;
  // JSON-Schema, wenn die Antwort strukturiert sein soll.
  schema?: Record<string, unknown>;
  maxTokens?: number;
  // Kennung des Besuchers für das Limit pro Person (siehe besucherKennung).
  besucher?: string;
};

class KiNichtVerfuegbar extends Error {}
export class KiFormatFehler extends Error {}
class KiLimitErreicht extends Error {}

// Kostenbremse: höchstens so viele KI-Aufrufe pro Minute und pro 24 Stunden insgesamt sowie pro Besucher und
// Stunde (zählt ab Serverstart, nur im Arbeitsspeicher). Ein kompletter Kursdurchlauf braucht etwa 11 Aufrufe.
// Bei mehreren Server-Instanzen gilt das Limit je Instanz – deshalb beim KI-Schlüssel zusätzlich ein Ausgabenlimit setzen.
const LIMIT_PRO_MINUTE = Number(process.env.KI_LIMIT_PRO_MINUTE) || 20;
const LIMIT_PRO_TAG = Number(process.env.KI_LIMIT_PRO_TAG) || 300;
const LIMIT_PRO_BESUCHER = Number(process.env.KI_LIMIT_PRO_BESUCHER_STUNDE) || 30;
const speicher = globalThis as typeof globalThis & { __sokrakiKiAufrufe?: number[]; __sokrakiBesucher?: Map<string, number[]> };
const aufrufe = (speicher.__sokrakiKiAufrufe ??= []);
const besucherAufrufe = (speicher.__sokrakiBesucher ??= new Map<string, number[]>());

function kostenbremse(besucher = "lokal") {
  const jetzt = Date.now();
  while (aufrufe.length > 0 && jetzt - aufrufe[0] > 86_400_000) aufrufe.shift();
  const letzteMinute = aufrufe.filter((t) => jetzt - t < 60_000).length;
  if (letzteMinute >= LIMIT_PRO_MINUTE || aufrufe.length >= LIMIT_PRO_TAG) {
    throw new KiLimitErreicht(`KI-Limit erreicht (${letzteMinute}/min, ${aufrufe.length}/Tag).`);
  }
  for (const [k, liste] of besucherAufrufe) {
    const frisch = liste.filter((t) => jetzt - t < 3_600_000);
    if (frisch.length) besucherAufrufe.set(k, frisch);
    else besucherAufrufe.delete(k);
  }
  const eigene = besucherAufrufe.get(besucher) ?? [];
  if (eigene.length >= LIMIT_PRO_BESUCHER) throw new KiLimitErreicht("KI-Limit pro Besucher erreicht.");
  besucherAufrufe.set(besucher, [...eigene, jetzt]);
  aufrufe.push(jetzt);
}

export async function frageKi(anfrage: KiAnfrage): Promise<string> {
  kostenbremse(anfrage.besucher);
  return KI_MODUS === "openrouter" ? frageOpenRouter(anfrage) : frageClaude(anfrage);
}

let client: Anthropic | undefined;
function anthropic(): Anthropic {
  client ??= new Anthropic();
  return client;
}

async function frageClaude({ system, nachrichten, anweisung, schema, maxTokens = 16000 }: KiAnfrage): Promise<string> {
  const messages: Anthropic.Beta.BetaMessageParam[] = [
    ...nachrichten,
    // Als Systemnachricht am Ende bleibt der zwischengespeicherte Anfang des Gesprächs unverändert.
    ...(anweisung ? [{ role: "system" as const, content: anweisung }] : []),
  ];
  const response = await anthropic().beta.messages.create({
    model: MODELL,
    max_tokens: maxTokens,
    // Bei einer Ablehnung durch die Sicherheitsfilter beantwortet ein Rückfallmodell dieselbe Anfrage.
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: [{ type: "text", text: system, cache_control: { type: "ephemeral" } }],
    messages,
    output_config: { effort: EFFORT, ...(schema && { format: { type: "json_schema", schema } }) },
  });
  if (response.stop_reason === "refusal" || response.stop_reason === "max_tokens") {
    throw new KiNichtVerfuegbar(`Antwort abgebrochen: ${response.stop_reason}`);
  }
  return response.content
    .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
    .map((b) => b.text)
    .join("")
    .trim();
}

export function fehlerHinweis(fehler: unknown): string {
  if (fehler instanceof OpenRouterFehler) return fehler.hinweis;
  if (fehler instanceof KiLimitErreicht) return "Das KI-Kontingent ist für den Moment aufgebraucht.";
  if (fehler instanceof Anthropic.AuthenticationError) return "Die KI ist gerade nicht verfügbar.";
  if (fehler instanceof Anthropic.RateLimitError) return "KI gerade ausgelastet.";
  if (fehler instanceof Anthropic.APIError) return `KI-Fehler ${fehler.status ?? ""}`.trim() + ".";
  if (fehler instanceof KiNichtVerfuegbar) return "KI hat die Antwort abgebrochen.";
  if (fehler instanceof KiFormatFehler || fehler instanceof SyntaxError) return "Die KI-Antwort hatte nicht das erwartete Format.";
  if (fehler instanceof DOMException && fehler.name === "TimeoutError") return "Die KI hat zu lange gebraucht.";
  return "Die KI ist gerade nicht erreichbar.";
}
