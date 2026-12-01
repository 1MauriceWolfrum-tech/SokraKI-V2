"use client";

import Link from "next/link";
import { IconGithub, IconSprechblase } from "@/components/Icons";
import { Kontaktliste } from "@/components/Kontakte";
import { GITHUB_URL } from "@/lib/inhalte/rechtliches";
import { useKursstand } from "@/components/module";
import { useFortschritt } from "@/lib/fortschritt";

export function Kopfzeile() {
  const { geladen, fertigeModule } = useKursstand();
  return (
    <header className="kopfzeile">
      <div className="kopfzeile-innen">
        <Link href="/" className="marke" aria-label="SokraKI – zur Kursseite">
          <span className="marke-zeichen" aria-hidden="true">
            <IconSprechblase groesse={20} />
          </span>
          <span className="marke-text">
            SokraKI
            <span className="marke-unterzeile">Selbstlernkurs</span>
          </span>
        </Link>
        <nav aria-label="Hauptnavigation" className="kopf-nav">
          <Link href="/#lernpfad">Lernpfad</Link>
          <Link href="/nachschlagen">Nachschlagen</Link>
          {geladen && (
            <span className="kopf-fortschritt" aria-label={`${fertigeModule} von 5 Modulen abgeschlossen`}>
              {fertigeModule}/5 Module
            </span>
          )}
        </nav>
      </div>
    </header>
  );
}

export function Fusszeile() {
  const { zuruecksetzen } = useFortschritt();
  return (
    <footer className="fusszeile">
      <div className="fusszeile-innen">
        <div className="fusszeile-text">
          <p>
            Entwickelt im Seminar „Multimediale Lernumgebungen“ (Wirtschaftspädagogik, Universität Bamberg). Alle Personen in den Fällen
            sind erfunden. Deine Antworten bleiben in diesem Browser. Hintergrundvideo: Pexels.
          </p>
          <nav aria-label="Rechtliches und Links" className="fusszeile-links">
            <Link href="/impressum">Impressum</Link>
            <Link href="/datenschutz">Datenschutz</Link>
            <Link href="/barrierefreiheit">Barrierefreiheit</Link>
            <Link href="/nachschlagen">Nachschlagen</Link>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              <IconGithub groesse={16} /> Quellcode auf GitHub
              <span className="sr-only"> (öffnet in neuem Tab)</span>
            </a>
          </nav>
          <p className="fusszeile-kontakt">
            Fragen? Schreib uns: <Kontaktliste kompakt />
          </p>
          <p className="fusszeile-copy">© {new Date().getFullYear()} Projektteam SokraKI · nicht kommerziell</p>
        </div>
        <button
          type="button"
          className="knopf-text"
          onClick={() => {
            if (window.confirm("Alle Antworten und den Fortschritt in diesem Browser löschen?")) zuruecksetzen();
          }}
        >
          Fortschritt zurücksetzen
        </button>
      </div>
    </footer>
  );
}
