# Quellen und Annahmen

Die Studienfälle im Testlabor der App stammen aus diesen Arbeiten. Werte sind von g/L Blut in ‰ umgerechnet (÷ 1,055). Wo eine Studie etwas nicht angibt, steht die Annahme dabei. Alle Zahlen sind aus den Veröffentlichungen übernommen, bitte bei Verwendung im Original prüfen.

## Nüchtern, Männer, schnelle Gabe
- Mitchell et al. 2014, Alcohol Clin Exp Res: Bier und Spirituosen, Spitzenwerte nach Gewicht und Getränk. Bier-Aufnahme etwas langsamer als bei Spirituosen, daher `ka` 0,9 für Biere im Modell.
- Jones 1991 / 1997 / 2010: Konzentrationsverläufe nach Whisky, Bier, Wein, mit und ohne Mahlzeit. Mittlerer Abbau etwa 0,15 g/L/h (Streuung 0,10-0,25). Jones, Jonsson, Neri 1991, J Forensic Sci 36:376: Männer, 0,8 g/kg Ethanol mit Orangensaft verdünnt, in 30 Minuten getrunken (laut Abstract), Spitzenwert im Mittel nach dem Trinkende; Profil im Testlabor ist eine Annahme.
- Klockhoff et al. 2002: 12 Frauen, Mittel 40 Jahre, 78 kg, 1,66 m, 0,30 g/kg als 95-%-Bolus, nüchtern: Cmax 0,577 g/L, tmax 30 min, Abbau 0,139 g/L/h.

## Alter und Geschlecht
- Studie mit 113 Personen (PMC3400212), 30 g in 15 Minuten, nüchtern, Atemmessung: Männer 22/42/66 Jahre (80,9/93,1/88,6 kg) 0,058-0,060 %; Frauen 22/42/69 Jahre (60,9/67,9/70,7 kg) 0,081-0,098 %. Der Anstieg bei älteren Frauen fließt als Körperwasser-Abschlag in `wasserFrau()` ein (−0,13 % je Jahr über 25).
- Goist und Sutker 1985: Frauen haben höhere Spitzen pro kg, ähnliche pro Liter Körperwasser.

## BMI
- Antwerpener Studie (50 Freiwillige, 0,4 g/kg): Verteilungsvolumen (L/kg) Männer = 0,8202 − 0,0090·BMI, Frauen = 0,7772 − 0,0099·BMI. Die BMI-Abhängigkeit des Modells (Watson, Körperfett) liegt in dieser Größenordnung.

## Essen
- Fisher et al. 2020 (21 Personen, 0,3 g/kg Frauen / 0,35 g/kg Männer, 69,7 kg): Spitze nüchtern 0,064 %, nach 210-kcal-Snack 0,047 % (−25 %), nach 635-kcal-Mahlzeit 0,020 % (−68 %).
- Pepino et al. 2007 (Frauen, 0,4 g/kg, 12 h nüchtern; Frühstück ~530 kcal 60 min vorher): nullipar 0,84 → 0,46 g/L; stillend nicht verwendet. Alter angenommen.
- Kechagias et al. 1999 (10 Männer, 26 J., 81,9 kg, 0,30 g/kg als 20-%-Lösung): nüchtern 0,438 g/L, nach 762-kcal-Frühstück 0,175 g/L. Größe 180 cm angenommen.
- Ramchandani et al. 2001: Essen beschleunigt den Abbau um rund 25 %. Im Modell nur über die Aufnahme berücksichtigt, nicht zusätzlich.

## Getränke
- Marczinski und Fillmore: Diät-Mixer geben etwa 18 % höhere Spitzen als zuckerhaltige.
- Roberts und Robinson 2007; Ridout et al. 2003: Kohlensäure beschleunigt die Aufnahme, bei Sekt nur kurz. Im Modell `ka` 1,1-1,2.

## Vergleichswerte eines Drittanbieters
Das Testlabor stellt zur Einordnung einige Ausgabewerte des Online-Rechners promillerechner.de daneben. Sie wurden am 10.12.2026 von Hand mit den im Testlabor genannten Eingaben abgefragt. Es wurden keine Texte, Grafiken, Quelltexte oder Datenbestände von dort übernommen, und es besteht keine Verbindung zu dem Angebot. Die Werte können sich dort inzwischen geändert haben, und es ist keine Bewertung. Bei vollem Magen rechnet dieses Modell mit einer stärkeren Bremswirkung des Essens, weil die Studien oben das zeigen. Für „sicher ab“ wird der Essenseffekt halbiert.

## Auswertung im Tagebuch
- Canada's Guidance on Alcohol and Health (CCSA, 2023): 1–2 Standardgetränke pro Woche niedriges Risiko, 3–6 mäßig (u. a. höheres Krebsrisiko), ab 7 deutlich erhöht (Herz-Kreislauf-Erkrankungen). Ein kanadisches Standardgetränk entspricht 13,45 g reinem Alkohol, daraus die Grenzen von etwa 27 g und 94 g pro Woche in der App.
- DHS, Empfehlungen zum Umgang mit Alkohol (Positionspapier, beschlossen am 21.09.2023): Empfehlungen auf Basis risikoarmer Trinkmengen werden nicht mehr aufrechterhalten, Konsum sollte reduziert werden. Deshalb zeigt die App keine „erlaubte Restmenge“ und nutzt die frühere Grenze von 24 g/12 g pro Tag nicht mehr.
- Rauschkonsum: 4 oder mehr Getränke zu je 10 g bei Frauen, 5 oder mehr bei Männern (Ärzteblatt zu den DHS-Empfehlungen). In der App 40 g bzw. 50 g pro Abend.
- Kalorien: 7 kcal pro Gramm Alkohol (üblicher Näherungswert). Abbauzeit der Leber: grob 0,1 g pro kg Körpergewicht und Stunde, eine eigene Überschlagsrechnung mit großer Streuung.
- Es werden nur Grenzwerte und Kernaussagen mit eigenen Worten genutzt, keine Texte oder Grafiken. Stand der Prüfung: 12.12.2026.

## Bekannte Schwächen
- Die Streuung zwischen Personen ist größer als jeder Modellfehler, die Studienfälle sind Mittelwerte.
- Wenige ältere Frauen, kaum Übergewichtige, keine Medikamente, keine Leberkranken.
- Essen wird nur über Kalorien und Fett beschrieben, nicht über Zusammensetzung und Zeitpunkt.
- Atemwerte (US-Studien in %) wurden wie Blutwerte behandelt.

## Trinkgewohnheit und Abbaurate
- Hispard/Menez et al.: CYP2E1-Aktivität sinkt nach Entzug mit Halbwertszeit ca. 2,5 Tage, nach 8 bzw. 21 Tagen Kontrollniveau (Alkoholkranke). Grundlage für die Zeitkonstante der adaptiven Gewohnheit (im Modell bewusst langsamer, 2 Wochen).
- Oneta et al., J Hepatol: Induktion durch 40 g/Tag über 4 Wochen und Rückgang nach Absetzen bei gesunden Männern (nur Abstract-Anfang gesehen).
- Alkoholkranke in der Entgiftung eliminieren schneller (Mittel ca. 0,23-0,25 g/L/h) als Gelegenheitstrinker, Scand J Clin Lab Invest 1989. Jones 1993, J Forensic Sci: Einfluss von Trinkgewohnheiten.
- Die Stufen 30/80/200/400 g pro Woche zu 0,13-0,16 ‰/h sind eine Schätzung ohne direkte Studie für Normaltrinker.
