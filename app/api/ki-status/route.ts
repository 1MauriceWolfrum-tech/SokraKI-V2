import { NextResponse } from "next/server";
import { kiBeschreibung } from "@/lib/ki/client";
import { kiFuerHostFreigeschaltet } from "@/lib/sicherheit";
import type { KiStatus } from "@/lib/typen";

// Meldet dem Kurs, ob und welche KI gerade aktiv ist – für die Kennzeichnung der KI-Stellen.
// Liefert nur Modus und Modellnamen, keine Zugangsdaten.

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const beschreibung = kiBeschreibung();
  const status: KiStatus =
    beschreibung && kiFuerHostFreigeschaltet(request)
      ? { aktiv: true, ...beschreibung }
      : { aktiv: false, modell: null, weg: null };
  return NextResponse.json(status);
}
