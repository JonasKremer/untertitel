# Untertitel

Untertitel als zweiter Bildschirm auf dem iPhone, für Serien und Filme, die auf dem Fernseher ohne passende Untertitel laufen. Du startest die Folge am TV und gleichzeitig hier Play, dann laufen die Untertitel mit.

**Zur App:** https://jonaskremer.github.io/untertitel/

## Installieren

1. Die Seite in Safari auf dem iPhone öffnen.
2. Auf „Teilen“ tippen und „Zum Home-Bildschirm“ wählen.
3. Die App vom Home-Bildschirm starten. Sie läuft dann im Vollbild und auch ohne Internet, sobald die Untertitel geladen sind.

## Untertitel laden

- **Suche:** Über das Menü oben rechts nach einer Serie oder einem Film suchen. Bei Serien zuerst Staffel und Folge wählen, dann einen der gefundenen Untertitel antippen. Die Untertitel kommen von [OpenSubtitles](https://www.opensubtitles.com).
- **Eigene Datei:** Mit „Datei vom iPhone laden“ eine `.srt`- oder `.vtt`-Datei aus „Dateien“ öffnen. Auch ein `.zip` geht, ohne es zu entpacken, oder mehrere Folgen auf einmal.
- **Zuletzt geladen:** Geladene Folgen bleiben gespeichert, pro Serie mit der Stelle, an der du aufgehört hast.

Ohne Anmeldung erlaubt OpenSubtitles 5 Downloads pro Tag. Mit einem kostenlosen Konto, eingetragen in der Suche, sind es 20.

## Bedienung

- **Play** startet die Untertitel. Mit **−10 / −1 / +1 / +10** gleichst du Sekunden aus, wenn TV und App auseinanderlaufen.
- **Zeit vom TV:** Die Zeit eintippen, die der Fernseher zeigt, zum Beispiel `1230` für 12:30, und „Springen“ drücken. Die Doppelpunkte setzt die App selbst.
- **Zeile antippen** springt zu dieser Stelle.
- **Pfeil rechts:** Wenn du weggescrollt hast, bringt dich der Pfeil zurück zur aktuellen Stelle. Er zeigt nach oben oder unten, je nachdem, wo sie liegt.
- **Titel antippen** öffnet das Folgen-Menü: Staffel und Folge wechseln, die Sprache ändern oder über die Serie oben eine andere suchen.
- **Nächste Folge:** Kurz vor dem Ende erscheint unten „Weiter mit S01E03“.
- **Wieder einsteigen:** Wurde die App während der Folge geschlossen, bietet sie beim Öffnen an, zur Stelle am Fernseher zu springen.

## Darstellung

Über das **Aa**-Symbol stellst du ein:

- Schriftgröße
- Farbschema
- Mitlaufen: „Gleiten“ oder „Springen“
- Eine **zweite Sprache**, die unter jeder Zeile klein mitläuft

Der Bildschirm bleibt während der Wiedergabe an.

## Technik

Eine einzelne HTML-Datei ohne Build-Schritt, als Progressive Web App mit Service Worker (`sw.js`) für den Offline-Betrieb. Einstellungen, Anmeldung und geladene Untertitel liegen nur lokal auf dem Gerät.
