import Link from "next/link";
import { IconBuch } from "@/components/Icons";
import { MODUL_QUELLEN } from "@/lib/inhalte/quellen";
import type { ModulId } from "@/lib/typen";

// Seitenleiste: Was in dieses Modul einfließt und welche Literatur verwendet wurde.
export function ModulQuellen({ id }: { id: ModulId }) {
  const q = MODUL_QUELLEN[id];
  if (!q) return null;
  return (
    <aside className="modulquellen" aria-labelledby="modulquellen-titel">
      <p id="modulquellen-titel" className="seitennav-titel">
        <IconBuch groesse={14} /> Quellen &amp; Grundlagen
      </p>
      <p className="modulquellen-kopf">Was einfließt</p>
      <ul>
        {q.grundlagen.map((g) => (
          <li key={g}>{g}</li>
        ))}
      </ul>
      {q.literatur.length > 0 ? (
        <details className="modulquellen-details">
          <summary className="modulquellen-kopf">Literatur ({q.literatur.length})</summary>
          <ul className="modulquellen-literatur">
            {q.literatur.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </details>
      ) : (
        <>
          <p className="modulquellen-kopf">Literatur</p>
          <p className="modulquellen-leer">Keine externe Literatur – eigene Inhalte des Projektteams.</p>
        </>
      )}
      <Link href="/nachschlagen" className="modulquellen-link">
        Alle Quellen unter Nachschlagen
      </Link>
    </aside>
  );
}
