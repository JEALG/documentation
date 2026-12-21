# Freebox_OS-Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Info zum Änderungsprotokoll BETA

### Wichtig

> **_Zur Erinnerung_**: Wenn keine Informationen zum Update vorliegen, bedeutet dies, dass es sich ausschließlich um Aktualisierungen der Dokumentation, Übersetzungen oder Korrekturen kleinerer Fehler handelt.
>
> **Achtung: Damit das Plugin funktioniert, muss die Freebox-Server-Version 4.8.18 installiert sein.**

### Newsfeed

> [Den Newsfeed des Plugins in der Community anzeigen](https://community.jeedom.com/t/info-plugin-freebox-mise-a-jour-des-composants-de-la-delta-tiles-systeme/30673)

## 2026

### xx.12.2026

IN ARBEIT
> **ACHTUNG: ES MUSS EINE NEUE SUCHE NACH STANDARDGERÄTEN DURCHGEFÜHRT WERDEN**

- **Wichtige Information**
  - Core mini: 4,6
  - Debian Mini: 12

- **Neuheiten**
  - **Portverwaltung (Fenster „Netzwerk-Tools“ eines Geräts):**
    - Hinzufügen einer Portweiterleitung direkt über Jeedom: Quell-IP, Start- und Endport, TCP/UDP-Protokoll, Ziel-IP, Zielport und Kommentar. Wenn ein Feld leer gelassen wird, wird ein Standardwert verwendet: alle Quell-IPs, der Startport oder die IP-Adresse des Geräts.
    - Änderung aller Felder einer bestehenden Weiterleitung, mit Ausnahme der ID.
    - Die Meldung „Keine Portweiterleitung konfiguriert“ wird angezeigt, wenn das Gerät keine Portweiterleitung eingerichtet hat.
    - Die Weiterleitungen eines Geräts werden anhand seiner MAC-Adresse (unabhängig von Groß- und Kleinschreibung) oder seiner IP-Adresse ermittelt.
  - **Gerätetypen:**
    - Die Liste der Gerätetypen unter „Netzwerkverwaltung“ wird nun direkt von der Freebox abgerufen, die Übersetzung wird von der Freebox verwaltet
    - Aktualisierung des Widgets für vernetzte Geräte
  - **Geräte im Netzwerk:**
    - Die von der Freebox bereitgestellte Gerätekategorie wird in der jeweiligen Steuerung des Geräts gespeichert.
    - Die neue Reihenfolge der Bestellungen war erst nach einer Aktualisierung des Widgets sichtbar.
  - Umstellung auf die Freebox-API v16.
  - **WebSocket-Erweiterung:**
    - Eine neue geplante Aufgabe „Freebox_WebSocket“, die zusammen mit dem Daemon für den Netzwerk- und VM-Teil gestartet wird;
    - Geräte im Netzwerk (Router-Modus): verbunden / nicht verbunden, IPv4 und Typ werden sofort aktualisiert
    - **VM:** Status sofort aktualisiert, und das Ende der Festplattenvorgänge wird in den Protokollen vermerkt
    - Eine Meldung in den Protokollen, wenn ein neues Gerät oder eine neue VM durch eine Suche hinzugefügt werden soll
    - WebSocket ist nur auf einer kompatiblen Box aktiviert, die beim Update und beim Scan der Standardgeräte überprüft wurde.
    - Wenn das WebSocket verfügbar ist, erfolgt die regelmäßige Aktualisierung der Geräte „Vernetzte Geräte“ und „Gäste-WLAN“ zweimal pro Stunde (Statusänderungen werden bereits in Echtzeit übertragen). Bei jeder Verbindung über das WebSocket wird eine vollständige Aktualisierung durchgeführt.
  - **Authentifizierung:**
    - Der Assistent wird deutlich schneller geöffnet.
    - Beim Wechsel zum Schritt „Rechte“ wird der Daemon nicht mehr unnötigerweise neu gestartet.
    - Die Überprüfung der Berechtigungen konnte fehlschlagen
    - Das Jeedom-Logo ist im Dunkelmodus gut lesbar, und der Fortschrittsbalken wird nicht mehr kontinuierlich animiert.
    - Die Fenster „Authentifizierung“ und „Status“ wurden in das neue Core-Fenster (jeeDialog) verschoben.
  - **Gesundheit:**
    - Une batterie avec la dénomination „N/A“ a été affichée en vert.
    - Die Seite war bei vielen Geräten sehr langsam.

- **Korrekturen**
  - **Portverwaltung:**
    - Das Protokoll (TCP/UDP) jeder Weiterleitung wurde nicht korrekt angezeigt;
    - Die Schaltfläche „Aktualisieren“ funktionierte nach dem Neuladen der Tabelle nicht mehr
    - Die Weiterleitungen konnten beim Neuladen der Tabelle doppelt angezeigt werden
    - Es wird nun eine Fehlermeldung angezeigt, wenn die Freebox eine Änderung oder Löschung ablehnt. Zuvor zeigte das Plugin immer „Erfolg“ an.
    - Verstärkte Kontrollen der Aktionen über die Benutzeroberfläche: Überprüfung der Befehle, der Ports, der IP-Adressen, des Protokolls und der Adresse der Freebox (die nicht mehr leer sein darf).
  - **Wake-on-LAN:**
    - Die Rückmeldung zeigte „undefined“ anstelle der Antwort der Freebox an.
  - **Authentifizierung:**
    - Einige Fehler- oder Erfolgsmeldungen wurden nicht oder nicht korrekt angezeigt.
    - Der API-Schlüssel des Plugins wird nicht mehr bei jedem Update neu generiert.
    - Die alte, nicht mehr benötigte geplante Aufgabe „RefreshToken“ wird entfernt. Sie wird bei der Installation nicht mehr erstellt und bei der Aktualisierung entfernt.
    - Einige Texte der Benutzeroberfläche und Meldungen waren nicht übersetzt.
    - Die Suche nach Befehlen für ein Gerät blockiert die Seite während der Verarbeitung nicht mehr.
    - Die Update-Meldung der Freebox-API wurde nun übersetzt.
  - **Gesundheit:**
    - Die Befehle „Downloads starten/beenden“ und „Download-Modus“ funktionierten nicht.
  - **Dämon:**
    - Behebung des Fehlers „kill: No such process“ beim Beenden geplanter Aufgaben.
  - **Geräte im Netzwerk:**
    - Das Kontrollkästchen „Jeedom-Namen beibehalten“ (früher „Namensaktualisierung: Deaktivieren“) wird nun bei der Aktualisierung und über den WebSocket berücksichtigt. Ist es nicht aktiviert, werden die Befehlsnamen denen der Freebox angepasst. Aktivieren Sie es, um Ihre benutzerdefinierten Namen beizubehalten.
  - **Reinigung:**
    - Bereinigung des Codes der Schnittstelle für Jeedom 4.6 und höher.
    - Bereinigung des Codes für die Anfragen an die Freebox.

### 01/11/2026

- Verbesserungen bei Log und Demon

### 19/10/2026

- Anpassung der variablen „Netzwerkmodus“: Router oder Bridge

### 29/08/2026

- Verschiebung der Beta-Dokumentation
- Behebung eines PHP-Fehlers in Version 8.4
