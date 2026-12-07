# Datenmodell
## Entitäten
### Kunde

| Feld | Typ | Hinweis |
|---|---|---|
| id | Zahl | eindeutig, automatisch vergeben |
| vorname | Text | Pflicht |
| nachname | Text | Pflicht |
| geburtsdatum | Datum | Pflicht, für Geburtstagsmails nur mit Opt-in |
| email | Text | Pflicht, eindeutig |
| passwort_hash | Text | nie im Klartext speichern |
| telefonnummer | Text | Pflicht, internationales Format |
| strasse | Text | Pflicht |
| hausnummer | Text | Pflicht |
| plz | Text | Pflicht, 5 Ziffern |
| ort | Text | Pflicht |
| geburtstags_optin | Ja/Nein | Standard: Nein |
| kundenart | Text | Privat oder Geschäftskunde |
### Fahrzeug

| Feld | Typ | Hinweis |
|---|---|---|
| id | Zahl | eindeutig, automatisch vergeben |
| marke | Text | Pflicht |
| modell | Text | Pflicht |
| kategorie | Text | z. B. Kleinwagen, Kombi, SUV |
| kennzeichen | Text | eindeutig |
| station_id | Zahl | Verweis auf Station |
### Station

| Feld | Typ | Hinweis |
|---|---|---|
| id | Zahl | eindeutig, automatisch vergeben |
| name | Text | Pflicht, z. B. Bochum Hauptbahnhof |
| strasse | Text | Pflicht |
| hausnummer | Text | Pflicht |
| plz | Text | Pflicht, 5 Ziffern |
| ort | Text | Pflicht |
### Buchung

| Feld | Typ | Hinweis |
|---|---|---|
| id | Zahl | eindeutig, automatisch vergeben |
| kunde_id | Zahl | Verweis auf Kunde |
| fahrzeug_id | Zahl | Verweis auf Fahrzeug |
| abholung_station_id | Zahl | Verweis auf Station |
| rueckgabe_station_id | Zahl | Verweis auf Station |
| abholung_datum | Datum und Uhrzeit | Pflicht |
| rueckgabe_datum | Datum und Uhrzeit | Pflicht, nach Abholung |
| status | Text | z. B. reserviert, aktiv, abgeschlossen, storniert |
## Beziehungen

- Ein Kunde kann viele Buchungen haben.
- Ein Fahrzeug kann in vielen Buchungen vorkommen, aber nur eine Buchung pro Zeitraum.
- Eine Buchung hat genau einen Kunden und genau ein Fahrzeug.
- Eine Station kann Abholort und Rückgabeort für viele Buchungen sein.
- Ein Fahrzeug steht an einer Station.

## Offen


## Verfügbarkeit

- Die Anzeige zeigt nur Fahrzeuge, die im gewünschten Zeitraum frei sind.
- Der Server prüft beim Speichern einer Buchung erneut, ob das Fahrzeug frei ist.

## Buchungsablauf

1. Zeitraum und Station wählen
2. Freie Fahrzeuge anzeigen
3. Fahrzeug auswählen
4. Buchung prüfen und bestätigen
5. Zahlung (zunächst als Simulation)
6. Bestätigung per E-Mail