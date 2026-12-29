/* Lernorte für „Deine zwei nächsten Lernschritte“. Gemeinsam für alle Übungsklausuren.
   LERNORTE[id] = {name, orte: [{text, url?}]}. Der beste Ort steht zuerst, höchstens zwei je Thema.
   Seitentitel genau wie in OneNote, Notizbuch „FOS EW“, Inhaltsbibliothek (Nummern seit 29.12.2026).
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
    "w-prozess": {name: "Wie Wahrnehmung funktioniert", orte: [on("Wahrnehmung", "06 Text 1: Wie Wahrnehmung funktioniert")]},
    "w-effekte": {name: "Wahrnehmungsfehler erkennen und erklären", orte: [on("Wahrnehmung", "22 Fehler-Detektive: Acht Fälle"), kw("Wahrnehmung und Beobachtung", "Theorie")]},
    "w-schutz": {name: "Sich vor Wahrnehmungsfehlern schützen", orte: [on("Wahrnehmung", "23 Mein Schutzplan gegen Wahrnehmungsfehler")]},
    "w-beobachten": {name: "Beschreibung, Deutung und Bewertung trennen", orte: [on("Beobachtung", "06 Übung 1: Aussagen über Mia (Material 15)", "05 Text 14: Beobachtung (Grundlagentext)"), seite("„Abruf-Quiz: Beobachtung“", "abruf-beobachtung")]},
    "w-planen": {name: "Eine Beobachtung planen", orte: [on("Beobachtung", "05 Text 14: Beobachtung (Grundlagentext)"), seite("„Lesen mit Fragen: Text 14“", "text14")]},
    // Bindung
    "b-kreislauf": {name: "Bindungskreislauf nach Bowlby", orte: [on("Bindung", "14 Text 2: Der Bindungskreislauf (nach Bowlby)", "15 Bindungskreislauf zum Beschriften"), kw("Bindung", "Theorie")]},
    "b-feinfuehlig": {name: "Feinfühligkeit nach Ainsworth", orte: [on("Bindung", "19 Text 3: Feinfühligkeit"), kw("Bindung", "Theorie")]},
    "b-typen": {name: "Bindungstypen und warum wir keine Diagnose stellen", orte: [on("Bindung", "23 Text 4: Die vier Bindungstypen – und warum wir keine Diagnose stellen")]},
    "b-einfluss": {name: "Eingewöhnung", orte: [on("Bindung", "33 Text 6: Eingewöhnung nach dem Berliner Modell", "34 Salims zwei Eingewöhnungen")]},
    "b-grenzen": {name: "Nähe, Distanz und Schutz", orte: [on("Bindung", "37 Text 7: Nähe, Distanz und Schutz", "36 Ampelkarten: Max und Lena")]},
    // Resilienz
    "r-risiko": {name: "Risikofaktoren und Verletzlichkeit", orte: [on("Resilienz", "10 Text 2: Vulnerabilität, Stressoren, Risiko"), kw("Resilienz", "Theorie")]},
    "r-schutz": {name: "Schutzfaktoren und Resilienzfaktoren", orte: [on("Resilienz", "15 Text 3: Schutzfaktoren und Resilienzfaktoren", "16 Erklär-Runde: Was schützt Felix?"), kw("Resilienz", "Theorie")]},
    "r-handeln": {name: "Resilienz fördern", orte: [on("Resilienz", "25 Theo plant für Felix", "20 Text 4: Wie wirken Risiko und Schutz zusammen?")]},
    // Sozialisation. Die Fachtexte der Stationen liegen auf Papier vor.
    "s-realitaet": {name: "Innere und äußere Realität, produktive Realitätsverarbeitung", orte: [on("Sozialisation", "10 Station P1: Warum sitze ich eigentlich hier?", "11 Station P2: Gleiche Lage, verschiedene Wege"), kw("Sozialisation (Hurrelmann)", "Theorie")]},
    "s-ungleich": {name: "Ungleiche Startchancen und äußere Einflüsse", orte: [on("Sozialisation", "18 Station P9: Ein Schritt nach vorn", "15 Station P6: Sätze, die ich von zu Hause kenne"), kw("Sozialisation (Hurrelmann)", "Theorie")]},
    "s-indiv": {name: "Individuation und Integration", orte: [on("Sozialisation", "13 Station P4: Bleib ich bei mir – oder geh ich mit?"), kw("Sozialisation (Hurrelmann)", "Theorie")]},
    "s-aufgaben": {name: "Entwicklungsaufgaben", orte: [on("Sozialisation", "21 Station E1: Die Prüfung", "22 Station E2: Wen rufe ich an?"), kw("Sozialisation (Hurrelmann)", "Theorie")]},
    "s-ressourcen": {name: "Personale und soziale Ressourcen", orte: [on("Sozialisation", "25 Station K: Wenn es eng wird (alle Gruppen gleichzeitig)", "21 Station E1: Die Prüfung"), kw("Sozialisation (Hurrelmann)", "Theorie")]},
    "s-krise": {name: "Belastungen und Problemverhalten", orte: [on("Sozialisation", "25 Station K: Wenn es eng wird (alle Gruppen gleichzeitig)"), kw("Sozialisation (Hurrelmann)", "Theorie")]},
    // Gruppe
    "g-phasen": {name: "Gruppenphasen", orte: [on("Gruppe", "03 Text 1: Gruppe und Gruppenphasen", "05 Expertenkarten: Gruppenphasen"), seite("„Abruf-Quiz: Gruppe“", "abruf-gruppe")]},
    "g-rollen": {name: "Rollen in Gruppen", orte: [on("Gruppe", "14 Text 2: Rollen", "15 Arbeitsblatt: Rollen"), seite("„Abschluss-Quiz: Gruppe“", "quiz-gruppe-abschluss")]},
    "g-rang": {name: "Rangdynamik nach Schindler", orte: [on("Gruppe", "17 Text 3: Gruppendruck und Rangdynamik", "18 Fallanalyse: Die Fußball-AG"), seite("„Abschluss-Quiz: Gruppe“", "quiz-gruppe-abschluss")]},
    "g-druck": {name: "Gruppendruck", orte: [on("Gruppe", "17 Text 3: Gruppendruck und Rangdynamik"), seite("„Abschluss-Quiz: Gruppe“", "quiz-gruppe-abschluss")]},
    // Erziehung
    "e-ziele": {name: "Erziehungsziele und Mündigkeit", orte: [on("Erziehung", "19 Text 2: Wozu erziehen wir?"), seite("„Abruf-Quiz: Erziehung 2“", "abruf-erziehung-2")]},
    "e-stile": {name: "Erziehungsstile nach Lewin", orte: [on("Erziehung", "23 Text 3: Erziehungsstile"), seite("„Abruf-Quiz: Erziehung 2“", "abruf-erziehung-2")]},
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
