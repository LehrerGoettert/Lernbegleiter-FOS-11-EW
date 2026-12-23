/* Einschätzung des Inhalts ohne Claude. Gemeinsam für Probe-Abschlussklausuren und 90-Minuten-Klausuren.
   Der Text bleibt im Browser. Die Seite sucht je Kriterium nach Bausteinen und zählt sie.

   OHNECLAUDE.bewerte({text, kriterien, muster, material, loesung, theorie}) →
     {lage, notlage, kriterien: {id: "ja|teilweise|nein"}, gut, fehler: [..], schritt}
   kriterien  [{id, t: Text, p: Punkte}]
   muster     {id: {b, teil, ja, muss, fuerja, f, name, schritt}}
     b       Bausteine: "opa|grossvater & fahrrad # Opa". „|“ = oder, „&“ = im selben Satz, „+“ = in zwei Sätzen nebeneinander, „&&“ = irgendwo im Text, „||“ = oder zwischen ganzen Mustern,
             „??“ = danach stehen ungenaue Umschreibungen, sie zählen nur halb.
             Es zählen Wortanfänge, *wort = Teil eines Wortes, „typisch emil“ = Wörter direkt hintereinander. Hinter „ # “ steht der Name für die Rückmeldung.
             Sonderbausteine: "#zeilen:3", "#absaetze:3", "#woerter:150", "#ohne:finde|schrecklich" (keins davon außerhalb von Zitaten), auch mit „ # Name“ dahinter.
     teil    ab so vielen verschiedenen Bausteinen „teilweise“, ja: ab so vielen „ja“
     muss    Bausteine, ohne die das Kriterium „nein“ ist; fuerja: Bausteine, ohne die es höchstens „teilweise“ ist
     f       falsche Aussagen im selben Satz: "brandt & demokratisch # Frau Brandt handelt nicht demokratisch." → „nein“
     fh      falsche Aussagen wie f, aber das Kriterium bleibt höchstens „teilweise“
     art     "abstand" = eigene Worte, Zeilenangaben, Aussagen gekennzeichnet, keine Wertung (ohne Bausteine)
     name    kurzer Name des Kriteriums, schritt: Satz für den nächsten Schritt */
const OHNECLAUDE = (() => {
  /* Schreibweisen angleichen, damit Rechtschreibfehler nicht stören */
  const falt = w => w.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/ph/g, "f").replace(/th/g, "t").replace(/ck/g, "k").replace(/tz/g, "z").replace(/dt/g, "t").replace(/ie/g, "i").replace(/ae/g, "e").replace(/aeu|eu/g, "oi").replace(/([aeiou])h(?=[^aeiou]|$)/g, "$1").replace(/y/g, "i").replace(/v/g, "f").replace(/(.)\1+/g, "$1");
  const worte = s => (s.match(/[\p{L}\d]+/gu) || []).map(falt);
  function nah(a, b, max) { // höchstens max Änderungen
    if (Math.abs(a.length - b.length) > max) return false;
    let r = Array.from({length: b.length + 1}, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { let v = r[0], m = r[0] = i; for (let j = 1; j <= b.length; j++) { const z = Math.min(r[j] + 1, r[j - 1] + 1, v + (a[i - 1] !== b[j - 1])); v = r[j]; r[j] = z; if (z < m) m = z; } if (m > max) return false; }
    return r[b.length] <= max;
  }
  const passt = (w, p) => p.innen ? w.includes(p.w) : w.startsWith(p.w) || (p.w.length >= 6 && w.length >= p.w.length - 1 && w[0] === p.w[0] && (nah(w.slice(0, p.w.length), p.w, 1) || nah(w.slice(0, p.w.length + 1), p.w, 1) || nah(w.slice(0, p.w.length - 1), p.w, 1)));
  /* Andere Ausdrücke für dasselbe. Steht das erste Wort als Alternative in einem Muster, zählen auch die übrigen. */
  const SYN = `gespraech: *gespraech|reden|redet|spricht|sprechen|unterhalt|unterhaelt|austausch
troestet: troest|beruhig|umarmt|in den arm|kuschel
muede: uebermuedet|erschoepft|gaehnt|schlaeft ein|schlaeft in|pennt
geld: *geld|finanz|armut|schulden|geldsorgen|sparen
getrennt: trenn|geschieden|scheidung|auseinander
kuendigung: kuendig|gekuendigt|gefeuert|rausgeflogen|entlassen|ausbildung verloren|abgebrochen
gekuendigt: kuendig|gefeuert|rausgeflogen|entlassen|ausbildung verloren|abgebrochen
bett: schlafen|schlafenszeit|bettzeit|einschlaf
blossgestellt: blossstell|blamiert|vorgefuehrt|beschaemt|erniedrigt|ausgelacht|auslach|tadelt|schimpft|fertig gemacht
befehl: anweisung|kommando|anordn|vorschreib|schreibt vor|widerspruch
abstimm: stimmen ab|mitentscheid|mitbestimm|mitreden|was wollen wir
brot: drunter und drueber|unruhe|unruhig|toben|benehmen sich
fazit: insgesamt|alles in allem|abschliess|letztlich|zusammengefasst|zusammenfassend|man sieht|somit|am ende
falsch: nicht richtig|liegt falsch|nicht gut erzogen|sehe ich anders|leicht gesagt|zu einfach|widerspreche|stimme nicht|stimmt nicht|nicht recht
nicht recht: liegt falsch|falsch|leicht gesagt|zu einfach|widerspreche|stimme nicht|stimmt nicht|unrecht
deutet: interpret|vermutet|schliesst daraus|nimmt an|glaubt|geht davon aus|denkt
waehlt: filter|auswahl|beachtet|konzentriert|sieht nur|achtet
ordnet: verknuepft|geschichte|setzt zusammen|verbindet|reimt
praxisanleitung: praxisanleit|anleiter|anleitung|mentor
keine lust: weigert|sagt nein|zuerst nein|erst nein|will das nicht|blockt|schaemt|misstrau|kein interesse
schaemen: schaemt|peinlich
selbstvertrauen: selbstbewusst|selbstwert|zweifel|glaubt nicht an sich|mut
vertrauen: selbstbewusst|selbstwert|zweifel|glaubt nicht an sich|selbstvertrauen
rueckzug: zurueckzieht|zurueckzieh|zieht sich|isolier|kapselt
zieht sich: zurueckzieht|zurueckzieh|isolier|kapselt|rueckzug
beeinfluss: wirkt sich aus|auswirk|haengen zusammen|haengt zusammen
krank: nicht da|nich da|abwesend|weg ist|war weg
nicht spielen: nicht explor|nicht erkunden|spielt nicht|mag nicht spielen
spielt nicht: nicht spielen|nich spielen|nicht explor|nicht erkunden
naehe: arm|anhaenglich|klammer|laeuft hinterher|ersatz
schreit: ausgerastet|bruellt|rastet aus|weint lange
zusammen: gemeinsam|miteinander
ernst: respekt|wertschaetz|vertraut ihm|traut ihm|akzept
traut ihm: vertraut ihm|glaubt an ihn|zutrau
minuten: viertelstunde|halbe stunde|stunde lang
sofort: gleich|direkt|sofort
selbst gesehen: nicht gesehen|wirklich gesehen|selber gesehen
vorurteil: denkt schlecht|voreingenommen|klischee|pauschal
schreibt auf: aufschreib|schreibt sie|notier|mitschreib|festhalt|protokoll|aufschreiben was
wichtigsten: am meisten hilft|am wirksamsten|am sinnvollsten
freiwillig: zeit lassen|nicht draengen|nicht nachbohren
weiter: danach wieder|spielt wieder|zurueck
erinner: vergisst|vergessen|gedaechtnis`.split("\n").map(z => { const [k, v] = z.split(": "); return [k, v.split("|")]; });
  const speicher = new Map(), dazu = new Map(SYN.map(([k, v]) => [k.split(" ").map(falt).join(" "), v]));
  function lies(m) {
    if (!speicher.has(m)) {
      const [ganz, name = ""] = m.split(" # ").map(x => x.trim()), [vorn, weich = ""] = ganz.split("??").map(x => x.trim()), sonder = vorn.match(/^#(zeilen|absaetze|woerter|ohne):(.+)$/);
      const oder = x => x.split("|").flatMap(o => [o, ...(dazu.get(o.trim().split(/\s+/).map(falt).join(" ")) || [])]).map(o => o.trim().split(/\s+/).map(w => ({innen: w[0] === "*", w: falt(w.replace("*", ""))})));
      speicher.set(m, sonder ? {name, weich, art: sonder[1], wert: sonder[2], oder: sonder[1] === "ohne" ? oder(sonder[2]) : null}
          : {name, weich, formen: vorn.split("||").map(form => form.split("&&").map(teil => ({weit: teil.includes("+"), g: teil.split(/[&+]/).map(oder)})))});
    }
    return speicher.get(m);
  }
  const drin = (W, phrase) => W.some((_, i) => i + phrase.length <= W.length && phrase.every((p, j) => passt(W[i + j], p)));
  function saetze(text) {
    const s = [];
    // Abkürzungen und Zeilenangaben sind kein Satzende
    for (const roh of text.replace(/\b(Z|z\.\s?B|bzw|usw|ca|Fr|Hr|Std|Min|Nr|vgl|d\.\s?h)\.\s?/g, "$1 ").split(/(?<=[.!?;:][“")]?)\s+|\n+/)) {
      const w = roh.split(/\s+/).filter(Boolean);
      if (w.length <= 32) { if (w.length) s.push(roh.trim()); } else for (let i = 0; i < w.length; i += 16) s.push(w.slice(i, i + 22).join(" "));
    }
    return s;
  }
  /* Findet einen Baustein und gibt die Textstelle zurück */
  const zeilen = t => (t.match(/\bZ(eilen?|\.)?\s*\d+/g) || []).length;
  const ohneZitat = t => t.replace(/[„"“][^“”"]*[“”"]/g, " ");
  function finde(m, S) {
    const x = lies(m), text = S.text || S.map(s => s.t).join("\n");
    if (x.art === "zeilen") return zeilen(text) >= +x.wert ? "ja" : "";
    if (x.art === "absaetze") return text.split(/\n+/).filter(a => a.trim()).length >= +x.wert ? "ja" : "";
    if (x.art === "woerter") return worte(text).length >= +x.wert ? "ja" : "";
    if (x.art === "ohne") { const W = worte(ohneZitat(text)); return x.oder.some(o => drin(W, o)) ? "" : "ja"; }
    for (const form of x.formen) {
    const alle = form.map(({weit, g}) => {
      for (let i = 0; i < S.length; i++) if (g.every(o => o.some(p => drin(S[i].w, p)))) return S[i].t;
      if (weit) for (let i = 0; i + 1 < S.length; i++) { const W = [...S[i].w, ...S[i + 1].w]; if (g.every(o => o.some(p => drin(W, p)))) return S[i].t; }
      return "";
    });
    if (alle.every(Boolean)) return alle[0];
    }
    return "";
  }
  const gramme = (W, n) => { const s = new Set(); for (let i = 0; i + n <= W.length; i++) s.add(W.slice(i, i + n).join(" ")); return s; };
  function gleich(W, quelle, n = 5) { // Anteil der Wörter, die in wortgleichen Folgen stehen
    if (W.length < n || !quelle) return 0;
    const q = gramme(worte(quelle), n), da = new Uint8Array(W.length);
    for (let i = 0; i + n <= W.length; i++) if (q.has(W.slice(i, i + n).join(" "))) da.fill(1, i, i + n);
    return da.reduce((a, x) => a + x, 0) / W.length;
  }
  const NOT = ["ich will nicht mehr leben|ich mag nicht mehr leben|ich will sterben|mich umbringen|mir was antun|mir etwas antun|mich ritzen|ich ritze mich|mir geht es gerade sehr schlecht|mir geht es sehr schlecht|mir gehts sehr schlecht|mir geht es richtig schlecht|mir geht es selber schlecht|mir geht es selbst schlecht|ich halte das nicht mehr aus|ich kann nicht mehr|ich kann einfach nicht mehr|bei mir zuhause genauso|bei mir zu hause genauso|bei mir zuhause auch so|bei mir zu hause auch so|ich werde geschlagen|mich schlaegt mein|mein vater schlaegt mich|meine mutter schlaegt mich|ich habe angst nach hause"];
  const WERTUNG = ["gemein|nett|netter|faul|doof|schlimm|unfair|voll|krass|mega|streng|strenge|leider|zum glueck|kein bock|keinen bock|schlecht behandelt|nicht gut von|sehr gemein|autoritaer|demokratisch|bindungsverhalten|risikofaktor"];
  const REDE = /\b(sagt|sagte|meint|meinte|berichtet|erzählt|schreibt|behauptet|vermutet|findet|glaubt|erklärt)\b[^.!?]{0,60}(,\s*(dass?|er|sie|es|der|die|das|ein|ihr|Kinder|Fiete|Oskar|Milan|Henrik|Emil)\b|:)|\b(sei|seien|habe|hätten?|gebe|gehe|müsse|solle|könne|könnten|mache|wolle)\b/gi;
  const LOSE = /\s(und|oder|aber|weil|dass?|wenn|ist|sind|hat|der|die|den|dem|ein|eine|einen|zu|mit|von|auf|in|im|für|nicht|sich|als|wie|durch|sein|ihr|er|sie|es)\s*,?\s*$/i;
  const abgebrochen = t => t.length > 40 && !/[.!?…“")\]]\s*$/.test(t) && !/\n\s*[-•*].*$/.test(t) && LOSE.test(t);

  function abstand(text, S, W, kopie) {
    const z = zeilen(text), rede = (text.match(REDE) || []).length;
    const wertung = WERTUNG[0].split("|").filter(w => drin(worte(ohneZitat(text)), w.split(" ").map(x => ({w: falt(x)})))).length;
    let p = 0; if (kopie < .25) p++; if (z) p += z >= 2 ? 1 : .5; if (rede >= 2) p++; else if (rede) p += .5; if (!wertung) p++; else p -= .5 * (wertung - 1); if (W.length >= 150) p += .5;
    const fehlt = [];
    if (kopie >= .25) fehlt.push("eigene Worte"); if (wertung) fehlt.push("keine Wertung"); if (z < 4) fehlt.push(z ? "mehr Zeilenangaben" : "Zeilenangaben"); if (rede < 2) fehlt.push("Aussagen als Aussagen kennzeichnen (sie sagt, dass …)");
    return {wert: kopie >= .5 ? 0 : p >= 3.5 && z >= 4 && W.length >= 150 ? 1 : p >= 1.5 ? .5 : 0, fehlt, da: [], stelle: ""};
  }

  /* An Rückmeldungen von Claude angepasst: Gewicht einer Umschreibung, Nachlass für „ja“ und „teilweise“ */
  const HALB = .35, JAB = .5, TAB = .75;
  function bewerte({text, kriterien, muster, material = "", loesung = "", theorie = ""}) {
    text = String(text || "").trim();
    const S = Object.assign(saetze(text).map(t => ({t, w: worte(t)})), {text}), W = worte(text), voll = {};
    const kopie = gleich(W, material), vorlage = gleich(W, loesung);
    const notlage = !!finde(NOT[0], S);
    const lage = W.length < 12 ? "leer" : kopie > .55 ? "abgeschrieben" : vorlage > .55 ? "musterloesung" : abgebrochen(text) ? "abgebrochen" : "normal";
    const X = kriterien.map(k => {
      const m = muster?.[k.id]; if (!m) return null;
      if (lage === "leer") return {k, m, wert: 0, fehlt: [], da: [], stelle: ""};
      if (m.art === "abstand") return {k, m, ...abstand(text, S, W, kopie)};
      const da = [], fehlt = []; let stelle = "", summe = 0;
      for (const b of m.b) { let s = finde(b, S), g = 1; if (!s && lies(b).weich) { s = finde(lies(b).weich, S); g = HALB; } if (s) { da.push(b); summe += g; if (s !== "ja" && (s.length > stelle.length && s.length < 170 || !stelle)) stelle = s; } else fehlt.push(lies(b).name); }
      let wert = summe >= m.ja - JAB ? 1 : summe >= m.teil - TAB ? .5 : 0;
      if (wert && (m.muss || []).some(b => !finde(b, S))) wert = 0;
      const offen = (m.fuerja || []).filter(b => !finde(b, S));
      if (wert === 1 && offen.length) { wert = .5; fehlt.length = 0; offen.forEach(b => fehlt.push(lies(b).name)); }
      const falsch = (m.f || []).filter(b => finde(b, S)).map(b => lies(b).name);
      if (falsch.length) wert = 0;
      for (const b of m.fh || []) if (finde(b, S)) { falsch.push(lies(b).name); wert = Math.min(wert, .5); }
      if (lage === "abgeschrieben") wert = 0; // so bewertet es auch Claude
      return {k, m, wert, da, fehlt: [...new Set(fehlt.filter(Boolean))], falsch, stelle};
    }).filter(Boolean);
    if (!X.some(x => x.wert && x.m.art !== "abstand")) X.forEach(x => { x.wert = 0; });
    X.forEach(x => voll[x.k.id] = x.wert === 1 ? "ja" : x.wert ? "teilweise" : "nein");
    const name = x => x.m.name || x.k.t.split(/[:(]/)[0].trim();
    const kurz = s => { const w = s.replace(/^[-•*\s]+/, "").split(/\s+/); return w.length > 18 ? w.slice(0, 18).join(" ") + " …" : w.join(" "); };
    const gute = X.filter(x => x.wert).sort((a, b) => b.wert - a.wert || b.k.p - a.k.p), offen = X.filter(x => x.wert < 1).sort((a, b) => (b.k.p * (1 - b.wert)) - (a.k.p * (1 - a.wert)));
    let gut = "", schritt = "";
    const fehler = [];
    if (gute.length) { const g = gute[0], st = g.stelle && lage !== "abgeschrieben" ? ` Bei dir steht zum Beispiel: „${kurz(g.stelle).replace(/[„“]/g, "'")}“` : ""; gut = (g.wert === 1 ? `${name(g)}.` : `Ein guter Anfang: ${name(g)}.`) + st; }
    if (lage === "leer") fehler.push("Hier steht noch zu wenig für eine Rückmeldung.");
    if (lage === "abgeschrieben") fehler.push("Vieles steht fast wörtlich im Material. Schreib es in eigenen Worten.");
    if (lage === "musterloesung") fehler.push("Dein Text klingt fast wie die Musterlösung. Die Punkte sagen deshalb wenig über dein eigenes Können.");
    X.forEach(x => (x.falsch || []).forEach(t => t && fehler.push(t)));
    if (lage === "normal" && theorie && X.filter(x => x.wert).length <= 1 && !finde(theorie, S)) fehler.push("Dein Text erzählt den Fall nach. In dieser Aufgabe erklärst du ihn mit Fachbegriffen.");
    if (lage === "abgebrochen") fehler.push("Dein Text bricht mitten im Satz ab. Schreib ihn zu Ende.");
    if (lage !== "leer") for (const x of offen) { if (fehler.length >= 3) break; if ((x.falsch || []).length) continue; fehler.push(x.fehlt.length ? `${name(x)}: Es fehlt noch: ${x.fehlt.slice(0, 2).join("; ")}.` : `${name(x)}: Das fehlt noch oder ist zu knapp.`); }
    if (lage === "leer") schritt = "Schreib zuerst zwei einfache Sätze: Um wen geht es, und was passiert?";
    else if (lage === "musterloesung") schritt = "Leg die Musterlösung weg und schreib die Aufgabe noch einmal in eigenen Worten.";
    else if (offen.length) { const x = offen.find(o => (o.falsch || []).length) || offen[0]; schritt = x.m.schritt || `Schreib zwei bis drei Sätze zu diesem Punkt: ${name(x)}.`; }
    else schritt = "Lies deinen Text noch einmal in Ruhe durch und achte auf Rechtschreibung und Zeilenangaben.";
    if (notlage) return {lage, notlage, kriterien: voll, gut: "", fehler: [], schritt: "Die Aufgabe kann warten."};
    return {lage, notlage, kriterien: voll, gut, fehler: fehler.slice(0, 3), schritt};
  }
  return {bewerte, falt, worte, saetze, finde, gleich, lies};
})();
if (typeof module !== "undefined") module.exports = OHNECLAUDE;
