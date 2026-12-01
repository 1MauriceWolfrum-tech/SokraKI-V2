import type { Metadata } from "next";
import { Kontaktliste } from "@/components/Kontakte";
import { Rechtsseite } from "@/components/Rechtstext";

export const metadata: Metadata = { title: "Barrierefreiheit · SokraKI" };

export default function Barrierefreiheit() {
  return (
    <Rechtsseite titel="Erklärung zur Barrierefreiheit">
      <p>
        Wir möchten, dass alle den Kurs nutzen können – passend zum Thema Bildungsgerechtigkeit. Orientierung ist die
        WCAG 2.1 auf Stufe AA.
      </p>

      <h2>Stand der Vereinbarkeit</h2>
      <p>
        Die Seite ist <strong>teilweise barrierefrei</strong>. Eine formale Prüfung (z. B. BITV-Test) steht noch aus.
      </p>

      <h2>Was wir umgesetzt haben</h2>
      <ul className="stichpunkte">
        <li>Bedienung vollständig per Tastatur, sichtbarer Fokus, Sprunglink „Zum Inhalt springen“</li>
        <li>Überschriften-Struktur, Beschriftungen und Statusmeldungen für Screenreader</li>
        <li>Ausreichende Kontraste, keine Information nur über Farbe</li>
        <li>Hintergrundvideo ohne Ton, jederzeit anhaltbar, startet nicht bei „Bewegung reduzieren“</li>
        <li>Inhalte passen sich der Bildschirmgröße an und bleiben bei 200 % Zoom nutzbar</li>
      </ul>

      <h2>Bekannte Einschränkungen</h2>
      <ul className="stichpunkte">
        <li>Einige interaktive Übungen (Escape Room, Zuordnungen) sind noch nicht mit Screenreadern getestet.</li>
        <li>KI-Antworten können sprachlich komplex ausfallen – Leichte Sprache wird nicht angeboten.</li>
      </ul>

      <h2>Barriere melden</h2>
      <p>Ist dir eine Barriere aufgefallen? Schreib uns:</p>
      <Kontaktliste />
    </Rechtsseite>
  );
}
