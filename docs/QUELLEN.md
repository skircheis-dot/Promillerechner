# Quellen und Annahmen

Die Studienfälle im Testlabor der App stammen aus diesen Arbeiten. Werte sind von g/L Blut in ‰ umgerechnet (÷ 1,055). Wo eine Studie etwas nicht angibt, steht die Annahme dabei. Alle Zahlen sind aus den Veröffentlichungen übernommen, bitte bei Verwendung im Original prüfen.

## Nüchtern, Männer, schnelle Gabe
- Mitchell et al. 2014, Alcohol Clin Exp Res (15 Männer, 0,5 g/kg in 20 min, nüchtern): Spitze Bier 0,503 / Wein 0,617 / Wodka-Tonic 0,774 g/L nach 62 / 54 / 36 min; Bier kommt dort zu 90 % im Blut an, relativ zu Spirituosen. Im Modell: Bier `ka` 0,7. Der Anteil 0,9 war in 1.3.3 eingebaut und ist seit 1.3.5 wieder entfernt, weil er bei eigenen Vergleichsmessungen mit Bier und Essen den Wert deutlich zu niedrig machte. Die Zeitpunkte stehen als eigene Prüfung im Testlabor.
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
- Ramchandani et al. 2001 (Alkohol-Clamp bei 0,5 g/L, 20 bzw. 8 Personen): Abbau nach 530-kcal-Frühstück +25 %, nach 550 kcal +45 %, egal ob fett-, eiweiß- oder kohlenhydratreich. Gemessen mit Alkohol per Infusion, nicht getrunken. In 1.3.3 als bis zu +25 % in der wahrscheinlichen Kurve eingebaut, seit 1.3.5 wieder entfernt: Zusammen mit dem Bier-Anteil lag die Mitte bei zwei eigenen Vergleichsmessungen (Bier und Essen) 0,16–0,21 ‰ zu niedrig, ohne beides 0,03–0,04 ‰ (nur Abstract gesehen).
- Jones, Jönsson, Kechagias 1997 (9 Männer, 0,3 g/kg): Spitze nüchtern 0,31 g/L, nach drei verschiedenen Frühstücken gleicher Kalorien 0,13–0,18 g/L. Die Zusammensetzung spielt kaum eine Rolle, darum rechnet das Modell nur mit Kalorien und Fett (nur Abstract gesehen).

## Körperwasser
- Watson et al. 1980: Körperwasser aus Geschlecht, Alter, Größe, Gewicht.
- Seidl, Jensen, Alt 2000, Int J Legal Med 114:71 (256 Frauen, 273 Männer, gemessenes Körper- und Blutwasser): r Frauen = 0,31223 − 0,006446·kg + 0,004466·cm, Männer = 0,31608 − 0,004821·kg + 0,004632·cm; in Trinkversuchen genauer als Watson (Abstract; Koeffizienten aus zwei übereinstimmenden Sekundärquellen, Original nicht eingesehen).
- Maskell et al. 2019, Forensic Sci Int 294:124 (173 Männer, 63 Frauen aus Trinkversuchen): Watson bei Männern sehr genau (0,00 ± 0,13 L/kg), bei Frauen schnitt die BMI-Formel nach Forrest am besten ab. Forrest wird nicht genutzt, weil die Koeffizienten für Frauen in den Quellen widersprüchlich sind.
- Im Modell ab 1.3.3: mit Körperfett die fettfreie Masse, sonst wahrscheinlich = Mittel aus Watson und Seidl, ungünstig = der kleinere Wert. Bei hohem BMI liegt Watson deutlich über Seidl.

## Abbau
- Jones & Andersson 1996, J Forensic Sci 41:922 (976 Männer, 114 Frauen): Abbau Frauen 0,214, Männer 0,189 g/L/h; steigt leicht mit der Konzentration (0,175 + 0,009·BAK).
- Dettling et al., Int J Legal Med (81 Frauen, 96 Männer, Trinkversuche): Extremwerte des Abbaus Frauen 0,115–0,260, Männer 0,096–0,241 g/kg/h.
- Luger 2024, Dissertation LMU München (19 Personen, Wodka über 1–3 h, venöse Blutproben): Abbau Frauen 0,190, Männer 0,153 ‰/h.
- Im Modell ab 1.3.3: Frauen +0,02 ‰/h in der wahrscheinlichen Kurve und im günstigen Fall, nicht im ungünstigen Fall.
- Mumenthaler et al. 2000 (27 Frauen): Km 0,096 g/L; Norberg et al. 2000: Km 0,027 g/L. Die Michaelis-Konstante im Modell (0,08 ‰) liegt am oberen Rand, der Ausklang wird also eher langsam gerechnet.
- Jones & Jönsson 1994 (12 Männer, wiederholte Versuche): 58 % der Streuung im Abbau liegen innerhalb derselben Person von Tag zu Tag. Deshalb bleibt der ungünstige Fall auch bei bekannter Gewohnheit nötig.

## Getränke
- Marczinski und Fillmore: Diät-Mixer geben etwa 18 % höhere Spitzen als zuckerhaltige.
- Die Getränkeart (`ka`) wirkt im Modell ab 1.3.3 nur anteilig zum leeren Magen: Die Messungen dazu sind nüchtern gemacht, mit Essen bestimmt der Magen das Tempo. Annahme, keine eigene Studie.
- Roberts und Robinson 2007; Ridout et al. 2003: Kohlensäure beschleunigt die Aufnahme, bei Sekt nur kurz. Im Modell `ka` 1,1-1,2.

## Vergleichswerte eines anderen Anbieters
Das Testlabor stellt zur Einordnung einige Ausgabewerte eines anderen Online-Rechners daneben. promillerechner.de ist ein Angebot eines anderen, unabhängigen Anbieters. Diese App steht in keiner Verbindung zu diesem Angebot und wird von dort weder unterstützt noch geprüft. Alle Rechte an jenem Angebot (Name, Inhalte, Rechenverfahren) liegen bei dessen Inhaber, nicht beim Urheber dieser App. Genannt wird es nur, um die Herkunft einzelner Vergleichszahlen anzugeben. Diese Zahlen wurden am 10.12.2026 von Hand mit den genannten Eingaben abgefragt. Übernommen wurden keine Texte, Grafiken, Quelltexte, Datenbestände oder Rechenverfahren. Die Gegenüberstellung ist weder Bewertung noch Werbung und sagt nichts darüber aus, welcher Rechner richtiger liegt. Die Werte dort können sich inzwischen geändert haben.

Zum Unterschied: Bei vollem Magen rechnet dieses Modell mit einer stärkeren Bremswirkung des Essens, weil die Studien oben das zeigen. Für den ungünstigen Fall wird der Essenseffekt halbiert.

## Auswertung im Tagebuch
- Canada's Guidance on Alcohol and Health (CCSA, 2023): 1–2 Standardgetränke pro Woche niedriges Risiko, 3–6 mäßig (u. a. höheres Krebsrisiko), ab 7 deutlich erhöht (Herz-Kreislauf-Erkrankungen). Ein kanadisches Standardgetränk entspricht 13,45 g reinem Alkohol, daraus die Grenzen von etwa 27 g und 94 g pro Woche in der App.
- DHS, Empfehlungen zum Umgang mit Alkohol (Positionspapier, beschlossen am 21.09.2023): Empfehlungen auf Basis risikoarmer Trinkmengen werden nicht mehr aufrechterhalten, Konsum sollte reduziert werden. Deshalb zeigt die App keine „erlaubte Restmenge“ und nutzt die frühere Grenze von 24 g/12 g pro Tag nicht mehr.
- Rauschkonsum: 4 oder mehr Getränke zu je 10 g bei Frauen, 5 oder mehr bei Männern (Ärzteblatt zu den DHS-Empfehlungen). In der App 40 g bzw. 50 g pro Abend.
- Kalorien: 7 kcal pro Gramm Alkohol (üblicher Näherungswert). Abbauzeit der Leber: grob 0,1 g pro kg Körpergewicht und Stunde, eine eigene Überschlagsrechnung mit großer Streuung.
- Es werden nur Grenzwerte und Kernaussagen mit eigenen Worten genutzt, keine Texte oder Grafiken. Stand der Prüfung: 12.12.2026.

## Gesundheitsinformationen (Seite „Alkohol und Gesundheit“, ab 1.3.4)
Nur Kernaussagen mit eigenen Worten, keine Texte oder Grafiken. Stand der Prüfung: 12.12.2026.
- WHO Europa, Erklärung vom 04.01.2023 („No level of alcohol consumption is safe for our health“), und Anderson et al., Lancet Public Health 2023 (Health and cancer risks associated with low levels of alcohol consumption): keine sichere Menge, Krebsrisiko beginnt beim ersten Glas.
- IARC (WHO), Einstufung von Alkohol und Acetaldehyd aus alkoholischen Getränken in Gruppe 1; Krebsarten Mundhöhle, Rachen, Kehlkopf, Speiseröhre, Leber, Darm, weibliche Brust. IARC Evidence Summary Brief 6 (2025): Weniger oder kein Alkohol senkt das Risiko für Mund- und Speiseröhrenkrebs.
- WHO Europa und IARC, gemeinsame Erklärung an das Europäische Parlament (06.11.2023) zum Zusammenhang von Alkohol und Krebs.
- DGE-Positionspapier „Alkoholkonsum in Deutschland“ (2024): kein gesundheitlich unbedenklicher Konsum, am besten verzichten.
- DHS-Empfehlungen (2023, siehe oben) und CCSA 2023 (Herz-Kreislauf, Vorhofflimmern, Bluthochdruck; früherer Schutzeffekt überschätzt).
- Alkoholvergiftung und Erste Hilfe: allgemein anerkannte Erste-Hilfe-Regeln (Notruf, stabile Seitenlage, Wärmeerhalt, nicht allein lassen), wie sie u. a. Krankenkassen und Hilfsorganisationen beschreiben. Die Spannen „ab etwa 2 ‰ gefährlich, ab etwa 3 ‰ lebensbedrohlich“ sind grobe, häufig genannte Richtwerte mit großer Streuung.
- Hilfsangebote: kenn-dein-limit.de (Bundesinstitut für Öffentliche Gesundheit, früher BZgA), Sucht & Drogen Hotline, TelefonSeelsorge, DHS. Rufnummern aus den Angaben der Anbieter übernommen, Kosten der Hotline nicht neu geprüft.
- Kalorien: 7 kcal pro Gramm Alkohol, Beispielwerte für Bier und Wein gerundet.

## Rückblick und Befinden (ab 1.3.4)
- Wochen laufen von Montag bis Sonntag, die Farben folgen denselben Grenzen wie die Auswertung (27 g und 94 g pro Woche, CCSA 2023). Wochen vor dem ersten Eintrag zählen nicht mit.
- Die Gegenüberstellung von Menge und Befinden teilt die Abende in unter 20 g, 20 g bis unter die Rauschgrenze und ab der Rauschgrenze (50 g Männer, 40 g Frauen). Es ist eine einfache Auszählung der eigenen Angaben, keine Statistik mit Signifikanz.

## Bekannte Schwächen
- Die Streuung zwischen Personen ist größer als jeder Modellfehler, die Studienfälle sind Mittelwerte.
- Wenige ältere Frauen, kaum Übergewichtige, keine Medikamente, keine Leberkranken.
- Essen wird nur über Kalorien und Fett beschrieben, nicht über Zusammensetzung und Zeitpunkt.
- Selbst geschätzte Gerichte (ab 1.3.13) rechnen mit festen Tellergrößen: Snack 250, kleiner Teller 450, normaler Teller 750, großer Teller 1050 kcal. Fett ist ⅓ der Kalorien, mit dem Haken „paniert, frittiert …“ die Hälfte. Bausteine sind eigene grobe Portionswerte. Beides ist eine Annahme, keine Messung, und genauso grob wie die Gerichteliste.
- Atemwerte (US-Studien in %) wurden wie Blutwerte behandelt. Nach der Aufnahmephase liegt Venenblut im Mittel etwa 13 % über so umgerechneten Atemwerten (Blut/Atem-Verhältnis 2407 statt 2100, Jones & Andersson), in der Anflutung kann es umgekehrt sein.
- Die meisten neuen Quellen aus 1.3.3 sind nur als Abstract gelesen, Ausnahmen: Mitchell 2014 und Luger 2024 (Volltext).

## Trinkgewohnheit und Abbaurate
- Hispard/Menez et al.: CYP2E1-Aktivität sinkt nach Entzug mit Halbwertszeit ca. 2,5 Tage, nach 8 bzw. 21 Tagen Kontrollniveau (Alkoholkranke). Grundlage für die Zeitkonstante der adaptiven Gewohnheit (im Modell bewusst langsamer, 2 Wochen).
- Oneta et al., J Hepatol: Induktion durch 40 g/Tag über 4 Wochen und Rückgang nach Absetzen bei gesunden Männern (nur Abstract-Anfang gesehen).
- Alkoholkranke in der Entgiftung eliminieren schneller (Mittel ca. 0,23-0,25 g/L/h) als Gelegenheitstrinker, Scand J Clin Lab Invest 1989. Jones 1993, J Forensic Sci: Einfluss von Trinkgewohnheiten.
- Die Stufen 30/80/200/400 g pro Woche zu 0,13-0,16 ‰/h sind eine Schätzung ohne direkte Studie für Normaltrinker.
