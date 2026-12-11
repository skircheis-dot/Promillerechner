# Messdaten

Hier landen die geprüften Messungen aus den Issues mit dem Label `messung`, anonym als Zeilen in `messungen.csv`.

Spalten (Vorschlag):

| Spalte | Bedeutung |
|---|---|
| id | laufende Nummer |
| quelle | `issue-NN` oder Literatur-Kurzname |
| geschlecht, alter, groesse_cm, gewicht_kg, kfa_pct | Profil |
| gewohnheit | selten / gelegentlich / regelmaessig / viel |
| getraenke | JSON-Liste: Zeit (min ab Start), ml, vol_pct, dauer_min |
| essen | JSON-Liste: Zeit (min ab Start), kcal |
| messungen | JSON-Liste: Zeit (min ab Start), Wert, einheit, art (blut/atem) |
| geraet | Gerät oder Labor |
| bemerkung | Freitext |

Atemwerte werden mit dem Faktor 2100:1 (Blut:Atem) in Blutwerte umgerechnet, und die Messunsicherheit der Geräte (meist 10-20 %) fließt in die Gewichtung ein. Einzelne Messungen ändern das Modell nicht. Erst wenn viele zusammen eine Richtung zeigen (z. B. Frauen über 50 oder Mahlzeiten mit viel Fett), wird nachjustiert.
