// =====================================================================
// RECHEN-ENGINE (Etappe 3/4)
// Weiß nichts vom Bildschirm. Bekommt Person + Ereignisse, liefert Kurven.
// =====================================================================

// Magen: Füllung 0 (leer) bis 1 (voll) -> Aufnahmegeschwindigkeit ka (pro Stunde)
// und Anteil F, der im Blut ankommt.
// Angepasst an Messreihen (Pepino 2007, Kechagias 1999, Fisher 2020, Jones 1997/1994 u. a.): schon eine
// kleine Mahlzeit bremst die Aufnahme deutlich, danach wächst die Wirkung nur noch langsam.
// Form: ka(f) = 4,8 / (1 + 3,6 · f^0,4), F(f) = 1 − 0,15 · f
const MAGEN_STUFEN = [
  { f: 0.00, ka: 4.80, F: 1.000 },
  { f: 0.25, ka: 1.57, F: 0.963 },
  { f: 0.50, ka: 1.29, F: 0.925 },
  { f: 0.75, ka: 1.14, F: 0.888 },
  { f: 1.00, ka: 1.04, F: 0.850 },
];
const SKALA = { leer: 0, q14: 0.25, q12: 0.5, q34: 0.75, voll: 1 };

// Mahlzeiten: wie voll sie den Magen machen und wie lange sie wirken (Minuten).
// Grobe Annahmen, keine Messwerte.
const MAHLZEITEN = {
  klein:    { f: 0.25, dauer: 60,  name: "Kleiner Snack" },
  snack:    { f: 0.50, dauer: 120, name: "Snack" },
  mahlzeit: { f: 0.80, dauer: 210, name: "Mahlzeit" },
  fest:     { f: 1.00, dauer: 330, name: "Festessen" },
};

// Trinkgewohnheit -> Abbau in ‰/h (bei 1 ‰)
const GEWOHNHEIT = { selten: 0.13, gelegentlich: 0.14, regelmaessig: 0.147, viel: 0.16 }; // regelmäßig so gewählt: 4 Pils leerer Magen → sicher ab 12,5 h
const SPITZE_K = 0.8;    // Anflutungsspitze: Anteil, der bei starken Getränken kurz zusätzlich im Blut auftaucht
const SPITZE_TAU = 14;   // ... und mit dieser Zeitkonstante (Min.) wieder verschwindet
const KM = 0.08;          // Michaelis-Konstante in ‰
const BAND_BETA = 0.015;  // Abbau im günstigen Fall: + 0,015
const BAND_BETA_LANGSAM = 0.025; // Abbau im ungünstigen Fall: − 0,025 (vorsichtiger, zählt für die Fahrt)
const ESSEN_UNGUENSTIG = 0.5; // im ungünstigen Fall wirkt Essen nur halb so stark
const BAND_F = 0.015;     // Unsicherheit bei der Aufnahme (±)

function watson(p) { // Watson, Liter (Frauen ohne Altersterm, siehe wasserFrau)
  if (p.geschlecht === "w") return -2.097 + 0.1069 * p.groesse + 0.2466 * p.gewicht;
  return 2.447 - 0.09516 * p.alter + 0.1074 * p.groesse + 0.3362 * p.gewicht;
}
// Frauen: Die Watson-Formel kennt für sie kein Alter. Gemessenes Körperwasser sinkt aber mit dem Alter
// (Studie mit 21–81 J.: ~0,13 % pro Jahr ab 25), darum hier ein kleiner Altersabzug.
function wasserFrau(p) {
  return watson(p) * (1 - 0.0013 * Math.max(0, Math.min(80, Number(p.alter) || 0) - 25));
}
// Seidl, Jensen, Alt 2000 (256 Frauen, 273 Männer, gemessenes Körper- und Blutwasser, in Trinkversuchen
// genauer als Watson). Liefert den Reduktionsfaktor r für ‰; hier in Liter Körperwasser umgerechnet,
// damit er zur Rechnung 0,8 · A / (1,055 · Körperwasser) passt.
function seidlR(p) {
  const r = p.geschlecht === "w"
    ? 0.31223 - 0.006446 * p.gewicht + 0.004466 * p.groesse
    : 0.31608 - 0.004821 * p.gewicht + 0.004632 * p.groesse;
  return Math.max(0.4, Math.min(0.9, r));
}
function seidl(p) { return seidlR(p) * p.gewicht * 0.8 / 1.055; } // ‰ = A / (r·kg) ⇔ ‰ = 0,8·A / (1,055·Wasser)
// Körperwasser je nach Eingaben:
// - Körperfett bekannt: fettfreie Masse besteht zu ~73 % aus Wasser (Pace & Rathbun), das ist ein echter Messwert.
// - sonst Watson und Seidl. Beide passen bei Normalgewicht fast gleich, bei hohem BMI schätzt Watson mehr Wasser.
//   Realistisch (Mitte) = Mittel aus beiden, vorsichtig (ungünstiger Fall) = der kleinere Wert.
function koerperwasser(p, vorsichtig = false) {
  const kf = Number(p.koerperfett);
  if (kf >= 3 && kf <= 60) return 0.73 * p.gewicht * (1 - kf / 100);
  const w = p.geschlecht === "w" ? wasserFrau(p) : watson(p), s = seidl(p);
  return vorsichtig ? Math.min(w, s) : (w + s) / 2;
}

function magenWerte(f) { // zwischen den Stufen geradlinig interpolieren
  f = Math.max(0, Math.min(1, f));
  for (let i = 1; i < MAGEN_STUFEN.length; i++) {
    const a = MAGEN_STUFEN[i - 1], b = MAGEN_STUFEN[i];
    if (f <= b.f) {
      const x = (f - a.f) / (b.f - a.f);
      return { ka: a.ka + x * (b.ka - a.ka), F: a.F + x * (b.F - a.F) };
    }
  }
  return MAGEN_STUFEN[MAGEN_STUFEN.length - 1];
}

// Magenfüllung zur Minute t. Startfüllung hält 3 h und läuft dann über 3 h aus.
function fuellung(t, plan) {
  let f = 0;
  // Mageninhalt zu Beginn: 3 h voll, dann 3 h abklingend. Frühere Abende (Restalkohol) bringen ihren eigenen Start mit.
  const starts = [{ t: plan.beginn, f: plan.startMagen }].concat(plan.vorStarts || []);
  for (const s of starts) {
    const seit = t - s.t;
    if (!(s.f > 0) || seit < 0) continue;
    f += seit <= 180 ? s.f : s.f * Math.max(0, 1 - (seit - 180) / 180);
  }
  for (const e of plan.mahlzeiten) {
    if (t < e.t) continue;
    const m = e.f !== undefined ? e : MAHLZEITEN[e.typ]; // zusammengestelltes Essen bringt f/dauer selbst mit
    f += m.f * Math.max(0, 1 - (t - e.t) / m.dauer);
  }
  return Math.min(1, f);
}

// Realistische Mitte: Frauen bauen pro Liter Blut etwas schneller ab (Jones & Andersson 1996: +0,025;
// Luger 2024: +0,037; Dettling: +0,019 ‰/h). Im vorsichtigen Lauf (ungünstiger Fall) zählt das nicht.
// 1.7.1: Schnellerer Abbau nach dem Essen (Ramchandani, Infusionsversuche) und ein Bier-Anteil von 0,9
// (Mitchell, relativ zu Wodka) sind wieder entfernt: Zusammen drückten sie die Mitte bei echten Abenden
// mit Bier und Essen deutlich unter eigene Messwerte.
const FRAU_BETA = 0.02;

// plan = { beginn, startMagen (0..1), getraenke:[{t, gramm, dauer, kaFaktor}], mahlzeiten:[{t, typ}], vorher? }
// vorher = { getraenke, mahlzeiten } früherer Abende (Restalkohol), gleiche Form
// Zeiten in Minuten (beliebiger Nullpunkt). Liefert {t0, c:[Promille je Minute]}.
function simuliere(p, plan, beta, fKorr = 0, essenFaktor = 1, vorsichtig = false) {
  // Restalkohol: Getränke und Essen früherer Abende (plan.vorher) laufen mit, die Kurve beginnt aber erst beim neuen Abend
  if (plan.vorher && plan.vorher.getraenke && plan.vorher.getraenke.length) {
    const ganz = Object.assign({}, plan, { vorher: null,
      getraenke: plan.vorher.getraenke.concat(plan.getraenke), mahlzeiten: (plan.vorher.mahlzeiten || []).concat(plan.mahlzeiten),
      vorStarts: plan.vorher.starts || [] });
    const k = simuliere(p, ganz, beta, fKorr, essenFaktor, vorsichtig);
    const t0 = plan.getraenke.length ? Math.min(plan.beginn, ...plan.getraenke.map(x => x.t)) : plan.beginn;
    const rest = k.c.slice(Math.max(0, t0 - k.t0));
    return { t0, c: rest.length ? rest : [0] };
  }
  const umrechnung = 0.8 / (1.055 * koerperwasser(p, vorsichtig));
  if (!vorsichtig && p.geschlecht === "w") beta += FRAU_BETA;
  const vmax = beta * (KM + 1);
  const g = plan.getraenke;
  if (!g.length) return { t0: plan.beginn, c: [0] };
  const t0 = Math.min(plan.beginn, ...g.map(x => x.t));
  const letzteZufuhr = Math.max(...g.map(x => x.t + x.dauer));
  let imMagen = 0, imMagenStark = 0, c = 0, spitze = 0, kaGewicht = 0;
  const abkling = Math.exp(-1 / SPITZE_TAU);
  const kurve = [];
  for (let t = t0; t < letzteZufuhr + 72 * 60; t++) {
    let zufuhr = 0, kaSumme = 0;
    for (const d of g) {
      if (t >= d.t && t < d.t + d.dauer) { const z = d.gramm / d.dauer; zufuhr += z; kaSumme += z * d.kaFaktor; if (d.stark) imMagenStark += z; }
    }
    // Getränkeart wirkt als gewichteter Mittelwert auf die Aufnahmegeschwindigkeit
    kaGewicht = (kaGewicht * imMagen + kaSumme) / Math.max(1e-9, imMagen + zufuhr) || 1;
    imMagen += zufuhr;
    const voll = fuellung(t, plan);
    const m = magenWerte(voll * essenFaktor);
    // Getränkeart wirkt vor allem bei leerem Magen (Messungen nüchtern); mit Essen bestimmt der Magen das Tempo
    const rate = m.ka * (1 + (kaGewicht - 1) * (1 - Math.min(1, voll * essenFaktor))) / 60;
    const insBlut = imMagen * rate, insStark = imMagenStark * rate;
    imMagen -= insBlut; imMagenStark -= insStark;
    const F = Math.min(1, m.F + fKorr);
    c += insBlut * F * umrechnung;
    c -= (vmax * c / (KM + c)) / 60;
    if (c < 0) c = 0;
    // Schnell aufgenommener starker Alkohol ist kurz höher im Blut, bevor er sich im Körper verteilt hat
    spitze = spitze * abkling + insStark * F * umrechnung * SPITZE_K * (1 - abkling) * SPITZE_TAU;
    kurve.push(c + spitze);
    if (t > letzteZufuhr + 30 && c < 0.001 && imMagen < 0.01) break;
  }
  return { t0, c: kurve };
}

// Drei Läufe: wahrscheinlich, günstig (schneller Abbau), ungünstig (langsamer Abbau)
function simuliereBereich(p, plan, beta) {
  return {
    mitte: simuliere(p, plan, beta),
    tief:  simuliere(p, plan, beta + BAND_BETA, -BAND_F),
    // ungünstig: langsamer Abbau, mehr kommt im Blut an, Essen bremst nur halb so stark, kleineres Körperwasser,
    // kein Frauen- und kein Essensbonus beim Abbau (Streuung zwischen Menschen ist groß)
    hoch:  simuliere(p, plan, Math.max(0.08, beta - BAND_BETA_LANGSAM), +BAND_F, ESSEN_UNGUENSTIG, true),
  };
}

// Hilfsfunktionen zum Auslesen einer Kurve
function wertBei(k, t) { const i = t - k.t0; return i < 0 ? 0 : i >= k.c.length ? 0 : k.c[i]; }
function maximum(k) { let i = 0; k.c.forEach((v, j) => { if (v > k.c[i]) i = j; }); return { c: k.c[i], t: k.t0 + i }; }
// Ab wann dauerhaft unter der Schwelle (letzte Minute darüber + 1); null = nie darüber
function unterAb(k, schwelle) {
  for (let i = k.c.length - 1; i >= 0; i--) if (k.c[i] >= schwelle) return k.t0 + i + 1;
  return null;
}

if (typeof module !== "undefined") module.exports = {
  MAGEN_STUFEN, SKALA, MAHLZEITEN, GEWOHNHEIT, koerperwasser, watson, seidl, seidlR, magenWerte, fuellung,
  simuliere, simuliereBereich, wertBei, maximum, unterAb,
};
