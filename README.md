# Promillerechner

Ein Promillerechner als einzelne Webseite (HTML, CSS, JavaScript), gedacht fürs Handy. Er schätzt den Blutalkohol über den Abend und sagt, ab wann man voraussichtlich wieder bei 0,0 ‰ ist.

> **Nur eine Schätzung.** Der Rechner ersetzt keinen Atem- oder Bluttest. Ob du fahren darfst, kann er nicht sagen. Im Zweifel: nicht fahren.

## Was er kann

- **Schnell** und **Detail**: entweder grob „3 Bier von 19 bis 22 Uhr“ oder jedes Getränk mit Uhrzeit
- Große Getränkekarte (Bier, Wein, Sekt, Schnaps, Longdrinks, Cocktails), Glasgröße änderbar, eigene Mischungen mit mehreren Spirituosen
- **Essen**-Reiter: Mahlzeit aus Gerichten zusammenstellen (Döner, Grillwurst, Käsespätzle …), auch halbe Portionen. Kalorien und Fett bestimmen, wie stark das Essen die Aufnahme bremst
- Ergebnis mit Spanne (günstig / wahrscheinlich / sicher ab) und Kurve
- **Mehrere Personen** auf einem Gerät: jede mit eigenem Profil, Tagebuch und Mischungen (alles lokal im Browser)
- **Tagebuch** für abgeschlossene Abende, mit Sicherung als Datei
- **Speicherort wählbar**: nur auf dem Gerät, in Dropbox oder in Google Drive (App-Ordner im eigenen Konto, kein Server). Beim ersten Start fragt ein Fenster danach, in den Einstellungen (⚙️) lässt sich der Ort ändern. Dort legst du auch das Standardprofil für neue Personen fest. Einrichtung: [docs/CLOUD.md](docs/CLOUD.md)
- **Testlabor**: Vergleich mit promillerechner.de und mit über 20 Studienfällen (Männer, Frauen, Alter, Essen). Quellen: [docs/QUELLEN.md](docs/QUELLEN.md)

## Modell, kurz

- Körperwasser nach Watson, wahlweise aus dem Körperfett
- Promille = 0,8 · Alkohol (g) / (1,055 · Körperwasser)
- Simulation Minute für Minute: Magen → Blut, je nach Mageninhalt schneller oder langsamer, Abbau nach Michaelis-Menten
- Starke Getränke (ab 15 %) bekommen eine kurze Anflutungsspitze
- Abbaurate nach Trinkgewohnheit (0,13–0,16 ‰/h). Die Gewohnheit passt sich automatisch an: gleitende Wochenmenge aus dem Tagebuch (Zeitkonstante 2 Wochen, angelehnt an den Rückgang des Enzyms CYP2E1), nach unten begrenzt auf „selten“. „Sicher ab“ rechnet bewusst vorsichtig

## Benutzen

`index.html` im Browser öffnen, fertig. Daten bleiben lokal im Browser (localStorage).

## Selbst ändern

Quelltext liegt in `src/`:

- `src/engine.js` – die Rechnung
- `src/ui.html` – Oberfläche, Getränke- und Speisekarte

Nach Änderungen neu bauen (braucht Node.js):

```
node build.js
```

## Mitmachen: Messungen melden

Das Modell ist nur so gut wie die Daten dahinter. Wenn du eine Blutprobe oder einen Atemtester-Verlauf hast und genau weißt, was du getrunken und gegessen hast, melde ihn über die Issue-Vorlage **Messung melden**. Details in [CONTRIBUTING.md](CONTRIBUTING.md).

## Grenzen

- Schätzung für gesunde Erwachsene, keine Messung und keine Fahrtauglichkeitsprüfung.
- Abbau und Spitzenwert streuen zwischen Menschen stark. Medikamente, Lebererkrankungen, Schwangerschaft, Magen-Operationen und Müdigkeit sind nicht berücksichtigt.
- Das Testlabor zeigt offen, wo das Modell von den Studien abweicht.
