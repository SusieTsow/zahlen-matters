export type SentenceTemplate = `${string}{x}${string}`;

export const time24Templates: SentenceTemplate[] = [
  "Der Zug nach Bern fährt um {x} ab.",
  "Die Sitzung beginnt um {x}.",
  "Ihr Termin ist morgen um {x}.",
  "Die Apotheke schliesst heute um {x}.",
  "Das Geschäft öffnet um {x}.",
  "Unser Flug startet um {x}.",
  "Die Nachrichten beginnen um {x}.",
  "Der Kurs dauert bis {x}.",
  "Der Schalter ist bis {x} geöffnet.",
  "Ab {x} ist die Praxis geschlossen.",
  "Weil es auf der Strecke eine Störung gibt, fährt der nächste Zug erst um {x}.",
  "Bitte seien Sie spätestens um {x} da, damit wir pünktlich anfangen können.",
];

export const timeCasualTemplates: SentenceTemplate[] = [
  "Treffen wir uns um {x}?",
  "Ich bin so gegen {x} zu Hause.",
  "Der Film fängt um {x} an.",
  "Kommst du um {x} vorbei?",
  "Hast du um {x} schon etwas vor?",
  "Ich hole dich um {x} ab.",
  "Sorry, ich komme erst gegen {x}.",
  "Ruf mich doch so um {x} an.",
  "Um {x} muss ich leider los.",
  "Wollen wir uns um {x} beim Bahnhof treffen?",
  "Falls du es nicht bis um {x} schaffst, schreib mir einfach kurz.",
  "Eigentlich wollte ich schon längst los, aber jetzt wird es wohl erst um {x}.",
];

export const dateNominativeTemplates: SentenceTemplate[] = [
  "Heute ist {x}.",
  "Der Liefertermin ist {x}.",
  "Mein Geburtstag ist {x}.",
  "Morgen ist {x}.",
  "Der Abgabetermin ist {x}.",
  "Der letzte Arbeitstag ist {x}.",
  "Der erste Kurstag ist {x}.",
  "Unser Hochzeitstag ist {x}.",
  "Der Stichtag ist {x}.",
  "Wenn ich mich nicht irre, ist heute {x}.",
  "Der späteste Termin, an dem Sie noch kündigen können, ist {x}.",
];

export const dateDativeTemplates: SentenceTemplate[] = [
  "Die Prüfung findet {x} statt.",
  "Der Vertrag beginnt {x}.",
  "Wir fliegen {x} nach Wien.",
  "Der Kurs startet {x}.",
  "Ich habe {x} frei.",
  "Wir ziehen {x} um.",
  "Die Wohnung ist {x} bezugsbereit.",
  "Mein Zahnarzttermin ist {x}.",
  "Das Konzert findet {x} statt.",
  "Da unser Büro {x} geschlossen bleibt, verschieben wir die Sitzung.",
  "Könnten Sie mir bestätigen, dass die Lieferung wirklich {x} ankommt?",
];

export const yearTemplates: SentenceTemplate[] = [
  "{x} wurde die Firma gegründet.",
  "Die Brücke wurde im Jahr {x} eröffnet.",
  "Das Haus stammt aus dem Jahr {x}.",
  "Meine Grossmutter ist {x} geboren.",
  "{x} bin ich in die Schweiz gezogen.",
  "Der Verein wurde {x} gegründet.",
  "Unser Haus wurde {x} renoviert.",
  "Die Schule wurde {x} gebaut.",
  "Meine Eltern haben {x} geheiratet.",
  "Er hat {x} seine Lehre abgeschlossen.",
  "Soviel ich weiss, wurde das Gebäude, in dem wir arbeiten, {x} gebaut.",
  "Nachdem er {x} sein Studium abgeschlossen hatte, zog er nach Basel.",
];

export const decadeDativeTemplates: SentenceTemplate[] = [
  "In {x} wurde in unserer Gegend viel gebaut.",
  "Seit {x} gibt es in unserem Dorf einen Wochenmarkt.",
  "Aus {x} stammt das älteste Haus in unserer Strasse.",
  "Mit {x} begann für die Region eine neue Zeit.",
  "Vor {x} lebten in dieser Gegend viel weniger Menschen.",
  "Nach {x} stiegen die Preise für Brot und Milch deutlich.",
  "Ab {x} kamen immer mehr Besucher in die Stadt.",
  "Bis zu {x} stand an dieser Stelle noch eine alte Mühle.",
  "Von {x} an wurde die Strasse regelmässig ausgebessert.",
  "In {x} war der Winter oft sehr lang und kalt.",
  "Obwohl das Geld knapp war, wurde in {x} die Schule im Dorf erweitert.",
  "Als in {x} der Fluss über die Ufer trat, mussten viele Familien ihre Häuser verlassen.",
];

export const decadeGenitiveTemplates: SentenceTemplate[] = [
  "Anfang {x} war die Ernte in der Region besonders schlecht.",
  "Mitte {x} trafen sich Vertreter aus allen Dörfern der Umgebung.",
  "Ende {x} wurde in unserer Gemeinde ein neuer Gemeinderat gewählt.",
  "Im Verlauf {x} wuchs die Stadt immer weiter.",
  "Während {x} kamen viele Menschen auf der Suche nach Arbeit in die Stadt.",
  "Gegen Ende {x} wurde über den Bau eines neuen Schulhauses beraten.",
  "Zu Beginn {x} wurde die alte Brücke über den Fluss erneuert.",
  "Innerhalb {x} verdoppelte sich die Zahl der Einwohner.",
  "Obwohl das Wetter schlecht blieb, konnte Ende {x} die Ernte noch rechtzeitig eingebracht werden.",
  "Nachdem die Gemeinde lange darüber beraten hatte, wurde Mitte {x} eine neue Strasse gebaut.",
  "Anfang {x} zogen viele junge Leute vom Land in die Stadt.",
  "Im Verlauf {x} wurden mehrere Wege im Tal ausgebaut.",
];

export const moneyTemplates: SentenceTemplate[] = [
  "Das macht {x}, bitte.",
  "Die Rechnung beträgt {x}.",
  "Das Ticket kostet {x}.",
  "Sie bekommen {x} zurück.",
  "Zusammen macht das {x}.",
  "Ich schulde dir noch {x}.",
  "Ich habe dafür {x} bezahlt.",
  "Auf der Quittung steht {x}.",
  "Bitte überweisen Sie {x}.",
  "Der Gesamtbetrag ist {x}.",
  "Wenn Sie die Versandkosten dazurechnen, kommen Sie insgesamt auf {x}.",
  "Entschuldigung, ich glaube, Sie haben mir {x} zu viel verrechnet.",
];

export const phoneTemplates: SentenceTemplate[] = [
  "Sie erreichen mich unter {x}.",
  "Meine Nummer ist {x}.",
  "Rufen Sie bitte {x} an.",
  "Meine neue Nummer ist {x}.",
  "Die Praxis erreichen Sie unter {x}.",
  "Bei Fragen wählen Sie bitte {x}.",
  "Unsere Hotline ist {x}.",
  "Der Hauswart hat die Nummer {x}.",
  "Für Reservationen rufen Sie {x} an.",
  "Falls ich nicht abnehme, versuchen Sie es bitte unter {x}.",
  "Die Nummer, unter der Sie uns auch am Wochenende erreichen, ist {x}.",
];

export const bigNumberTemplates: SentenceTemplate[] = [
  "Die Stadt hat {x} Einwohner.",
  "Letztes Jahr wurden {x} Tickets verkauft.",
  "Das Projekt kostet {x} Franken.",
  "Der Verein hat {x} Mitglieder.",
  "Die Webseite hatte letztes Jahr {x} Besucher.",
  "Die Firma hat {x} Produkte verkauft.",
  "Der Neubau kostet {x} Franken.",
  "Die App wurde {x} Mal heruntergeladen.",
  "Im Lager liegen {x} Artikel.",
  "Bei der Aktion wurden {x} Franken gesammelt.",
  "Obwohl man mit deutlich weniger gerechnet hatte, kamen {x} Besucher.",
  "Laut dem Bericht, der gestern veröffentlicht wurde, sind {x} Haushalte betroffen.",
];

export const percentageTemplates: SentenceTemplate[] = [
  "Die Arbeitslosenquote liegt bei {x}.",
  "Der Umsatz ist um {x} gestiegen.",
  "Die Zustimmung beträgt {x}.",
  "Die Miete steigt um {x}.",
  "Die Preise sind um {x} gesunken.",
  "Heute gibt es {x} Rabatt.",
  "Der Akku ist noch zu {x} geladen.",
  "Die Regenwahrscheinlichkeit liegt bei {x}.",
  "Der Anteil beträgt {x}.",
  "Verglichen mit dem Vorjahr sind die Kosten um {x} gestiegen.",
  "Wer sich bis Ende Monat anmeldet, bekommt einen Rabatt von {x}.",
];
