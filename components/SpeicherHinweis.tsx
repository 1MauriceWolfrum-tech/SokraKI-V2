"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SPEICHER } from "@/lib/inhalte/rechtliches";

// Informationshinweis statt Cookie-Banner: Die Seite setzt keine Cookies und braucht daher keine Einwilligung.
// Er erklärt einmalig die lokale Speicherung und verschwindet nach „Verstanden“.
export function SpeicherHinweis() {
  const [sichtbar, setSichtbar] = useState(false);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(SPEICHER.hinweis)) setSichtbar(true);
    } catch {
      setSichtbar(true);
    }
  }, []);

  function schliessen() {
    try {
      window.localStorage.setItem(SPEICHER.hinweis, "1");
    } catch {}
    setSichtbar(false);
  }

  if (!sichtbar) return null;
  return (
    <div className="speicherhinweis" role="region" aria-label="Hinweis zu Cookies und Speicherung">
      <p>
        <strong>Keine Cookies, kein Tracking.</strong> Deine Antworten und dein Fortschritt bleiben nur in diesem
        Browser. <Link href="/datenschutz">Mehr im Datenschutzhinweis</Link>
      </p>
      <button type="button" className="knopf knopf-primaer" onClick={schliessen}>
        Verstanden
      </button>
    </div>
  );
}
