# Freebox_OS-Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Wichtig

> **_Zur Erinnerung_**: Wenn keine Informationen zum Update vorliegen, bedeutet dies, dass es sich ausschließlich um Aktualisierungen der Dokumentation, Übersetzungen oder Korrekturen kleinerer Fehler handelt.
> Die mindestens erforderliche Version des Jeedom-Cores steigt auf {{ site.data.versions.core_min }}.
> Die mindestens erforderliche Debian-Version steigt auf {{ site.data.versions.debian_min }}.
> Die mindestens erforderliche Version des Freebox Servers steigt auf {{ site.data.versions.freebox_firmware_min }}.
>
> **Achtung: Damit das Plugin funktioniert, muss die Freebox-Server-Version {{ site.data.versions.freebox_firmware_min }} installiert sein.**

## Info zum Änderungsprotokoll BETA

### Newsfeed

> [Den Newsfeed des Plugins in der Community anzeigen](https://community.jeedom.com/t/info-plugin-freebox-mise-a-jour-des-composants-de-la-delta-tiles-systeme/30673)

## 2026

### xx.12.2026

IN ARBEIT
> **ACHTUNG: ES MUSS EINE NEUE SUCHE NACH STANDARDGERÄTEN UND DER KINDERSICHERUNG DURCHGEFÜHRT WERDEN**

- **Wichtige Informationen**
  - Mindest-Core: 4.5
  - Mindest-Debian: 12 (PHP 8.2)
  - Umstellung auf die Freebox-API v16

- **Allgemein**
  - Schnelleres Update des Plugins: Die Geräte werden 2 Minuten später aktualisiert, um das Update von Jeedom nicht zu blockieren
  - Neue getrennte Logs für die Gerätesuchen und für den WebSocket
  - Fehler bei einer Anfrage: Adresse der Anfrage und Name des Geräts in der Meldung ergänzt
  - Neues eigenes Widget (Dashboard und Mobil) für alle Standardgeräte und die Kindersicherung, bei diesem Update standardmäßig aktiviert
  - Widgets: Aktionen nur für Administratoren, ausgeblendete Befehle nicht angezeigt, Klick auf einen historisierten Wert öffnet den Verlauf, Statistiken und Trend wie bei den Widgets des Core
  - WebSocket (kompatible Boxen): Netzwerkgeräte und VMs in Echtzeit aktualisiert
  - Gerätesuchen und Änderungen nur für Administratoren
  - Neuer Kopplungsassistent: schneller, kein unnötiger Neustart des Daemons mehr, [eigene Dokumentationsseite]({{site.baseurl}}/plugin-freebox_os/de_DE/appairage)
  - Kopplungsassistent (Freebox Delta): Verknüpfung der Freebox-Räume mit den Jeedom-Objekten wieder in Betrieb, angewendet auf die bei den nächsten Scans der Tiles erstellten Geräte
  - Fenster Authentifizierung und Zustand auf jeeDialog umgestellt (Core 4.6)
  - Korrektur:
    - Überprüfung der Rechte und Meldungen des Assistenten
    - Aufgabe RefreshToken entfernt
    - Zustand: langsame Seite, Batterie "N/A" in Grün, Befehle der Downloads
    - Daemon: Fehler "kill: No such process" beim Stoppen
    - Rechtschreibfehler in den Befehlsnamen
  - Bereinigung des Codes für Jeedom 4.6

- **LCD-Anzeige**
  - Zeitplan des LED-Streifens und Bildschirmschoner (je nach Box)
  - Korrektur: Ausrichtung 180 Grad als "280 Grad" angezeigt

- **Air Média**
  - Dieses Gerät wird bei Neuinstallationen nicht mehr automatisch erstellt
  - Diese Funktion wird von Free nicht mehr gepflegt
  - Einige Verbesserungen wurden vorgenommen, sie funktionieren aber wegen der Veralterung der Funktion nur auf wenigen Geräten

- **Netzwerkgeräte**
  - Kategorie gespeichert, Befehle sortiert (Kategorie, verbunden, Name), Ersatzname für ein Gerät ohne Namen
  - WebSocket (Routermodus): Verbindung, IP, Typ und Name in Echtzeit aktualisiert, die vollständige Aktualisierung des Geräts ist auf 2 Mal pro Stunde reduziert
  - Fenster "Netzwerk-Tools": Seite komplett überarbeitet
  - Korrektur: Das Kästchen "Jeedom-Namen beibehalten" wird berücksichtigt
  - Korrektur Portweiterleitungen: Protokoll, Duplikate, Ablehnung durch die Freebox angezeigt
  - Korrektur Wake on LAN: Meldung "undefined"
  - Abruf der Bilder der Geräte von der Freebox

- **Kindersicherung**
  - Profilbild von der Freebox abgerufen, neuer Befehl "Profil-Symbol"
  - Profil jedes Geräts im Fenster "Netzwerk-Tools" angezeigt
  - Korrektur: mehrere Ferienzonen, doppelte Aktualisierungen

- **Freeplug**
  - Neue Befehle: Raten, Ethernet-Geschwindigkeit, an der Freebox angeschlossen, inaktiv seit, Rolle "Proxy-Koordinator"
  - Korrektur: Die Suche erstellte die Freeplugs nicht

- **Netzwerkverwaltung**
  - <span style="color:red"><b>Anzupassende Szenarien</b>: Die Auswahlen (Gerät, Typ, Methode, IP, Name, Kommentar, Profil) sind keine Info-Befehle mehr und werden nach "Gerät bearbeiten" gelöscht</span>
  - <span style="color:red"><b>Zusammengefasste Aktionen</b>: "MAC-Filterung" (weiße und schwarze Liste, neuer Befehl "Auswahl der MAC-Filterung"), "Feste IP: Hinzufügen / Löschen / Ändern" ("none" zum Löschen), "Name / Typ des Geräts ändern"</span>
  - <span style="color:red"><b>Kindersicherung</b>: Ein Gerät gehört nur zu einem Profil, das Hinzufügen zu einem Profil entfernt es aus dem bisherigen</span>
  - Gerätetypen von der Freebox gelesen, Listen sortiert und bei jeder Aktualisierung aktualisiert

- **Netzwerkfreigaben**
  - Neue Befehle: TFTP-Server, Finder-Symbol, Mac-Benutzer

- **Player**
  - Fernbedienungs-Widget: nur für kompatible Geräte
  - Die Tasten der Fernbedienung sind deaktiviert, wenn der Player ausgeschaltet ist
  - Nach einer Aktion werden nur die nützlichen Infos neu gelesen

- **System**
  - Standby-Modus: Befehle vom Wifi in das Gerät System verschoben, mit seinem Zeitplanfenster (Szenarien und Verläufe bleiben erhalten)
  - Korrektur:
    - Sprache als Code angezeigt ("ita")
    - Erweiterungskarten (4G) nicht erstellt, Box ohne Temperatursensor

- **Downloads**
  - Korrektur: eingefrorene Statistiken, nur der gewählte Modus wird an die Box gesendet

- **VM**
  - Neue Befehle:
    - "Ordentlicher Herunterfahrvorgang (ACPI)", "IP-Adresse", Ressourcen der Box (Speicher, vCPU, USB), cloud-init und Pfade der Festplatten (ausgeblendet)
    - "Stop" wird zu "Zwangsabschaltung"
  - Widget: Starten, Stoppen, Neustarten, Herunterfahren erzwingen (mit Bestätigung), Option "Nicht-Administratoren zulassen"
  - WebSocket: Status und Ende der Festplattenaufgaben in Echtzeit
  - Korrektur: Befehl "OS" wurde nie aktualisiert

- **Wifi**
  - Neuer Befehl "Wifi neu starten"
  - Neue Befehle "Status MAC-Filtermodus" und "Auswahl MAC-Filtermodus" im Bereich MAC-Filterung des Widgets. Die Filterung wird nie aktiviert, wenn die MAC-Adresse von Jeedom nicht gefunden wird, wenn Jeedom nicht in der weißen Liste steht oder wenn es in der schwarzen Liste steht
  - Ein WPS-Befehl pro Wifi-Netz (wie in Freebox OS), alte WPS-Befehle entfernt
  - Korrektur: Das Stoppen von WPS schloss nur die erste Sitzung

### 01/11/2026

- Verbesserungen bei Log und Daemon

### 19/10/2026

- Anpassung der variablen „Netzwerkmodus“: Router oder Bridge

### 29/08/2026

- Verschiebung der Beta-Dokumentation
- Behebung eines PHP-Fehlers in Version 8.4
