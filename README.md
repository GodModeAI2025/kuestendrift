# Küstendrift

[**Spielen**](https://godmodeai2025.github.io/kuestendrift/)

[**Spielszene als GIF** · 3,0 s](bilder/spiel.gif) · [Vorher und nachher](PROMPT.md#bildvergleich) · [Steuerung](PROMPT.md#bedienung) · [Architektur](docs/ARCHITEKTUR.md)

Vom Sonnenpass führen 640 Meter Straße bis zum Meer. In der Hocke gewinnt das Board Tempo. Ein Slide bremst es und bringt mit wachsender Länge mehr Punkte. Ein enger Pass an einem Auto bringt 145 Punkte. Nach einem Sturz rollt der Fahrer kurz ins Gras und setzt die Fahrt fort.

## Start und Steuerung

„Abstoßen“ anklicken oder die Eingabetaste drücken. Für das Spiel genügen die Datei `index.html` und ein Browser mit WebGL 2. Three.js 0.180.0 ist eingebettet. Alleine kannst du auch ohne Netz spielen. Fels und Hang stammen von Poly Haven und stecken verkleinert in der Datei. Alles andere entsteht im Browser.

- Links und rechts oder A und D zum Lehnen. Für die Hocke eine senkrechte Richtung halten.
- Leertaste oder linke Umschalttaste halten, um die Hand aufzusetzen. Bestimme zu Beginn des Slides durch deine Lenkung, auf welcher Seite du rutschst.
- Mit gedrückter Maus lenken oder den linken Steuerkreis verschieben. Zum Ducken nach unten ziehen. Rechts „Slide“ halten.
- Im Einzelspiel mit P oder Escape pausieren oder weiterspielen.
- Der Lautsprecher schaltet den Ton um.

## Online zu zweit

Die höhere Punktzahl am Meer gewinnt.

1. Auf der Startseite „Online zu zweit“ wählen. „Raum erstellen“ anklicken und den Link an eine Person schicken. Den Tab geöffnet lassen.
2. Link auf dem zweiten Gerät öffnen und „Beitreten“ wählen. Sobald beide da sind, startet die erste Person die Runde.
3. Die Online-Anzeige öffnet die gemeinsame Pause. Nach einer kurzen Unterbrechung auf „Fortsetzen“ drücken. Für eine Revanche stimmen beide zu.

Die Leitung startet und pausiert die Runde. Beide Browser führen einen eigenen Lauf nach denselben Regeln aus. Der geglättete türkisfarbene Schatten zeigt den empfangenen Standort in der Nähe. Er hat keinen Einfluss auf Kollisionen oder Punkte. Die Wertung beruht auf gegenseitigem Vertrauen.

Den Link privat behandeln. Er öffnet den freien Platz. Für den Verbindungsaufbau werden PeerJS Cloud und Google STUN verwendet. Beim direkten Spielen kann die andere Person deine IP-Adresse sehen. Bei gesperrten Verbindungen hilft gegebenenfalls ein eigener TURN-Server. Einstellungen dafür bleiben im Tab. Wird der Tab mit dem Spielstand geschlossen, ist die Runde beendet. [Technik und Datenschutz](docs/ARCHITEKTUR.md)

Bestleistung und Ton bleiben lokal im Browser.

## Fahrhinweise und Kameraführung

Der Blick folgt der nächsten Kurve. Bei Gegenverkehr siehst du die Seite des Autos und seinen Abstand. In der Nähe der Leitplanke hat der Hinweis zur Straßenmitte Vorrang.

Bei reduzierter Bewegung in den Systemeinstellungen bleibt der Horizont waagerecht. Die Einstellung wird beim Laden gelesen. [Fahrvergleich und Prüfung](docs/RENNTEST.md)

| Vorher | Jetzt |
| --- | --- |
| ![Küstendrift, frühere Fahrt](bilder/fahrt-alt.jpg) | ![Küstendrift, optimierte Fahrt](bilder/fahrt-neu.jpg) |

562 m vor dem Meer beim Slide am blauen Wagen, jeweils bei Spielschritt 253.

## Echte Oberflächen · 27. Dezember 2026

Fels und Hang beruhen jetzt auf fotografierten Vorlagen von Poly Haven: [Fels](https://polyhaven.com/a/rock_face_03) und [trockener Hang](https://polyhaven.com/a/dry_ground_rocks). Sie stehen unter [CC0](https://polyhaven.com/license). Der gezeichnete Asphalt mit seinen Bremsspuren bleibt. Die Asphaltfotos wirkten zu dunkel und zu glatt. Regeln, Strecke und Fahrverhalten sind gleich geblieben.

| Vorher | Jetzt |
| --- | --- |
| ![Gezeichnete Oberflächen](bilder/polyhaven-vorher.jpg) | ![Oberflächen aus Vorlagen](bilder/polyhaven-nachher.jpg) |

480 m vor dem Meer, jeweils Spielschritt 527. Die Datei wächst von 0,65 auf 1,24 MB. Abwechselnd gemessen, in Chrome auf einem ausgelasteten Mac mit M5 Max bei 1600 × 900 und ohne Bildbegrenzung: vorher 638 und 617 Bilder pro Sekunde, jetzt 617 und 571. Der Start dauert bis zu 180 ms länger.

Geprüft in Chrome mit Spielablauf, Touchgrößen, axe-core und einer Runde zu zweit über eine nachgebildete Vermittlung. Firefox und Safari liefen mit dieser Fassung noch nicht.

`node werkzeug/bilder.cjs <Ordner mit den Vorlagen>` rechnet die Bilder neu.

## Erster Bildvergleich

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
npm ci --ignore-scripts
node test.cjs kuestendrift-bilder
```

Bei normalem Browser-Takt ergab die kurze Messung in Chrome auf einem Mac mit M5 Max 60 Bilder pro Sekunde bei 1440 × 810 Renderpixeln. 95 Prozent der Zeitabstände lagen bei höchstens 16,7 ms. Die Leistung auf anderen Geräten kann abweichen. Schmale Bildschirme und Touch wurden in Chrome emuliert. Straße und Gelände sind vorberechnete Flächen. Gras und kleine Felsen teilen sich Zeichenaufrufe.

Das Board folgt dem Straßenverlauf und simuliert das Rutschen über Bremskraft und Neigung. Das Aufstehen nach dem Sturz geschieht automatisch. An engen Kurven können Hand und Rollen geringfügig über dem Asphalt liegen.

## Nachbauen und prüfen

Für die Entwicklung braucht es Node.js, npm und Google Chrome. Firefox und WebKit werden für die zusätzliche Browserprüfung über Playwright installiert.

```sh
npm ci --ignore-scripts
npm run build
npm run check
npm test
npx playwright install firefox webkit
npm run test:browser
npm run test:online
```

Die Browserprüfung startet die Datei und eine lokale Website jeweils in Chrome, Firefox und WebKit. Sie kontrolliert in Chrome zusätzlich ausgewählte Hinweise zur Barrierefreiheit mit axe-core. Die Online-Prüfung ersetzt die Vermittlung durch eine Nachbildung, `ECHT=1` nimmt PeerJS Cloud. Zwei getrennte Chrome-Prozesse öffnen einen Raum, unterbrechen die Verbindung und prüfen Fortsetzen, Ergebnis, Revanche und Verlassen. Das ist keine Prüfung an zwei physischen Geräten in verschiedenen Netzen.

[Projektauftrag und Erkenntnisse](PROMPT.md) · [Architektur](docs/ARCHITEKTUR.md)
