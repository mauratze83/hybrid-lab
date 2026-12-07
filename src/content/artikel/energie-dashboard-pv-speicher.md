---
title: "Mein Energie-Dashboard: PV, Speicher, Verbrauch und E-Auto auf einer Seite"
seoTitle: "SENEC-Dashboard selbst bauen: PV, Speicher & E-Auto"
description: "Eigenes Dashboard für PV, Speicher und E-Auto-Laden, gebaut mit KI, läuft rund um die Uhr auf dem NAS. Was es zeigt, wie es läuft und wie du deins baust."
date: 2026-12-07
category: Energie
kurz: "Energie-Dashboard"
stack: [KI, SENEC, BMW CarData, ntfy, Docker, Synology-NAS]
bilder:
  - { src: /projekte/energie-dashboard/tagesverlauf.webp, w: 1600, h: 717, alt: "Energie-Dashboard, Tagesverlauf: Solarerzeugung und Hausverbrauch über einen Oktobertag, abends hoher Verbrauch", caption: "Tagesverlauf (25.10.2026): Solar gegen Hausverbrauch" }
  - { src: /projekte/energie-dashboard/30tage.webp, w: 1336, h: 704, alt: "Energie-Dashboard: erzeugte und verbrauchte Kilowattstunden der letzten 30 Tage als Balken", caption: "Letzte 30 Tage: Erzeugung und Verbrauch" }
  - { src: /projekte/energie-dashboard/heatmap.webp, w: 958, h: 704, alt: "Energie-Dashboard: Heatmap des Hausverbrauchs nach Wochentag und Stunde", caption: "Wann wird Strom verbraucht? Heatmap nach Wochentag und Uhrzeit" }
  - { src: /projekte/energie-dashboard/monate.webp, w: 1600, h: 796, alt: "Energie-Dashboard: alle Monate seit 2021 als Balken und Jahrestabelle mit Erzeugung, Verbrauch, Netzbezug, Autarkie und Ersparnis", caption: "Alle Monate seit Ende 2021, mit Jahresbilanz" }
tags: [Photovoltaik, Batteriespeicher, Dashboard, E-Auto, Laden, Docker, NAS, evcc]
---

Auf Instagram sieht Energiewende so aus: Solardach im Abendlicht, glückliche Familie im Vordergrund. Bei mir sieht sie so aus: ein Docker-Container auf einem NAS, der stumpf Zahlen sammelt. Weniger Abendlicht, mehr Erkenntnis.

Bei uns läuft fast alles über Strom und über einen einzigen Zähler: Wärmepumpe mit Fußbodenheizung, E-Auto, die Pool-Wärmepumpe im Sommer. Dazu kommt eine PV-Anlage mit SENEC-Batteriespeicher. Ich wollte wissen, wann was passiert. Also habe ich mir mit KI ein eigenes Energie-Dashboard gebaut.

## Was das Dashboard zeigt

- **Jetzt:** Solar, Netz, Haus und Akku als Fluss-Grafik, alle 5 Sekunden direkt vom Speicher im Heimnetz gelesen.
- **Heute:** Erzeugung, Verbrauch, Netzbezug, Einspeisung, Autarkie und die Ersparnis des Tages.
- **Tagesverlauf, 30 Tage, alle Monate:** Solar gegen Hausverbrauch, dazu der Akku-Ladestand und eine Jahresbilanz seit Ende 2021. Die alten Daten habe ich aus dem SENEC-Portal (mein-senec.de) importiert, seitdem sammelt das Dashboard Minutenwerte selbst.
- **Wann wird Strom verbraucht?** Eine Heatmap nach Wochentag und Uhrzeit. Daraus rechnet das Dashboard auch die Grundlast in der Nacht.
- **Kosten:** Mit meinem aktuellen Tarif rechnet es aus, was der zugekaufte Strom kostet und was die Anlage spart.
- **Anlagen-Check:** Liefert die PV-Anlage so viel, wie sie bei diesem Wetter sollte? Dafür holt sich das Dashboard Wetterdaten von Open-Meteo und vergleicht wetterbereinigt über die Jahre. Dazu kommen die Akku-Vollzyklen und eine Kontrolle, ob die Datenerfassung lückenlos läuft.
- **Sicherung:** Jede Nacht eine Kopie der Datenbank, 14 Tage plus je eine pro Monat für ein Jahr.

## Push aufs Handy

Ein Dashboard, das man aufmachen muss, macht man irgendwann nicht mehr auf. Deshalb schickt es mir über die App **ntfy** ein paar Nachrichten von selbst:

- **morgens** die Solarprognose für den Tag, mit Zeitfenstern, in denen genug Überschuss für Großverbraucher da ist,
- **abends** die Tagesbilanz mit Netzkosten,
- **tagsüber** den Hinweis, wenn der Akku voll ist und Strom ins Netz geht,
- **bei Störungen**, wenn der Speicher nicht erreichbar ist, und eine Entwarnung danach,
- **früh morgens**, wenn die Grundlast in der Nacht ungewöhnlich hoch war.

## Auto laden zu Hause

Das E-Auto hängt am selben Zähler wie alles andere im Haus. Also soll das Dashboard auch zeigen, was das Laden kostet. Dafür hat es einen eigenen Bereich:

1. **Ladung erkennen:** Springt der Hausverbrauch um mindestens 5,5 kW und bleibt mindestens 20 Minuten oben, merkt sich das Dashboard eine Ladung.
2. **Genau nachfragen:** Nach dem Ladeende fragt es die Ladung über die offizielle Schnittstelle **BMW CarData** ab: Start und Ende, Akkustand vorher und nachher, geladene kWh, Kilometerstand und Ort. Meldet BMW noch nichts, versucht es es später noch einmal, und einmal am Tag gleicht es alles ab.
3. **Nur zu Hause zählen:** Angezeigt und abgerechnet werden nur Ladungen an der Wallbox zu Hause. Ladungen unterwegs zählen nur für Kilometer und Verbrauch mit.
4. **Auswerten:** Pro Ladung und pro Monat zeigt das Dashboard die Kosten zum aktuellen Strompreis, wie viel davon aus Sonne und Akku kam statt aus dem Netz, den Verbrauch pro 100 km und die Kosten pro 100 km.

Die Grenze: BMW CarData erlaubt nur 50 Abfragen pro Tag und Konto. Deshalb fragt das Dashboard nicht ständig, sondern nur nach einer erkannten Ladung. Mit derselben Schnittstelle läuft auch mein [BMW-Wächter](/artikel/bmw-waechter-push-alarm-cardata/), der mir Bescheid gibt, wenn das Auto offen steht.

## Wie es läuft

Die erste Version lief einfach lokal auf meinem Rechner. Das ist zum Ausprobieren gut, hat aber einen Haken: Ist der Rechner aus, sammelt niemand Daten.

Seit November 2026 läuft das Dashboard deshalb dauerhaft als **Docker-Container auf meinem Synology-NAS**. Das NAS ist sowieso rund um die Uhr an, braucht wenig Strom und kann Container ohne Zusatzhardware betreiben. Die lokale Kopie ist nur noch ein Backup.

Von unterwegs komme ich über das **WireGuard-VPN meiner FRITZ!Box** auf das Dashboard. Das ist mir wichtig: Das Dashboard hängt nicht offen im Internet, es gibt keine Portfreigabe. Wer nicht in meinem VPN ist, sieht nichts.

## Der nächste Versuch: PV-Überschuss ins Auto

Wissen, was das Laden kostet, ist das eine. Das andere: Mittags produziert die Anlage oft mehr, als das Haus braucht, und dieser Überschuss soll ins Auto statt ins Netz. Dafür setze ich auf **[evcc](https://evcc.io)**, eine Open-Source-Software fürs Überschussladen. Sie läuft schon auf dem NAS.

Was noch fehlt, ist die Verbindung zur Wallbox. Meine ABL eMH1 spricht RS485, also kommt ein kleiner Adapter dazwischen, der das ins WLAN bringt. Den Anschluss in der Wallbox macht ein Elektriker. Für die ABL-Vorlage setzt evcc ein Sponsoring voraus. Das ist für mich in Ordnung, Open Source muss auch jemand bezahlen.

Wie das im Alltag klappt, kommt in einem eigenen Protokoll, sobald es läuft.

## So baust du dir dein eigenes Energie-Dashboard

Du brauchst einen KI-Assistenten (ich nutze Claude), Zugriff auf die Daten deiner Anlage und einen Ort, an dem das Dashboard dauerhaft laufen kann (NAS, Mini-PC oder Raspberry Pi).

### Schritt 1: Datenquelle klären

Die wichtigste Frage zuerst: **Wie kommst du an deine Daten?** Je nach Hersteller gibt es ein Online-Portal, eine offizielle Schnittstelle oder einen Zugriff im Heimnetz. Lass die KI für deinen Wechselrichter und Speicher recherchieren, welche Wege es gibt und welcher davon offiziell unterstützt wird.

### Schritt 2: Historie sichern

Viele Portale bieten einen Export als Tabelle an. Lad dir die bisherigen Daten herunter, bevor du anfängst. Ein Dashboard mit Vergleichswerten ist deutlich nützlicher als eines, das erst ab heute zählt.

### Schritt 3: Dashboard bauen lassen

```text
Baue mir ein Energie-Dashboard für meine PV-Anlage mit Speicher.
Hersteller/Modell: [eintragen]. Datenquelle: [Portal/API/lokal].

1. Recherchiere zuerst, wie ich an Live-Daten komme, und sag mir,
   welche Wege offiziell unterstützt werden.
2. Importiere meine historischen Daten aus der Exportdatei.
3. Zeig: PV-Erzeugung, Hausverbrauch, Akku-Ladestand, Netzbezug
   und Einspeisung – live, pro Tag und pro Monat.
4. Verpacke alles als Docker-Container, den ich auf meinem
   [NAS-Modell] starten kann, mit Schritt-für-Schritt-Anleitung.
5. Keine Zugangsdaten im Code, sondern in einer separaten
   Konfigurationsdatei.
```

### Schritt 4: Sicher von unterwegs zugreifen

Mach das Dashboard nicht über eine Portfreigabe öffentlich erreichbar. Nutze stattdessen ein VPN, zum Beispiel WireGuard, das viele Router direkt mitbringen.

## Grenzen

- **Inoffizielle Schnittstellen** können sich mit jedem Update ändern. Plan ein, dass du ab und zu nachbessern musst.
- **Finger weg von der Elektrik:** Software darf deine Wallbox steuern, die Installation selbst gehört in die Hände einer Elektrofachkraft.
- **Das Dashboard spart keinen Strom.** Es zeigt dir nur, wo er hingeht. Den Trockner musst du immer noch selbst in die Mittagssonne verlegen.

## Fazit

Ein eigenes Energie-Dashboard ist kein Hexenwerk mehr: Datenquelle klären, Historie sichern, von der KI bauen lassen, auf dem NAS laufen lassen. Und wenn du noch vor der Entscheidung stehst, ob überhaupt ein Speicher ins Haus soll: Dafür habe ich Speicherklar gebaut, einen [Rechner für PV-Batteriespeicher](https://speicherklar.de), der genau diese Frage beantwortet, bevor du kaufst.
