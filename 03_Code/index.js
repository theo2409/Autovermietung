const express = require('express');
const db = require('./db');

const app = express();
const port = 3000;
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('Autovermietung läuft!');
});

app.get('/fahrzeuge', (req, res) => {
  const fahrzeuge = db.prepare('SELECT * FROM fahrzeuge').all();
  res.json(fahrzeuge);
});

app.post('/registrieren', (req, res) => {
  const d = req.body;
  try {
    db.prepare(`
      INSERT INTO kunden (kundenart, vorname, nachname, geburtsdatum, email,
        passwort_hash, telefonnummer, strasse, hausnummer, plz, ort, geburtstags_optin)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      d.kundenart, d.vorname, d.nachname, d.geburtsdatum, d.email,
      'NOCH_KEIN_HASH', // Platzhalter, bcrypt kommt später
      d.telefonnummer, d.strasse, d.hausnummer, d.plz, d.ort,
      d.geburtstags_optin ? 1 : 0
    );
    res.send('Registrierung gespeichert.');
  } catch (fehler) {
    res.status(400).send('Fehler: ' + fehler.message);
  }
});

app.listen(port, () => {
  console.log(`Server läuft auf http://localhost:${port}`);
});