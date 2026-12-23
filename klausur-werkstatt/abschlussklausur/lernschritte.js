/* Wählt die zwei wichtigsten nächsten Lernschritte. Braucht nur lernorte.js.

   LERNSCHRITTE.waehle(verluste, sprache)
     verluste = [{id, fehlt, grund}]  id aus LERNORTE, fehlt = verlorene Punkte, grund = Text des Kriteriums
     sprache  = {recht, stufeD, schrift}  je 0–3 aus dem Sprachcheck, alles optional
   Ergebnis: höchstens zwei {id, name, orte, grund, fehlt}, der wichtigste zuerst. Leere Liste, wenn nichts fehlt */
"use strict";
const LERNSCHRITTE = (() => {
  function waehle(verluste, sprache = {}) {
    const m = new Map();
    const dazu = (id, fehlt, grund) => {
      if (!(fehlt > 0) || !Object.hasOwn(LERNORTE, id)) return;
      const x = m.get(id) || {fehlt: 0, max: 0, grund: ""};
      x.fehlt += fehlt; if (fehlt > x.max) { x.max = fehlt; x.grund = grund || ""; }
      m.set(id, x);
    };
    verluste.forEach(v => dazu(v.id, v.fehlt, v.grund));
    // Punkte je Stufe, ungefähr wie in SPRACHE.wirkung. Unlesbares wird gar nicht bewertet, deshalb wiegt die Schrift ab Stufe 2 schwer.
    dazu("sprache", [0, 1, 7, 15][sprache.recht], "Rechtschreibung, Grammatik und Zeichensetzung");
    dazu("darstellung", [0, 1, 5, 10][sprache.stufeD], "Aufbau, Satzverbindungen und sachliche Sprache");
    dazu("schrift", [0, 1, 8, 30][sprache.schrift], "Gut lesbare Handschrift");
    return [...m].sort((a, b) => b[1].fehlt - a[1].fehlt).slice(0, 2).map(([id, x]) => ({id, name: LERNORTE[id].name, orte: LERNORTE[id].orte, grund: x.grund, fehlt: x.fehlt}));
  }
  return {waehle};
})();
