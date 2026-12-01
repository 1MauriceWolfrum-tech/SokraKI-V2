import { KONTAKTE } from "@/lib/inhalte/rechtliches";

// Ansprechpersonen mit E-Mail-Link – für Impressum, Datenschutz, Barrierefreiheit und Fußzeile.
export function Kontaktliste({ kompakt = false }: { kompakt?: boolean }) {
  if (kompakt) {
    return (
      <>
        {KONTAKTE.map((k, i) => (
          <span key={k.email}>
            {i > 0 && " · "}
            <a href={`mailto:${k.email}`}>{k.name}</a>
          </span>
        ))}
      </>
    );
  }
  return (
    <ul className="stichpunkte">
      {KONTAKTE.map((k) => (
        <li key={k.email}>
          {k.name}: <a href={`mailto:${k.email}`}>{k.email}</a>
        </li>
      ))}
    </ul>
  );
}
