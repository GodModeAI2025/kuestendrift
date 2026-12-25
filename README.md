# Küstendrift

[**Spielen**](https://godmodeai2025.github.io/kuestendrift/)

Vom Sonnenpass führen 640 Meter Straße bis zum Meer. In der Hocke gewinnt das Board Tempo. Ein Slide bremst es und bringt mit wachsender Länge mehr Punkte. Ein enger Pass an einem Auto bringt 145 Punkte. Nach einem Sturz rollt der Fahrer kurz ins Gras und setzt die Fahrt fort.

## Start und Steuerung

„Abstoßen“ anklicken oder die Eingabetaste drücken. Für das Spiel genügen die Datei `index.html` und ein Browser mit WebGL 2. Beim Öffnen lädt der Browser Three.js 0.180.0 von jsDelivr. Modelle, Texturen und Ton entstehen im Browser.

- Links und rechts oder A und D zum Lehnen. Für die Hocke eine senkrechte Richtung halten.
- Leertaste oder linke Umschalttaste halten, um die Hand aufzusetzen. Bestimme zu Beginn des Slides durch deine Lenkung, auf welcher Seite du rutschst.
- Mit gedrückter Maus lenken oder den linken Steuerkreis verschieben. Zum Ducken nach unten ziehen. Rechts „Slide“ halten.
- Mit P oder Escape pausieren oder weiterspielen. Der Lautsprecher schaltet den Ton um.

Bestleistung und Ton bleiben lokal im Browser.

## Bildvergleich

In der ersten langen Kurve kommt das blaue Auto entgegen. Der Handschuh gleitet bei 56 km/h neben dem gelben Mittelstreifen. Beide Aufnahmen zeigen denselben Spielschritt 259 bei gleicher Eingabe und 1152 × 648 Pixeln.

| Vorher | Nachher |
| --- | --- |
| [![Erste Fassung](bilder/vorher.jpg)](bilder/vorher.jpg) | [![Geprüfte Fassung](bilder/nachher.jpg)](bilder/nachher.jpg) |

### Erster Durchgang

1. Brett und Gegenverkehr kippten mit jedem Bild weiter. Die Neigung wird jetzt aus dem jeweiligen Straßenstück neu berechnet.
2. Der Asphalt blendete in der Sonne. Der Belag streut das Licht stärker.
3. Der orange Nebel verschluckte die Küste. Kühleres Himmelslicht lässt das Meer erkennbar.
4. Einzelne Felsen schwebten am Hang. Sie folgen nun derselben Höhenfunktion wie der Untergrund.
5. Die Kamera stand seitlich zu weit außen. Sie lehnt sich weniger mit und die Hilfe verschwindet vor dem Gegenverkehr.

### Drei weitere Durchgänge

**Runde 1**

- Die Felsen sahen wie runde Kugeln aus. Unregelmäßige Bruchflächen folgen jetzt dem Hang.
- Die Inseln standen wie Klötze im Wasser. Flachere, auslaufende Profile und kühlere Farben zeigen die Entfernung.
- Die Staubspur lag neben der Hand. Sie beginnt nun an der Position des Handschuhs.

**Runde 2**

- Starke Streifen lenkten vom Fahrer ab. Eine feiner gekörnte Steinfläche ersetzt sie.
- Die Räder schwebten beim Rutschen über der Straße. Die Neigung berücksichtigt die Position in der Kurve. Der Fahrer geht tiefer und setzt die Hand weiter außen auf.
- Brett und Körper waren im Bild zu klein. Die Verfolgungskamera rückt näher und sinkt leicht ab.

**Runde 3**

- Dem weißen Shirt fehlte ein erkennbarer Rücken. Eine kleine Nummer und ein Ring am Helm machen die Haltung klarer.
- Die Leitplanke verschmolz mit dem Hang. Reflektoren und Halter trennen die Kanten.
- Die Hand zog einen Funkenstrahl hinter sich her. Weniger, kleinere Partikel lassen den Kontakt zum Asphalt sichtbar.

## Prüfung und Grenzen

Die Vergleichsfahrt endet nach 2.433 Schritten mit 313 Punkten. Sie prüft eine enge Begegnung, einen langen Slide, Stürze und die Weiterfahrt bis zum Meer. Für die erste Sichtung, die drei Verbesserungsrunden und die Schlusskontrolle entstanden je zwölf Bilder in Chrome, davon jeweils mindestens zwei im beschriebenen Moment. Die Bildfolge lässt sich mit Node.js, Playwright und installiertem Google Chrome erneut erzeugen. Der Test steuert den Animationstakt und verwendet die Eingaben des Spiels.

```sh
npm install --no-save --package-lock=false playwright
node test.cjs /tmp/kuestendrift-bilder
```

Bei normalem Browser-Takt ergab die kurze Messung in Chrome auf einem Mac mit M5 Max 60 Bilder pro Sekunde bei 1440 × 810 Renderpixeln. 95 Prozent der Zeitabstände lagen bei höchstens 16,7 ms. Die Leistung auf anderen Geräten kann abweichen. Schmale Bildschirme und Touch wurden in Chrome emuliert. Straße und Gelände sind vorberechnete Flächen. Gras und kleine Felsen teilen sich Zeichenaufrufe.

Das Board folgt dem Straßenverlauf und simuliert das Rutschen über Bremskraft und Neigung. Das Aufstehen nach dem Sturz geschieht automatisch. An engen Kurven können Hand und Rollen geringfügig über dem Asphalt liegen.
