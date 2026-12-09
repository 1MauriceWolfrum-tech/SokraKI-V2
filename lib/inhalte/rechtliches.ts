// Angaben für Impressum, Datenschutzhinweis und Barrierefreiheitserklärung.
// Werte in eckigen Klammern wären Platzhalter und würden auf der Seite gelb markiert.
// Vor einer öffentlichen Bereitstellung die Texte mit dem Lehrstuhl bzw. der Datenschutzstelle abstimmen
// (keine Rechtsberatung).

export const BETREIBER = {
  name: "Maurice Sven Wolfrum",
  anschrift: ["Pestalozzistraße 9a", "96052 Bamberg"],
  aufsicht: "das Bayerische Landesamt für Datenschutzaufsicht (BayLDA), Promenade 18, 91522 Ansbach",
};

// Beim Deploy eintragen. Solange hier Platzhalter stehen, wird die Seite nicht in Suchmaschinen aufgenommen.
// Betrieb: eigener Raspberry Pi, von außen erreichbar über einen Cloudflare Tunnel (kostenloser Tarif).
// Anschrift laut https://www.cloudflare.com/privacypolicy/ (Stand 4. November 2025).
export const HOSTING = {
  server: "Eigener Server (Raspberry Pi) des Verantwortlichen in Deutschland, kein externer Hosting-Anbieter",
  vermittlung: "Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA",
  logDauer:
    "Eigener Server: keine Zugriffsprotokolle mit IP-Adressen, Fehlerprotokolle ohne IP-Adressen höchstens 7 Tage. Cloudflare: gemäß Cloudflare-Datenschutzerklärung, dort ohne feste Frist",
};

export const IST_VOLLSTAENDIG = !Object.values(HOSTING).some((w) => w.startsWith("["));

// Verantwortlich für den Inhalt und Ansprechpersonen bei Fragen.
export const KONTAKTE = [
  { name: "Maria Michaela Heidel", email: "maria-michaela.heidel@outlook.de" },
  { name: "Sevde Serce", email: "sevde.serce@outlook.de" },
  { name: "Jund Fan", email: "jund_12@hotmail.de" },
];

export const PROJEKT = {
  name: "SokraKI – KI bildungsgerecht im Unterricht einsetzen",
  kontext:
    "Entwickelt im Seminar „Multimediale Lernumgebungen“, Lehrstuhl für Wirtschaftspädagogik, Otto-Friedrich-Universität Bamberg",
  team: "Projektgruppe „Multimediale Lernumgebung“",
};

export const GITHUB_URL = "https://github.com/1MauriceWolfrum-tech/SokraKI-V2";

export const STAND = "Dezember 2026";

// Schlüssel im localStorage – wird auch im Datenschutzhinweis genannt.
export const SPEICHER = {
  fortschritt: "sokraki-v2-fortschritt",
  hinweis: "sokraki-v2-speicherhinweis",
};
