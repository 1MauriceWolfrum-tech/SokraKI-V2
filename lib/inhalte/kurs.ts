import type { ModulMeta } from "@/lib/typen";

// ENTWURFSTEXT – vom Projektteam zu überarbeiten und mit Literatur zu belegen.
// Grundlage: Konzept „SokraKI – Variante B“ (Kursstruktur Kapitel 4–9, Lernziele Kapitel 3).

export const KURS = {
  titel: "KI bildungsgerecht im Unterricht einsetzen",
  untertitel: "Ein interaktiver Selbstlernkurs für angehende Lehrkräfte an beruflichen Schulen",
  einleitung:
    "Entdecke, wie du KI im BWL- und Mathematikunterricht so einsetzt, dass möglichst alle Lernenden davon profitieren – und wo KI bestehende Ungleichheiten verstärken kann.",
  ueberblick: {
    einstieg:
      "KI hilft beim Lernen – aber nicht allen gleich. Geräte, Vorwissen, Sprache und KI-Kompetenz sind in beruflichen Klassen ungleich verteilt.",
    punkte: [
      "Grundlagen: Bildungsgerechtigkeit sowie Chancen und Risiken von KI",
      "Praxis: Entscheidungen in zwei Unterrichtsfällen aus BWL und Mathe",
      "Reflexion: sokratischer Dialog mit einem KI-Lernbegleiter, der fragt statt antwortet",
      "Bonus: Arbeitsblatt mit KI erstellen und kritisch prüfen",
    ],
    fazit: "Die fachliche und didaktische Verantwortung bleibt bei dir.",
  },
  lernziele: [
    {
      titel: "Wissen und Verstehen",
      text: "Bildungsgerechtigkeit erläutern, Chancen und Risiken von KI beschreiben.",
    },
    {
      titel: "Analysieren und Bewerten",
      text: "Unterrichtssituationen analysieren und begründet beurteilen, ob KI Gerechtigkeit fördert oder gefährdet.",
    },
    {
      titel: "Anwenden und Reflektieren",
      text: "Unterrichtsmaterial mit KI erstellen, fachlich und didaktisch prüfen und verbessern.",
    },
  ],
  voraussetzungen: [
    "KI-Vorwissen hilfreich, aber nicht nötig",
    "Nur ein Browser – kein KI-Konto",
    "ca. 75 Min., mit Bonus ca. 95 Min. – jederzeit unterbrechbar",
  ],
};

export const MODULE: ModulMeta[] = [
  {
    id: "m1",
    nummer: "01",
    titel: "Einstieg & Wissensdiagnose",
    kurz: "Positioniere dich zu einer These und prüfe dein Vorwissen.",
    dauer: 8,
    lernziel: "Lernziel 1",
  },
  {
    id: "m2",
    nummer: "02",
    titel: "Bildungsgerechtigkeit im KI-Zeitalter",
    kurz: "Begriffe, KI-Grundwissen, Chancen und Risiken von KI für gerechte Bildung.",
    dauer: 18,
    lernziel: "Lernziel 1",
  },
  {
    id: "m3",
    nummer: "03",
    titel: "KI im BWL- und Mathematikunterricht",
    kurz: "Escape Room mit drei Räumen, dann zwei Unterrichtsfälle: entscheiden, Chats analysieren, mit Musterlösung vergleichen.",
    dauer: 25,
    lernziel: "Lernziel 2",
  },
  {
    id: "m4",
    nummer: "04",
    titel: "Reflektieren mit dem KI-Lernbegleiter",
    kurz: "Lerne den sokratischen Dialog kennen und prüfe deine Entscheidung im Gespräch.",
    dauer: 18,
    lernziel: "Lernziel 2",
    ki: true,
  },
  {
    id: "m5",
    nummer: "05",
    titel: "Wissen überprüfen & Transfer",
    kurz: "Erneut positionieren, reflektieren und Abschlusstest.",
    dauer: 7,
    lernziel: "Lernziel 1 und 2",
  },
  {
    id: "bonus",
    nummer: "Bonus",
    titel: "KI-Arbeitsblatt erstellen und prüfen",
    kurz: "Arbeitsblatt sokratisch planen, mit KI erstellen und kritisch prüfen.",
    dauer: 20,
    lernziel: "Lernziel 3",
    optional: true,
    ki: true,
  },
];

export function modulMeta(id: string): ModulMeta | undefined {
  return MODULE.find((m) => m.id === id);
}
