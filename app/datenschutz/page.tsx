import type { Metadata } from "next";
import Link from "next/link";
import { Kontaktliste } from "@/components/Kontakte";
import { Angabe, Rechtsseite } from "@/components/Rechtstext";
import { BETREIBER, HOSTING, SPEICHER } from "@/lib/inhalte/rechtliches";

export const metadata: Metadata = { title: "Datenschutz · SokraKI" };

export default function Datenschutz() {
  return (
    <Rechtsseite titel="Datenschutzhinweis">
      <div className="kurzfassung">
        <p className="modulquellen-kopf">Kurz gesagt</p>
        <ul className="stichpunkte">
          <li>Kein Konto, keine Cookies, kein Tracking, keine Werbung</li>
          <li>Deine Antworten und dein Fortschritt bleiben in deinem Browser</li>
          <li>Nur an drei gekennzeichneten KI-Stellen werden Texte an einen KI-Dienst gesendet</li>
          <li>Bitte gib keine echten Namen oder andere personenbezogenen Daten ein</li>
        </ul>
      </div>

      <h2>1. Verantwortlich</h2>
      <p>
        {BETREIBER.name}, {BETREIBER.anschrift.join(", ")}. Weitere Angaben im{" "}
        <Link href="/impressum">Impressum</Link>. Bei Fragen zum Datenschutz:
      </p>
      <Kontaktliste />

      <h2>2. Aufruf der Website</h2>
      <p>
        Beim Aufruf überträgt dein Browser technisch notwendige Daten (IP-Adresse, Zeitpunkt, aufgerufene Seite,
        Browsertyp). Sie werden nur verarbeitet, um die Seite auszuliefern und den Betrieb abzusichern.
      </p>
      <ul className="stichpunkte">
        <li>
          <strong>Server:</strong> <Angabe>{HOSTING.server}</Angabe>
        </li>
        <li>
          <strong>Weiterleitung und Schutz:</strong> <Angabe>{HOSTING.vermittlung}</Angabe>. Cloudflare leitet die
          Aufrufe verschlüsselt an den Server weiter, stellt HTTPS bereit und wehrt Angriffe ab. Auftragsverarbeitung
          nach Art. 28 DSGVO (Data Processing Addendum von Cloudflare); Übermittlung in die USA auf Grundlage des EU-U.S.
          Data Privacy Framework (Art. 45 DSGVO)
        </li>
        <li>
          <strong>Speicherdauer der Logdateien:</strong> <Angabe>{HOSTING.logDauer}</Angabe>
        </li>
        <li>
          <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO (sicherer Betrieb der Website)
        </li>
      </ul>

      <h2>3. Speicherung im Browser (kein Cookie)</h2>
      <p>
        Damit du jederzeit unterbrechen kannst, speichert die Seite deine Eingaben im lokalen Speicher deines Browsers
        (localStorage). Diese Daten werden nicht an uns übertragen.
      </p>
      <ul className="stichpunkte">
        <li>
          <code>{SPEICHER.fortschritt}</code>: Antworten, Quizergebnisse, Fortschritt und Arbeitsblatt
        </li>
        <li>
          <code>{SPEICHER.hinweis}</code>: dass du den Speicherhinweis geschlossen hast
        </li>
        <li>
          <strong>Löschen:</strong> unten auf jeder Seite „Fortschritt zurücksetzen“ oder die Websitedaten im Browser
          löschen
        </li>
        <li>
          <strong>Rechtsgrundlage:</strong> § 25 Abs. 2 Nr. 2 TDDDG (für den gewünschten Dienst unbedingt erforderlich)
          und Art. 6 Abs. 1 lit. b DSGVO
        </li>
      </ul>

      <h2>4. Cookies, Tracking und externe Dienste</h2>
      <ul className="stichpunkte">
        <li>Es werden keine Cookies gesetzt – deshalb gibt es auch kein Cookie-Banner zur Einwilligung.</li>
        <li>Keine Analyse- oder Trackingdienste, keine Social-Media-Plugins, keine Werbung</li>
        <li>Schrift, Video und Bilder liegen auf dem eigenen Server – keine Verbindung zu Google, Pexels o. Ä.</li>
        <li>Eine Content Security Policy verhindert, dass die Seite Daten an fremde Adressen sendet.</li>
      </ul>

      <h2>5. KI-Funktionen</h2>
      <p>
        An drei Stellen arbeitet ein Sprachmodell. Jede Stelle ist markiert und nennt vor der Nutzung, was gesendet wird
        (<Link href="/#ki">Übersicht</Link>).
      </p>
      <ul className="stichpunkte">
        <li>
          <strong>Modul 4, Lernbegleiter:</strong> deine Gesprächsantworten und deine Entscheidung aus Modul 3
        </li>
        <li>
          <strong>Bonus, Arbeitsblatt:</strong> dein Arbeitsauftrag, später das Arbeitsblatt mit deinen Vorschlägen
        </li>
        <li>
          <strong>Empfänger:</strong> OpenRouter, Inc. (USA) als Vermittler und der jeweilige Modellanbieter (z. B.
          Anthropic oder Google)
        </li>
        <li>
          <strong>Einstellungen:</strong> nur Anbieter ohne Speicherung der Anfragen (Zero Data Retention), keine Nutzung
          zum Training
        </li>
        <li>
          <strong>Limit pro Besucher:</strong> Für das KI-Limit wird deine IP-Adresse höchstens eine Stunde im
          Arbeitsspeicher des Servers gehalten und nicht gespeichert (Art. 6 Abs. 1 lit. f DSGVO, Schutz vor Missbrauch).
        </li>
        <li>
          <strong>Drittland:</strong> OpenRouter sitzt in den USA. Die Übermittlung beruht auf deiner ausdrücklichen
          Einwilligung (Art. 49 Abs. 1 lit. a DSGVO). Hinweis: In den USA besteht kein mit der EU vergleichbares
          Datenschutzniveau.
        </li>
        <li>
          <strong>Rechtsgrundlage:</strong> deine Einwilligung durch bewusstes Absenden (Art. 6 Abs. 1 lit. a DSGVO).
          Ohne Absenden wird nichts übertragen.
        </li>
        <li>
          <strong>Ohne KI:</strong> Ist keine KI eingerichtet, laufen alle Stellen mit vorbereiteten Inhalten und es
          verlassen keine Daten den Rechner.
        </li>
      </ul>

      <h2>6. Downloads</h2>
      <p>
        Arbeitsblatt (PDF), Teilnahmebestätigung und Kursfeedback (Datei) werden in deinem Browser erzeugt und nur auf
        dein Gerät gespeichert. Sie werden nicht automatisch übermittelt.
      </p>

      <h2>7. Deine Rechte</h2>
      <ul className="stichpunkte">
        <li>Auskunft, Berichtigung, Löschung, Einschränkung (Art. 15–18 DSGVO)</li>
        <li>Datenübertragbarkeit (Art. 20) und Widerspruch (Art. 21)</li>
        <li>Widerruf einer Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3)</li>
        <li>
          Beschwerde bei einer Aufsichtsbehörde (Art. 77), z. B. {BETREIBER.aufsicht}
        </li>
      </ul>
      <p>
        Da wir keine Daten über dich auf einem Server speichern, kannst du die meisten Rechte direkt selbst ausüben,
        indem du die Browserdaten löschst.
      </p>
    </Rechtsseite>
  );
}
