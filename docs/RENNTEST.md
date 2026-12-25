# Sichtprüfung und Fahrvergleich

Für jede Serie wurde derselbe Ablauf mit zwölf Bildern wiederholt. Die erste Fahrt zeigt den Stand vor der Überarbeitung. Die letzte zeigt, was sich bei gleichen Eingaben geändert hat.

## 1 · Ausgangslage

1. Fahrer und Asphalt haben in den Kurven wenig Kontrast.
2. Der Horizont kippt beim starken Einlenken. Die Straße hinter der Kuppe verschwindet.
3. Die Leitplanke und der helle Randstreifen wirken auf Distanz gleichfarbig.
4. Die weißen Zahlen laufen vor dem hellen Fels aus.
5. Das nächste Gegenfahrzeug taucht oft erst beim Einlenken auf.
## 2 · Sichtung und nächste Änderungen

1. Aus der hellen Kuppe hinter der Linkskurve kann ein Wagen entgegenkommen, bevor seine Farbe erkennbar ist.
2. Der Verlauf hinter der Kante bleibt beim schnellen Ducken schwer lesbar.
3. Die Punktanzeige verdeckt auf schmalen Geräten viel Himmel.
## 3 · Sichtung und nächste Änderungen

1. Zum Gegenverkehr fehlt die Seite, auf der das Fahrzeug fährt.
2. Der Name für die neue Anzeige kollidierte im ersten Probelauf mit einem lokalen Vektor der Staubspur. Der Vektor heißt nun `contact`.
3. Bei einem Slide dürfen die beiden Eingabearten einander nicht loslassen.
## 4 · Sichtung und nächste Änderungen

1. Eine rote Umrandung allein reicht bei Kollisionsgefahr nicht.
2. Mit reduzierter Bewegung soll der Horizont beim Slide stillstehen.
3. Die Fahrprobe soll beide Seiten des Gegenverkehrs und die Erholung nach dem Sturz erfassen.

## 5 · Schlusskontrolle

Links wird ein Wagen in 37 Metern angezeigt, später rechts einer in 23 Metern. Das Aufstehen nach dem Sturz und die vollständige Abfahrt über 640 Meter mit 313 Punkten wurden geprüft.

Die Schlussfahrt stimmt an allen zwölf Punkten bei Spielschritt, Spielphase, markiertem Moment und den bisherigen Messwerten mit der Ausgangsfahrt überein. Die zusätzliche Anzeige wird separat geprüft.

| Ausgangsfahrt | Überarbeitete Fassung |
| --- | --- |
| ![Vorher](../bilder/fahrt-alt.jpg) | ![Jetzt](../bilder/fahrt-neu.jpg) |

562 m vor dem Meer beim Slide am blauen Wagen, Bild 5, Schritt 253, jeweils 1152 × 648 Pixel. Der Test gibt den Browser-Takt vor und steuert die regulären Tasten. Wiederholen mit `node test.cjs bilder-test Serie-5` in einer vorbereiteten Entwicklungsumgebung. Die [Anleitung](../README.md) beschreibt den Bau.

In Chrome 159.0.8154.113 auf dem Mac mit M5 Max ergaben neun Sekunden Fahrt bei 1440 × 810 mit normalem Takt 60 Bilder pro Sekunde. 95 Prozent der Abstände lagen bei höchstens 16,8 ms. In der Stichprobe gab es keinen Abstand über 25 ms. Der gleiche Rechner erreichte bereits in der Ausgangsfahrt 60 Bilder pro Sekunde.

Ein eigener Test mit reduzierter Bewegung zählte in der ruhenden Startansicht und während einer Pause jeweils null weitere WebGL-Zeichenaufrufe über drei Browserbilder. Nach dem Wechsel von Quer- auf Hochformat und beim Fortsetzen wurde wieder gezeichnet.

Die Layoutprüfung lief auf 15 emulierten Bildschirmgrößen zwischen 320 × 568 und 1920 × 1080. Start und Fahrt blieben in diesen Stichproben ohne gemessene Überschneidungen der geprüften Anzeigen und Tasten. Chrome, Firefox und WebKit öffneten die Datei und die HTTP-Fassung. Im Online-Duell wurden Beitritt, Pause, Trennung, Wiederaufnahme, Ergebnis, Revanche und Verlassen mit zwei Chrome-Prozessen erprobt.

Die Warnung beschreibt den nächsten Wagen. Ob du rechtzeitig Platz hast, hängt von der eigenen Linie ab. Eine Prüfung auf zwei physischen Geräten in unabhängigen Netzen steht aus.
