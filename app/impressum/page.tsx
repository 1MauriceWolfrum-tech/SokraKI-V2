import type { Metadata } from "next";
import Link from "next/link";
import { Kontaktliste } from "@/components/Kontakte";
import { Angabe, Rechtsseite } from "@/components/Rechtstext";
import { BETREIBER, GITHUB_URL, PROJEKT } from "@/lib/inhalte/rechtliches";

export const metadata: Metadata = { title: "Impressum · SokraKI" };

export default function Impressum() {
  return (
    <Rechtsseite titel="Impressum">
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        <Angabe>{BETREIBER.name}</Angabe>
        <br />
        {BETREIBER.anschrift.map((z) => (
          <span key={z}>
            <Angabe>{z}</Angabe>
            <br />
          </span>
        ))}
      </p>

      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <p>Anschrift wie oben:</p>
      <Kontaktliste />

      <h2>Kontakt</h2>
      <p>Bei Fragen schreib gern einer dieser Personen (E-Mail-Adressen oben).</p>

      <h2>Über dieses Projekt</h2>
      <ul className="stichpunkte">
        <li>{PROJEKT.kontext}</li>
        <li>{PROJEKT.team}</li>
        <li>Nicht kommerziell, ohne Werbung, ohne Tracking</li>
        <li>
          Quellcode:{" "}
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </li>
      </ul>

      <h2>Haftung für Inhalte</h2>
      <p>
        Die Inhalte sind Entwurfstexte eines Studienprojekts und wurden mit Sorgfalt erstellt. Für Richtigkeit,
        Vollständigkeit und Aktualität übernehmen wir keine Gewähr. Alle Personen und Betriebe in den Fällen sind
        erfunden.
      </p>

      <h2>Haftung für Links</h2>
      <p>
        Für Inhalte verlinkter externer Seiten sind ausschließlich deren Betreiber verantwortlich. Bei Bekanntwerden von
        Rechtsverletzungen entfernen wir entsprechende Links umgehend.
      </p>

      <h2>KI-generierte Inhalte</h2>
      <p>
        An drei gekennzeichneten Stellen erzeugt ein Sprachmodell Texte (siehe{" "}
        <Link href="/#ki">Wo wird KI eingesetzt?</Link>). Diese Ausgaben können Fehler enthalten und geben nicht die
        Meinung des Projektteams wieder.
      </p>

      <h2>Bild- und Mediennachweise</h2>
      <ul className="stichpunkte">
        <li>Hintergrundvideo Kursseite: Pexels (Video 5734765), Pexels-Lizenz</li>
        <li>Symbole: eigene Gestaltung</li>
        <li>Schrift: Inter (SIL Open Font License), lokal eingebunden</li>
      </ul>

      <h2>Urheberrecht</h2>
      <p>
        Texte und Gestaltung stammen vom Projektteam. Literaturangaben und Fremdmaterial sind in den Modulen unter
        „Quellen &amp; Grundlagen“ und unter <Link href="/nachschlagen">Nachschlagen</Link> nachgewiesen.
      </p>
    </Rechtsseite>
  );
}
