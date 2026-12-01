import type { ModulId } from "@/lib/typen";

// ENTWURFSTEXT – Quellen und Grundlagen je Modul (Seitenleiste auf der Modulseite).
// Aufgeführt ist nur, was in den Inhaltsdateien belegt ist. Vom Projektteam bitte ergänzen und vereinheitlichen (APA).

export type ModulQuellen = {
  grundlagen: string[];
  literatur: string[];
};

const HORSTER = "Horster, D. (1994). Das sokratische Gespräch in Theorie und Praxis. VS Verlag für Sozialwissenschaften.";
const SEMINAR_MMI =
  "Seminarunterlage „Mensch-Maschine-Interaktion im heterogenen Schulkontext“ (WiPäd Bamberg)";

export const MODUL_QUELLEN: Record<ModulId, ModulQuellen> = {
  m1: {
    grundlagen: [
      "Konzept SokraKI, Kapitel 4 (Einstieg)",
      "These, Skala und Wissensdiagnose: eigene Entwürfe des Projektteams",
    ],
    literatur: [],
  },
  m2: {
    grundlagen: [
      "Konzept SokraKI, Kapitel 5",
      `KI-Grundwissen: ${SEMINAR_MMI} (Folien 13, 14, 17, 20)`,
      "Fälle und Zuordnungsquiz: Entwürfe des Projektteams",
    ],
    literatur: [
      "Guzman, A. L. (2020). Ontological boundaries between humans and computers and the implications for human-machine communication. Human-Machine Communication, 1, 37–54.",
      "Scheerder, A., van Deursen, A. & van Dijk, J. (2017). Determinants of Internet skills, uses and outcomes. Telematics and Informatics, 34(8), 1607–1624.",
      "Bender, E. M., Gebru, T., McMillan-Major, A. & Shmitchell, S. (2021). On the dangers of stochastic parrots. FAccT ’21, 610–623.",
      "UNESCO (2023). Guidance for generative AI in education and research. Paris: UNESCO.",
    ],
  },
  m3: {
    grundlagen: [
      "Konzept SokraKI, Kapitel 6",
      "Escape Room: Idee aus dem Team-Feedback, angelehnt an das WiPäd-Modul „Professionelles Handeln im Bildungskontext“",
      "Unterrichtsfälle BWL und Mathe: erfunden (Personen und Betriebe)",
      "Chat-Vergleich: Merkmale des sokratischen Dialogs",
    ],
    literatur: [HORSTER],
  },
  m4: {
    grundlagen: [
      "Konzept SokraKI, Kapitel 7",
      "Seminar-Workshop „Der sokratische Dialog in der Unterrichtsentwicklung“",
      "Gesprächsleitfaden mit fünf Phasen: eigene Entwicklung des Projektteams",
      "KI-Lernbegleiter: Sprachmodell, gesteuert durch den Leitfaden (gekennzeichnet)",
    ],
    literatur: [HORSTER, "Opper, K. (2023). Im sokratischen Dialog mit KI. e-teaching.org."],
  },
  m5: {
    grundlagen: [
      "Konzept SokraKI, Kapitel 8",
      "Kriterien einer guten Begründung und Abschlusstest: Entwürfe des Projektteams",
    ],
    literatur: [],
  },
  bonus: {
    grundlagen: [
      "Konzept SokraKI, Kapitel 9",
      "Sokratische Planung aus der ersten Kursversion",
      "Prompt-Bausteine mit Chain of Thought",
      "KI-Entwurf und Überarbeitung: Sprachmodell (gekennzeichnet)",
    ],
    literatur: [
      "Rüter, M. (2025). Prompting-Frameworks: Bessere Ergebnisse durch strukturierte Eingabeprompts. Hochschule Bochum.",
    ],
  },
};
