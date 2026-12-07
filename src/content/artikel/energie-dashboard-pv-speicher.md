---
title: "Mein Energie-Dashboard: PV, Speicher und Verbrauch auf einer Seite"
description: "Ein eigenes Dashboard für PV-Anlage und Batteriespeicher, gebaut mit KI, läuft rund um die Uhr auf dem NAS. Was es zeigt, wie es läuft und wie du deins baust."
date: 2026-12-07
category: Energie
kurz: "Energie-Dashboard"
stack: [KI, SENEC, Docker, Synology-NAS]
bilder:
  - { src: /projekte/energie-dashboard/tagesverlauf.webp, w: 1600, h: 717, alt: "Energie-Dashboard, Tagesverlauf: Solarerzeugung und Hausverbrauch über einen Oktobertag, abends hoher Verbrauch", caption: "Tagesverlauf (25.10.2026): Solar gegen Hausverbrauch" }
  - { src: /projekte/energie-dashboard/30tage.webp, w: 1336, h: 704, alt: "Energie-Dashboard: erzeugte und verbrauchte Kilowattstunden der letzten 30 Tage als Balken", caption: "Letzte 30 Tage: Erzeugung und Verbrauch" }
  - { src: /projekte/energie-dashboard/heatmap.webp, w: 958, h: 704, alt: "Energie-Dashboard: Heatmap des Hausverbrauchs nach Wochentag und Stunde", caption: "Wann wird Strom verbraucht? Heatmap nach Wochentag und Uhrzeit" }
  - { src: /projekte/energie-dashboard/monate.webp, w: 1600, h: 796, alt: "Energie-Dashboard: alle Monate seit 2021 als Balken und Jahrestabelle mit Erzeugung, Verbrauch, Netzbezug, Autarkie und Ersparnis", caption: "Alle Monate seit Ende 2021, mit Jahresbilanz" }
tags: [Photovoltaik, Batteriespeicher, Dashboard, Docker, NAS, evcc]
---

Auf Instagram sieht Energiewende so aus: Solardach im Abendlicht, glückliche Familie im Vordergrund. Bei mir sieht sie so aus: ein Docker-Container auf einem NAS, der stumpf Zahlen sammelt. Weniger Abendlicht, mehr Erkenntnis.

Bei uns läuft fast alles über Strom und über einen einzigen Zähler: Wärmepumpe mit Fußbodenheizung, E-Auto, die Pool-Wärmepumpe im Sommer. Dazu kommt eine PV-Anlage mit SENEC-Batteriespeicher. Ich wollte wissen, wann was passiert. Also habe ich mir mit KI ein eigenes Energie-Dashboard gebaut.

## Was das Dashboard zeigt

- **PV-Erzeugung:** Wie viel die Anlage gerade und über den Tag liefert.
- **Verbrauch:** Was das Haus gerade zieht.
- **Akku:** Ladestand und ob der Speicher gerade lädt oder entlädt.
- **Historie:** Die älteren Daten habe ich aus dem SENEC-Portal (mein-senec.de) importiert. So sehe ich nicht nur heute, sondern auch Vergleiche über Wochen und Monate.

Als Nächstes sollen die **Netzstromkosten** dazukommen. Seit dem Tarifwechsel will ich auf einen Blick sehen, was mich der zugekaufte Strom kostet.

## Wie es läuft

Die erste Version lief einfach lokal auf meinem Rechner. Das ist zum Ausprobieren gut, hat aber einen Haken: Ist der Rechner aus, sammelt niemand Daten.

Seit November 2026 läuft das Dashboard deshalb dauerhaft als **Docker-Container auf meinem Synology-NAS**. Das NAS ist sowieso rund um die Uhr an, braucht wenig Strom und kann Container ohne Zusatzhardware betreiben. Die lokale Kopie ist nur noch ein Backup.

Von unterwegs komme ich über das **WireGuard-VPN meiner FRITZ!Box** auf das Dashboard. Das ist mir wichtig: Das Dashboard hängt nicht offen im Internet, es gibt keine Portfreigabe. Wer nicht in meinem VPN ist, sieht nichts.

## Der nächste Versuch: PV-Überschuss ins Auto

Mittags produziert die Anlage oft mehr, als das Haus braucht. Diesen Überschuss soll künftig das E-Auto bekommen statt das Netz. Dafür setze ich auf **[evcc](https://evcc.io)**, eine Open-Source-Software fürs Überschussladen. Sie läuft ebenfalls auf dem NAS und soll meine Wallbox (ABL eMH1) und den BMW iX3 steuern. Für manche Geräte setzt evcc ein Sponsoring voraus. Das ist für mich in Ordnung, Open Source muss auch jemand bezahlen.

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

Ein eigenes Energie-Dashboard ist kein Hexenwerk mehr: Datenquelle klären, Historie sichern, von der KI bauen lassen, auf dem NAS laufen lassen. Und wenn du noch vor der Entscheidung stehst, ob überhaupt ein Speicher ins Haus soll: Dafür habe ich [Speicherklar](https://speicherklar.de) gebaut, einen Rechner, der genau diese Frage beantwortet, bevor du kaufst.
