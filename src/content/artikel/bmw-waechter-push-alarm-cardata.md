---
title: "BMW-Wächter: Mein Auto meldet sich, wenn es offen steht"
seoTitle: "BMW CarData: Push-Alarm, wenn das Auto offen steht"
description: "Push aufs Handy, wenn der BMW unverriegelt ist, ein Fenster offen steht oder ein Reifen Luft verliert – mit BMW CarData, Docker und KI gebaut. So baust du deinen."
date: 2026-12-07
category: Auto
kurz: "BMW-Wächter"
stack: [KI, BMW CarData, MQTT, ntfy, Docker, Synology-NAS]
bilder:
  - { src: /projekte/bmw-waechter/architektur.webp, w: 1600, h: 760, alt: "Schema: Der BMW iX3 sendet an BMW CarData, der Wächter auf dem NAS liest den Stream, schickt Warnungen über ntfy aufs Handy und reicht die Daten an einen lokalen Mosquitto für evcc weiter", caption: "So hängt es zusammen: Auto → BMW CarData → Wächter → Handy und lokaler Verteiler" }
tags: [BMW, CarData, E-Auto, Push, MQTT, Docker, NAS]
---

Auf Instagram sieht Auto-Sicherheit so aus: ein Schlüssel, der lässig auf dem Tresen liegt, daneben ein Espresso. Bei mir sieht sie so aus: ein Docker-Container, der um 22 Uhr nachschaut, ob ich das Auto abgeschlossen habe, und mich notfalls mit höchster Priorität anpingt.

Der **BMW-Wächter** liest die Daten meines BMW iX3 über die offizielle Schnittstelle **BMW CarData** und schickt mir eine Push-Nachricht, wenn das Auto nicht gesichert ist. Er läuft rund um die Uhr auf meinem Synology-NAS. Den Code hat die KI geschrieben, ich habe ihn eingerichtet und getestet.

## Was der Wächter kann

Er meldet sich, wenn

- das Auto länger als 10 Minuten unverriegelt dasteht,
- eine Tür, ein Fenster, der Kofferraum, die Frontklappe oder das Schiebedach offen ist,
- ein Reifen mehr als 10 % unter dem Solldruck von BMW liegt,
- beim Nachtcheck um 22 Uhr irgendetwas nicht gesichert ist (dann mit höchster Priorität),
- 36 Stunden lang keine Daten kommen, zum Beispiel weil der Login abgelaufen ist.

Während der Fahrt bleibt er stumm. Ist ein Problem erledigt, kommt eine leise Entwarnung. Alle Schwellen und Uhrzeiten stehen in einer Konfigurationsdatei und lassen sich ändern.

## Wie das zusammenhängt

1. **Das Auto sendet** seine Daten an BMW, meistens beim Abstellen, Laden oder Öffnen.
2. **BMW CarData** stellt sie als Datenstrom bereit. Welche Werte drin sind, wählt man selbst im MyBMW-Portal aus: Türen, Fenster, Klappen, Reifendruck, „fährt gerade“ und für das Laden auch Akkustand und Reichweite.
3. **Der Wächter** hält die Verbindung zu diesem Strom, prüft die Regeln und schickt Warnungen über **ntfy** aufs Handy.
4. **Ein lokaler Verteiler (Mosquitto)** bekommt jede Nachricht zusätzlich. Davon können andere Programme wie evcc oder Home Assistant lesen, ohne selbst bei BMW anzuklopfen.

Der letzte Punkt ist kein Luxus. BMW erlaubt nur **eine** Stream-Verbindung pro Konto. Ein zweites Programm wird abgewiesen. Deshalb spricht nur der Wächter mit BMW und verteilt die Daten im Heimnetz weiter.

## Die Grenzen von BMW CarData

- **Nur lesen.** Fernbefehle wie Vorklimatisieren oder Laden starten gehen nicht.
- **Daten kommen, wenn das Auto sendet.** Eine Abfrage auf Knopfdruck gibt es im Stream nicht.
- **Die Verriegelung kommt laut BMW nur sporadisch.** Türen und Fenster sind zuverlässiger, deshalb wertet der Wächter sie einzeln aus.
- **50 Abfragen pro Tag** über die normale Schnittstelle. Der Wächter nutzt nur den Stream und verbraucht davon nichts. Das ist wichtig, weil mein [Energie-Dashboard](/artikel/energie-dashboard-pv-speicher/) diese Abfragen für die Auswertung der Ladungen braucht.
- **Login per Code.** Einmal im Browser bestätigen, danach erneuert der Wächter seine Zugangsdaten selbst, solange er läuft.

## Was beim Aufbau schiefging

Das Schöne an diesem Projekt: Fast jede Stolperfalle ist bei mir wirklich aufgetreten. Die wichtigsten:

| Symptom | Ursache | Lösung |
|---|---|---|
| Code auf der BMW-Seite „ungültig“ | Der Login-Code läuft nach wenigen Minuten ab | Login neu starten und den Code sofort eingeben |
| „Bad user name or password“ | Falsches Token als Passwort | Das `id_token` verwenden, nicht das `access_token` |
| „Not authorized“ trotz frischem Login | Ein anderes Programm (bei mir evcc) hielt die einzige Verbindung | Nur der Wächter verbindet sich mit BMW, alle anderen lesen lokal |
| Verbunden und sofort wieder getrennt | Falsches Thema abonniert | Genau `GCID/VIN` abonnieren, ohne Platzhalter |
| Trennung nach genau 60 Sekunden | Keepalive zu lang | Keepalive auf 30 Sekunden |
| Befehle liefen auf dem Laptop statt auf dem NAS | SSH-Sitzung vergessen | Erst per SSH aufs NAS, dann den Prompt im Terminal prüfen |

Auf Instagram heißt das „in einer Stunde eingerichtet“. Bei mir hieß das: in einer Stunde eingerichtet, nachdem ich jede dieser Zeilen einmal persönlich kennengelernt hatte.

## So baust du dir deinen eigenen Wächter

Du brauchst einen BMW mit ConnectedDrive, ein MyBMW-Konto, einen Docker-Host im Heimnetz (NAS, Raspberry Pi, kleiner Server), die kostenlose App ntfy auf dem Handy und einen KI-Assistenten, der dir ein kleines Python-Projekt schreibt (ich nutze Claude). Rechne mit etwa einer Stunde.

### Schritt 1: CarData einrichten

1. MyBMW im Browser öffnen, Fahrzeug wählen, **BMW CarData** öffnen und einen CarData-Client anlegen. Beide Schalter einschalten: „Zugang zur CarData API“ und „CarData Stream“. Die Client-ID notieren.
2. Unter „Datenauswahl ändern“ die Datenpunkte für Türen, Fenster, Kofferraum, Frontklappe, Schiebedach, Reifendruck (Ist und Soll) und `vehicle.isMoving` anhaken. Dann den Stream starten.
3. Unter „Verbindungsdetails anzeigen“ stehen Server, Port, dein Benutzername (GCID) und die VIN.

### Schritt 2: ntfy vorbereiten

App installieren und ein Thema abonnieren, zum Beispiel `bmw-waechter-` plus 16 Zufallszeichen. Wer den Namen kennt, kann mitlesen. Also behandle ihn wie ein Passwort.

### Schritt 3: Den Code schreiben lassen

Kopiere diesen Prompt in deinen KI-Assistenten und setze deine Werte ein:

```text
Baue mir einen „BMW-Wächter“: einen Docker-Dienst in Python, der den
offiziellen BMW-CarData-Stream meines Autos liest und mir per ntfy
Push-Nachrichten schickt, wenn das Auto nicht gesichert ist.

Meine Werte: CarData Client-ID <CLIENT_ID>, VIN <VIN>,
ntfy-Thema <NTFY_TOPIC>, Docker-Host <z. B. Synology-NAS>.

Login: BMW OAuth Device Code Flow mit PKCE, einmalig per
`python auth.py` im Container. Tokens samt gcid in /data/tokens.json
(chmod 600). Danach Tokens selbst erneuern, bevor sie ablaufen;
das Refresh-Token wird dabei jedes Mal ersetzt.

Stream: MQTT über TLS zu customer.streaming-cardata.bmwgroup.com:9000,
MQTT 3.1.1, keepalive 30 s. Benutzername = gcid, Passwort = id_token
(NICHT access_token). Genau EIN Topic abonnieren: "<gcid>/<VIN>",
keine Wildcards. Nach jeder Token-Erneuerung neu verbinden.
Trennungsgrund und neue Datenpunkte ins Log schreiben.

Regeln (in config.yaml einstellbar):
- unverriegelt länger als 10 Minuten → Warnung
- Tür, Fenster, Kofferraum, Frontklappe, Schiebedach offen länger als
  10 Minuten → Warnung mit deutschem Namen („Fenster hinten rechts“)
- Reifendruck mehr als 10 % unter Soll → sofort warnen, Anzeige in bar
- Nachtcheck 22:00 → alles Ungesicherte mit Priorität „urgent“,
  einmal pro Tag
- 36 Stunden keine Daten → leiser Hinweis
- Login abgelaufen → Push mit dem Befehl zum Neuanmelden
- während der Fahrt keine Warnungen; erledigt → leise Entwarnung
- Regel-Engine ohne externe Abhängigkeiten, mit Tests

Weiterleitung: jede Rohnachricht an einen lokalen Mosquitto unter
bmw/raw/<VIN>, damit andere Tools mitlesen können.

Lieferumfang: docker-compose.yml (Wächter + eclipse-mosquitto:2,
restart unless-stopped, TZ Europe/Berlin), Dockerfile, requirements.txt,
auth.py, main.py, rules.py, config.yaml, .env.example und eine
deutsche README mit der Liste der Datenpunkte fürs BMW-Portal.
```

### Schritt 4: Einrichten und testen

1. Das Projekt auf den Docker-Host kopieren und bauen (`docker compose build`).
2. Einmal anmelden: `docker compose run --rm waechter python auth.py`. Es erscheinen ein Link und ein Code. Den Code sofort auf der BMW-Seite eingeben.
3. Starten (`docker compose up -d`) und ins Log schauen. Richtig ist: „Mit BMW-Stream verbunden“, und aufs Handy kommt „BMW-Wächter gestartet“.
4. Testen: Auto aufschließen, eine Tür offen lassen, 10 Minuten warten.

Kein SSH auf dem NAS? Bei Synology geht das auch über den Aufgabenplaner mit einem Skript als root.

## Grenzen

- **Kein Diebstahlschutz.** Der Wächter erinnert dich an ein offenes Fenster. Er ersetzt keine Alarmanlage und meldet nur, was BMW überträgt.
- **Abhängig von BMW.** Ändert BMW die Schnittstelle oder ist der Dienst gestört, bleibt der Wächter still. Deshalb gibt es die Meldung nach 36 Stunden ohne Daten.
- **Zugangsdaten gehören nicht ins Netz.** Client-ID, Tokens und ntfy-Thema bleiben in der lokalen Konfiguration, nicht in einem öffentlichen Repo.

## Fazit

Der Wächter macht genau eine Sache und meldet sich nur, wenn es nötig ist. Und weil die Daten jetzt sowieso im Heimnetz liegen, ist er nebenbei die Grundlage für den nächsten Schritt: [PV-Überschuss ins Auto](/artikel/energie-dashboard-pv-speicher/).
