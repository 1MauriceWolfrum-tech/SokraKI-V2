import Link from "next/link";

export default function NichtGefunden() {
  return (
    <div className="schmal rechtstext">
      <p className="seitennav-titel">Fehler 404</p>
      <h1>Seite nicht gefunden</h1>
      <p>Diese Adresse gibt es nicht (mehr). Vielleicht hilft dir einer dieser Wege weiter:</p>
      <p>
        <Link href="/" className="knopf knopf-primaer">
          Zur Kursseite
        </Link>{" "}
        <Link href="/nachschlagen" className="knopf knopf-zweit">
          Nachschlagen
        </Link>
      </p>
    </div>
  );
}
