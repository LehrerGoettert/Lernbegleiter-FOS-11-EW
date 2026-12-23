/* Lernorte für „Deine zwei nächsten Lernschritte“. Gemeinsam für alle Übungsklausuren.
   LERNORTE[id] = {name, orte: [{text, url?}]}. Der beste Ort steht zuerst, höchstens zwei je Thema.
   Seitentitel genau wie in OneNote, Notizbuch „FOS EW“, Inhaltsbibliothek (ausgelesen am 23.12.2026).
   Seiten aus „Nur für Lehrer“ gehören nicht hierher, weil Schüler sie nicht öffnen können.
   Wird eine OneNote-Seite umbenannt, muss der Titel hier angepasst werden. */
"use strict";
const LERNORTE = (() => {
  const B = "https://lehrergoettert.github.io/Lernbegleiter-FOS-11-EW/";
  const on = (abschnitt, ...seiten) => ({text: `OneNote „FOS EW“, Abschnitt „${abschnitt}“, ${seiten.length > 1 ? "Seiten" : "Seite"} ${seiten.map(s => `„${s}“`).join(" und ")}`});
  const seite = (text, pfad) => ({text: "Lernseite " + text, url: B + pfad + "/"});
  const kw = (thema, schritt) => seite(`„Klausur-Werkstatt“: Wähle ${thema ? `das Thema „${thema}“ und dann ` : "dein Thema und dann "}den Schritt „${schritt}“`, "klausur-werkstatt");
  return {
    // Wahrnehmung und Beobachtung
    "w-prozess": {name: "Wie Wahrnehmung funktioniert", orte: [on("Wahrnehmung", "Text 1: Wie Wahrnehmung funktioniert")]},
    "w-effekte": {name: "Wahrnehmungsfehler erkennen und erklären", orte: [on("Wahrnehmung", "Fehler-Detektive: Acht Fälle"), kw("Wahrnehmung und Beobachtung", "Theorie")]},
    "w-schutz": {name: "Sich vor Wahrnehmungsfehlern schützen", orte: [on("Wahrnehmung", "Mein Schutzplan gegen Wahrnehmungsfehler")]},
    "w-beobachten": {name: "Beschreibung, Deutung und Bewertung trennen", orte: [on("Beobachtung", "Übung 1: Aussagen über Mia (Material 15)", "Text 14: Beobachtung (Grundlagentext)"), seite("„Abruf-Quiz: Beobachtung“", "abruf-beobachtung")]},
    "w-planen": {name: "Eine Beobachtung planen", orte: [on("Beobachtung", "Text 14: Beobachtung (Grundlagentext)"), seite("„Lesen mit Fragen: Text 14“", "text14")]},
    // Bindung
    "b-kreislauf": {name: "Bindungskreislauf nach Bowlby", orte: [on("Bindung", "Text 2: Der Bindungskreislauf (nach Bowlby)", "Bindungskreislauf zum Beschriften"), kw("Bindung", "Theorie")]},
    "b-feinfuehlig": {name: "Feinfühligkeit nach Ainsworth", orte: [on("Bindung", "Text 3: Feinfühligkeit"), kw("Bindung", "Theorie")]},
    "b-typen": {name: "Bindungstypen und warum wir keine Diagnose stellen", orte: [on("Bindung", "Text 4: Die vier Bindungstypen – und warum wir keine Diagnose stellen")]},
    "b-einfluss": {name: "Eingewöhnung", orte: [on("Bindung", "Text 6: Eingewöhnung nach dem Berliner Modell", "Salims zwei Eingewöhnungen")]},
    "b-grenzen": {name: "Nähe, Distanz und Schutz", orte: [on("Bindung", "Text 7: Nähe, Distanz und Schutz", "Ampelkarten: Max und Lena")]},
    // Resilienz
    "r-risiko": {name: "Risikofaktoren und Verletzlichkeit", orte: [on("Resilienz", "Text 2: Vulnerabilität, Stressoren, Risiko"), kw("Resilienz", "Theorie")]},
    "r-schutz": {name: "Schutzfaktoren und Resilienzfaktoren", orte: [on("Resilienz", "Text 3: Schutzfaktoren und Resilienzfaktoren", "Erklär-Runde: Was schützt Felix?"), kw("Resilienz", "Theorie")]},
    "r-handeln": {name: "Resilienz fördern", orte: [on("Resilienz", "Theo plant für Felix", "Text 4: Wie wirken Risiko und Schutz zusammen?")]},
    // Sozialisation. Die Fachtexte der Stationen liegen auf Papier vor.
    "s-realitaet": {name: "Innere und äußere Realität, produktive Realitätsverarbeitung", orte: [on("Sozialisation", "Station P1: Warum sitze ich eigentlich hier?", "Station P2: Gleiche Lage, verschiedene Wege"), kw("Sozialisation (Hurrelmann)", "Theorie")]},
    "s-ungleich": {name: "Ungleiche Startchancen und äußere Einflüsse", orte: [on("Sozialisation", "Station P9: Ein Schritt nach vorn", "Station P6: Sätze, die ich von zu Hause kenne"), kw("Sozialisation (Hurrelmann)", "Theorie")]},
    "s-indiv": {name: "Individuation und Integration", orte: [on("Sozialisation", "Station P4: Bleib ich bei mir – oder geh ich mit?"), kw("Sozialisation (Hurrelmann)", "Theorie")]},
    "s-aufgaben": {name: "Entwicklungsaufgaben", orte: [on("Sozialisation", "Station E1: Die Prüfung", "Station E2: Wen rufe ich an?"), kw("Sozialisation (Hurrelmann)", "Theorie")]},
    "s-ressourcen": {name: "Personale und soziale Ressourcen", orte: [on("Sozialisation", "Station K: Wenn es eng wird (alle Gruppen gleichzeitig)", "Station E1: Die Prüfung"), kw("Sozialisation (Hurrelmann)", "Theorie")]},
    "s-krise": {name: "Belastungen und Problemverhalten", orte: [on("Sozialisation", "Station K: Wenn es eng wird (alle Gruppen gleichzeitig)"), kw("Sozialisation (Hurrelmann)", "Theorie")]},
    // Gruppe
    "g-phasen": {name: "Gruppenphasen", orte: [on("Gruppe", "Text 1: Gruppe und Gruppenphasen", "Expertenkarten: Gruppenphasen"), seite("„Abruf-Quiz: Gruppe“", "abruf-gruppe")]},
    "g-rollen": {name: "Rollen in Gruppen", orte: [on("Gruppe", "Text 2: Rollen", "Arbeitsblatt: Rollen"), seite("„Abschluss-Quiz: Gruppe“", "quiz-gruppe-abschluss")]},
    "g-rang": {name: "Rangdynamik nach Schindler", orte: [on("Gruppe", "Text 3: Gruppendruck und Rangdynamik", "Fallanalyse: Die Fußball-AG"), seite("„Abschluss-Quiz: Gruppe“", "quiz-gruppe-abschluss")]},
    "g-druck": {name: "Gruppendruck", orte: [on("Gruppe", "Text 3: Gruppendruck und Rangdynamik"), seite("„Abschluss-Quiz: Gruppe“", "quiz-gruppe-abschluss")]},
    // Erziehung
    "e-ziele": {name: "Erziehungsziele und Mündigkeit", orte: [on("Erziehung", "Text 2: Wozu erziehen wir?"), seite("„Abruf-Quiz: Erziehung 2“", "abruf-erziehung-2")]},
    "e-stile": {name: "Erziehungsstile nach Lewin", orte: [on("Erziehung", "Text 3: Erziehungsstile"), seite("„Abruf-Quiz: Erziehung 2“", "abruf-erziehung-2")]},
    "e-saeulen": {name: "Säulen der Erziehung nach Tschöpe-Scheffler", orte: [kw("Erziehung", "Theorie"), seite("„Abruf-Quiz: Erziehung 3“", "abruf-erziehung-3")]},
    // Können in der Klausur
    "k-aufgabe1": {name: "Einen Fall zusammenfassen", orte: [kw("", "Aufgabe 1")]},
    "k-analyse": {name: "Fall und Theorie verbinden", orte: [kw("", "Analyse")]},
    "k-handeln": {name: "Handlungsmöglichkeiten entwickeln und begründen", orte: [kw("", "Handeln")]},
    "sprache": {name: "Rechtschreibung und Zeichensetzung", orte: [{text: "Übungsseite „Orthografietrainer“, über „Gäste“ auch ohne eigenes Konto", url: "https://www.orthografietrainer.net/"}]},
    "darstellung": {name: "Klar und fachlich schreiben", orte: [kw("", "Überarbeiten")]},
    "schrift": {name: "Lesbar schreiben", orte: [{text: "Schreib deine Aufgabe 1 noch einmal deutlich mit der Hand ab. Lass sie dann von jemandem vorlesen"}]}
  };
})();
