/**
 * Häufige Fragen – nur solche, deren Antwort sich aus App und Projekt
 * eindeutig ergibt (README, Store-Text, Über-Screen, Datenschutzerklärung).
 */
export interface Frage {
  frage: string;
  antwort: string;
}

export const FAQ: Frage[] = [
  {
    frage: 'Welche Karten erkennt KippScan?',
    antwort:
      'Pokémon-Sammelkarten mit aufgedruckter Sammlernummer – deutsche und englische Drucke. Das mitgelieferte Verzeichnis umfasste am 15.09.2026 22.390 Karten aus 209 Sets; neue Kartendaten können nachgeladen werden. Ist eine Nummer nicht eindeutig, zeigt die App die Kandidaten mit Bild und Preis, statt zu raten.',
  },
  {
    frage: 'Woher stammen die Preise?',
    antwort:
      'Aus der öffentlichen Preisliste des europäischen Marktplatzes Cardmarket, in Euro, über die Kartendatenbank TCGdex oder die importierte Preisliste. Das sind Marktkennzahlen, keine garantierten Verkaufspreise. Reverse-Holo-Karten haben ihren eigenen Preis. Die Preise sind nicht nach Sprache getrennt; für deutsche Karten ist der Wert deshalb eine Näherung. Gibt es zu einer Karte keinen Marktpreis, trägst du einen eigenen Wert ein.',
  },
  {
    frage: 'Kostet KippScan etwas?',
    antwort:
      'Nein. KippScan ist gratis, ohne Abo und ohne Werbebanner. Genau ein Knopf je Karte („Gegradet: PSA 10 bei eBay“) ist ein in der App gekennzeichneter Werbelink; für dich ändert sich am Preis dort nichts.',
  },
  {
    frage: 'Wo werden meine Daten gespeichert?',
    antwort:
      'Auf deinem iPhone. Es gibt kein Konto, keinen Server und kein Tracking. Die App speichert die Sammlung lokal und erstellt täglich eine Sicherung unter „Dateien“ ▸ Auf meinem iPhone ▸ KippScan. Bei aktiviertem Gerätebackup kann sie darüber mit umziehen.',
  },
  {
    frage: 'Funktioniert die App ohne Internet?',
    antwort:
      'Ja. Die Kartenliste liegt in der App, die Preise kommen aus der zuletzt geladenen Tagesliste. Kartenbilder kannst du einmalig laden (rund 206 MB), sonst kommen sie einzeln aus dem Netz.',
  },
  {
    frage: 'Kann ich eine bestehende Sammlung übernehmen?',
    antwort:
      'Ja, über „Liste einlesen“: aus Notizen („2x Glurak 4/102 NM“), aus einer Tabelle oder aus dem Export einer anderen Sammel-App. Nichts wird geraten – unklare Zeilen werden benannt und erst auf Tipp aufgenommen.',
  },
  {
    frage: 'Eine Karte wird nicht erkannt – was tun?',
    antwort:
      'Die Kartennummer muss im Rahmen liegen und scharf sein. Sehr glänzende Karten lassen sich oft besser leicht schräg ablichten. Alternativ liest die App ein gespeichertes Foto aus, oder du suchst von Hand – die gelesene Nummer steht dann schon im Suchfeld. Bleibt es dabei, schreib mir.',
  },
  {
    frage: 'Was passiert mit meiner Sammlung, wenn ich das iPhone wechsle?',
    antwort:
      'Bei aktiviertem und erfolgreich wiederhergestelltem iCloud-Gerätebackup kann die Sammlung mit umziehen. Zusätzlich kannst du die tägliche Sicherung teilen (AirDrop, Dateien) und auf dem neuen Gerät über „Sicherung einlesen …“ übernehmen. Einlesen ergänzt nur und löscht nie.',
  },
  {
    frage: 'Erkennt die Kamera Zustand, Folienart oder Sonderdrucke automatisch?',
    antwort:
      'Nein. Die Kamera liest die Kartenidentität anhand der Nummer und des Set-Kürzels. Zustand, Folienart und Sonderdruck bestätigst du selbst. Die App ersetzt keine Echtheitsprüfung, professionelle Bewertung oder Verkaufsgarantie.',
  },
  {
    frage: 'Welche Geräte werden unterstützt?',
    antwort:
      'KippScan wurde für iPhones mit iOS 17 oder neuer entwickelt. Die Kartenbilder können optional einmalig nachgeladen werden. Die App ist nicht für macOS überprüft.',
  },
];
