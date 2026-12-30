/* ============================================================
 * faecher-daten.js  –  Zentrale Datenbank für alle Fächer
 * ============================================================
 *
 *  ANLEITUNG ZUM BEARBEITEN:
 *  ─────────────────────────
 *
 *  1) NEUEN LERNZETTEL HINZUFÜGEN
 *     Suche das passende Fach → passende Kategorie → topics:
 *
 *       { title: "Mein Thema", link: "ordner/dateiname.html" }
 *
 *  2) NEUE KATEGORIE ERSTELLEN
 *     Füge ein Objekt in das "categories"-Array hinzu:
 *
 *       { name: "Kategoriename", topics: [] }
 *
 *  3) NEUES FACH HINZUFÜGEN
 *     Neuen Eintrag hier einfügen UND im ICONS-Objekt
 *     in script.js ein passendes SVG-Icon ergänzen.
 *
 *  Fächer ohne Kategorien zeigen automatisch eine
 *  hübsche Platzhalter-Nachricht an.
 * ============================================================ */

/* Reihenfolge der Sektionen auf dem Dashboard */
const SECTION_CONFIG = [
  { id: "lk",       title: "Leistungskurse" },
  { id: "gk",       title: "Grundkurse" },
  { id: "orchidee", title: "Orchideenfach" }
];

/* ── Fächerdaten ──────────────────────────────────────────── */
const subjectData = {

  /* ═══════ LEISTUNGSKURSE ═══════ */

  mathe: {
    name: "Mathematik",
    section: "lk",
    type: "LK",
    accent: "sky-blue",
    categories: [
      {
        name: "Grundlagen",
        topics: [
          { title: "Grundlagen", link: "mathe/mathe_grundlagen.html" },
          { title: "Analysis & Funktionen", link: "mathe/analysis_grundlagen.html" },
          { title: "Geometrie", link: "mathe/geometrie_grundlagen.html" },
          { title: "Stochastik", link: "mathe/stochastik_grundlagen.html" }
        ]
      },
      {
        name: "J1 – Analysis",
        topics: [
          { title: "Differenzialrechnung, Optimierung & e-Funktion", link: "mathe/analysis_j1_abitur_master.html" }
        ]
      }
    ]
  },

  chemie: {
    name: "Chemie",
    section: "lk",
    type: "LK",
    accent: "sage-green",
    categories: [
      {
        name: "Grundlagen",
        topics: [
          { title: "Struktur- & Eigenschaftsbeziehungen", link: "chemie/struktur-eigenschaften.html" },
          { title: "Atombau, Bindungen & Wechselwirkungen", link: "chemie/atombau-bindungen-wechselwirkungen.html" },
          { title: "Chemische Reaktionen", link: "chemie/chemische-reaktionen.html" }
        ]
      },
      {
        name: "J1",
        topics: [
          { title: "Chemische Energetik", link: "chemie/chemische-energetik.html" },
          { title: "Entropie, Freie Enthalpie & Fette", link: "chemie/entropie-freie-enthalpie-fette.html" }
        ]
      }
    ]
  },

  gk: {
    name: "Gemeinschaftskunde",
    section: "lk",
    type: "LK",
    accent: "dusty-rose",
    categories: [
      {
        name: "Grundwissen",
        topics: [
          { title: "Politisches System der BRD", link: "gk/politisches-system-brd.html" },
          { title: "Recht und Gesellschaft", link: "gk/recht-und-gesellschaft.html" },
          { title: "Europäische Union & Internationale Beziehungen", link: "gk/eu-und-internationales.html" },
          { title: "Die politische Urteilsbildung", link: "gk/politische-urteilsbildung.html" },
          { title: "Wirtschaft (Grundlagen der Ökonomie)", link: "gk/wirtschaft-grundlagen.html" }
        ]
      },
      {
        name: "J1",
        topics: [
          { title: "Gesellschaft, Gerechtigkeit, Sozialstaat & Migration", link: "gk/gesellschaft-und-sozialstaat.html" }
        ]
      }
    ]
  },

  /* ═══════ GRUNDKURSE ═══════ */

  deutsch: {
    name: "Deutsch",
    section: "gk",
    type: "GK",
    accent: "kraft-brown",
    categories: [
      {
        name: "J1",
        topics: [
          { title: "Interpretation von Kurzprosa", link: "deutsch/kurzprosa-interpretation.html" }
        ]
      }
    ]
  },

  englisch: {
    name: "Englisch",
    section: "gk",
    type: "GK",
    accent: "lavender",
    categories: []
  },

  biologie: {
    name: "Biologie",
    section: "gk",
    type: "GK",
    accent: "mint",
    categories: [
      {
        name: "J1",
        topics: [
          { title: "Biomembran, Proteine & Enzyme", link: "biologie/biomembran-proteine-enzyme.html" }
        ]
      }
    ]
  },

  kunst: {
    name: "Kunst",
    section: "gk",
    type: "GK",
    accent: "peach",
    categories: [
      {
        name: "J1",
        topics: [
          { title: "Körpererweiterung & Bildbeschreibung", link: "kunst/koerpererweiterung.html" }
        ]
      }
    ]
  },

  sport: {
    name: "Sport",
    section: "gk",
    type: "GK",
    accent: "terracotta",
    categories: []
  },

  religion: {
    name: "Religion",
    section: "gk",
    type: "GK",
    accent: "soft-yellow",
    categories: [
      {
        name: "J1",
        topics: [
          { title: "Glaube & Zweifel, Gotteserkenntnis, JHWH & Theodizee", link: "religion/gottesfrage-und-theodizee.html" }
        ]
      }
    ]
  },

  geschichte: {
    name: "Geschichte",
    section: "gk",
    type: "GK",
    accent: "mauve",
    categories: [
      {
        name: "J1",
        topics: [
          { title: "Nation, Revolution 1848/49, Reichsgründung & Bismarck", link: "geschichte/nation-revolution-kaiserreich.html" }
        ]
      }
    ]
  },

  geographie: {
    name: "Geographie",
    section: "gk",
    type: "GK",
    accent: "sage-green",
    categories: []
  },

  /* ═══════ ORCHIDEENFACH ═══════ */

  psychologie: {
    name: "Psychologie",
    section: "orchidee",
    type: "Wahlfach",
    accent: "lavender",
    categories: [
      {
        name: "J1",
        topics: [
          { title: "Psychisches System, Methoden, Paradigmen & Wahrnehmung", link: "psychologie/grundlagen-paradigmen-wahrnehmung.html" }
        ]
      }
    ]
  }
};
