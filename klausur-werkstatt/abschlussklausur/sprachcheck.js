/* Prüft Sprachrichtigkeit und Darstellung ohne Claude, direkt im Browser. Der Text verlässt das Gerät nicht.
   Braucht sprache.js und wortliste.js (WORTLISTE).

   SPRACHCHECK.pruefe(texte, bekannt)  texte = [{name, text}], bekannt = Text mit erlaubten Wörtern (Fall, Musterlösung)
     Ergebnis in derselben Form wie SPRACHE.lese(): {zuKurz, notlage, recht, darst, gut, muster, schritt, …}
     dazu {fehler: [{wort, art, besser, i}], rate}
   Findet keine Fehler im Satzbau und nur einen Teil der Grammatikfehler. Die Schwellen sind an Rückmeldungen von Claude angepasst. */
"use strict";
const SPRACHCHECK = (() => {
  let bits = null;
  const hash = (s, saat) => {
    let x = (2166136261 ^ saat) >>> 0;
    for (let i = 0; i < s.length; i++) x = Math.imul(x ^ s.charCodeAt(i), 16777619) >>> 0;
    x ^= x >>> 15; x = Math.imul(x, 2246822507) >>> 0; x ^= x >>> 13;
    return x >>> 0;
  };
  const kennt = w => {
    if (!bits) bits = Uint8Array.from(atob(WORTLISTE.d), c => c.charCodeAt(0));
    const a = hash(w, 0), c = (hash(w, 0x9747b28c) | 1) >>> 0;
    for (let i = 0; i < WORTLISTE.k; i++) { const p = (a + i * c) % WORTLISTE.m; if (!(bits[p >> 3] & 1 << (p & 7))) return false; }
    return true;
  };
  /* Wörter, die in der Wortliste fehlen, und häufige Fehler mit fester Verbesserung */
  const DAZU = /^(Jungs|Vorhersehbarkeit|Ess\p{Ll}+|Sklerose|hyperventilier\p{Ll}+|Jugendamts?|Jugendamtes|Stadtteil\p{Ll}*|Geburtstags\p{Ll}+|Dirigismus|Stressor(en|s)?|Lewins?|Tausch|Fünfen|Sechsen|[Rr]essourcenorientiert\p{Ll}*|Elektrobetriebs?|leidtu[nt]|leidtat|SGB|OGS|FOS|AG|Laptops?|Playstation|Handys?|Smartphones?|Instagram|TikTok|WhatsApp|Resilienz\p{Ll}*|Ainsworth|Bowlby|Baumrind|Hurrelmann|Schindler|Tuckman|Bartlett|Wustmann|Werner|Tausch|Coping\p{Ll}*|Peergroups?|Peers?|Mobbing\p{Ll}*|Teams?|Chats?|Videos?)$/u;
  const HAEUFIG = {anstadt: "anstatt", verwönt: "verwöhnt", trift: "trifft", kan: "kann", vileicht: "vielleicht", villeicht: "vielleicht", vieleicht: "vielleicht", vilmeicht: "vielleicht", entlasstet: "entlastet", überlasstet: "überlastet", belasstet: "belastet", auserdem: "außerdem", ausserdem: "außerdem", feinfülig: "feinfühlig", muttersönchen: "Muttersöhnchen", wier: "wir", ier: "ihr", imer: "immer", past: "passt", mus: "muss", muß: "muss", daß: "dass", ferhalten: "Verhalten", fertrauen: "Vertrauen", erziehrin: "Erzieherin", erzieherinn: "Erzieherin"};
  const gross = w => w[0].toUpperCase() + w.slice(1), klein = w => w[0].toLowerCase() + w.slice(1), istGross = w => /^\p{Lu}/u.test(w);
  /* Zusammengesetzte Wörter: jeder Teil muss ein Wort sein, der letzte bestimmt Groß- und Kleinschreibung */
  const VORN = /^(vor|nach|über|unter|gegen|mit|ein|aus|auf|an|ab|zu|bei|hin|her|rück|um|wieder|zurück|zusammen|selbst|ur|un|nicht)$/;
  const FUGE = ["", "s", "es", "n", "en"];
  function zusammen(w, tiefe = 0) {
    if (w.length < 5) return false;
    const l = w.toLowerCase();
    for (let i = 2; i <= l.length - 3; i++) {
      const hinten = l.slice(i), vorn = l.slice(0, i);
      if (hinten.length < 4 && !/^(pol|weg|tag|rad|hof|not|typ|art|rat|uhr|ort)$/.test(hinten)) continue;
      if (!(istGross(w) || tiefe ? kennt(gross(hinten)) : kennt(hinten) && hinten.length > 5) && !(tiefe < 1 && hinten.length > 8 && zusammen(gross(hinten), 1))) continue;
      if (VORN.test(vorn) || kennt(gross(vorn + "e")) && vorn.length > 3 || FUGE.some(f => vorn.endsWith(f) && vorn.length - f.length >= 3 && (kennt(gross(vorn.slice(0, vorn.length - f.length))) || (vorn.length - f.length >= 4 && kennt(vorn.slice(0, vorn.length - f.length)))))) return true;
    }
    return false;
  }
  /* Formen, die in der Wortliste fehlen: Mehrzahl mit Umlaut (Eindrücke) und Verben mit Vorsilbe (weitersägt) */
  const VORSILBE = /^(ab|an|auf|aus|bei|da|dabei|daneben|dar|dazu|drauf|durch|ein|fest|fort|her|heraus|herum|hin|hinein|hinter|hoch|los|mit|nach|raus|rein|rum|runter|übrig|um|unter|vor|voraus|vorbei|weg|weiter|wieder|zu|zurück|zusammen|zuständig|über)(?=\p{L}{3})/u;
  function form(w) {
    const l = w.toLowerCase();
    if (istGross(w)) { const o = l.replace(/äu/g, "au").replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u"); return o !== l && [0, 1, 2, 3].some(n => o.length - n > 2 && (kennt(gross(o.slice(0, o.length - n))) || zusammen(gross(o.slice(0, o.length - n))))) || /(in|innen)$/.test(l) && l.length > 5 && kennt(gross(l.replace(/(in|innen)$/, ""))); }
    let x = l; for (let n = 0; n < 2; n++) { const m = x.match(VORSILBE); if (!m) return false; x = x.slice(m[0].length); if (kennt(x) && x.length > 2) return true; if (/^(ge|zu)/.test(x) && kennt(x.slice(2))) return true; }
    return false;
  }
  const VERWECHSLUNG = [ // [Muster, Art, Verbesserung]
    [/(?<![\p{L}])[Mm]ann (muss|kann|soll|sollte|könnte|müsste|darf|sieht|hat|macht|sagt|merkt|braucht|würde|ist|nennt|möchte)(?!\p{L})/gu, "„man“ und „Mann“", m => m.replace(/ann/, "an")],
    [/(?<![\p{L}])hatt(?!\p{L})/gu, "falsch geschriebenes Wort", () => "hat"],
    [/(?<=(^|[^\p{L}])(er|sie|es|das|Nils|Nora|Levi|Ole|nicht|da|garnicht)\s(\p{L}+\s)?)wahr(?=\s+\p{Ll})/gu, "„war“ und „wahr“", () => "war"],
    [/(?<!\p{L}|, )(wen|den) (er|sie|es|man|ich|wir|die|der|das|ein|eine)(?=\s\p{Ll})/gu, "„wenn“ und „wen“, „denn“ und „den“", m => m.replace("en", "enn")],
    [/(?<!\p{L})seid (dem|der|Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember|zwei|drei|vier|einem|einer|langem)(?!\p{L})/gu, "„seit“ und „seid“", m => m.replace("seid", "seit")],
    [/(?<!\p{L})(hat|haben|hatte|hab) in (vor|nicht|immer|dann|nur|auch)(?!\p{L})/gu, "„ihn“ und „in“", m => m.replace(" in ", " ihn ")],
    [/(?<!\p{L})(dass heißt|dass heisst)(?!\p{L})/gu, "„das“ und „dass“", () => "das heißt"],
    [/(?<!\p{L})ein (?!paar|wenig|bisschen|jeder|anderer|und|oder|zu)\p{Ll}+en(?=\s\p{Lu})/gu, "falsche Endung", m => m.replace(/^ein /, "einen ")],
    [/(?<!\p{L})(bei|Bei|mit|Mit|von|Von|aus|Aus|In(?= den \p{L}+ (geht|wird|steht|ist)(?!\p{L}))|in(?= den \p{L}+ (geht|wird|steht|ist)(?!\p{L}))) den (Text|Fall|Fallbeispiel|Beispiel|Kind|Laptop|Video|Heft|Plan)(?!\p{L})/gu, "falscher Fall (den, dem)", m => m.replace(" den ", " dem ")],
    [/(?<=(?<!\p{L})(hat|haben|hatte|mehr|keine|wenig|viel|dadurch|vor|aus|die|genug|seine|ihre) )(angst|zeit|schulden|lust|hilfe|hunger|ruhe|spaß)(?!\p{L})/gu, "Nomen groß", m => gross(m)],
    [/(?<!\p{L})hohlen(?!\p{L})/gu, "falsch geschriebenes Wort", () => "holen"],
    [/(?<!\p{L})(garnicht|garnichts|garkein|garkeine|vorallem|aufjedenfall|zumbeispiel|desweiteren)(?!\p{L})/giu, "getrennt oder zusammen", m => SPRACHE.FALSCH[m.toLowerCase()] || m],
    [/(?<!\p{L})(alleine lassen|mit reden|mit machen|mit macht|runter machen|ein mal|nach kommen|an gucken|weg gehen|zurück ziehen|statt finden)(?!\p{L})/gu, "getrennt oder zusammen", m => m.replace(" ", "")]
  ];
  const UMGANG = /^(rum|kids|checken|checkt|mega|cool\p{L}*|okay|ok|rum\p{Ll}+|lol|nix|krass|bock|draufhat|quatsch\p{L}*|chillen|gechillt|tja|sowas|ne|aufm|aufn|pennt|pennen|dad|haha\p{L}*|bro|digga|ja|nein|kurzem|langem|weiteres)$/iu;
  const KONJ = "weil|dass|obwohl|sodass|damit|nachdem|bevor|ob|wenn|indem|falls|sondern";
  const VOR = /^(noch|und|oder|sowie|bzw|auch|nur|allem|besonders|gerade|so|als|ohne|anstatt|statt|eben|vielleicht|deshalb|außer|nicht|schon|sondern|aber|denn|nämlich|vermutlich|wahrscheinlich|selbst|erst|immer|wie|weil|dass|kurz|sogar|genau|und|also|jedoch|doch|je|egal|zum|beispiel|das|was|mal|doch)$/i;
  const SAGEN = "sagt|sagte|sagen|denkt|denke|denken|dachte|findet|finde|finden|meint|meine|glaubt|glaube|weiß|merkt|merken|sieht|sehen|zeigt|zeigen|heißt|heist|heisst|bedeutet|erklärt|erklären|erklähren|beschreibt|beschreiben|behauptet|hofft|will|möchte|wichtig|gut|schlimm|sein|gesagt|gemerkt|gelernt|erkennen|daran|darum|dafür|dadurch|damit|so|versprechen|angst|Angst|Gefühl|Meinung|Problem|passt|ihnen|ihm|ihr";
  const fund = (F, belegt, i, wort, art, besser) => { const e = i + wort.length; if (belegt.some(([a, b]) => i < b && e > a)) return; belegt.push([i, e]); F.push({wort, art, besser: besser || "", i}); };

  /* Vorschlag für ein unbekanntes Wort: typische Verwechslungen, dann ein Buchstabe mehr, weniger oder anders */
  const TAUSCH = [["is", "ist"], ["nich", "nicht"], ["ss", "ß"], ["ß", "ss"], ["s", "ss"], ["s", "ß"], ["ie", "i"], ["i", "ie"], ["ä", "e"], ["e", "ä"], ["äh", "ä"], ["ä", "äh"], ["eh", "e"], ["e", "eh"], ["oh", "o"], ["o", "oh"], ["ah", "a"], ["a", "ah"], ["ih", "i"], ["i", "ih"], ["ö", "öh"], ["ü", "üh"], ["üh", "ü"], ["t", "tt"], ["tt", "t"], ["m", "mm"], ["mm", "m"], ["n", "nn"], ["nn", "n"], ["l", "ll"], ["ll", "l"], ["f", "ff"], ["ff", "f"], ["p", "pp"], ["r", "rr"], ["k", "ck"], ["ck", "k"], ["f", "v"], ["v", "f"], ["d", "t"], ["t", "d"], ["g", "k"], ["k", "g"], ["b", "p"], ["p", "b"], ["z", "tz"], ["tz", "z"], ["ei", "ai"], ["eu", "äu"], ["äu", "eu"], ["sch", "ch"], ["ch", "sch"], ["ig", "ich"], ["ich", "ig"], ["ks", "chs"], ["x", "chs"], ["dt", "t"], ["th", "t"]];
  function vorschlag(w) {
    const l = w.toLowerCase(), da = x => kennt(x) || kennt(gross(x)), form = x => kennt(x) && !istGross(w) ? x : kennt(gross(x)) && !kennt(x) ? gross(x) : istGross(w) ? gross(x) : x;
    if (Object.hasOwn(HAEUFIG, l)) return istGross(w) ? gross(HAEUFIG[l]) : HAEUFIG[l];
    if (Object.hasOwn(SPRACHE.FALSCH, l)) return SPRACHE.FALSCH[l];
    const gefunden = new Set(); // nur zeigen, wenn genau eine Schreibweise passt
    for (const [a, b] of TAUSCH) for (let p = l.indexOf(a); p >= 0; p = l.indexOf(a, p + 1)) { const x = l.slice(0, p) + b + l.slice(p + a.length); if (x.length > 3 && da(x)) gefunden.add(form(x)); }
    if (gefunden.size === 1) return [...gefunden][0];
    return "";
  }

  function fehlerIn(text, bekannt) {
    const F = [], belegt = [];
    for (const [re, art, f] of VERWECHSLUNG) for (const m of text.matchAll(re)) fund(F, belegt, m.index, m[0], art, f(m[0]));
    // das statt dass
    for (const m of text.matchAll(new RegExp(`(?<![\\p{L}])(${SAGEN}|\\p{L}+),? (das) (?=(\\p{L}+))`, "gu"))) {
      const vor = m[1], nach = m[3], i = m.index + m[0].indexOf(" das ") + 1, komma = m[0].includes(",");
      const sagt = new RegExp(`^(${SAGEN})$`).test(vor), pron = /^(ich|du|er|sie|es|man|wir|ihr|sich)$/.test(nach), art = /^(der|die|das|ein|eine|einer|jeder|jede|alle|viele|niemand|jemand|seine|ihre|sein|ihr|beide|manche|Frau|Herr|Kinder|Eltern)$/.test(nach) || bekannt.namen.has(nach);
      if (new RegExp(`^(${KONJ}|als|wie|und|oder|aber|denn|wo|was|wer|da|während|sobald|in|an|auf|für|durch|um|ohne|gegen|wird|wurde|war|sind|hat|kann|muss|soll|ist)$`).test(vor)) continue;
      if ((sagt && (pron || art)) || (!komma && pron && nach !== "sich" && !istGross(vor))) komma ? fund(F, belegt, i, "das", "„das“ und „dass“", "dass") : fund(F, belegt, i - 1, " das", "„das“ und „dass“", ", dass");
    }
    // Komma vor Nebensätzen
    for (const m of text.matchAll(new RegExp(`([\\p{L}\\d)“"]+)\\s+(${KONJ})(?![\\p{L}])`, "gu"))) if (!VOR.test(m[1]) && !(m[2] === "damit" && !/^\s+(er|sie|es|man|ich|wir|alle|niemand)(?!\p{L})/u.test(text.slice(m.index + m[0].length)))) fund(F, belegt, m.index + m[0].length - m[2].length - 1, " ", "Komma vor „" + m[2] + "“", ",");
    for (const m of text.matchAll(/(?<!\p{L})(\p{Lu}\p{Ll}+) wo (?=(er|sie|es|man|kein|keine|die|der|das|niemand|alle|viele) )/gu)) fund(F, belegt, m.index + m[1].length, " ", "Komma vor „wo“", ",");
    for (const m of text.matchAll(/(?<!\p{L})(jemand|jemanden|niemand|niemanden|alles|etwas) (der|die|das|den|was)(?= )/gu)) if (m[1] !== "alles" || m[2] === "was") fund(F, belegt, m.index + m[1].length, " ", "Komma vor „" + m[2] + "“", ",");
    for (const m of text.matchAll(/(?<=^|[.!?]\s+|\n)(Wenn|Weil|Obwohl|Nachdem|Bevor|Sobald)[^.!?,\n]{25,}(?=[.!?])/gui)) { const p = m[0].search(/(?<=\p{L}+(t|en) )\p{L}+(t|en|e|n)(?= (er|sie|es|man|ich|die|der|das|\p{Lu}))/u); fund(F, belegt, m.index + (p > 0 ? p - 1 : m[0].length - 1), p > 0 ? " " : m[0].slice(-1), "Komma nach dem Nebensatz", p > 0 ? "," : ""); }
    for (const m of text.matchAll(/([\p{L})“"]+)\s+aber(?=\s+(er|sie|es|das|man|ich|die|der|wir|dann|trotzdem)\s)/gu)) if (!VOR.test(m[1]) && !/^(hier|dort|jetzt|da|dabei|danach|ist|hat|war|kann|sind|wird|soll|muss|geht|haben|sich|es|er|sie|man|will|sollte|macht|zeigt)$/.test(m[1])) fund(F, belegt, m.index + m[0].length - 5, " ", "Komma vor „aber“", ",");
    for (const m of text.matchAll(/(?<!\p{L})(?:zum|beim|vom|am|im|ins|zur) (\p{Ll}{3,})(?=[\s.,;!?)]+(?!\p{Lu})|$)/gu)) if ((kennt(gross(m[1])) || /(en|eln|ern)$/.test(m[1]) && /^(zum|beim)/.test(m[0])) && !/sten$|^(ersten|zweiten|dritten|vierten|einen|anderen|übrigen|nächsten|letzten|allgemeinen|folgenden|besonderen|meisten|besten)$/.test(m[1])) fund(F, belegt, m.index + m[0].length - m[1].length, m[1], "Nomen groß", gross(m[1]));
    // einzelne Wörter
    let vorher = "", ende = 0;
    for (const m of text.matchAll(/\p{L}+/gu)) {
      const w = m[0], i = m.index, zwischen = text.slice(ende, i), anfang = !vorher || /[.!?:\n„“"•–]/.test(zwischen) || /-\s/.test(zwischen) || /\(\s*$/.test(zwischen), vw = vorher; ende = i + w.length; vorher = w;
      const inZitat = text.lastIndexOf("„", i) > text.lastIndexOf("“", i);
      if (w.length < 2 || /^(Z|z|B|ff|bzw|usw|etc|ca|evtl|vgl|EW|MS|LKW|SV|KV|DS)$/.test(w) || /^\d/.test(text.slice(ende)) ) continue;
      if (!anfang && Object.hasOwn(HAEUFIG, w.toLowerCase())) { fund(F, belegt, i, w, "falsch geschriebenes Wort", vorschlag(w)); continue; }
      if (zwischen === "-" || text[ende] === "-") { if (kennt(gross(w.replace(/s$/, ""))) || kennt(w) || kennt(gross(w)) || kennt(klein(w)) || bekannt.alle.has(w.toLowerCase())) continue; }
      if (anfang && !istGross(w) && /[.!?]\s+$/.test(zwischen) && !/(^|\W)(z|bzw|usw|etc|ca|vgl|evtl|B|Z|S)\.\s*$/.test(text.slice(Math.max(0, i - 7), i))) { fund(F, belegt, i, w, "Satzanfang groß", gross(kennt(w) || kennt(gross(w)) || bekannt.alle.has(w) ? w : vorschlag(w) || w)); continue; }
      if (UMGANG.test(w) || DAZU.test(w) || /^(Frau|Herr|Herrn)$/.test(vw) && istGross(w) || /s$/.test(w) && bekannt.namen.has(w.slice(0, -1))) continue;
      if (bekannt.genau.has(w) || kennt(w)) {
        if (Object.hasOwn(SPRACHE.FALSCH, w.toLowerCase())) fund(F, belegt, i, w, "falsch geschriebenes Wort", SPRACHE.FALSCH[w.toLowerCase()]);
        continue;
      }
      if (istGross(w)) {
        if (form(w)) continue;
        if (kennt(klein(w)) || bekannt.genau.has(klein(w))) {
          if (anfang || inZitat || /^(Hause|Kurz|Schwächere|Schwächeren|Morgen|Abend|Strenge|Nähe|Multipler?|Ähnliches|Fünf|Sechs)$/.test(w) || /^(der|die|das|dem|den|des|ein|eine|einen|einem|einer|mein|sein|ihr|unser|mehr|viel|wenig|kein|keine|mit|durch|ohne|gegen|nach|vor|und|oder|sowie|frühe|späte|gemeinsame|ständige|lange|genaue)$/.test(vw.toLowerCase()) && /(en|eln|ern)$/.test(w) || /s$/.test(vw) && istGross(vw) && /en$/.test(w) || /^\p{Lu}\p{Ll}*(ende|enden|ender|ige|igen|iche|ichen|te|ten|ne|nen)$/u.test(w) && !/^\s+\p{Lu}/u.test(text.slice(ende)) || /^(das|dem|beim|zum|vom|im|ins|am|sein|ihr|etwas|nichts|alles|viel|wenig|zur|der|die|des|ein|kein|als|und|ohne|durch)$/i.test(vw)) continue;
          fund(F, belegt, i, w, "Groß- und Kleinschreibung", klein(w)); continue;
        }
        if (zusammen(w) || form(w)) continue;
      } else {
        if (form(w) || /^(gibts|gehts|hats|wars|ists|würd|hab|könnt|sowas|genauso|zuhause|okay|ganztags)$/.test(w)) continue;
        if (kennt(gross(w)) || bekannt.genau.has(gross(w))) { fund(F, belegt, i, w, "Nomen groß", gross(w)); continue; }
        if (zusammen(w)) continue;
        if (zusammen(gross(w))) { fund(F, belegt, i, w, "Nomen groß", gross(w)); continue; }
      }
      if (inZitat && bekannt.alle.has(w.toLowerCase())) continue;
      fund(F, belegt, i, w, "falsch geschriebenes Wort", vorschlag(w));
    }
    return F.sort((a, b) => a.i - b.i);
  }

  const SALOPP = /(?<!\p{L})(voll|krass\p{L}*|halt|irgendwie|cool\p{L}*|mega|total|krieg|kriegen|kriegt|guck\p{L}*|check\p{L}*|nerv\p{L}*|blöd\p{L}*|doof\p{L}*|dumm\p{L}*|quasi|sozusagen|ne|nix|bock|echt|eh|gibts|gehts|hats|würd|hab|lol|chef|chefin|klamotten|kids|quatschen|quatsch|rum\p{Ll}+|runter|runtermachen|draufhat|hintern|arsch|opfer|zockt|zocken|mist|super|toll|papa|mama|gemein|leute|mobber|pennt|aufm|dad|geht ja gar nicht)(?!\p{L})/giu;
  const BINDE = /(?<!\p{L})(deshalb|deswegen|daher|darum|dadurch|dagegen|außerdem|zudem|denn|weil|da|obwohl|jedoch|allerdings|trotzdem|dennoch|während|sodass|damit|dabei|danach|anschließend|zuerst|zunächst|zweitens|drittens|erstens|schließlich|insgesamt|stattdessen|somit|also|folglich|nachdem|bevor|wenn|aber|sondern|einerseits|andererseits|gleichzeitig|zugleich|später|inzwischen|dann|auch|so|hier|dort|weder|wodurch|indem)(?!\p{L})/giu;
  /* Merkmale der Darstellung, aus denen die fünf Stufen entstehen */
  function merkmale(texte) {
    const voll = texte.map(t => t.text.trim()).filter(Boolean), alles = voll.join("\n"), n = SPRACHE.woerter(texte);
    const zeilen = alles.split(/\n+/).map(x => x.trim()).filter(Boolean), punkte = zeilen.filter(z => /^[-•*–]|^\d+[.)]/.test(z)).length;
    const saetze = alles.split(/(?<=[.!?][“")]?)\s+(?=[„"(]?\p{L})|\n+/u).filter(x => /\p{L}{2}/u.test(x)), laenge = saetze.map(s => (s.match(/\p{L}+/gu) || []).length);
    const belege = (alles.match(/\(\s*Z(eile|\.)?\s*\d/gi) || []).length;
    return {n, absaetze: zeilen.length, ohneAbsatz: voll.some(t => SPRACHE.woerter([{text: t}]) > 150 && !/\S\s*\n\s*\S/.test(t)), punkte: punkte / Math.max(1, zeilen.length), saetze: saetze.length, lang: laenge.filter(x => x > 32).length / Math.max(1, laenge.length), mittel: n / Math.max(1, saetze.length),
      binde: (alles.match(BINDE) || []).length / Math.max(1, saetze.length), arten: new Set((alles.match(BINDE) || []).map(x => x.toLowerCase())).size, salopp: (alles.replace(/„[^“]*“/g, "").match(SALOPP) || []).length / n * 100, ich: (alles.match(/(?<!\p{L})ich (finde|würde?)(?!\p{L})/giu) || []).length, belege, zitate: (alles.match(/„[^“]{3,}“/g) || []).length};
  }
  /* Aus den Fehlern werden höchstens vier Muster, das häufigste zuerst */
  const REGEL = {
    "Nomen groß": ["Nomen klein geschrieben", "Wörter, vor die „der“, „die“ oder „das“ passt, schreibst du groß."],
    "Satzanfang groß": ["Satzanfang klein geschrieben", "Nach einem Punkt geht es groß weiter."],
    "Groß- und Kleinschreibung": ["Falsch groß geschrieben", "Verben und Adjektive schreibst du klein, wenn kein Artikel dazugehört."],
    "„das“ und „dass“": ["„das“ und „dass“ verwechselt", "Kannst du „dieses“ oder „welches“ einsetzen, schreibst du „das“, sonst „dass“."],
    "„man“ und „Mann“": ["„man“ und „Mann“ verwechselt", "„Mann“ ist ein Mann. Meinst du alle Menschen, schreibst du „man“."],
    "„war“ und „wahr“": ["„war“ und „wahr“ verwechselt", "„War“ ist die Vergangenheit von „ist“. „Wahr“ heißt: Es stimmt."],
    "„wenn“ und „wen“, „denn“ und „den“": ["Ein n vergessen", "„Wenn“ leitet eine Bedingung ein und „denn“ eine Begründung. Beide haben zwei n."],
    "„seit“ und „seid“": ["„seit“ und „seid“ verwechselt", "„Seit“ meint eine Zeit. „Seid“ gehört zu „ihr“."],
    "„ihn“ und „in“": ["„ihn“ und „in“ verwechselt", "„Ihn“ meint eine Person, „in“ einen Ort oder eine Zeit."],
    "falsche Endung": ["Falsche Endung", "Frag „Wen oder was?“. Bei männlichen Nomen heißt es dann „einen“."],
    "falscher Fall (den, dem)": ["Falscher Fall", "Auf „Wo?“ und nach „mit“, „von“, „aus“ und „bei“ folgt „dem“."],
    "getrennt oder zusammen": ["Getrennt oder zusammen", "Lies das Wort laut. „Gar nicht“ schreibst du immer getrennt, Verben mit Vorsilbe meist zusammen."],
    "falsch geschriebenes Wort": ["Falsch geschriebene Wörter", "Sprich das Wort langsam in Silben oder schlag es nach."]
  };
  function musterAus(liste) {
    const g = new Map();
    // Kleinschreibung zählt mit, wird aber nicht gezeigt: Ob ein Wort hier als Nomen gebraucht ist, erkennt die Seite nicht sicher
    liste.filter(x => x.f.art !== "Groß- und Kleinschreibung").forEach(({f, text}) => { const k = f.art.startsWith("Komma") ? "Komma" : f.art; if (!g.has(k)) g.set(k, []); g.get(k).push({f, text}); });
    return [...g].sort((a, b) => b[1].length - a[1].length).slice(0, 4).map(([k, l]) => {
      const {f, text} = l.find(x => x.f.besser) || l[0], links = text.slice(0, f.i).match(/(?:[^\s]+\s+){0,2}[^\s]*$/)[0].replace(/^.*[.!?\n]\s*/s, ""), rest = text.slice(f.i + f.wort.length), rechts = rest.match(/^[^\s]*(?:\s+[^\s]+){0,2}/)[0].replace(/([.!?]).*$/s, "$1");
      const R = k === "Komma" ? ["Komma vor dem Nebensatz fehlt", "Vor Wörtern wie „weil“, „dass“, „wenn“ und „obwohl“ steht ein Komma."] : REGEL[k];
      const stelle = (links + f.wort + rechts).trim(), besser = f.besser ? (links + (f.besser === "," ? ", " : f.besser) + rechts).trim() : "";
      // Stecken in der Umgebung noch andere Fehler, wird nur das Wort selbst gezeigt
      const wort = f.wort.trim(), eng = liste.some(x => x.f !== f && x.text === text && x.f.i >= f.i - links.length && x.f.i < f.i + f.wort.length + rechts.length);
      return {typ: "fehler", art: R[0] + (l.length > 1 ? ` (${l.length}-mal)` : ""), stelle: eng && wort && f.wort === wort ? wort : stelle, besser: eng ? (f.wort === wort ? f.besser : "") : besser, regel: R[1]};
    });
  }
  const GRENZE_R = [1.2, 2.8, 6.5]; // Fehler je 100 Wörter. Die Seite findet weniger als Claude, deshalb liegen die Grenzen tiefer
  /* nur = Nummer der Aufgabe, wenn nur eine bearbeitet ist. Dann erwartet Claude in Aufgabe 1 weniger Verknüpfungen und in Aufgabe 3 keine Zeilenangaben */
  function darstellung(m, recht, nur) {
    const stich = m.punkte > .3 && m.mittel < 9, salopp = m.salopp >= 2.5;
    return [
      stich ? 1 : m.absaetze >= 3 ? 0 : m.absaetze === 2 && m.n < 200 ? 0 : m.n > 200 ? 2 : 1,
      stich || !m.arten ? 2 : salopp || m.n < 110 && recht === 3 ? 1 : nur === 1 ? (m.arten >= 8 && m.n >= 280 || recht === 0 && m.n < 100 ? 0 : 1) : m.absaetze >= 3 && m.arten >= 4 || recht === 0 && m.arten >= 5 ? 0 : 1,
      salopp ? 2 : m.salopp > .4 || recht === 3 ? 1 : 0,
      stich ? 2 : m.mittel >= 19 || m.lang > .25 ? (recht === 3 && m.lang > .25 ? 2 : 1) : 0,
      nur === 3 ? (salopp || recht === 3 || stich ? 2 : 0) : m.belege >= 3 || m.zitate >= 4 ? 0 : m.belege || m.zitate ? 1 : 2
    ];
  }
  function pruefe(texte, vorlage) {
    const n = SPRACHE.woerter(texte), b = bekannt(vorlage || ""), liste = texte.flatMap(t => fehlerIn(t.text, b).map(f => ({f, text: t.text})));
    const rate = liste.length / Math.max(1, n) * 100, recht = GRENZE_R.filter(g => rate >= g).length, m = merkmale(texte), mit = texte.map((t, i) => t.text.trim() ? i + 1 : 0).filter(Boolean), darst = darstellung(m, recht, mit.length === 1 ? mit[0] : 0), muster = musterAus(liste);
    if (recht === 0) muster.length = Math.min(muster.length, 1);
    return {zuKurz: n < SPRACHE.MIN, notlage: false, recht, darst, gut: "", muster, schritt: "", rate, fehler: liste.map(x => x.f), merkmale: m, schrift: "", schriftStufe: null, nurFoto: false};
  }
  function bekannt(s) {
    const w = s.match(/\p{L}+/gu) || [], g = new Set(w);
    return {genau: g, alle: new Set(w.map(x => x.toLowerCase())), namen: new Set([...s.matchAll(/(\p{Lu}\p{Ll}+) \(\d/gu)].map(m => m[1]))};
  }
  return {pruefe, kennt, zusammen, fehlerIn, merkmale, vorschlag, bekannt};
})();
