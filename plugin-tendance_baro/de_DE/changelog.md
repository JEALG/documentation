# Plugin „Tendance Baro“

<img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/baro_icon.png" class="pluginLogo" width="100" />

## Wichtig

> **_Zur Erinnerung_**: Wenn keine Informationen zum Update vorliegen, bedeutet dies, dass es sich ausschließlich um Aktualisierungen der Dokumentation, Übersetzungen oder Korrekturen kleinerer Fehler handelt.
> Die erforderliche Mindestversion des Jeedom-Core steigt auf {{ site.data.versions.core_min }}.
> Die erforderliche Mindestversion von Debian steigt auf {{ site.data.versions.debian_min }}.

## Info zum Änderungsprotokoll

## 2026

### 30/12/2026

- Widget: Textgröße an die Breite der Kachel angepasst (Basistext von 10 bis 16 px); Druck in Pa aus einer Quelle in hPa (Netatmo, Météo) in hPa angezeigt
- Widget: Darstellung an die Breite der Kachel angepasst (schmale Kachel: Bild und Abstände verkleinert, Bild über den Werten, wenn sehr schmal); Messungen unter dem Kopfbereich, über die gesamte Breite (großes Bild an den Hauptwerten ausgerichtet)
- Berechnungen: Kontrolle der Quellbefehle, ein seit mehr als 24 h nicht aktualisierter Wert wird im Log und durch eine Nachricht im Nachrichtenzentrum gemeldet (automatisch entfernt, wenn der Wert wieder aktuell ist)
- Konfiguration: neuer Abschnitt „Wetterinfos abrufen“, füllt die Felder mit den Befehlen der Plugins Metar, Météo, weatherForecast oder der Netatmo-Sonden, eine Quelle pro Messung (änderbar)
- Widget: Windrichtung des Metar-Plugins bei variablem Wind (VRB) als „Variabel“ ohne Pfeil angezeigt, wie das Metar-Widget (statt N 0°)
- Korrektur: auf einen festen Wert blockierte Befehle bei Geräten, die mit alten Versionen erstellt wurden: auf eine Zahl reduzierte Berechnungsformel (z. B. 360) beim Update des Plugins entfernt, die Formeln des Benutzers bleiben erhalten
- Korrektur: Widget nach einem Neuzeichnen eingefroren (alte Werte erneut angezeigt, Live-Aktualisierungen bis zum Neuladen der Seite ignoriert)
- Sicherheit: Anzeige des Werts der Befehle der Konfiguration auf Info-Befehle beschränkt (ein Aktionsbefehl wird nie ausgeführt)
- Widget: Größe des Symbols (oder des Bildes) und des Hauptwerts an die Breite der Kachel angepasst
- Widget: animierte Bilder im Kopfbereich (Tau, Reif, Tau + Reif, absolute Feuchtigkeit, gefühlte Temperatur) und animierte Trendpfeile, in heller und dunkler Version je nach Jeedom-Thema
- Neues Symbol des Plugins
- Neue Symbole des Widgets Trend, an die hellen und dunklen Themen angepasst
- Numerische Tendenz: bei der Erstellung protokolliert, mit aktiviertem Kontrollkästchen „Statistiken anzeigen“
- Neues universelles Widget des Geräts (Dashboard und mobil): in der Konfiguration gewählte Messungen, Ergebnisse der Berechnungen, Symbol der Tendenz und Verlauf der protokollierten Befehle (Option „Widget-Vorlage“ der erweiterten Konfiguration des Geräts)
- Anzeige des aktuellen Werts des in der Konfiguration gewählten Befehls
- Neue Option „Die Daten des Parameters in den Befehl kopieren“ (Luftdruck): standardmäßig deaktiviert für neue Geräte, beim Update aktiviert für Geräte, die den Befehl bereits haben
- Korrektur: Fehler, wenn das Feld Luftdruck leer ist
- Code-Optimierung: Berechnungen, Logs, geplante Aufgaben und Erstellung der Befehle (Beschreibungsdatei der Befehle) identisch in den Plugins Rosée, Tendance Baro und Température
- Geplante Aufgaben: die stündliche Aufgabe wird deaktiviert, wenn die Aufgabe alle 30 Minuten aktiv ist

### 19/12/2026

- API-Schlüssel-Konfiguration: Deaktivierung und eingeschränkter Zugriff
- Core mini: 4.5
- Debian Mini: 12
- Entfernung von Code für Core 3.x

### 30/08/2026

- Verschiebung der Beta-Dokumentation und Übersetzung

### 06/03/2026

- Verbesserung und Aktualisierung des Plugins

## 2025

### 19/04/2025

- GitHub-Plugin-Migration

### 06/02/2025

- Link zur Dokumentation aktualisiert

### 15/01/2025

- Tippfehler

## 2024

### 30/12/2024

- Verbesserung des Logs + Übersetzung

### 28/12/2024

- Tippfehler
- Verbesserung des Protokolls

### 27/09/2024

- Behebung eines Fehlers bei der Installation über den Market

#### 25/09/2024

- Behebung eines Fehlers bei „setConfiguration“ beim Anlegen von Befehlen

### 22/09/2024

- Trend: Wenn im Verlauf keine Daten vorhanden sind, werden die Trenddaten und der numerische Trend nicht aktualisiert
- Übersetzung

### 13/09/2024

- Verbesserung des Log-Plugins
- Wiederaufnahme der Auftragserstellung
- Behebung eines Fehlers beim Update (2 gleichzeitig aktive Cron-Jobs)
- Übersetzung mit Dank an @Mips
- Trend: Keine Berechnung mehr, wenn der Verlauf null ist
- Korrektur der PHP8-Warnung

### 04/02/2024

- Entfernung des Community-Links nach der Umstellung auf Core 4.4
- Verbesserung der Suchleiste

## 2023 

### 08/10/2023

- Verbesserung der Informationen für die Community zu Core 4.4
- Tippfehler

### 02/04/2023

- Korrektur für Core 4.4
- Die Mini-Core-Version für das Plugin ist 4.2

### Version 20230327

- Tippfehler

## 2022 

### Version 20220909

- Neue Funktion in Core V4.3

### Version 20220205

- Core-Anzeige v4.2

## 2021

### Version 20210728

- Core v4.2 (Beta) – Tabellarische Anzeige
- Korrektur des übergeordneten Objekts
- Allgemeine Verbesserung der Anzeige

## 2020

### Version 20201129

- Verbesserung der Anzeige, Hinzufügen von Tooltips zu den Befehlen
- Verbesserung und Aktualisierung der Steuerung

### Version 20201027

- Verbesserung der visuellen Darstellung auf dem Dashboard
- Verbesserung der Auftragserstellung
- Verbesserung und Aktualisierung der Steuerung
- Anzeige der Befehle ändern
- BP-Reset zur Suche hinzugefügt
- Clean Log + Code
- Behebung eines Fehlers beim Löschen des Befehls „Refresh“
- PHP-Warnung beheben
- Korrektur nicht definierter Variablen
- Behebung eines Fehlers beim Anlegen von Befehlen
- Verbesserung der Liste der übergeordneten Objekte

### Version 20200525

- Behebung eines Fehlers bei der Neuerstellung von Bestellungen
- Abschluss der Bereinigung nach Verlagerung der Dokumentation
- Code-Optimierung (Anzeige der Parameter je nach Berechnungsmodus)

### Version 20200523

- Dokumentationen aktualisieren

### Version 20200512

- Behebung eines Fehlers bei der individuellen Registrierung jedes Geräts
- Registrierung der Geräte nach jedem Update
- Anpassung des Widgets für den Trend

### Version 20200418

- Hinzufügen eines Core-Widgets für Befehle, außer für „Trend“
- Widget für den Trend hinzugefügt (nur für Core V4)
- Aktualisierung der Dokumentation
- Änderung der internen Berechnungsvariablen

### Version 20200414

- Behebung eines Fehlers bei der Berechnung des Trends

### Version 20200413

- Hinzufügen eines zusätzlichen Protokolls im DEBUG-Modus
- Reinigung des Protokolls
- Behebung eines Fehlers bei der Berechnung des Trends
- Schaltfläche zum erneuten Erstellen der Befehle hinzugefügt
- Änderung bei der Erstellung von Bestellungen
- Zuweisung von Minimal- und Maximalwerten für den „numerischen Trend“
- Verbesserung der Anzeige V4

> \*Hinweis: Denken Sie daran, jedes Gerät zu sichern

## <2020

### Version 2.2

- Hinzufügen eines Cron-Jobs 30
- Verbesserung der Anzeige für den Core V4
- Möglichkeit, Befehle umzubenennen
- Korrektur der Verlaufsdaten
- Befehl „Aktualisieren“ (auf der Kachel, im Szenario usw.)
- Verbesserung der Protokolle
- Korrektur des Typenbezeichners
- Fehlerbehebung: Die Datenaktualisierung findet nicht mehr statt, wenn das Gerät deaktiviert ist
- Ordner bereinigen

> _Hinweis: Es wird empfohlen, das Plugin zu deinstallieren und anschließend neu zu installieren._

### Version 2.1

- Unterstützung für PHP 7.3
- Umstellung auf Font Awesome 5
- Umstellung der Anzeige auf das Core-V4-Format

### Version 2.0

- Update zur Kompatibilität mit Jeedom V3

### Version 1.0

- Erstellung des Plugins
