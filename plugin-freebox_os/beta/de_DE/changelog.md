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
> **ACHTUNG: ES MUSS EINE NEUE SUCHE NACH STANDARDGERÄTEN UND DER KINDERSICHERUNG DURCHGEFÜHRT WERDEN**

- **Wichtige Information**
  - Core mini: 4,6
  - Debian Mini: 12

- **Neuheiten**
  - **Plugin-Update:** schneller. Änderungen an den Geräten werden etwa 2 Minuten nach Abschluss des Updates vom Cron-Job „FreeboxUpdate“ vorgenommen, der nach Abschluss des Vorgangs gelöscht wird.
  - **Spezielle Widgets (Dashboard und Mobilgeräte):**
    - Neues Widget für die Bereiche Netzwerkverwaltung, Netzwerkfreigaben, System, Freebox-Übertragungsraten, WLAN, Telefon, Downloads, LCD-Anzeige, Festplatten, Kindersicherung, VM und Air Media
    - Spezielles Widget standardmäßig aktiviert. Um zum Standard-Widget von Jeedom zurückzukehren: Deaktivieren Sie „Widget-Vorlage“ in den erweiterten Einstellungen des Geräts.
    - Aktionen nur für Administratoren, Widget im schreibgeschützten Modus für alle anderen
    - Ein ausgeblendeter Befehl wird im Widget nicht angezeigt
    - Dashboard: Ein Klick auf den Wert eines protokollierten Befehls öffnet das Fenster „Verlauf“ in Jeedom
  - **Netzwerkverwaltung:**
    - <span style="color:red"><b>Info-Befehle entfernt</b>: Die Auswahlmöglichkeiten (Gerät, Typ, Methode, IP, Name, Kommentar, Profil) werden nicht mehr in Info-Befehlen gespeichert. Szenarien, die diese Befehle auslasen, müssen angepasst werden.</span>
    - <span style="color:red"><b>Gruppierte Aktionen</b>: „Whitelist hinzufügen/bearbeiten“, „Blacklist hinzufügen/bearbeiten“ und „Blacklist/Whitelist löschen“ werden durch „MAC-Filterung: Liste hinzufügen/löschen/wechseln“ ersetzt, mit dem neuen Befehl „MAC-Filterung auswählen“. Die Szenarien, in denen diese verwendet wurden, müssen angepasst werden.</span>
    - <span style="color:red"><b>Feste IP-Adresse</b>: „Feste IP-Adresse hinzufügen“, „Geräte-IP bearbeiten“ und „Feste IP-Adresse löschen“ werden durch „Feste IP-Adresse: Hinzufügen / Löschen / Bearbeiten“ ersetzt. Die alten Werte werden in den Szenarien weiterhin akzeptiert. Um die feste IP-Adresse zu löschen, senden Sie „none“ in „IP-Auswahl“.</span>
    - <span style="color:red"><b>Gerätetyp</b>: „Gerätetyp bearbeiten“ wird zu „Gerätenamen/-typ bearbeiten“ und „Gerätetyp/IP bearbeiten“ wird entfernt: Der Typ wird bei jeder Aktion ausgewählt. Die alten Werte werden in den Szenarien weiterhin akzeptiert.</span>
    - <span style="color:red"><b>Kindersicherung</b>: Ein Gerät kann nur einem Profil zugeordnet sein. Wird es einem Profil hinzugefügt, wird es automatisch aus seinem aktuellen Profil entfernt (ohne Bestätigung über ein Szenario).</span>
    - <span style="color:red"><b>Szenarien</b>: Die Auswahlmöglichkeiten werden nach „Gerät bearbeiten“ gelöscht. Bei jeder Ausführung müssen alle relevanten Auswahlmöglichkeiten vor „Gerät bearbeiten“ zurückgegeben werden.</span>
    - Gruppierte Funktionen „Elternprofil“, „MAC-Filterung“ und „Feste IP-Adresse“: Hinzufügen / Löschen / Ändern
    - Der Gerätetyp kann gleichzeitig mit einer anderen Aktion geändert werden
    - Die Listen sind alphabetisch sortiert und werden bei jeder Aktualisierung auf den neuesten Stand gebracht
    - Fenster „Netzwerk-Tools“: Von der Netzwerkverwaltung vorgenommene Änderungen (gleiche Regeln und Bestätigungen wie beim Widget) sowie Auswahl des Profils für die Kindersicherung
  - **Netzwerkfreigaben:**
    - Neue Befehle: TFTP-Server, Finder-Symbol, Mac-Benutzer
  - **Portverwaltung (Fenster „Netzwerk-Tools“ eines Geräts):**
    - Neues Layout
    - Hinzufügen einer Portweiterleitung direkt über Jeedom: Quell-IP, Start- und Endport, TCP/UDP-Protokoll, Ziel-IP, Zielport und Kommentar. Wenn ein Feld leer gelassen wird, wird ein Standardwert verwendet: alle Quell-IPs, der Startport oder die IP-Adresse des Geräts.
    - Änderung aller Felder einer bestehenden Weiterleitung, mit Ausnahme der ID.
    - Die Meldung „Keine Portweiterleitung konfiguriert“ wird angezeigt, wenn das Gerät keine Portweiterleitung eingerichtet hat.
    - Die Weiterleitungen eines Geräts werden anhand seiner MAC-Adresse (unabhängig von Groß- und Kleinschreibung) oder seiner IP-Adresse ermittelt.
    - Feste IP-Adresse (statische Zuweisung): Hinzufügen, Ändern der IP-Adresse und des Kommentars, Löschen
    - Anmerkung zu den Whitelists und Blacklists, gespeichert im Befehl
    - Nur-Lese-Zugriff für Nicht-Administratoren (ausgegraut)
  - **Gerätetypen:**
    - Die Liste der Gerätetypen unter „Netzwerkverwaltung“ wird nun direkt von der Freebox abgerufen; die Übersetzung erfolgt durch die Freebox.
    - Aktualisierung des Widgets für vernetzte Geräte
  - **Geräte im Netzwerk:**
    - Die von der Freebox bereitgestellte Gerätekategorie wird bei der Bestellung jedes Geräts erfasst
    - Sortierte Ergebnisse bereits bei der Gerätesuche (Kategorie, zuerst die verbundenen Geräte, dann nach Name)
  - Umstellung auf die Freebox-API v16.
  - **WebSocket-Erweiterung:**
    - Eine neue geplante Aufgabe „Freebox_WebSocket“, die zusammen mit dem Daemon für den Netzwerkteil und die VM gestartet wird
    - Geräte im Netzwerk (Router-Modus): verbunden / nicht verbunden, IPv4 und Typ werden sofort aktualisiert
    - **VM:** Status sofort aktualisiert, und das Ende der Festplattenvorgänge wird in den Protokollen vermerkt
    - Eine Meldung in den Protokollen, wenn ein neues Gerät oder eine neue VM durch eine Suche hinzugefügt werden soll
    - WebSocket ist nur auf einer kompatiblen Box aktiviert, die beim Update und beim Scan der Standardgeräte überprüft wurde.
    - Wenn das WebSocket verfügbar ist, erfolgt die regelmäßige Aktualisierung der Geräte „Vernetzte Geräte“ und „Gäste-WLAN“ zweimal pro Stunde (Statusänderungen werden bereits in Echtzeit übertragen). Bei jeder Verbindung über das WebSocket wird eine vollständige Aktualisierung durchgeführt.
    - Der WebSocket-Status wird in den Bereichen „Verbundene Geräte“, „Gast-WLAN“ und „VM“ angezeigt
    - Aktualisierung von IPv6, MAC-Adresse, WLAN-Band, Kategorie und Name, anschließend erneute Sortierung der Bestellungen
  - **Authentifizierung:**
    - Der Assistent wird deutlich schneller geöffnet.
    - Beim Wechsel zum Schritt „Rechte“ wird der Daemon nicht mehr unnötigerweise neu gestartet.
    - Das Jeedom-Logo ist im Dunkelmodus gut lesbar, und der Fortschrittsbalken wird nicht mehr kontinuierlich animiert.
    - Die Fenster „Authentifizierung“ und „Status“ wurden in das neue Core-Fenster (jeeDialog) verschoben.
  - **Kindersicherung:**
    - Das Profilbild, das bei der Erstellung und bei jeder Aktualisierung von der Freebox abgerufen wird
    - Neuer Hintergrund für das Profilbild
    - Das Profil jedes Geräts wird in seiner Netzwerksteuerung gespeichert und im Fenster „Netzwerk-Tools“ angezeigt.

  - **VM:**
    - Neuer Befehl „Sauberes Herunterfahren (ACPI)“: Simuliert das Drücken des Netzschalters, woraufhin sich das System der VM selbst herunterfährt (Dienste, Datenbanken und Festplatten werden ordnungsgemäß geschlossen). Dies kann beispielsweise in einem Szenario verwendet werden, bei dem die VMs vor dem Neustart der Freebox heruntergefahren werden.
    - Der Befehl „Stop“ wird zu „Zwangsstopp“: sofortige Abschaltung, nur für eine blockierte VM verwenden
    - Widget: Schaltflächen „Starten“ und „Beenden“ (ordentliches Herunterfahren) in der ersten Zeile, „Neustart“ und „Erzwungenes Herunterfahren“ in der zweiten. Diese beiden Aktionen werden sofort ausgeführt, ohne dass das System der VM ordentlich heruntergefahren wird: Eine Bestätigungsmeldung weist darauf hin. „Erzwungenes Herunterfahren“ bleibt verfügbar, wenn die VM während des Herunterfahrens hängen bleibt.
    - Neuer Befehl „IP-Adresse“: Wird anhand der MAC-Adresse der VM unter den Geräten der Netzwerk- und Gastnetzwerk-Ausrüstung gefunden und im Widget angezeigt
    - Neue Anzeigen für die Ressourcen der Box für VMs: belegter/gesamter Arbeitsspeicher, belegte/gesamte vCPUs, von einer VM belegter USB-Anschluss. Das Widget zeigt diese Werte mit einem Füllbalken im Abschnitt „Ressourcen der Box (alle VMs)“ an.
    - Standardmäßig ausgeblendete neue Befehle: „cloud-init“ (aktiviert oder deaktiviert), „Festplattenpfad“ und „CD-ROM-Pfad“
    - Die Schaltflächen des entsprechenden Widgets sind den Administratoren vorbehalten. Neue Option für das Gerät „VM-Steuerung“: „Nicht-Administratoren zulassen“
    - Korrektur: Der Befehl „OS“ wurde nie aktualisiert
  - **LCD-Anzeige:**
    - Planung der LED-Leiste (Boxen mit LED-Leiste): Aktivierung, nächster Wechsel und Schaltfläche „LED-Planung“ im Widget zum Bearbeiten des Wochenplans
    - Bildschirmschoner (immer eingeschaltet, aktiviert, nachts aktiviert) auf den Boxen, die diese Funktion anbieten
  - **Air Média:**
    - Neue Option **„AirMedia-Gerät erstellen“** in den Einstellungen des Assistenten (die Funktionsweise von AirMedia kann je nach Player variieren): Bei einer Neuinstallation nicht aktiviert, bei einem Update aktiviert, wenn das AirMedia-Gerät bereits vorhanden ist. Ist die Option nicht aktiviert, wird bei der Gerätesuche kein AirMedia-Gerät mehr erstellt.
    - <span style="color:red"><b>Info-Befehle entfernt</b>: Die Auswahlmöglichkeiten (Player, Medium, URL, Passwort) werden nicht mehr in Info-Befehlen gespeichert. Szenarien, die diese Befehle auslasen, müssen angepasst werden.</span>
    - Widget: Auswahl des Players und des Mediums (vom ausgewählten Player unterstützte Formate), URL des Videos oder Pfad zum Foto, Passwort (nur bei geschützten Playern), Schaltflächen „Wiedergabe“ und „Stopp“. Die Auswahl wird beim Klicken auf „Wiedergabe“ oder „Stopp“ an die Box gesendet.
    - „Medienauswahl“ bietet nur die Dateiformate an, die von der Freebox für die Übertragung (Foto, Video) akzeptiert und vom ausgewählten Player unterstützt werden
    - Player, der weder Fotos noch Videos abspielt (Lautsprecher: Audio wird von der Freebox abgelehnt): „Keine Medien unterstützt“ im Widget
    - Widget (Dashboard): Schaltfläche „Datei auswählen“ neben der URL, um ein Foto oder Video von der Festplatte der Freebox auszuwählen oder eine Datei vom Computer oder Smartphone zu senden. Ein Video von der Festplatte wird von Jeedom an den Player weitergeleitet
    - Gesendete Datei: wird im Ordner „Jeedom AirMedia“ auf der Festplatte der Freebox abgelegt und anschließend durch Klicken auf „Beenden“, beim Senden einer weiteren Datei oder nach 3 Stunden gelöscht. Neue Option des Geräts „Maximale Größe einer gesendeten Datei“ (standardmäßig 200 MB)
    - Foto: Der Dateipfad auf der Freebox (z. B. /Festplatte/Fotos/photo.jpg) kann im Klartext eingegeben werden
    - AirMedia-Server der Freebox: neue Befehle zum Aktivieren, Deaktivieren und Ändern des Passworts (leer = kein Passwort), auch im Widget

- **Korrekturen**
  - **Sicherheit:**
    - Die Suche nach Geräten und das Vornehmen von Änderungen sind den Administratoren vorbehalten
  - **System:**
    - Die Sprache der Freebox wurde als Code („ita“) anstelle ihres Namens angezeigt
    - Die Erweiterungskarten (einschließlich der 4G-Karte) wurden nicht erstellt: Die Suche erstellte stattdessen den letzten Lüfter neu.
    - Eine Box ohne Temperatursensor steuerte weder Lüfter noch Erweiterungskarten an
  - **Air Média:**
    - Das Senden an einen Player, dessen Name ein Leerzeichen enthält (z. B. „Freebox Player“), ist nicht möglich.
    - Das eingegebene Passwort wurde unverschlüsselt in einem Info-Befehl gespeichert
  - **WLAN:**
    - Durch das Beenden von WPS wurde nur die erste Sitzung geschlossen: Alle offenen WPS-Sitzungen sind nun geschlossen
  - **LCD-Anzeige:**
    - Die Ausrichtung von 180 Grad wurde als „280 Grad“ angezeigt
  - **Kindersicherung:**
    - Bei mehreren Urlaubsgebieten wurde nur das letzte angezeigt, und zwar mit einer falschen Bezeichnung
    - Das Speichern eines Profils für ein Gerät löste mehrere Aktualisierungen nacheinander aus
  - **Netzwerkverwaltung:**
    - Die erste Auswahl in einer Liste konnte nicht ausgewählt werden: Es wurde eine andere Methode gesendet (z. B. „Whitelist“ anstelle der Kindersicherung).
    - Die Suche nach dem Gäste-WLAN ersetzte die Geräteliste durch die Liste der eigenen Geräte
    - Die Werte „false“ der DHCP-Optionen wurden leer statt als 0 angezeigt
  - **Downloads:**
    - Die Statistiken wurden nicht mehr aktualisiert
    - Download-Modus: Nur der ausgewählte Modus wird an die Box gesendet (normal, langsam, Stopp oder Zeitplan)
  - **VM:**
    - Der Befehl „Aktualisieren“ hat das Gerät nicht aktualisiert
  - **Portverwaltung:**
    - Das Protokoll (TCP/UDP) jeder Weiterleitung wurde nicht korrekt angezeigt
    - Die Weiterleitungen konnten beim Neuladen der Tabelle doppelt angezeigt werden
    - Es wird nun eine Fehlermeldung angezeigt, wenn die Freebox eine Änderung oder Löschung ablehnt. Zuvor zeigte das Plugin immer „Erfolg“ an.
    - Verstärkte Kontrollen der Aktionen über die Benutzeroberfläche: Überprüfung der Befehle, der Ports, der IP-Adressen, des Protokolls und der Adresse der Freebox (die nicht mehr leer sein darf).
  - **Wake-on-LAN:**
    - Die Rückmeldung zeigte „undefined“ anstelle der Antwort der Freebox an.
  - **Authentifizierung:**
    - Die Überprüfung der Berechtigungen konnte fehlschlagen
    - Einige Fehler- oder Erfolgsmeldungen wurden nicht oder nicht korrekt angezeigt.
    - Die alte, nicht mehr benötigte geplante Aufgabe „RefreshToken“ wird entfernt. Sie wird bei der Installation nicht mehr erstellt und bei der Aktualisierung entfernt.
  - **Gesundheit:**
    - Une batterie avec la dénomination „N/A“ a été affichée en vert
    - Die Seite war langsam, da viele Geräte angezeigt wurden
    - Die Befehle „Downloads starten/beenden“ und „Download-Modus“ funktionierten nicht.
  - **Dämon:**
    - Die Fehlermeldung „kill: No such process“ tritt beim Beenden geplanter Aufgaben nicht mehr auf.
  - **Geräte im Netzwerk:**
    - Das Kontrollkästchen „Jeedom-Namen beibehalten“ (früher „Namensaktualisierung: Deaktivieren“) wird nun bei der Aktualisierung und über den WebSocket berücksichtigt. Ist es nicht aktiviert, werden die Befehlsnamen denen der Freebox angepasst. Aktivieren Sie es, um Ihre benutzerdefinierten Namen beizubehalten.
  - **Reinigung:**
    - Bereinigung des Codes der Schnittstelle für Jeedom 4.6 und höher.
    - Bereinigung des Codes für die Anfragen an die Freebox.

### 01/11/2026

- Verbesserungen bei Log und Daemon

### 19/10/2026

- Anpassung der variablen „Netzwerkmodus“: Router oder Bridge

### 29/08/2026

- Verschiebung der Beta-Dokumentation
- Behebung eines PHP-Fehlers in Version 8.4
