const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'autovermietung.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS fahrzeuge (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    marke TEXT NOT NULL,
    modell TEXT NOT NULL,
    kategorie TEXT NOT NULL,
    station TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS kunden (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    kundenart TEXT NOT NULL,
    vorname TEXT NOT NULL,
    nachname TEXT NOT NULL,
    geburtsdatum TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    passwort_hash TEXT NOT NULL,
    telefonnummer TEXT NOT NULL,
    strasse TEXT NOT NULL,
    hausnummer TEXT NOT NULL,
    plz TEXT NOT NULL,
    ort TEXT NOT NULL,
    geburtstags_optin INTEGER NOT NULL DEFAULT 0
  );
`);

const anzahl = db.prepare('SELECT COUNT(*) AS n FROM fahrzeuge').get().n;

if (anzahl === 0) {
  const einfuegen = db.prepare(
    'INSERT INTO fahrzeuge (marke, modell, kategorie, station) VALUES (?, ?, ?, ?)'
  );
  einfuegen.run('VW', 'Golf', 'Kompaktklasse', 'Bochum Hauptbahnhof');
  einfuegen.run('Skoda', 'Octavia Combi', 'Kombi', 'Bochum Hauptbahnhof');
  einfuegen.run('Kia', 'Sportage', 'SUV', 'Dortmund Flughafen');
}

module.exports = db;