# Frohe Weihnachten, Juno!

Eine kleine Schatzsuche für die Wonderbox. Die Startseite und die drei weiteren Schritte liegen in `app/page.tsx`. Bilder, Schriften und Musik werden lokal ausgeliefert. Die Website benötigt keine Datenbank und keine Umgebungsvariablen.

## Vorbereitung

1. Die Fernbedienung unter dem Esstisch verstecken. Für einen anderen Ort beide Texte in [app/versteck.ts](app/versteck.ts) anpassen.
2. Den selbst gedruckten Traumfänger als zweites Geschenk bereitlegen. Die Illustration erscheint erst, wenn Juno nach „Geschenk ausgepackt“ die Rückfrage mit „Ja, ausgepackt!“ bestätigt.
3. Den QR-Code vor dem Aufkleben und anschließend auf dem zusammengesetzten Puzzle mit einem Handy testen.

Das Weihnachtsinstrumental [Winterfunkeln](public/winterfunkeln.mp3) ist bei jedem neuen Aufruf eingeschaltet. Je nach Browser startet die Musik beim Laden oder bei der ersten Interaktion. Der Musikschalter pausiert die Wiedergabe und setzt sie an derselben Stelle fort.

## Lokal starten

```sh
npm ci
npm run dev
```

[Lokale Vorschau](http://localhost:3000) öffnen. Mit `npm run typecheck` und `npm run build` lässt sich das Projekt prüfen.

## Auf Vercel veröffentlichen

Die Projektdateien inklusive `package-lock.json` ins Git-Repository übernehmen und zu GitHub hochladen. Das Repository in [Vercel](https://vercel.com/new) als Next.js-Projekt importieren. Das Projektverzeichnis ist das Stammverzeichnis. Für den Build genügt `npm run build`.

Vor dem Druck die dauerhafte Produktionsadresse im privaten Browserfenster ohne Anmeldung testen. Die Website bittet Suchmaschinen, sie nicht zu indexieren. Jeder mit dem Link kann die Seite öffnen.

## Druckvorlage

Das gesamte zusammengesetzte Quadrat in Millimetern messen. Im folgenden Beispiel die Adresse und die beispielhafte Breite von 60 mm ersetzen.

```sh
npm run qr -- https://deine-domain.de 60
```

Das Skript erzeugt lokal `druck/puzzle.html` zum Ausdrucken sowie `druck/juno.svg` und `druck/juno.png`. Bei einem weiteren Aufruf werden diese drei Dateien ersetzt.

- Die Druckvorlage ist für ein quadratisches Raster aus 3 × 3 gleich großen Teilen gedacht. Die inneren Schnittmarken nur verwenden, wenn das Raster zu den Holzstücken passt.
- Auf A4 in Originalgröße ohne Kopf- und Fußzeilen drucken. Die Kontrolllinie sollte genau 50 mm messen.
- Entlang der äußeren Marken ausschneiden. Den weißen Rand um den Code stehen lassen. Vor dem Aufkleben prüfen, ob der Ausdruck in das Puzzle passt und der Scan die richtige Seite öffnet.
- Die Teile so bekleben, dass die schwarzen Quadrate wieder bündig aneinanderliegen. Einen zweiten Ausdruck als Reserve aufbewahren.

Die [Illustrationen und ihre Prompts](BILDER.md) sind getrennt dokumentiert.
