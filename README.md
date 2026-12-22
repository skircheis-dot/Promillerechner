# Promillerechner

Ein Promillerechner als einzelne Webseite (HTML, CSS, JavaScript), gedacht fürs Handy. Er schätzt den Blutalkohol über den Abend und sagt, ab wann man voraussichtlich wieder bei 0,0 ‰ ist.

> **Nur eine Schätzung.** Der Rechner ersetzt keinen Atem- oder Bluttest. Ob du fahren darfst, kann er nicht sagen. Im Zweifel: nicht fahren. Haftung, Datenschutz und Marken: siehe [Rechtliches](#rechtliches).

## Was er kann

- **Heute**: jedes Getränk mit Uhrzeit. Oben steht groß der geschätzte Wert von *jetzt* mit Spanne, darunter die Kurve des Abends und die Uhrzeiten für unter 0,5 ‰, unter 0,3 ‰ und nüchtern. Der gelbe Plus-Knopf trägt von jeder Seite aus ein Getränk oder Essen ein, Vertipper lassen sich rückgängig machen
- **Planen**: grob „3 Bier von 19 bis 22 Uhr“, zum Planen vorher oder Nachrechnen hinterher
- **Ergebnis** (Tipp auf die Kurve): Höchstwert, Spannen, Fahrt-Check, reiner Alkohol, große Kurve und „Geht noch eins?“, unter Heute zusätzlich „noch möglich: n Getränke“
- Große Getränkekarte (Bier, Wein, Sekt, Schnaps, Longdrinks, Cocktails), Glasgröße änderbar, eigene Mischungen mit mehreren Spirituosen
- **Essen** (über den Plus-Knopf): Mahlzeit aus rund 480 Gerichten in 35 Kategorien zusammenstellen (Imbiss, Berliner Küche, viele Länderküchen, Ketten wie McDonald's, Burger King, KFC, Subway, IKEA …), mit Suchfeld, auch halbe Portionen. Nicht gelistete Gerichte per Tellergröße selbst schätzen oder aus Bausteinen zusammensetzen. Kalorien und Fett bestimmen, wie stark das Essen die Aufnahme bremst. Die Nährwerte sind Näherungswerte
- **Alkohol und Gesundheit**: Risiken in eigenen Worten mit Quellen, Erste Hilfe bei Alkoholvergiftung, Hilfe und Beratung
- **Hell- und Dunkelmodus** nach der Einstellung des Handys oder fest gewählt, dazu eine größere Schrift
- **Mehrere Personen** auf einem Gerät: jede mit eigenem Profil, Tagebuch und Mischungen (alles lokal im Browser)
- **Tagebuch** für abgeschlossene Abende, mit **Auswertung der letzten 4 Wochen**, **Rückblick über 6 oder 12 Monate**, **Befinden am nächsten Tag** (Schlaf, Kater, Stimmung), Nachtragen vergangener Abende und druckbarem **Protokoll** (Zeitraum wählbar, als PDF sicherbar)
- **Mehr**: Profil (Größe, Gewicht, Alter, Gewohnheit, Personen), Standardprofil für neue Personen, Darstellung, Speicher & Backup, Kurzanleitung und Rechtliches. Beim ersten Start fragt die App nach dem Profil
- **Speicherort**: Die Daten bleiben auf dem Gerät und lassen sich in eine Datei sichern. Ein Abgleich über Dropbox oder Google Drive (App-Ordner im eigenen Konto, kein Server) ist vorbereitet und erscheint in der App erst, wenn er eingerichtet ist: [docs/CLOUD.md](docs/CLOUD.md)
- **Testlabor**: Einordnung gegen von Hand abgefragte Werte eines anderen, unabhängigen Online-Rechners (promillerechner.de, Stand 10.12.2026; keine Verbindung, nur Vergleichszahlen, siehe Rechtliches) und gegen über 20 Studienfälle (Männer, Frauen, Alter, Essen), dazu Prüfungen zum Zeitpunkt der Spitze und zum Abbau. Quellen: [docs/QUELLEN.md](docs/QUELLEN.md)

## Modell, kurz

- Körperwasser: mit Körperfett aus der fettfreien Masse, sonst Mittel aus Watson und Seidl (im ungünstigen Fall der kleinere Wert)
- Promille = 0,8 · Alkohol (g) / (1,055 · Körperwasser)
- Simulation Minute für Minute: Magen → Blut, je nach Mageninhalt schneller oder langsamer, Abbau nach Michaelis-Menten
- Starke Getränke (ab 15 %) bekommen eine kurze Anflutungsspitze
- Bier geht etwas langsamer ins Blut (Mitchell 2014)
- Restalkohol: Getränke und Essen früherer Tagebuch-Abende (bis 48 h) rechnen mit, die Kurve beginnt beim neuen Abend
- Wahrscheinlicher Wert realistisch fürs Profil: Frauen bauen etwas schneller ab. Der ungünstige Fall rechnet ohne diesen Vorteil
- Abbaurate nach Trinkgewohnheit (0,13–0,16 ‰/h). Die Gewohnheit passt sich automatisch an: gleitende Wochenmenge aus dem Tagebuch (Zeitkonstante 2 Wochen, angelehnt an den Rückgang des Enzyms CYP2E1), nach unten begrenzt auf „selten“. Der ungünstige Fall rechnet bewusst vorsichtig

## Änderungen

Aktuelle Version: **1.3.15**. Die App ist noch in Entwicklung: Jede Änderung erhöht nur die letzte Stelle (1.3.x). Die mittlere Stelle steigt nur nach ausdrücklicher Freigabe, eine neue erste Stelle gibt es nur bei einem großen Umbau. Die Einträge vor 1.0.0 (11.12. und 12.12.) sind die Vorgeschichte.

> **Hinweis zu den Versionsnummern:** Am 12.12.2026 wurden fünf Versionen rückwirkend umbenannt. Sie waren zu schnell hochgezählt, obwohl die App noch in Entwicklung ist. Inhalte und Code sind gleich geblieben, nur die Nummern haben sich geändert. Die Titel der Pull Requests sind angepasst. In den Commit-Titeln auf `main` stehen noch die alten Nummern, weil sich veröffentlichte Commits nicht ändern lassen, ohne die Historie umzuschreiben.
>
> | alt | neu | Inhalt | PR |
> |---|---|---|---|
> | 1.4.0 | 1.3.1 | neue Optik im iOS-Stil | #1 |
> | 1.5.0 | 1.3.2 | Getränk in zwei Schritten wählen | #2 |
> | 1.6.0 | 1.3.3 | Rechnung an Studien geschärft | #3 |
> | 1.7.0 | 1.3.4 | Rückblick, Befinden, Alkohol und Gesundheit | #4 |
> | 1.7.1 | 1.3.5 | Essensabbau und Bier-Anteil wieder entfernt | #5 |

**1.3.15 (22.12.2026)**
- **Leiste unten wieder ganz im Bild** (Claude-Version auf dem iPhone): Dort reicht die Seite bis unter den Home-Balken, erfährt aber nicht, wie viel Platz der braucht. Die untere Hälfte der neuen Leiste lag genau in dieser Zone. Jetzt hält die App dort selbst Abstand und misst zusätzlich, ob unten etwas abgeschnitten ist. Das gilt auch für die Blätter, die Meldungen und die Leiste beim Essen. Nachgestellt und geprüft im Browser, auf einem echten iPhone noch nicht
- Auch kurze Seiten lassen sich jetzt ein kleines Stück ziehen. So soll nur der Inhalt federn und nicht die ganze Seite samt Leiste
- Die Webseite und die App vom Home-Bildschirm sehen aus wie vorher, Rechnung und Daten sind unverändert. Rechtliches, Quellen und Kurzanleitung geprüft, inhaltlich keine Änderung

**1.3.14 (22.12.2026)**
- **Layout von Grund auf neu**, alle Funktionen bleiben: flache Seiten mit klarer Rangfolge statt vieler Karten, eigene Farben für Hell und Dunkel, größere Tippflächen und stärkere Kontraste. Die Kurve des Abends steht jetzt direkt unter dem großen Wert und wechselt mit der Höhe die Farbe. Grün heißt dabei nur niedriger Wert, nicht fahrtüchtig
- **Neuer Aufbau**: unten **Heute** (früher Detail), **Planen** (früher Schnell), ein Plus-Knopf, **Tagebuch** und **Mehr** (früher das Zahnrad). Essen und Ergebnis sind keine eigenen Reiter mehr: Essen öffnet sich über das Plus, das Ergebnis mit einem Tipp auf die Kurve
- **Rückgängig**: Nach dem Eintragen und Löschen von Getränken und Mahlzeiten lässt sich der letzte Schritt ein paar Sekunden lang zurücknehmen
- Eingaben öffnen sich als Blatt von unten, das man wieder nach unten wegwischen kann. Die Zurück-Geste (und die Zurück-Taste bei Android) schließt erst das Blatt oder die Unterseite, statt gleich die App zu verlassen. Die zuletzt genutzten Getränke stehen als Knöpfe unter der Kurve. Beim Scrollen bleibt der Wert in einer schmalen Zeile oben stehen
- **Essen**: Suche und Kategorien führen in dieselbe Liste. **Tagebuch**: Umschalter zwischen Abende und Auswertung, Monatsüberschriften in der Liste
- „Wozu dieser Reiter?“ ist jetzt ein Fragezeichen oben rechts, beim ersten Besuch einer Seite ist die Erklärung weiter offen
- „Abend abschließen“ ist nicht mehr rot (weiter zweimal tippen). Rot steht nur noch für hohe Werte, Warnungen und das Löschen
- Dropbox und Google Drive erscheinen erst, wenn sie eingerichtet sind, statt als „noch nicht eingerichtet“ in der Auswahl zu stehen
- „Getränke aus Planen übernehmen“ erscheint nur noch, solange der Abend leer ist, und lässt sich zurücknehmen
- App-Symbol neu gezeichnet, neue Willkommensseite
- **Rechnung unverändert**: 120 zufällige Abende in alter und neuer Fassung gerechnet, keine Abweichung
- Gestaltung in eine eigene Datei `src/style.css` ausgelagert. Kurzanleitung, Rechtliches (App und docs/RECHTLICHES.md) und README angepasst, Quellen geprüft (keine Änderung)

**1.3.13 (19.12.2026)**
- Essen: Gerichte, die nicht in der Liste stehen, lassen sich jetzt eintragen. Unter „Nicht dabei? Selbst schätzen oder zusammensetzen“ gibt es zwei Wege: Name plus Tellergröße (Snack, kleiner, normaler, großer Teller, Haken für paniert/frittiert/viel Soße) oder ein Baukasten mit rund 50 Bausteinen (Fleisch, Fisch, Veggie, Beilagen, Soßen, Nachtisch). Selbst geschätzte Gerichte werden gemerkt und tauchen in der Suche auf. Findet die Suche nichts, bietet sie das Selbstschätzen direkt an. Kurzanleitung, Rechtliches und Quellen angepasst

**1.3.12 (18.12.2026)**
- Profil: Die Beispiele bei der Trinkgewohnheit nennen jetzt nicht mehr nur Bier, sondern auch Wein, Sekt, Schnaps und Longdrinks. Die Grammgrenzen und die Rechnung bleiben gleich

**1.3.11 (18.12.2026)**
- Jeder Reiter (Essen, Schnell, Detail, Ergebnis, Tagebuch) hat unter dem Titel eine kurze Erklärung, wozu er da ist. Beim ersten Besuch offen, danach eingeklappt („Wozu dieser Reiter?“, antippen zum Aufklappen). Kurzanleitung angepasst

**1.3.10 (18.12.2026)**
- Einstellungen: **„Alle Daten löschen“** steht jetzt als großer roter Knopf ganz unten in der Liste, statt versteckt auf einer eigenen Seite „Daten“. Weiterhin zweimal tippen zum Bestätigen. Kurzanleitung, Rechtliches (App und docs/RECHTLICHES.md) angepasst

**1.3.9 (13.12.2026)**
- Restalkohol: Abende aus dem Tagebuch (bis 48 h zurück) laufen beim nächsten Abend in der Rechnung mit, wenn im ungünstigen Fall noch etwas übrig sein kann. Der neue Abend startet dann nicht mehr bei 0. Das Ergebnis zeigt „Restalkohol zu Beginn“ mit Bereich, auch ohne neues Getränk. Kurzanleitung und Rechtliches angepasst

**1.3.8 (12.12.2026)**
- Ergebnis: neue aufklappbare Erklärung „Wahrscheinlich, günstig, ungünstig: Was heißt das?“, mit den Annahmen beider Grenzen und dem Hinweis, dass auch der ungünstige Fall keine feste Obergrenze ist. Kurzanleitung angepasst

**1.3.7 (12.12.2026)**
- Umbenennung der Versionen nachvollziehbar gemacht: Hinweis mit Zuordnungstabelle alt → neu hier im README, Titel der Pull Requests #1 bis #5 mit der neuen Nummer und „(früher …)“

**1.3.6 (12.12.2026)**
- **Essen nur im Reiter Essen ändern**: Oben im Reiter Essen steht jetzt „Heute Abend gegessen“ mit allen eingetragenen Mahlzeiten (antippen zum Ändern, Uhrzeit anpassen, löschen). Nach „Zum Abend hinzufügen“ bleibt man im Reiter Essen und sieht das Gericht dort
- **Detailmodus**: Getränke und Essen stehen getrennt. Essen wird dort nur angezeigt, „+ Essen“ und „Im Reiter Essen ändern“ führen in den Reiter Essen. Das alte Schnellauswahl-Fenster für Essen im Detailmodus ist entfallen
- Versionsnummern rückwirkend entschleunigt (siehe Hinweis oben), Kurzanleitung angepasst

**1.3.5 (12.12.2026)**
- Korrektur der Rechnung: Der schnellere Abbau nach dem Essen und der Bier-Anteil von 90 % aus 1.3.3 sind wieder entfernt. Zusammen haben sie den wahrscheinlichen Wert an echten Abenden mit Bier und Essen deutlich zu niedrig gerechnet (Vergleich mit eigenen Messungen), und die Spanne bei „nüchtern“ wirkte dadurch übertrieben breit
- Der ungünstige Fall ändert sich dadurch nicht. Körperwasser nach Watson/Seidl, Frauen-Abbau und die Testlabor-Tabellen bleiben

**1.3.4 (12.12.2026)**
- **Rückblick** im Tagebuch: Gramm pro Woche als Balken über 6 oder 12 Monate (Farben wie die Auswertung), Schnitt, Wochen ohne Eintrag, Wochen ab 94 g, Trend und Monate im Überblick
- **Befinden am nächsten Tag**: Schlaf, Kater und Stimmung pro Abend, freiwillig. Das Tagebuch fragt ein paar Stunden nach dem Abend danach. Der Rückblick zeigt ab 3 Abenden, wie oft Kater, schlechter Schlaf und schlechte Stimmung nach wenig, mittel oder viel Alkohol vorkamen. Im Protokoll steht das Befinden bei der Notiz
- Neue Seite **Alkohol und Gesundheit** (Einstellungen): keine sichere Menge, Krebs, Herz und Kreislauf, Leber, Gehirn/Schlaf/Psyche, akute Gefahren, besondere Gruppen, Kalorien, Hilfe und Beratung mit Rufnummern zum Antippen
- **Notfall**: Erste Hilfe bei Alkoholvergiftung mit 112-Knopf. Rechnet die App im ungünstigen Fall 2 ‰ oder mehr, erscheint im Ergebnis ein Warnhinweis
- **Essen landet zuverlässig im Abend**: Sobald etwas zusammengestellt ist, erscheint unten über den Reitern eine Leiste mit „Zum Abend“. Wer den Reiter wechselt, bekommt das Essen automatisch in den Abend übernommen. Vorher lag der Knopf oft hinter der Tab-Leiste, und das Essen ging verloren
- **Tab-Leiste bleibt am unteren Rand**: Nur noch der Inhalt scrollt, nicht die ganze Seite, damit Safari die Leiste beim Ein- und Ausblenden seiner Bedienelemente nicht mehr verschiebt. Die Seite nutzt jetzt den ganzen Bildschirm samt sicherer Ränder (viewport-fit)
- Kurzanleitung, Rechtliches und Quellen (WHO, IARC, DGE 2024 u. a.) angepasst

**1.3.3 (12.12.2026)**
- **Rechnung an Studien geschärft**, der wahrscheinliche Wert ist jetzt realistischer fürs eigene Profil: Körperwasser als Mittel aus Watson und Seidl (bei hohem BMI deutlich genauer), Frauen bauen etwas schneller ab, Essen beschleunigt den Abbau bis +25 %, Bier geht langsamer ins Blut und kommt zu 90 % an. Die Getränkeart wirkt vor allem bei leerem Magen
- Der **ungünstige Fall** bleibt vorsichtig: kleineres Körperwasser, kein Frauen- oder Essensvorteil beim Abbau, Bier zu 100 %. Bei hohem BMI wird er strenger
- **Testlabor**: neue Prüfungen zum Zeitpunkt der Spitze (Mitchell 2014, Klockhoff 2002) und zum Abbau (Frauen, Essen). Studienfälle im Mittel −1 % ±10 % statt +3 % ±13 %
- Hinweise zu den Vergleichswerten eines anderen Anbieters (promillerechner.de) rechtlich klarer gefasst: fremdes Angebot, keine Verbindung, Rechte beim Inhaber, nur von Hand abgefragte Vergleichszahlen
- Quellen (Seidl 2000, Maskell 2019, Ramchandani 2001, Jones & Andersson 1996, Dettling, Luger 2024 u. a.), Kurzanleitung und Rechtliches angepasst

**1.3.2 (12.12.2026)**
- **Getränk wählen in zwei Schritten**: Ein Tipp aufs Getränkefeld öffnet ein Blatt mit großen Kategorie-Kacheln (Bier, Wein & Co, Longdrinks & Spritz, Cocktails, Schnaps & Likör, Eigenes), danach die Liste der Sorten mit % und Menge. Gilt im Detailmodus, im Schnellmodus und beim Nachtragen
- Kurzanleitung angepasst

**1.3.1 (12.12.2026)**
- **Neue Optik** im iOS-Stil, alle Funktionen bleiben: einheitliche Strich-Icons statt Emojis, großer Titel je Reiter, schwebende Tab-Leiste aus Milchglas, neutralere Farben (Hell auf iOS-Grau, Dunkel auf echtem Schwarz), runde Ziffern für die Werte
- Ergebnis als **Hero-Karte**: großer Wert, kleine Kurve (antippen springt zur großen Kurve), Fahrt-Check als Status-Pille, „unter 0,5 / 0,3 / nüchtern“ als drei Kacheln
- Streifen auf Schnell/Detail: großer Jetzt-Wert, daneben Höchstwert und nüchtern
- Getränkeliste im Detailmodus wie eine iOS-Liste mit farbigen Symbolkacheln, Uhrzeit rechts, kleines Kreuz zum Löschen
- Einstellungen mit farbigen Symbolkacheln; Kurzanleitung an die neue Oberfläche angepasst

**1.3.0 (12.12.2026)**
- Tagebuch: **Abend nachtragen** (Datum, Von/Bis, Magen, Getränke), fließt in Auswertung und Protokoll ein
- Kurzanleitung, Rechtliches und Quellen an die neuen Funktionen angepasst

**1.2.0 (12.12.2026)**
- Tagebuch: **Auswertung „Deine letzten 4 Wochen“** mit Gramm pro Woche, Einordnung nach Leitlinie (Farbleiste), Rauschabende, Trend, Kalorien und Leber-Abbauzeit. Richtwerte, keine Diagnose
- Quellen: kanadische Alkohol-Leitlinie (CCSA 2023), Empfehlungen der DHS (2023)

**1.1.0 (12.12.2026)**
- Tagebuch: **Protokoll drucken** für einen wählbaren Zeitraum (Tabelle mit Zusammenfassung, als PDF sichern möglich), z. B. für Arzt oder Beratung

**1.0.0 (12.12.2026)**
- Erste nummerierte Version: Stand von allem darunter. Versionsnummer steht in der App unter Einstellungen › Über

**12.12.2026 (spät)**
- Kurve besser lesbar: höher, kräftigere Spanne mit gestrichelten Rändern, dicke Hauptlinie, Raster mit Beschriftung, Legende
- Manifest-Farbe ans neue Design angepasst

**12.12.2026 (abends)**
- Einstellungen als Kategorienliste: **Kurzanleitung** mit Beispielen, Profil, Darstellung (Hell/Dunkel/Auto, Textgröße, Startseite), Speicher & Backup (aus dem Tagebuch hierher verschoben), Neue Personen, Daten (alles löschen), **Rechtliches**, Über
- Neu: Rechtliches mit Haftungsausschluss, gesetzlichen Grenzen, Datenschutz, Marken und Nährwerten, Quellen und Urheberrecht, Hilfe bei Alkoholproblemen
- Fahrt-Check: neutralere Wortwahl („Rechnerisch ok“, „Auch im ungünstigen Fall…“) und Hinweis, dass es keine Freigabe zum Fahren ist
- Vergleich mit promillerechner.de sachlich neu formuliert (Abfragewerte, Stand, keine Verbindung)
- Rote Markierung am Zahnrad, wenn die letzte Sicherung länger als 14 Tage her ist

**12.12.2026**
- Neues Design: Tab-Leiste unten, mehr Luft, weiche Karten, großes Ergebnis
- Eigener **Ergebnis**-Reiter mit immer sichtbarer Kurve; auf Schnell und Detail ein Streifen oben mit Jetzt, Höchstwert und Nüchtern
- Schnell zeigt wie Detail zuerst den aktuellen Wert, der Höchstwert steht mit Uhrzeit darunter
- Detail: „Noch möglich“ zeigt, wie viele weitere Getränke noch passen (bis zur Fahrt oder unter 0,5 ‰)
- Profil ist in die Einstellungen gewandert und wird beim ersten Start als Willkommensfenster abgefragt
- „Ich will fahren“ ist einklappbar, „Abend abschließen“ ist ein großer roter Knopf am Seitenende

**11.12.2026**
- Hell-/Dunkelmodus nach Handy-Einstellung
- Essen: Suchfunktion, Auswahlmenüs, rund 480 Gerichte (Länderküchen, Ketten)
- Mehrere Personen auf einem Gerät, Speicherort wählbar (Dropbox, Google Drive), Willkommensfenster und Einstellungen
- Als Web-App auf dem Home-Bildschirm installierbar (GitHub Pages, Offline-Speicher)
- Adaptive Trinkgewohnheit aus dem Tagebuch (Zeitkonstante 2 Wochen)
- Modell an Studien angepasst, Testlabor erweitert, Quellen und Vorlage für Messungen

## Rechtliches

Kurzfassung (ausführlich in [docs/RECHTLICHES.md](docs/RECHTLICHES.md) und in der App unter Mehr › Rechtliches). Das ist keine Rechtsberatung.

- **Keine Haftung für Ergebnisse**, soweit gesetzlich zulässig. Schätzung, kein Messgerät, keine Aussage zur Fahrtüchtigkeit. Farben zeigen nur die Höhe des geschätzten Werts, auch Grün ist keine Freigabe zum Fahren.
- **Datenschutz**: kein Konto, kein Tracking, keine Werbung. Daten bleiben im Browser. Ein Abgleich über den eigenen Dropbox- oder Google-Drive-Ordner ist freiwillig und nur möglich, wenn er eingerichtet ist.
- **Gesundheitsinfos**: allgemeine Informationen in eigenen Worten, keine medizinische Beratung. Der Notfallhinweis beruht nur auf der Schätzung, maßgeblich ist der Zustand der Person, im Zweifel 112.
- **Marken**: Namen von Ketten und Produkten sind Marken ihrer Inhaber und dienen nur zur Bezeichnung von Speisen. Keine Verbindung zu diesen Unternehmen, keine Logos. Nährwerte sind eigene grobe Schätzungen.
- **Vergleichswerte**: promillerechner.de ist ein Angebot eines anderen, unabhängigen Anbieters. Diese App steht in keiner Verbindung zu diesem Angebot und wird von dort weder unterstützt noch geprüft. Alle Rechte an jenem Angebot (Name, Inhalte, Rechenverfahren) liegen bei dessen Inhaber, nicht beim Urheber dieser App. Genannt wird es nur, um die Herkunft einzelner Vergleichszahlen anzugeben. Diese Zahlen wurden am 10.12.2026 von Hand mit den genannten Eingaben abgefragt. Übernommen wurden keine Texte, Grafiken, Quelltexte, Datenbestände oder Rechenverfahren. Die Gegenüberstellung ist weder Bewertung noch Werbung und sagt nichts darüber aus, welcher Rechner richtiger liegt. Die Werte dort können sich inzwischen geändert haben.
- **Lizenz**: Zurzeit ist keine Open-Source-Lizenz gewählt. Der Quelltext ist einsehbar, alle Rechte bleiben beim Urheber.

## Benutzen

`index.html` im Browser öffnen, fertig. Daten bleiben lokal im Browser (localStorage). Auf dem iPhone in Safari öffnen, Teilen-Symbol, „Zum Home-Bildschirm“: dann läuft sie wie eine App.

## Selbst ändern

Quelltext liegt in `src/`:

- `src/engine.js` – die Rechnung
- `src/ui.html` – Oberfläche, Getränke- und Speisekarte
- `src/style.css` – Gestaltung (Farben, Abstände, Schrift)
- `icons/icon.svg` – App-Symbol als Vorlage für die PNG-Dateien daneben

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
