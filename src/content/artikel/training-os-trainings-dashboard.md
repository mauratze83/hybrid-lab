---
title: "Training OS: Mein Trainings-Dashboard aktualisiert sich jeden Morgen selbst"
seoTitle: "Strava-Dashboard mit KI: aktualisiert sich jeden Morgen"
description: "Strava-Daten, Erholungswerte und Trainingswochen auf einer Seite – gebaut mit KI, automatisch jeden Morgen neu. So funktioniert es und so baust du deins."
date: 2026-12-06
category: Training
kurz: "Training OS"
stack: [KI, Strava, intervals.icu]
bilder:
  - { src: /projekte/training-os/uebersicht.webp, w: 1389, h: 824, alt: "Training OS, Übersicht: Begrüßung mit Einordnung der Erholung, Jahreskilometer als 3D-Balken, Form heute und Countdown zum Düsseldorf Marathon", caption: "Übersicht: Erholung, Jahreskilometer, Form und Countdown zum Marathon" }
  - { src: /projekte/training-os/plan-und-coach.webp, w: 1389, h: 824, alt: "Training OS, Plan und Coach: die Woche aus dem Coach mit Soll und Ist je Tag, daneben Fragen an die KI wie „Schaffe ich 3:30 in Düsseldorf?“", caption: "Plan und Coach: Woche aus „Düsseldorf 3:30“ mit Soll/Ist und vorbereiteten Fragen" }
tags: [Dashboard, Strava, intervals.icu, KI, Automatisierung]
---

Auf Instagram sieht Trainingsauswertung so aus: ein Screenshot vom Rekordlauf, Sonnenuntergang im Hintergrund. Bei mir sieht sie so aus: eine Seite voller Zahlen, die sich jeden Morgen selbst neu baut, während ich noch Kaffee suche.

**Training OS** ist mein persönliches Trainings-Dashboard. Ich habe es mit KI gebaut, ohne es selbst zu programmieren. Es holt sich meine Trainingsdaten aus Strava und meine Erholungswerte aus intervals.icu und aktualisiert sich jeden Tag automatisch.

## Was Training OS macht

- **Trainingsdaten aus Strava:** Läufe, Radeinheiten und alles andere, was meine Uhr aufzeichnet, kommt über eine Strava-Anbindung des KI-Assistenten ins Dashboard.
- **Erholungsdaten aus intervals.icu:** Meine Uhr (Amazfit Balance 2) schickt Wellnessdaten wie Schlaf und Herzfrequenzvariabilität (HRV) an intervals.icu. Von dort holt sich das Dashboard die Werte.
- **Jeden Morgen neu:** Eine geplante Aufgabe im KI-Assistenten baut das Dashboard täglich neu, ohne dass ich etwas anklicken muss.
- **Per Link erreichbar:** Das Dashboard ist eine Webseite mit eigenem Link. Ich öffne es am Handy wie jede andere Seite.

## Die wichtigste Erkenntnis: die Uhrzeit

Die erste Version lief um 6 Uhr morgens. Klingt nach Disziplin, war aber zu früh: Schlaf- und Gewichtsdaten der Nacht waren um die Uhrzeit oft noch nicht synchronisiert. Das Dashboard war also wacher als meine Daten.

Seit November läuft die Aktualisierung um 9 Uhr. Dann ist alles da. Wenn du so etwas baust: Prüf, wann deine Uhr und deine Waage ihre Daten wirklich hochladen, und plan die Aktualisierung danach.

## Wie das zusammenhängt

1. **Die Uhr zeichnet auf** und schickt Aktivitäten an Strava, Wellnessdaten an intervals.icu.
2. **Die KI liest die Daten** über die Anbindungen für Strava und intervals.icu.
3. **Eine geplante Aufgabe** startet jeden Morgen, holt die neuen Daten und veröffentlicht das Dashboard neu.
4. **Ich öffne den Link.** Fertig.

Für den Marathon habe ich zusätzlich einen eigenen Coach gebaut: [„Düsseldorf 3:30“](/artikel/duesseldorf-3-30-lauf-coach-mit-claude/). Der kümmert sich um den Plan, Training OS um den Überblick.

## So baust du dir dein eigenes Dashboard

Du brauchst einen KI-Assistenten, der auf deine Daten zugreifen, Webseiten bauen und Aufgaben zeitgesteuert ausführen kann (ich nutze Claude), ein Strava-Konto und optional ein kostenloses Konto bei [intervals.icu](https://intervals.icu).

### Schritt 1: Datenquellen verbinden

1. Im KI-Assistenten die **Strava-Anbindung** verbinden.
2. Wenn du Erholungswerte willst: deine Uhr mit intervals.icu verbinden und prüfen, ob Schlaf und HRV dort ankommen.
3. Kurz testen: Frag die KI nach deinen letzten fünf Aktivitäten. Kommen die richtigen zurück, passt alles.

### Schritt 2: Dashboard bauen lassen

Kopiere diesen Prompt in einen neuen Chat:

```text
Baue mir ein persönliches Trainings-Dashboard als einzelne HTML-Seite
(gut lesbar am Handy, per Link erreichbar).

1. Hol meine Aktivitäten der letzten 12 Wochen aus Strava.
2. Falls verfügbar: Hol Schlaf, Ruhepuls und HRV aus intervals.icu.
3. Zeig mir: Umfang pro Woche je Sportart, die letzten Einheiten,
   Trends der Erholungswerte und eine kurze Einordnung der Woche.
4. Frag mich vorher, welche Sportarten und Kennzahlen mir wichtig
   sind und ob ich Ziele (z. B. ein Rennen) eintragen will.
5. Keine API-Keys in der Seite.
Zeig mir einen Entwurf, bevor du das Design fertig machst.
```

### Schritt 3: Automatisch aktualisieren

Wenn das Dashboard passt, bitte die KI im selben Chat: „Richte eine geplante Aufgabe ein, die dieses Dashboard jeden Morgen um 9 Uhr mit neuen Daten aktualisiert.“ Die Uhrzeit passt du an deine Geräte an (siehe oben).

## Grenzen

- **Datenschutz:** Ein geteilter Link ist ein geteilter Link. Wer ihn hat, sieht deine Werte. Überleg dir, ob Gesundheitsdaten wie Schlaf und HRV in einem Dashboard stehen sollen, das du weitergibst.
- **Kein Arzt, kein Trainer:** Das Dashboard zeigt Zahlen und Trends. Bei Schmerzen oder auffälligen Werten gilt: pausieren und abklären lassen.
- **Schneller wird man vom Hinschauen nicht.** Laufen muss man leider immer noch selbst.

## Fazit

Training OS bündelt, was sonst in mehreren Apps verteilt ist: Training aus Strava, Erholung aus intervals.icu, alles auf einer Seite. Und weil die KI es jeden Morgen selbst aktualisiert, ist es einfach da, wenn ich draufschaue. Um 9, nicht um 6.
