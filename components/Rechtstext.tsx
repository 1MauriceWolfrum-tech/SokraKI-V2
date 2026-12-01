import { STAND } from "@/lib/inhalte/rechtliches";

// Rahmen für Impressum, Datenschutz und Barrierefreiheit.
export function Rechtsseite({ titel, children }: { titel: string; children: React.ReactNode }) {
  return (
    <article className="schmal rechtstext">
      <h1>{titel}</h1>
      {children}
      <p className="hilfe rechtstext-stand">Stand: {STAND}</p>
    </article>
  );
}

// Zeigt Werte in eckigen Klammern als markierten Platzhalter an, damit sie vor der Veröffentlichung auffallen.
export function Angabe({ children }: { children: string }) {
  return children.startsWith("[") ? <mark className="platzhalter">{children}</mark> : <>{children}</>;
}
