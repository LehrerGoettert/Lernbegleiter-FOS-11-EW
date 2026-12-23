/* Suchmuster für die Einschätzung ohne Claude (ohneclaude.js): MUSTER[Klausur][Aufgabe][Kriterium].
   b = Bausteine, jeder zählt höchstens einmal. teil/ja = so viele Treffer braucht „teilweise“ und „ja“. f = falsche Aussagen, dann „nein“.
   „|“ heißt oder und bindet stärker als „&“ (im selben Satz), „+“ in zwei benachbarten Sätzen. Es zählen Wortanfänge, Schreibfehler gleicht der Code aus.
   #zeilen:n, #absaetze:n, #woerter:n, #ohne:wort|wort prüfen Form und Umfang.
   SCHWELLEN stellt teil/ja einzelner Kriterien nach, angepasst an 48 Antworten, die Claude bewertet hat. */
"use strict";
const MUSTER = (() => {
  const EINLEITUNG = titel => ({b: [titel, "klausur-werkstatt|quelle|autor|2026", "handelt von|geht es um|stellt|beschreibt|thema", "2026"], teil: 2, ja: 4});
  const SACHLICH = {b: ["#zeilen:3", "#zeilen:6", "#absaetze:3", "#woerter:120", "#woerter:200", "#ohne:finde|schrecklich|schlimm|dumm|gemein|selber schuld|unmöglich|tut mir leid|mobber|liebt ihr kind nicht|störung|ich hätte|nett"], teil: 3, ja: 6};
  const WANN = "morgen|tag|woche|treffen|täglich|jeden|nächst|sofort|dienstag|donnerstag|freitag|nachmittag|minuten|stunde|zuerst|beginn";
  const URTEIL = {b: ["am wichtigsten|das wichtigste|wichtigste|wichtigster|dringendst|vorrang|insgesamt|abschließend|zum schluss", "am wichtigsten & weil|das wichtigste & weil|wichtigste & weil|dringendst & weil|vorrang & weil|wichtigste + solange|wichtigsten + solange|wichtigste + ohne|wichtigsten + erst|wichtigste + erst"], teil: 1, ja: 2};
  const GRENZEN = {b: ["könnte sein|kann sein|möglich|möglicherweise|wahrscheinlich|vielleicht & nicht|problem könnte|schwierig|hindernis|nachteil|widerstand", "ablehn|ablehnt|weiger|ausweich|nicht will|nicht möchte|angegriffen|kritik|schäm|scham|abwehr|angst & nicht|gegen die", "dann soll|dann sollte|dann muss|deshalb soll|deswegen soll|nicht drängen|nicht bedrängen|zeit lassen|deshalb würde|deshalb beginnt", "als praktikant|als praktikum|nur praktik|meine rolle|führt frau|führt herr|nicht versprechen|nicht alles für mich|ehrlich sagen|keine vorschriften|vorgesetzt|fachkraft|leitung führt|gespräch führt"], teil: 1, ja: 4};
  const SCHWELLEN = {"k1-0-0": [2, 3], "k1-0-3": [2, 3], "k1-0-4": [2, 5], "k1-1-0": [1, 5], "k1-1-1": [1, 2], "k1-1-5": [1, 5], "k1-2-2": [3, 5], "k2-0-7": [4, 6], "k2-2-1": [1, 3], "k2-2-2": [1, 6], "k2-2-4": [2, 4], "k3-0-7": [1, 6], "k3-1-6": [1, 4], "k3-2-0": [2, 5], "k4-0-1": [4, 5], "k4-0-3": [2, 7], "k4-0-5": [2, 5], "k4-1-6": [2, 3]};
  const M = {
  k1: [[
    EINLEITUNG("kein einziges tränchen"),
    {b: ["praktik", "libellengruppe|kita|mühlenteich", "reimann", "tekin", "bruder", "ärztin|mutter & beruf|mutter & bestens", "bevor|vor dem ersten|vorher|bereits|schon vor"], teil: 3, ja: 6},
    {b: ["lotta & puppenhaus|lotta & spielt", "zweiten tag|eine stunde|schon nach|ganztag|dritten tag", "reaktion|reagiert|blickt nicht|weint nicht|weint gar nicht|weint garnicht|keine trän|rücken|zeigt sie", "rückkehr|zurückkommt|wiederkommt|wiedersehen|rücken", "lob|toll|prima|gelobt"], teil: 2, ja: 4},
    {b: ["vater|papa & bruno", "weint|weinen", "tekin & tröst|tekin & arm|tekin & hock|tekin & beruhig", "zurück|kommt der papa wieder|wieder da|begrüßt|entgegen|spielt danach|spielt weiter", "verwöhn"], teil: 3, ja: 4},
    {b: ["notiz|schreibt|aufschreib|eindrücke|beobacht", "selbstständig|selbständig|anstrengend|aufmerksamkeit", "was genau|genau gesehen|was man gesehen|nachfrage|tekin & frag", "zwanzig|20 minuten|zweiten|zweite|nochmal|noch einmal|gezielt", "wechselt|elfmal|hase|holt niemand|keine hilfe|schläft|schlaf|isst"], teil: 2, ja: 4},
    {b: ["allein erzieh|allein erzog|alleinerzieh|allein groß|erzieht & allein|vater & norwegen", "schichtdienst|schicht", "baby|liegen lassen|liegen gelassen", "hinrichs|nachbarin", "teamsitzung|team", "beide kinder|beobachtungen vor|ideen|vorzustellen"], teil: 2, ja: 4},
    SACHLICH
  ], [
    {b: ["selektiv|auswahl|auswähl|nur einen teil|filter|nur noch wahr|nimmt nur wahr", "subjektiv|erwartung|erfahrung|vorwissen|vorinformation|schon & meinung|vorher & meinung", "einstellungseffekt|einstellungs effekt|erwartungseffekt|vorurteil", "bruder & bruno|bruder & geweint|bruder & kennt|bruder & überträg|muttersöhn", "doch gewusst|es gewusst|was dazu passt|bestätigt|passt zu ihrer erwartung|zu ihrer erwartung"], teil: 2, ja: 4},
    {b: ["halo", "überstrahl|ein merkmal|einem merkmal", "ärztin|mutter & freundlich|mutter & nett|mutter & beruf|organisiert", "tränchen|weint nicht & alles gut|alles gut|unproblematisch|prima|probleme hat|fällt ihr nicht auf"], teil: 2, ja: 3},
    {b: ["beschreib & deut|beschreibung|deutung|bewertung|interpret", "will aufmerksamkeit|anstrengend|fühlt sich wohl|selbstständig & notiz", "teilnehmend|nebenbei|gleichzeitig|beim kleben|vier kindern", "mittagspause|erinnerung|später aufgeschrieben|erst in der", "systematisch|geplant|zwanzig minuten|gezielt|nicht teilnehmend|zweite beobachtung", "was genau"], teil: 2, ja: 4},
    {b: ["sichere basis|sicheren basis|sicherer hafen", "erkund|exploration|explorier", "bindungsverhalten|bindungssystem|nähe & schutz|angst & zurück|bedürfnis nach nähe", "bowlby|ainsworth", "bezugsperson|sichere bindung|sicher gebunden"], teil: 2, ja: 4},
    {b: ["bruno & basis|vater & basis|vater & hafen|bruno & waggon|waggon & immer|eisenbahn|vater & waggon", "bindungsverhalten|bruno & weint|weint & trennung|bruno & tür|vater geht & weint", "feinfühlig", "tekin & traurig|tekin & arm|tekin & signal|tekin & sofort|tekin & tröst|tekin & hock|tekin & gefühl", "spielt weiter|trösten|beruhigt|läuft zum vater|wieder spielt|entgegen|freut", "bruno & sicher"], teil: 2, ja: 5},
    {b: ["unsicher-vermeidend|unsicher vermeidend|vermeidend", "rücken|blickt nicht auf|zeigt keine gefühle|weint nicht|nicht weint", "baby|liegen gelassen|liegen lassen|nichts passiert|abweisend|gelernt", "stress|elfmal|spielzeug & wechsel|schläft nicht|kaum isst|wach liegt|hase|innerlich", "keine diagnose|könnte|erinnert an|vielleicht|vermutlich|nicht sicher sagen|fremde situation|fremden situation|passt zum muster"], teil: 2, ja: 5},
    {b: ["hinrichs", "schichtdienst|viel arbeit|arbeiten muss|allein erzieh|alleinerzieh|belastet", "kurze eingewöhnung|eingewöhnung|zeitdruck|zweiten tag", "fördernd|förderlich|hemmend|gut für lotta|schlecht ist|ressource"], teil: 1, ja: 4},
    {b: ["insgesamt|zum schluss|zusammenfassend|fazit|abschließend", "reimann & beide kinder|team & beide|beide kinder & falsch|falsch einschätz|übersehen|beide themen|beide theorien|nur auf das weinen", "wahrnehm & bindung|weinen & lotta|stille|handlungsbedarf"], teil: 2, ja: 3}
  ], [
    {b: ["bezugsperson|bezugserzieh|kümmert|kümmern|vertraute person|feste person|jemand für sie da", "tekin & lotta|tekin & empfängt|tekin & begrüßt|ich & lotta & spielen", "vorlesen|vorgelesen|vorlese|vor & lesen|buch|stoffhase|puppenhaus", "sichere basis|problem|braucht", "jeden morgen|jeden tag|wochen|viertelstunde|minuten|täglich|jeden vormittag"], teil: 2, ja: 4},
    {b: ["bowlby|bindungstheorie|bindung|ainsworth", "sicher fühlt|sicherheit|sichere basis|vertrauen", "feinfühlig|signale|verlässlich", "hinrichs|gern vorgelesen|das gerne mag|stärke|knüpft|genieß", "erkund|exploration"], teil: 2, ja: 4},
    {b: ["beobachtung & systematisch|systematisch|beobachtungsbogen|beobachten", "beschreibung & deutung|spalten|getrennt", "zwei fachkräfte|zwei personen|vergleich|unabhängig", "wahrnehmungsfehler|halo|einstellungseffekt|vorurteil", "minuten|woche|sofort|vormittag", "teamsitzung|team"], teil: 2, ja: 5},
    {b: ["mutter & gespräch|mutter & reden|gespräch & mutter|mutter & einlad|lädt & mutter", "keine vorwürfe|ohne vorwurf|ohne vorwürfe|wertschätz|erkennt an|würdig|positiv|allein leistet", "abschied|ritual|kuschel|gemeinsam|vereinbar|schoß", "schichtdienst|zeit|dienstplan|hinrichs"], teil: 1, ja: 3},
    GRENZEN, URTEIL
  ]],
  k2: [[
    EINLEITUNG("hühnerstall & klausur|der hühnerstall"),
    {b: ["jugendfarm|farm|hof", "zehn kinder|10 kinder|kindergruppe", "hühnerstall|stall", "hoffest|fest|juli", "arslan", "abstimm|plan & kinder|entscheiden|bauplan"], teil: 3, ja: 6},
    {b: ["lohmann", "eigenen plan|seinen plan|seinem plan|eigener plan|schublade|plan der kinder", "fegen|jedem kind|teilt", "nils & lustig|nils & bloß|nils & schreit|schreit nils|nils & zollstock|nils & misst|vor allen", "telefon|aufsicht|hören & auf"], teil: 2, ja: 4},
    {b: ["kim", "greift & nicht|greift kaum|bank|macht nichts|wie ihr denkt|kaum ein", "säge|sägt", "sagt er nichts|trotzdem|weiter & säg|weitersägt|gilt nicht|nicht durch", "streit|abreiß|gestritten"], teil: 2, ja: 4},
    {b: ["rieke", "bestimmt|chefin|ton an|verteilt|anführ", "marlon & streit|marlon & schrei|streitet", "yusuf", "lea|tom|vier weitere|übrigen|andere kinder"], teil: 2, ja: 4},
    {b: ["nils & schuld|wand & nils|beschuldig|rückwand", "nicht da|nicht dabei|abwesend", "hühner", "kennt|weiß|wissen|heft|sitzstange|auskennt", "zieht sich zurück|geht & hühnern|bremser|seitdem"], teil: 2, ja: 5},
    {b: ["arslan & besuch|besuch|zu besuch", "arbeiten alle|gut zusammen|gemeinsam|bis zum schluss", "teamsitzung|team", "harte hand|lohmann & sagt|unter sich|kim meint|unterschiedliche meinung|meinungen", "vier wochen|vorschlag|was schlagen"], teil: 2, ja: 4},
    SACHLICH
  ], [
    {b: ["lohmann & autorit", "kim & laissez|kim & lässe|kim & leser|kim & lesse|laissez & kim|kim & lasse", "arslan & demokrat", "allein|alles & bestimmt|anweisung|bestimmt alles|ohne begründung|gehorchen", "keine orientierung|greift nicht ein|gewähren|macht nichts|wie ihr denkt|macht garnix|bank", "abstimmen|mitentscheid|mitreden|beteilig", "#zeilen:1"], teil: 2, ja: 6, f: ["kim & demokratisch # Kim leitet nicht demokratisch. Er greift kaum ein.", "lohmann & laissez # Herr Lohmann bestimmt alles allein. Das ist nicht der Laissez-faire-Stil."]},
    {b: ["telefon|unter aufsicht|solange er|wenn er weg|weg ist|aufhör", "streit & kim|gibt es nur streit|vor allem streit|streiten", "arslan & gemeinsam|bis zum schluss|alle & zusammen", "wirkung|folge|keine lust|deswegen|motivation|deshalb"], teil: 2, ja: 4},
    {b: ["tschöpe|scheffler|säule", "achtung|missacht", "struktur|beliebig|verbindlich", "kooperation|wärme|förderung|dirigis|kälte", "bloßstell|vor allen|ernst genommen|sägeverbot|säge", "gegenpol"], teil: 2, ja: 5},
    {b: ["orientierungsphase|orientierung", "machtkampf", "bernstein|lowy", "rieke & marlon", "kannten sich|fragten|um frau arslan|unsicher|kennen lern|am anfang|zu beginn", "führung|wer bestimmt|das sagen|bestimmer"], teil: 2, ja: 5},
    {b: ["rieke & alpha", "yusuf & beta", "nils & omega", "gamma", "sündenbock|schuld", "schindler|rangdynamik", "nicht da|einmisch|neutral|verteilt|ton an|sagt was gemacht"], teil: 3, ja: 6, f: ["rieke & omega # Rieke steht nicht in der Omega-Position. Sie gibt den Ton an.", "nils & alpha # Nils steht nicht in der Alpha-Position. Er wird ausgegrenzt."]},
    {b: ["lohmann & nils", "bremser|vorgeführt|runter|vor allen|lachen", "danach haben die kinder|kinder & auch gemacht|übernommen|mit verursacht|beeinfluss|dadurch & nils|später nennen|position & erzeugt|schuld & nils & lohmann"], teil: 1, ja: 2},
    {b: ["förder|gemeinsames ziel|stärken|etwas gut kann|ressource", "insgesamt|fazit|zusammenfassend|zum schluss", "harte hand", "kim & freiheit|unter sich|kim sagt|kims meinung", "klare regeln|beteilig|struktur"], teil: 1, ja: 4}
  ], [
    {b: ["nils & aufgabe|nils & hühner|nils & sitzstangen|nils & erklär|hühnerexperte", "yusuf|kleine gruppe|zusammen mit", "nils & schutz|geschützt|nicht da war|nicht ausgelacht|entschuldig|klarstell|nils & aufgenommen", "arslan|ich|lohmann", WANN], teil: 2, ja: 5, f: ["nils & rausnehm # Nils auszuschließen schadet ihm. Er braucht Schutz und einen Platz in der Gruppe.", "nils & ausschließ # Nils auszuschließen schadet ihm. Er braucht Schutz und einen Platz in der Gruppe."]},
    {b: ["omega|rangdynamik|sündenbock|schindler|außenseiter", "weiß & hühner|wissen|kennt sich|stärke|gut kann|was draufhat|kann ja was", "merken & brauchen|brauchen|anerkenn|selbstvertrauen|wichtig für|checken", "position & heraus|kommt & heraus|wieder in die gruppe|förderung"], teil: 2, ja: 3},
    {b: ["besprechung|kreis|treffen & gruppe|baubesprechung|setzt er sich", "regeln", "plakat|karten|gemeinsam|zusammen & regeln|selbst mit|abwechseln", "säge|ausgelacht|spricht|dienstags und donnerstags", "demokrat|machtkampf|kooperation|struktur", "rieke|marlon", "halten sich eher|weil & regeln|hilft das"], teil: 1, ja: 5, f: ["angeschrien werden # Anschreien beschämt ein Kind und löst den Streit nicht.", "harte hand brauchen # Strafen und Härte sichern die Mitarbeit nur unter Aufsicht."]},
    {b: ["lohmann & gespräch|lohmann & reden|lohmann & quatsch|team|teamsitzung|erwachsenen", "kim & aufpass|kim & aufgabe|kim & verantwort|kim muss|kim soll", "gleiche regeln|gemeinsame linie|beiden tagen|dienstags und donnerstags|einheitlich|absprechen", "stil|säule|demokrat|autorit|achtung|struktur"], teil: 3, ja: 4, f: ["lohmann soll die gruppe ganz # Der Stil von Herrn Lohmann hat die Lage mit verschlechtert."]},
    GRENZEN, URTEIL
  ]],
  k3: [[
    EINLEITUNG("schafft das schon"),
    {b: ["raum 7|schulsozialarbeit", "schläft|einschläft", "multiple|sklerose|ms|kranke mutter|mutter & krank", "vater & wochenende|vater & lkw|vater & lastwagen|vater & selten|vater & fahrer", "till|bruder", "kocht|kochen|einkauf|pflege|haushalt|kümmert sich", "geld"], teil: 3, ja: 5},
    {b: ["wochenplan|plant|organisiert|termine", "fünftklässler|jüngeren schüler|hyperventil|anderen schüler", "beruhigt|geholfen|atm", "lob|kann doch jeder|nimmt sie & nicht an|schultern"], teil: 2, ja: 4},
    {b: ["schwimm", "samira|freundin|trainerin|birte", "möchte nicht & sieht|nicht & jemand sieht|niemand sehen|aussieht|zustände|schämt|zurückgezogen|nicht mehr"], teil: 2, ja: 3},
    {b: ["noten|vier fächern|schlechter", "fehlt|fehltage|elf tage|elf tagen|unentschuldigt", "notfallsanitäter|berufswunsch", "bewerbung|formular|fachoberschule", "volkmer|klassenlehrer|lehrer & hängen"], teil: 1, ja: 4},
    {b: ["bestellt|kauft|nachts", "schulden|410|raten", "energy", "jugendamt"], teil: 2, ja: 4},
    {b: ["schülervertretung", "vorschlag|vorschläge|meinung|ideen|regel für", "bis zum schluss|bis zum ende|wach", "petrovic & wissen|petrovic & bitt|petrovic & möchte|belastet & hilft|auftrag"], teil: 2, ja: 4},
    SACHLICH
  ], [
    {b: ["resilienz & trotz|resilienz & belastung|resilien & umstände|widerstand", "nicht angeboren|keine angeborene|nicht von geburt|entwickelt sich|entsteht", "risikofaktor", "krank", "vater & da|vater & selten|vater & abwesen", "geld", "viele auf einmal|häuf|gleichzeitig|verstärk|mehreren|andauern|noch schlimmer"], teil: 3, ja: 5},
    {b: ["resilienzfaktor|schutzfaktor|personal", "wochenplan|planen|planvoll|organis", "fünftklässler|beruhig", "sozial kompetent|soziale kompetenz|sozialkompetenz|selbststeuerung|problemlös", "selbstwirksam|kann doch jeder|selbstvertrauen|schwach"], teil: 2, ja: 5},
    {b: ["birte|trainerin", "samira|freundin", "petrovic|raum 7|schulsozialarbeit", "umfeld|schutzfaktor|soziale ressource", "schämt|scham|nutzt sie nicht|kaum an|nimmt & nicht"], teil: 2, ja: 4},
    {b: ["innere & äußere|innere realität", "äußere realität", "verarbeit|auseinander", "hurrelmann", "organisationstalent|müdigkeit|angst|temperament|fühlt", "krankheit & schule|geldsorgen|umwelt|äußere & krank"], teil: 3, ja: 5},
    {b: ["entwicklungsaufgabe", "qualifizier", "binden", "konsumier", "partizipier", "bewerbung|noten|formular|notfall", "freundin & nicht|samira|ablös|freundschaft", "klamotten|kleidung|schulden"], teil: 3, ja: 5},
    {b: ["problemverhalten|ausweichend|bewältig", "stress & vergessen|druck|kopf endlich leer|ablenk|flucht", "bestell|kauft|klamotten", "rückzug|zieht sich|nach innen", "neue probleme|versuch"], teil: 2, ja: 4},
    {b: ["vater & unrecht|vater & irrt|vater & falsch|schafft das schon|vater & sagt", "lehrer|volkmer|hängen", "insgesamt|beide theorien|zusammenfassend|ich denke|fazit", "stärken|stark & hilfe|braucht & hilfe|anforderungen|unterstützung"], teil: 2, ja: 4}
  ], [
    {b: ["entlast|überlast|nicht alles alleine|mehr zeit", "pflegedienst|haushaltshilfe|familienhilfe|pflegegrad", "petrovic & gespräch|petrovic & eltern|gespräch & nora|lädt & nora", "wochenplan|aufgaben & übernehm|till & aufpass|betreuung", WANN], teil: 2, ja: 4},
    {b: ["risikofaktor", "kleiner|verringer|reduzier|senk", "schutzfaktor|unterstützung & erlebt|verlässlich", "krank|belastung"], teil: 2, ja: 4},
    {b: ["schwimm", "früher & gern|stärke|ressource|früher viermal|kraft", "birte|trainerin|samira", "nachmittag|einmal|ein mal|eine stunde|in der woche|fester termin", "till & aufpass|kleinen|erst mal|erstmal|schritt"], teil: 2, ja: 5},
    {b: ["hurrelmann", "entwicklungsaufgabe", "binden|qualifizier|partizipier", "ressource|freundschaft|andere leute|stress abbau"], teil: 2, ja: 4},
    {b: ["eltern|vater", "volkmer|lehrer|schule", "erlaubnis|einverstanden|einverständnis|zustimm|wenn nora", "pflegedienst|schuldnerberatung|fachdienst|jugendamt"], teil: 1, ja: 4},
    {b: ["lehnt|ablehn|schämt|nicht will|angst", "nicht versprechen|nicht alles für mich|verschwiegen|schweigepflicht|ehrlich sagen", "nur praktik|führt frau|meine rolle|kann ich nicht", "nicht drängen|kleine schritte|erklären & jugendamt|erklähren"], teil: 1, ja: 3},
    URTEIL
  ]],
  k4: [[
    EINLEITUNG("nur ein spaß & klausur|fall & nur ein spaß|fallbeispiel & nur ein spaß|„nur ein spaß“ aus"),
    {b: ["filmwerkstatt|filmgruppe|kurzfilm|stadtteilhaus|film", "yildirim", "sven", "stadtteilfest", "neun jugendliche|9 jugendliche|jugendliche"], teil: 2, ja: 4},
    {b: ["trenn|getrennt|scheid", "stadt gezogen|umzug|umgezogen|dorf", "schicht|mutter & arbeitet|bäckerei", "schule & niemand|schule & keine freunde|neuen schule|kaum jemand", "zeichn|bildergeschichte|heft", "posaune|musikverein"], teil: 2, ja: 5},
    {b: ["dario", "mika", "ole", "bestimmt|gemacht|anführer|hauptrolle", "schneid|schnitt|technik", "stative|langsam|schuld", "streit|scherze|begrüßung|gruppenchat & begrüßung|fünf andere|kennt sich"], teil: 3, ja: 7},
    {b: ["mauer", "springt|springen|sprung", "hand|verletzt|verstaucht", "gehört er dazu|dazugehör|mütze|neben dario|nicht mehr der neue"], teil: 2, ja: 4},
    {b: ["ole & gefilmt|heimlich|video & ole|filmt", "verspricht|text übt|üben", "gruppenchat|chat", "lachende|smiley|lachen", "klasse|weitergeleitet|weiterleitet", "kommt nicht|bauchschmerzen|nicht mehr"], teil: 3, ja: 5},
    {b: ["nur ein spaß|nur spaß", "nicht lustig", "der nächste|angst", "fehlstunden|schwänzt|nachmittagsunterricht|unterricht", "yildirim & projekt|nicht abbrechen|yildirim & weiter|yildirim & bittet|auftrag"], teil: 2, ja: 4},
    SACHLICH
  ], [
    {b: ["vertrautheit", "bernstein|lowy|fünf phasen", "unsicher|orientierung", "streit|machtkampf", "scherze|begrüßung|gruppenchat|wir-gefühl|wir gefühl"], teil: 2, ja: 5, f: ["gruppe & in der trennungsphase # Die Gruppe ist nicht in der Trennungsphase. Achte auf ihre gemeinsamen Scherze und Rituale."]},
    {b: ["dario & alpha", "mika & beta", "ole & omega", "gamma", "sündenbock|schuld|svens fehler|fehler", "schindler|rang", "gemacht was er sagt|auf ihn hören|bestimmt|technik|ton an|machen was"], teil: 3, ja: 6, f: ["dario & omega # Dario steht nicht in der Omega-Position. Er gibt den Ton an.", "ole & alpha # Ole steht nicht in der Alpha-Position. Ihm wird die Schuld gegeben."]},
    {b: ["gruppendruck|konform", "asch", "linien|falsche antwort|falsches gesagt|alle anderen|versuchsperson", "chat|lachend|smiley", "nicht lustig|der nächste|nächste", "sprung|mauer|alle schauen"], teil: 2, ja: 5},
    {b: ["innere & äußere|innere realität", "äußere realität", "getrennt|umgezogen|umzug|trennung|dorf", "verarbeit|auseinander", "ressource|freunde & verloren|musikverein|posaune|zeichn", "hurrelmann", "denkt und fühlt|angst|talent|humor"], teil: 3, ja: 7},
    {b: ["entwicklungsaufgabe", "binden", "ablös|löst sich|löst & eltern|lösen sich", "freunde", "konsumier|mütze & geld|geburtstagsgeld", "qualifizier|fehlstunden|unterricht", "partizipier|werte"], teil: 2, ja: 5},
    {b: ["individuation", "integration", "dazugehör|dazu gehör", "eigene person|eigenständig|unverwechselbar|einzigartig|er selbst", "mütze|heft|dorf & nie"], teil: 2, ja: 4, f: ["individuation & zur gruppe gehört # Du hast Individuation und Integration vertauscht.", "integration & eigene person ist # Du hast Individuation und Integration vertauscht."]},
    {b: ["nur ein spaß", "stimmt nicht|falsch|leidet|kein spaß|verletz|entschuldig", "insgesamt|zusammenfassend|fazit|beide theorien", "gruppe & hurrelmann|zugehörig|ressource & risiko|dazugehör"], teil: 2, ja: 4}
  ], [
    {b: ["ole & schütz|ole & geschützt|schutz", "yildirim & ruft|ruft & eltern|ole & eltern|ole & fragt|was er sich wünscht|was er braucht", "entschuldig", "omega|rangdynamik|schindler", "aufgabe|assistent|rolle|regieassist", "video & weg|gelöscht|einzeln|niemand & filmen", WANN], teil: 2, ja: 5},
    {b: ["ganzen gruppe|mit der gruppe|gruppe & reden", "regeln", "gruppendruck|asch|konform", "anonym|widerspricht|nachspiel|experiment", "erlaubnis|zustimmung|nicht will|niemand & filmen|niemand & gefilmt", "treffen|filmwochenende", "dario"], teil: 2, ja: 5},
    {b: ["levi & zeichn|zeichentalent|zeichnen|malen|bilder", "storyboard|szenenbild|für den film", "anerkenn", "hurrelmann|integration|individuation|entwicklungsaufgabe|binden", "nicht mehr verstellen|er selbst|mutig|stärke|passt", "vorher fragen|ob er das"], teil: 2, ja: 4},
    {b: ["mutter", "yildirim & gespräch|anrufen|einlad|treffen", "fehlstunden|schule|schwänz|schwänst", "sven", "schicht|zeit hat|arbeitet"], teil: 2, ja: 5},
    GRENZEN, URTEIL
  ]]
  };
  for (const [s, [teil, ja]] of Object.entries(SCHWELLEN)) { const [k, i, j] = s.split("-"); M[k][i][j] = {...M[k][i][j], teil, ja}; }
  return M;
})();
