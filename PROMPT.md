# Projektauftrag für Küstendrift

## Spielidee und Umsetzung

6. Down a mountain road on a longboard

Build me a 3D browser game where I ride a longboard down a mountain road.
What I do: I go down in a small position to get fast, I lean into the bends, and I put my hand on the road to slide.
The moment: a long bend, a car comes around the corner, I slide past it with my hand on the ground.
The rider: a person with a helmet, a white shirt and dark trousers. The body moves the right way: knees bend, arms open for balance, one hand goes down to the road.
The world: a dry mountain in warm evening light, yellow grass, rocks, a guard rail, the sea far below.
The road: two yellow lines, old cracks, dark marks where cars braked. It must feel steep.
The goal: get down to the sea. Points for long slides and for going close past cars. One fall is a short roll in the grass, then I go on.

How to build it:
- Make one page, index.html, in this folder. Use three.js from a CDN. Build every model, picture and sound in code. Nothing to download, nothing to pay for.
- Light comes first, and it fits the weather and the time of day: soft shadows, a real sky that also lights the world, fog that gets thicker far away, film colours and a little glow.
- Nothing may look like clean plastic. Every surface gets small bumps, dirt and a change of colour. No boxes and balls as bodies: round shapes that grow into each other, with joints that move.
- The camera follows softly, gets wider with speed and shakes for a moment on a hit.
- Sound from code: the thing we ride or hold, the wind, every hit.
- It starts with one click and shows the keys for a few seconds. It works with a keyboard and a mouse, and with a finger on a phone.
- 60 pictures a second on a normal laptop. Draw grass, trees and stones as instances, and lower the resolution if it gets slow.
- Now play it yourself. Open it in a hidden Chrome window, press the keys, take 12 screenshots from start to end, two of them exactly in the moment I described, and look at them. Name the three ugliest things and fix them. Do this three times.
- At the end tell me how to start the game and what is still weak.

## Ergänzender Grafikauftrag

17. Make my game look good

Make my browser game look much better. The game is in this folder.
What must stay: how it plays, the keys, the speed, the levels and all rules. Do not make the world bigger and do not add new modes.
First look: start the game, play it and take 12 screenshots. Write down the five things that make it look cheap, the worst first.
Then fix them in this order: light and shadows, the sky and the air far away, the surfaces, the colours of the picture, the camera. Small things like grass, dust and sparks come last.
Show me one picture from before and one from after, from the same place in the game.
If something would make the game slower than 60 pictures a second on a normal laptop, leave it out and tell me.

## Ergänzungen zum Einzelspiel

Veröffentliche das Spiel in einem eigenen öffentlichen Git-Repository mit GitHub Pages. Die gesamte Anwendung öffnet sich direkt als `index.html`. Behalte beim Verbessern der Grafik die ursprünglichen Regeln und Eingaben bei. Ergänze ausdrücklich den Online-Modus für zwei getrennte Geräte per Einladungslink.

Die höhere Punktzahl am Meer gewinnt.

Prüfe vor eigener Physik, Gelände, Navigation oder Effekten geeignete Bibliotheken. Bewerte Jolt Physics, Godot, Terrain3D, Godot Voxel, Recast Navigation und Effekseer nach der konkreten Aufgabe und der Browserplattform. Nutze eine festgelegte Three.js-Fassung vom CDN und bette sie beim Bau mit der Lizenz ein. Die Entscheidung und ihre Kosten stehen im [Bauplan](docs/ARCHITEKTUR.md).

## Erkenntnisse aus den Proben

Die Lage auf dem Brett folgt der Steigung und Krümmung derselben Fahrbahn wie die Kamera. Three.js stellt die aneinanderhängenden Glieder dar. Die Distanzprüfung und das Zeitfenster für den Handschuh sind Teil der Wertung.

- Brett und Gegenverkehr kippten mit jedem Bild weiter. Die Neigung wird jetzt aus dem jeweiligen Straßenstück neu berechnet.
- Der Asphalt blendete in der Sonne. Der Belag streut das Licht stärker.
- Der orange Nebel verschluckte die Küste. Kühleres Himmelslicht lässt das Meer erkennbar.
- Einzelne Felsen schwebten am Hang. Sie folgen nun derselben Höhenfunktion wie der Untergrund.
- Die Kamera stand seitlich zu weit außen. Sie lehnt sich weniger mit und die Hilfe verschwindet vor dem Gegenverkehr.

**Sichtung 1**

- Die Felsen sahen wie runde Kugeln aus. Unregelmäßige Bruchflächen folgen jetzt dem Hang.
- Die Inseln standen wie Klötze im Wasser. Flachere, auslaufende Profile und kühlere Farben zeigen die Entfernung.
- Die Staubspur lag neben der Hand. Sie beginnt nun an der Position des Handschuhs.

**Sichtung 2**

- Starke Streifen lenkten vom Fahrer ab. Eine feiner gekörnte Steinfläche ersetzt sie.
- Die Räder schwebten beim Rutschen über der Straße. Die Neigung berücksichtigt die Position in der Kurve. Der Fahrer geht tiefer und setzt die Hand weiter außen auf.
- Brett und Körper waren im Bild zu klein. Die Verfolgungskamera rückt näher und sinkt leicht ab.

**Sichtung 3**

- Dem weißen Shirt fehlte ein erkennbarer Rücken. Eine kleine Nummer und ein Ring am Helm machen die Haltung klarer.
- Die Leitplanke verschmolz mit dem Hang. Reflektoren und Halter trennen die Kanten.
- Die Hand zog einen Funkenstrahl hinter sich her. Weniger, kleinere Partikel lassen den Kontakt zum Asphalt sichtbar.

## Erneute Abnahme

Die Vergleichsfahrt endet nach 2.433 Schritten mit 313 Punkten. Sie prüft eine enge Begegnung, einen langen Slide, Stürze und die Weiterfahrt bis zum Meer. In der ersten langen Kurve kommt das blaue Auto entgegen. Der Handschuh gleitet bei 56 km/h neben dem gelben Mittelstreifen. Prüfe den Vergleich bei identischer Eingabefolge. Miss die Bildrate mit laufender Uhr. Prüfe Start und Steuerung bei 320 Pixeln Breite, Hoch- und Querformat. Spiele zu zweit bis zur Wertung, trenne den Datenkanal und prüfe Wiederaufnahme und Revanche. Protokolliere, was wirklich auf Geräten und was in Browserprozessen geprüft wurde.

Das Board folgt dem Straßenverlauf und simuliert das Rutschen über Bremskraft und Neigung. Das Aufstehen nach dem Sturz geschieht automatisch. An engen Kurven können Hand und Rollen geringfügig über dem Asphalt liegen.

## Auftrag für die Überarbeitung nach Passregen

Übertrage die Erkenntnisse zur vorausschauenden Kamera, lesbaren Fahrhinweisen und ruckelfreien Bedienung auf Küstendrift. Die Fahrregeln, Strecken, Tasten, Geschwindigkeiten, Bestleistungen und das Online-Duell bleiben erhalten. Die Hilfe darf keine Eingabe übernehmen.

Für Gegenverkehr zählt die gemeinsame Annäherungsgeschwindigkeit. Seite des Autos und Richtung des Ausweichens dürfen nicht verwechselt werden. Bei einer Leitplanke einen Pfeil zur Mitte zeigen, bei einem Auto seine Position in Worten.

Pflege die [Technikentscheidung](docs/ARCHITEKTUR.md) und den [neuen Bildvergleich](docs/RENNTEST.md). Halte denselben Moment vor und nach den Änderungen fest. Prüfe mit mindestens zwei getrennten Browserprofilen und teste mehrere Bildschirmgrößen sowie reduzierte Bewegung. Die Messung der Bildrate braucht eine echte Uhr.

## Grafik und Steuerung · 26. Dezember 2026

Fahre den Sonnenpass bis zum Meer hinunter. Geh in die Hocke für Tempo und bremse vor der Kurve im Slide. Erhalte Regeln, Spielstände und vorhandene Spielarten. Nutze die bestehende Darstellung und Eingabesteuerung. Zeige die nächste Aktion vor dem Auslösen und gib nach der Eingabe eine sichtbare Rückmeldung. Bewahre das Solospiel ohne Netz und den zweiten Platz per Einladungslink.

### Bedienung

← → – Lehnen · Leertaste halten – Rutschen · ↑ oder ↓ – Tief gehen · Maus ziehen – Steuern und ducken

Links lenken, nach unten ziehen zum Ducken. In Kurven „Slide“ halten.

### Was sich im Spiel gezeigt hat

Lenken und Bremsen müssen gleichzeitig funktionieren. Der linke Daumen bestimmt die Kurve, der rechte kann den Slide halten und unabhängig wieder lösen.

Asphalt und Felsflanken haben sichtbares Relief. Stärkeres Sonnenlicht hebt die Handschuhe vor der Straße ab. Der Startblick lässt dem Board mehr Platz.

### Wiederholbare Prüfung

Prüfe das Querformat auch mit eingeblendeter Safari-Leiste. Bei 852 × 283 Pixeln bleiben links und rechts je 59 Pixel und unten 20 Pixel für den Geräterand frei. Kontrolliere die Bildschirme in beiden Drehrichtungen.

Drehe das Gerät nach dem Start. Prüfe, dass der Spielhinweis und im Duell die Anzeige für den zweiten Platz die Steuerung frei lassen.

In die Hocke gehen, eine Kurve im Slide fahren und wieder aufrichten. Beim Lösen des Slides muss der Lenkeinschlag erhalten bleiben.

Mit eingerichteter Testumgebung laufen `npm test`, `npm run test:browser`, `npm run test:online`. Für die letzte Prüfung brauchen die beiden Browser eine Netzverbindung. Die [Architektur](docs/ARCHITEKTUR.md) nennt die verwendeten Bausteine und die Grenzen der Prüfung.

### Bildvergleich

Bild 6 von 12, Spielschritt 259 im selben Ablauf. [Spielszene als GIF ansehen](bilder/spiel.gif).

| Vorher | Nachher |
| --- | --- |
| ![Küstendrift vor der Änderung](bilder/steuerung-vorher.jpg) | ![Küstendrift nach der Änderung](bilder/steuerung-nachher.jpg) |

## Echte Oberflächen · 27. Dezember 2026

Ersetze Fels und Hang durch CC0-Vorlagen von Poly Haven: [Fels](https://polyhaven.com/a/rock_face_03) und [trockener Hang](https://polyhaven.com/a/dry_ground_rocks). Der gezeichnete Asphalt mit seinen Bremsspuren bleibt. Die Asphaltfotos wirkten zu dunkel und zu glatt. Verkleinere die Vorlagen mit einem Skript im Projekt und bette sie in die HTML-Datei ein. Regeln, Strecke, Steuerung und Online-Modus bleiben unverändert. Vergleiche denselben Spielschritt und übernimm nur, was besser aussieht.
