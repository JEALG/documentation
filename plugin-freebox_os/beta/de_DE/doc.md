# Freebox_OS-Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Dokumentation BETA

## Beschreibung

Mit diesem Plugin können Sie Informationen von Ihrem FreeboxOS (Freebox Révolution-, 4K-, DELTA-, POP- oder Ultra-Server) abrufen und über Widgets oder Szenarien, die die erstellten Befehle enthalten, mit diesem interagieren.

>
> **Damit das Plugin funktioniert, muss die Freebox Serveur in der Version {{ site.data.freebox_os.firmware_min }} installiert sein.**

Die in Jeedom verfügbaren Informationen und Befehle Ihres Freebox Servers sind (die Befehle jedes Geräts sind im Teil **Standardausstattung** beschrieben):

- **System**: Informationen der Box (Modell, Firmware, IP, eingeschaltet seit...), Temperaturen und Lüfter, Sprache, Neustart, Standby-Modus und 4G _(wenn die Box sie unterstützt)_
- **Freebox Datenraten**: Upload- und Download-Raten, empfangene und gesendete Daten, Status und Typ der Verbindung, IPv4 / IPv6, Glasfaser- und xDSL-4G-Informationen
- **Wifi**: WLAN einschalten, ausschalten oder neu starten, MAC-Filter (weiße und schwarze Liste), WPS-Sitzungen, Eco-WiFi und Steering _(wenn die Box sie unterstützt)_
- **LCD-Display**: Helligkeit, Ausrichtung, Ausblenden des WLAN-Schlüssels, LED und LED-Streifen _(wenn die Box sie unterstützt)_
- **Telefon** (letzte 24 Stunden): verpasste, empfangene und getätigte Anrufe (Anzahl und Liste), Sprachnachrichten, Anrufliste leeren oder alles als gelesen markieren
- **Festplatte**: Belegung der Partitionen, Temperatur, RAID-Status
- **Downloads**: Anzahl der Aufgaben pro Status, Geschwindigkeiten, Download-Modus, Start / Stopp
- **Netzwerkfreigaben**: Windows- und Mac-Dateifreigabe, FTP, Drucker, TFTP-Server
- **Vernetzte Geräte** und **Vernetzte Geräte Gast-WLAN**: Anwesenheit jedes Geräts, Wake on LAN
- **Netzwerkverwaltung**: feste IP, MAC-Filter, Profil der Kindersicherung, Name und Typ der Geräte, DHCP-Optionen
- **Player**: Status, Sender, Lautstärke, Anwendungen, Tasten der Fernbedienung
- **Freeplug**, **VM** und **Air Média**: Status und Befehle jedes Geräts
- **Kindersicherung**: Status jedes Profils, zulassen, sperren oder vorübergehend sperren
- **Hausautomation** _(nur Freebox Delta)_: Alarm, Melder, Kameras, Rollläden, Steckdosen... siehe die Seite [Hausautomation]({{site.baseurl}}/plugin-freebox_os/de_DE/domotique)

## Installation und Kopplung

Sobald das Plugin installiert und aktiviert ist, muss die Kopplung durchgeführt werden, die Jeedom mit der Freebox verbindet: auf der Hauptseite des Plugins auf **Pairing** klicken und dann dem Assistenten folgen (Einstellungen, Autorisierung auf der Freebox, Zugriffsrechte, Gerätesuche).

<span style="color:red"><b>Der Daemon kann erst starten (Status OK), wenn die Kopplung durchgeführt wurde.</b></span>

Alle Schritte, die in Freebox OS zu vergebenden Zugriffsrechte und die Fehlerbehebung sind auf der eigenen Seite beschrieben: [Kopplung]({{site.baseurl}}/plugin-freebox_os/de_DE/appairage).

## Standardausstattung

Klicken Sie auf die Schaltfläche **_Standardgeräte scannen_**. Das Plugin erstellt daraufhin die verschiedenen Standardgeräte der Freebox.

> Für jedes Gerät steht ein eigenes Widget zur Verfügung (Kästchen **"Widget-Vorlage"** in den erweiterten Einstellungen des Geräts). So ändern Sie die Farben oder das Layout der Widgets, der Geräte-Kacheln und der Fenster des Plugins: [CSS-Dokumentation]({{site.baseurl}}/plugin-freebox_os/de_DE/css)

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-bullseye" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan – Standardausstattung</span></span></p>

Die folgenden Geräte werden erstellt. Für jedes Gerät zeigt die Tabelle seine Befehle:

- **Sichtbar**: Anzeige des Befehls im Widget bei der Erstellung (kann danach im Reiter Befehle des Geräts geändert werden)
- **Erstellung**: Bedingung für die Erstellung des Befehls. Befehle, die von der Box abhängen, werden nur erstellt, wenn die Box die Funktion unterstützt
- _kursive_ Texte werden durch die Informationen der Freebox ersetzt (Name, Seriennummer...)

### LCD-Display

Wird immer erstellt.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | --- | --- | --- |
| Status der LCD-Bildschirmhelligkeit<br>Helligkeit des LCD-Bildschirms | Info (numerisch)<br>Aktion (Schieberegler) | Nein<br>Ja | Immer |
| Wifi-Schlüssel verstecken<br>Wifi-Schlüssel verstecken Ein / Aus | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| Staat Orientierung<br>Orientierung | Info (Text)<br>Aktion (Liste) | Nein<br>Ja | Wenn die Box die Textausrichtung unterstützt |
| Orientierung erzwingen<br>Orientierung erzwingen Ein / Ausrichtung erzwingen Aus | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Wenn die Box die Textausrichtung unterstützt |
| LED-Streifen Aus<br>Ausschalten LED Ein / Einschalten LED Aus | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Wenn die Box die LED ausschalten kann |
| Status: Bildschirmsparmodus<br>Bildschirmschoner | Info (Text)<br>Aktion (Liste) | Nein<br>Ja | Wenn die Box einen Bildschirmschoner hat |
| Animation des Lichtbandes<br>Auswahl Animation des Lichtbandes | Info (Text)<br>Aktion (Liste) | Nein<br>Ja | Wenn die Box einen LED-Streifen hat |
| Status der LED-Leiste<br>Helligkeit des LED-Streifens | Info (numerisch)<br>Aktion (Schieberegler) | Nein<br>Ja | Wenn die Box einen LED-Streifen hat |
| Status der LED-Leiste<br>LED-Streifen Ein / Aus | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Wenn die Box einen LED-Streifen hat |
| LED-Zeitplan aktiviert<br>LED-Zeitplan "Ein" / "Aus" | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Wenn die Box einen LED-Streifen hat |
| Nächste Änderung des LED-Zeitplans | Info (Text) | Ja | Wenn die Box einen LED-Streifen hat |

### Air Média

Box im Router-Modus, und nur wenn die Option **Air-Media-Gerät erstellen** in den Einstellungen aktiviert ist.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | --- | --- | --- |
| Auswahl des AirMedia-Players | Aktion (Liste) | Ja | Immer |
| Wahl des Mediums | Aktion (Liste) | Ja | Immer |
| URL senden | Aktion (Nachricht) | Ja | Immer |
| Passwort senden | Aktion (Nachricht) | Ja | Immer |
| Start | Aktion (Taste) | Ja | Immer |
| STOP | Aktion (Taste) | Ja | Immer |
| AirMedia-Server<br>Aktivieren / Deactivate AirMedia-Server | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| Passwort für den AirMedia-Server | Aktion (Nachricht) | Ja | Immer |

### Vernetzte Geräte und Vernetzte Geräte Gast-WLAN

Box im Router-Modus. Ein Befehl pro Gerät: siehe den Abschnitt **Das Widget für vernetzte Geräte** weiter unten.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | --- | --- | --- |
| Nach neuen Geräten suchen | Aktion (Taste) | Ja | Immer |
| _Name des Geräts_ | Info (binär) | Je nach Option | Einer pro Gerät (Anwesenheit im Netzwerk) |

### Festplatte

Nur wenn eine Festplatte vorhanden und aktiv ist.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | --- | --- | --- |
| Disque [_Seriennummer_] Temperature | Info (numerisch) | Ja | Wenn die Box die Temperatur der Festplatte liefert |
| Disque [_Seriennummer_] Tourne | Info (binär) | Ja | Wenn die Festplatte eine Seriennummer hat |
| _Name der Partition_ - _Typ_ - _Dateisystem_ | Info (numerisch) | Ja | Einer pro Partition (Belegung) |
| Raid _Name_ state | Info (Text) | Ja | Einer pro RAID |
| Raid _Name_ sync_action | Info (Text) | Ja | Einer pro RAID |
| Raid _Name_ degraded | Info (binär) | Ja | Einer pro RAID |
| Etat Role Disque _Seriennummer_ | Info (Text) | Ja | Einer pro RAID-Festplatte |

### Freebox Datenraten

Wird immer erstellt.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | --- | --- | --- |
| Downstream | Info (numerisch) | Ja | Immer |
| Betragsfluss | Info (numerisch) | Ja | Immer |
| Downstream (max.) | Info (numerisch) | Ja | Immer |
| Upstream (max.) | Info (numerisch) | Ja | Immer |
| Empfangen | Info (numerisch) | Ja | Immer |
| Ausgestellt | Info (numerisch) | Ja | Immer |
| Art der Verbindung | Info (Text) | Ja | Immer |
| Status der Verbindung | Info (Text) | Ja | Immer |
| IPv4 | Info (Text) | Ja | Immer |
| IPv6 | Info (Text) | Ja | Immer |
| Ping-Antwort | Info (binär) | Ja | Immer |
| Proxy Wake on Lan | Info (binär) | Ja | Immer |
| Verbindungstyp Glasfaser | Info (Text) | Ja | Glasfaseranschluss, wenn die Box den Verbindungstyp liefert |
| Fibre-Modul vorhanden | Info (binär) | Ja | Glasfaseranschluss |
| Glasfasersignal vorhanden | Info (binär) | Ja | Glasfaseranschluss |
| Status Stromversorgung | Info (binär) | Ja | Glasfaseranschluss |
| Übertragene Leistung | Info (numerisch) | Ja | Glasfaseranschluss |
| Empfangene Leistung | Info (numerisch) | Ja | Glasfaseranschluss |
| XDSL-Durchsatz Downlink | Info (numerisch) | Ja | Wenn die Box 4G hat |
| XDSL-Geschwindigkeit Betrag | Info (numerisch) | Ja | Wenn die Box 4G hat |
| XDSL-Downlink-Geschwindigkeit (max.) | Info (numerisch) | Nein | Wenn die Box 4G hat |
| XDSL-Geschwindigkeit Betrag (max.) | Info (numerisch) | Nein | Wenn die Box 4G hat |
| Status der xDSL-4G-Verbindung | Info (Text) | Ja | Wenn die Box 4G hat |

### Freeplug

Ein Gerät pro Freeplug.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | --- | --- | --- |
| Neu starten | Aktion (Taste) | Ja | Immer |
| Rolle | Info (Text) | Ja | Immer |
| Modell | Info (Text) | Ja | Immer |
| Ethernet-Status | Info (Text) | Ja | Immer |
| Freeplug verbunden | Info (Text) | Ja | Immer |
| Empfangsrate | Info (numerisch) | Ja | Immer |
| Sendeleistung | Info (numerisch) | Ja | Immer |
| Ethernet-Geschwindigkeit | Info (numerisch) | Ja | Immer |
| Ethernet im Vollduplex-Modus | Info (binär) | Nein | Immer |
| An die Freebox angeschlossen | Info (binär) | Ja | Immer |
| Inaktiv seit | Info (numerisch) | Ja | Immer |
| Powerline-Netzwerk | Info (Text) | Nein | Immer |

### Netzwerkverwaltung

Box im Router-Modus. Siehe den Abschnitt **Netzwerkverwaltung** weiter unten.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | --- | --- | --- |
| Auswahl Gerätetyp | Aktion (Liste) | Nein | Immer |
| Auswahl Änderung Gerät | Aktion (Liste) | Nein | Immer |
| IP-Auswahl | Aktion (Nachricht) | Nein | Immer |
| Name Gerät | Aktion (Nachricht) | Nein | Immer |
| Kommentar | Aktion (Nachricht) | Nein | Immer |
| Gerät bearbeiten | Aktion (Taste) | Nein | Immer |
| Statische Mietverträge | Info (Text) | Nein | Immer |
| Start IP-Adresse | Info (Text) | Nein | Immer |
| Ende IP-Adresse | Info (Text) | Nein | Immer |
| IP-Gateway | Info (Text) | Nein | Immer |
| Auswahl der Kindersicherung | Aktion (Liste) | Nein | Immer |
| Auswahl der MAC-Filterung | Aktion (Liste) | Nein | Immer |
| DHCP-Status: Feste IP-Zuweisung pro Gerät<br>DHCP – Zuweisung einer festen IP-Adresse pro Gerät On / Off | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| Status: Antwort per Broadcast erzwingen<br>DHCP: Broadcast-Antwort erzwingen On / Off | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| Status: Anfragen außerhalb des Bereichs ignorieren<br>DHCP: Anfragen außerhalb des Bereichs ignorieren On / Off | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| Auswahl angeschlossenes Gerät | Aktion (Liste) | Nein | Immer |

### Netzwerkfreigaben

Wird immer erstellt.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | --- | --- | --- |
| Druckerfreigabe<br>Aktivieren / Deactivate Druckerfreigabe | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| Windows File Sharing<br>Aktivieren / Deactivate Windows File Sharing | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| Mac-Dateifreigabe<br>Aktivieren / Deactivate Mac-Dateifreigabe | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| FTP-Freigabe<br>Aktivieren / Deactivate FTP-Freigabe | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| SMB2 - SMB3 aktivieren<br>Aktivieren / Deactivate SMB2 - SMB3 aktivieren | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| Passwort<br>Aktivieren / Deactivate Passwort | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| Gastzugang zulassen<br>Aktivieren / Deactivate Gastzugang zulassen | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| TFTP-Server<br>Aktivieren / Deactivate TFTP-Server | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| Workgroup | Info (Text) | Nein | Immer |
| Name des Benutzers | Info (Text) | Nein | Immer |
| Symbol-Finder<br>Auswahl über den Icon-Finder | Info (Text)<br>Aktion (Liste) | Nein<br>Ja | Immer |
| Mac-Nutzer | Info (Text) | Nein | Immer |

### Player

Ein Gerät pro Player.

> **Der Player muss bei der Suche eingeschaltet und nicht im Tiefschlaf (Révolution) sein**, sonst werden nur die Befehle **Immer** erstellt.
>
> Die Player mini4K/POP sind verfügbar, liefern aber ihren Status nicht.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | --- | --- | --- |
| Mac | Info (Text) | Nein | Immer |
| Typ | Info (Text) | Nein | Immer |
| Modell | Info (Text) | Nein | Immer |
| Version | Info (Text) | Nein | Wenn die API-Version des Players bekannt ist |
| Zustand | Info (Text) | Ja | Wenn der Player bei der Suche seinen Status liefert |
| Name des Kanals | Info (Text) | Ja | Wenn der Player bei der Suche seinen Status liefert |
| Kanalnummer<br>Auswahl des Kanals | Info (numerisch)<br>Aktion (Schieberegler) | Nein<br>Ja | Wenn der Player bei der Suche seinen Status liefert |
| Name Anwendung<br>Anwendung starten | Info (Text)<br>Aktion (Liste) | Nein<br>Ja | Wenn der Player bei der Suche seinen Status liefert |
| Status des Players<br>Playersteuerung | Info (Text)<br>Aktion (Liste) | Ja<br>Ja | Wenn der Player bei der Suche seinen Status liefert |
| Untertitel | Info (binär) | Nein | Wenn der Player bei der Suche seinen Status liefert |
| Lautstärke<br>Auswahl der Lautstärke | Info (numerisch)<br>Aktion (Schieberegler) | Nein<br>Ja | Wenn der Player bei der Suche seinen Status liefert |
| Stummschaltung<br>Stummschaltung Ein / Aus | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Wenn der Player bei der Suche seinen Status liefert |
| Wiederaufnahme | Aktion (Taste) | Ja | Wenn der Player bei der Suche seinen Status liefert |
| Taste auf der Fernbedienung | Aktion (Liste) | Ja | Wenn der Player bei der Suche seinen Status liefert |
| IPV4-Adresse des Players | Info (Text) | Nein | Nur mit der Box im Router-Modus |
| Verfügbar im Netzwerk | Info (binär) | Ja | Immer |
| Verfügbar seit dem | Info (Text) | Ja | Immer |
| API Verfügbar | Info (binär) | Ja | Immer |

### Systeme

Wird immer erstellt.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | --- | --- | --- |
| Name Freebox | Info (Text) | Ja | Immer |
| Freebox-Modus | Info (Text) | Ja | Immer |
| Ip | Info (Text) | Ja | Immer |
| Freebox firmware version | Info (Text) | Ja | Immer |
| Mac | Info (Text) | Nein | Immer |
| Freebox-Modell | Info (Text) | Ja | Immer |
| Eingeschaltet seit | Info (Text) | Ja | Immer |
| Board name | Info (Text) | Nein | Immer |
| Seriennummer | Info (Text) | Nein | Immer |
| Status des Laufwerks | Info (Text) | Ja | Immer |
| Info Update Freebox Server | Info (Text) | Nein | Immer |
| Art der Freebox | Info (Text) | Ja | Immer |
| Wifi-Typ | Info (Text) | Nein | Immer |
| sprache der Box<br>Sprachauswahl | Info (Text)<br>Aktion (Liste) | Ja<br>Ja | Immer |
| Standby-Modus verfügbar | Info (binär) | Nein | Wenn die Box den Standby-Modus unterstützt |
| Status Standby-Modus<br>Standby-Modus Zeitplan Ein / Aus | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Wenn die Box den Standby-Modus unterstützt |
| Status Standby-Typ<br>Auswahl Standby-Typ | Info (Text)<br>Aktion (Liste) | Ja<br>Ja | Wenn die Box den Standby-Modus unterstützt |
| Wifi-Standby-Modus | Info (binär) | Nein | Wenn die Box Eco-WiFi unterstützt |
| USB3-Unterstützung | Info (Text) | Ja | Wenn die Box den USB3-Status liefert |
| Wiederaufnahme | Aktion (Taste) | Ja | Immer |
| _Name_ | Info (numerisch) | Ja | Einer pro Temperatursensor |
| _Name_ | Info (numerisch) | Ja | Einer pro Lüfter |
| _Name_ | Info (numerisch) | Ja | Einer pro Sensor |
| Slot _Nr._ - _Typ_ | Info (binär) | Nein | Einer pro Steckplatz für Erweiterungskarten |
| Staat 4G<br>4G Ein / Aus | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Wenn eine 4G-Karte vorhanden ist |
| Status des 4G-Netzwerks | Info (Text) | Ja | Wenn eine 4G-Karte vorhanden ist |
| Status des 4G-Funks | Info (binär) | Ja | Wenn eine 4G-Karte vorhanden ist |

### Downloads

Box im Router-Modus, und nur wenn eine Festplatte vorhanden und aktiv ist.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | --- | --- | --- |
| Anzahl der Aufgabe(n) | Info (numerisch) | Ja | Immer |
| Anzahl der aktiven Aufgabe(n) | Info (numerisch) | Ja | Immer |
| Anzahl der Aufgaben in der Extraktion | Info (numerisch) | Ja | Immer |
| Anzahl der Aufgaben in der Reparatur | Info (numerisch) | Ja | Immer |
| Anzahl der Aufgaben in der Überprüfung | Info (numerisch) | Ja | Immer |
| Anzahl der anstehenden Aufgaben | Info (numerisch) | Ja | Immer |
| Anzahl der fehlerhaften Aufgabe(n) | Info (numerisch) | Ja | Immer |
| Anzahl der gestoppten Aufgabe(n) | Info (numerisch) | Ja | Immer |
| Anzahl der abgeschlossenen Aufgabe(n) | Info (numerisch) | Ja | Immer |
| Anzahl der RSS-Feeds | Info (numerisch) | Ja | Immer |
| Anzahl der ungelesenen RSS-Feeds | Info (numerisch) | Ja | Immer |
| Verbindungsstatus | Info (binär) | Ja | Immer |
| Status Planung | Info (binär) | Ja | Immer |
| Herunterladen in Arbeit | Info (numerisch) | Ja | Immer |
| Empfangsgeschwindigkeit | Info (numerisch) | Ja | Immer |
| Sendegeschwindigkeit | Info (numerisch) | Ja | Immer |
| Download-Modus<br>Auswahl Download-Modus | Info (Text)<br>Aktion (Liste) | Ja<br>Ja | Immer |
| Start Herunterladen | Aktion (Taste) | Ja | Immer |
| Stop Herunterladen | Aktion (Taste) | Ja | Immer |

### Telefon

Wird immer erstellt. Die Anrufe sind die der letzten 24 Stunden.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | --- | --- | --- |
| Verpasste Nb | Info (numerisch) | Ja | Immer |
| Verpasste Liste | Info (Text) | Ja | Immer |
| Anzahl Empfangene | Info (numerisch) | Ja | Immer |
| Liste Empfangene | Info (Text) | Ja | Immer |
| Verpasste Anz. (neu) | Info (numerisch) | Nein | Immer |
| Verpasste Liste (neu) | Info (Text) | Nein | Immer |
| Anzahl Empfangene (neu) | Info (numerisch) | Nein | Immer |
| Liste Empfangene (neu) | Info (Text) | Nein | Immer |
| Ausgegebene Anz | Info (numerisch) | Ja | Immer |
| Ausgestellte Liste | Info (Text) | Ja | Immer |
| Anrufliste leeren | Aktion (Taste) | Ja | Immer |
| Alles als gelesen markieren | Aktion (Taste) | Ja | Immer |
| Anzahl der Sprachnachrichten | Info (numerisch) | Ja | Immer |
| Liste der Sprachnachrichten | Info (Text) | Nein | Immer |
| Liste der Sprachnachrichten (neu) | Info (Text) | Nein | Immer |
| Alle Sprachnachrichten löschen | Aktion (Taste) | Ja | Immer |
| Alle Sprachnachrichten als gelesen markieren | Aktion (Taste) | Ja | Immer |

### VM

Ein Gerät pro VM, nur wenn die Box kompatibel ist.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | --- | --- | --- |
| Status | Info (Text) | Ja | Immer |
| Start | Aktion (Taste) | Ja | Immer |
| Ordentlicher Herunterfahrvorgang (ACPI) | Aktion (Taste) | Ja | Immer |
| Zwangsabschaltung | Aktion (Taste) | Ja | Immer |
| Neu starten | Aktion (Taste) | Ja | Immer |
| CPU(s) | Info (numerisch) | Ja | Immer |
| Mac | Info (Text) | Nein | Immer |
| Speicher | Info (numerisch) | Ja | Immer |
| USB | Info (Text) | Ja | Immer |
| Virtueller Bildschirm | Info (binär) | Ja | Immer |
| Name | Info (Text) | Nein | Immer |
| Datenträgertyp | Info (Text) | Nein | Immer |
| OS | Info (Text) | Nein | Immer |
| cloudinit_hostname | Info (Text) | Nein | Immer |
| cloud-init_user-data | Info (Text) | Nein | Immer |
| IP-Adresse | Info (Text) | Ja | Immer |
| cloud-init | Info (binär) | Nein | Immer |
| Pfad auf der Festplatte | Info (Text) | Nein | Immer |
| Pfad zur CD-ROM | Info (Text) | Nein | Immer |
| Verwendeter Speicher (VM) | Info (numerisch) | Ja | Immer |
| Gesamtspeicher (VM) | Info (numerisch) | Ja | Immer |
| Verwendete vCPUs (VM) | Info (numerisch) | Ja | Immer |
| Gesamtzahl der vCPUs (VM) | Info (numerisch) | Ja | Immer |
| Von einer VM genutzter USB-Anschluss | Info (binär) | Nein | Immer |

### Wifi

Box im Router-Modus.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | --- | --- | --- |
| Wifi-Status<br>Wifi Ein / Aus | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| Wifi neu starten | Aktion (Taste) | Ja | Immer |
| Status Planung<br>WLAN-Zeitplan Ein / Aus | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Wenn die Box den Standby-Modus nicht unterstützt (alter WLAN-Zeitplan) |
| WPS-Status<br>Wifi Session WPS (alle Sitzungen) Aus | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| Weiße Mac-Liste | Info (Text) | Ja | Immer |
| Schwarze MAC-Liste | Info (Text) | Ja | Immer |
| Status MAC-Filtermodus<br>Auswahl MAC-Filtermodus | Info (Text)<br>Aktion (Liste) | Ja<br>Ja | Immer |
| Unterstützung Eco-WiFi-Modus | Info (binär) | Nein | Wenn die Box Eco-WiFi unterstützt |
| Status Eco-WiFi-Modus<br>Eco-WiFi-Modus Ein / Aus | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Wenn die Box Eco-WiFi unterstützt |
| Etat Mode Steering Wifi<br>Auswahl des WLAN-Steuerungsmodus | Info (numerisch)<br>Aktion (Liste) | Nein<br>Ja | Freebox-API v16 und höher |
| Wifi-Status _Name_ | Info (Text) | Nein | Einer pro WLAN-Karte |
| Liste der mit dem WLAN verbundenen Geräte _Name_ | Info (Text) | Nein | Einer pro WLAN-Karte |
| WLAN-WPS-Sitzung (_Netzwerkname_) On | Aktion (Taste) | Ja | Einer pro WLAN-Netzwerk |

### Suche nach neuen Befehlen

Um die neuen Befehle eines Geräts hinzuzufügen (neues vernetztes Gerät, neue Festplatte...), das Gerät öffnen und auf die Schaltfläche **Suche nach Befehlen** klicken.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_commandes.png" alt="Suche nach Befehlen" width="800" /></p>

> Für die Geräte **Vernetzte Geräte**, **Vernetzte Geräte Gast-WLAN** und **Festplatte** wird diese Suche außerdem jede Nacht automatisch durchgeführt (1:02 Uhr).

## Kindersicherung

Klicken Sie auf die Schaltfläche **_Kindersicherung scannen_**. Das Plugin erstellt daraufhin die verschiedenen Systemkomponenten der Freebox.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-user-shield" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan – Kindersicherung</span></span></p>

Pro Profil wird ein Gerät mit den folgenden Befehlen erstellt:

| Befehl | Typ | Sichtbar | Erstellung |
| --- | --- | --- | --- |
| Zustand<br>Zulassen / Blockieren<br>Erlauben-Blockieren Temporär | Info (Text)<br>Aktion (Taste)<br>Aktion (Liste) | Ja<br>Ja<br>Ja | Immer |
| Mit dem Profil verknüpfte Ferien | Info (Text) | Ja | Immer |
| Mit dem Profil verknüpfte Geräte | Info (Text) | Ja | Immer |
| Geplante Pausen | Info (Text) | Ja | Immer |
| Beendigung des temporären Modus | Info (numerisch) | Ja | Immer |
| Profil-Symbol | Aktion (Liste) | Ja | Immer |

### Das Widget für vernetzte Geräte

Die Geräte "Vernetzte Geräte" und "Vernetzte Geräte (Gast-WLAN)" verfügen über ein eigenes Widget auf dem Dashboard und auf dem Smartphone. Es ist standardmäßig aktiviert und kann über das Kontrollkästchen **"Widget-Vorlage"** in den erweiterten Einstellungen des Geräts deaktiviert werden.

> - Die Geräte sind nach Kategorien geordnet (Computer und Mobilgeräte, Netzwerk, Multimedia, Haus, Sonstiges), mit Angabe der Anzahl der verbundenen Geräte
> - Es werden nur die Geräte angezeigt, deren Steuerung angezeigt wird. Mit der Option **"Nur verbundene Geräte anzeigen"** werden nicht verbundene Geräte ausgeblendet, zählen aber weiterhin zur Gesamtzahl ihrer Kategorie.
> - Auf dem Dashboard öffnet sich durch einen Klick auf ein Gerät das Fenster "Netzwerk-Tools"

## Netzwerkverwaltung

Mit dieser Anlage ist es für jedes Gerät im Netzwerk möglich, Folgendes zu tun:

> - Eine feste IP-Adresse zuweisen, ändern oder löschen
> - MAC-Filterliste (WLAN) hinzufügen, entfernen oder ändern
> - Elternkontrollprofil hinzufügen, entfernen oder ändern
> - Gerätenamen und -typ ändern
> - Gerät aktivieren (Wake on LAN)
> - DHCP-Optionen aktivieren oder deaktivieren

### Das Widget

Ein spezielles Widget ist auf dem Dashboard und auf dem Smartphone verfügbar. Es ist standardmäßig aktiviert und kann über das Kontrollkästchen **"Widget-Vorlage"** in den erweiterten Einstellungen des Geräts deaktiviert werden.

- **Gerät**: Suchen Sie das Gerät anhand seines Namens, seiner MAC-Adresse oder seiner IP-Adresse und wählen Sie es anschließend aus der Liste aus.
  > Die Geräteinformationen werden in Echtzeit angezeigt: Verbindung, MAC-Adresse, IP-Adresse, feste IP-Adresse, Kindersicherungsprofil und MAC-Filterliste
- **Aktion**: Wählen Sie die Aktion aus. Die relevanten Felder werden angezeigt und sind bereits mit den aktuellen Werten des Geräts vorbelegt.
- **Übernehmen**: Sendet die Änderung an die Freebox
  > Vor dem Ändern des Elternprofils, der MAC-Filterliste oder dem Ersetzen einer festen IP-Adresse wird eine Bestätigung angefordert
- **DHCP-Optionen**: je Option ein Schalter

Der Gerätetyp kann gleichzeitig mit jeder beliebigen Aktion geändert werden.

### Die Maßnahmen

Alle Aktionen werden auf die gleiche Weise ausgeführt (Szenarien oder Gerätesteuerung):

1. **Auswahl eines vernetzten Geräts**: Gerät auswählen
2. **Gerät auswählen/bearbeiten**: Aktion auswählen
3. Geben Sie die für die Aktion erforderlichen Befehle ein (siehe unten)
4. **Gerät bearbeiten**: Sendet die Änderung an die Freebox

> Die Auswahlmöglichkeiten werden nach **Gerät bearbeiten** gelöscht: Bei jeder Ausführung müssen alle relevanten Auswahlmöglichkeiten zurückgegeben werden.

| Aktion | Eingabefelder |
| --- | --- |
| **Feste IP-Adresse: Hinzufügen / Löschen / Bearbeiten** | **IP-Auswahl**: IP-Adresse des Geräts oder `none`, um die feste IP-Adresse zu löschen<br>**Kommentar** (optional) |
| **MAC-Filterung: Liste hinzufügen / löschen / ändern** | **Auswahl der MAC-Filterung**: Whitelist, Blacklist oder Keine Liste<br>**Kommentar** (optional) |
| **Elternprofil: Profil hinzufügen / löschen / ändern** | **Auswahl der Kindersicherung**: das Profil oder Kein Profil |
| **Gerätenamen/-typ ändern** | **Gerätename**: leer lassen, um den aktuellen Namen beizubehalten<br>**Gerätetyp auswählen** |
| **Wake on LAN** | **Anmerkung**: Passwort (optional) |

- **Auswahl "Gerätetyp"** kann zu allen Aktionen hinzugefügt werden: Der Typ wird dabei gleichzeitig geändert.
- Bei der Aktion **Feste IP-Adresse**: Wenn Sie das Feld **IP-Auswahl** leer lassen und einen Typ auswählen, wird nur der Typ geändert.
- Ein Gerät kann nur zu **einer einzigen Liste** der MAC-Filterung und zu **einem einzigen Profil** der Kindersicherung gehören: Wird es einer anderen Liste oder einem anderen Profil hinzugefügt, wird es automatisch aus der vorherigen Liste bzw. dem vorherigen Profil entfernt.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_ip_fixe.png" alt="IP-Änderung" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_type.png" alt="Geräte bearbeiten" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_filtrage.png" alt="Änderung der Geräte" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_wol.png" alt="Geräte bearbeiten" width="800" /></p>

### DHCP-Optionen

Jede DHCP-Option verfügt über einen Info-Befehl (**Status …**) und zwei Aktionsbefehle **… Ein** und **… Aus**, um sie zu aktivieren oder zu deaktivieren:

> - DHCP – Zuweisung einer festen IP-Adresse pro Gerät
> - DHCP: Broadcast-Antwort erzwingen
> - DHCP: Anfragen außerhalb des Bereichs ignorieren

Das Gerät zeigt außerdem den DHCP-Adressbereich (**Anfang des IP-Adressbereichs**, **Ende des IP-Adressbereichs**), das Gateway (**Gateway-IP**) und die Anzahl der festen IP-Adressen (**Statische Zuweisungen**) an.

Der Befehl **Aktualisieren** aktualisiert die Geräte: Listen, feste IP-Adressen, Profile und DHCP-Optionen.

### Das Fenster "Netzwerk-Tools"

Über das Widget eines verbundenen Geräts können Sie im Fenster "Netzwerk-Tools" außerdem den Typ, die feste IP-Adresse, die Whitelist und Blacklist sowie das Kindersicherungsprofil ändern und das Gerät aus dem Ruhezustand aktivieren. Diese Änderungen erfolgen über die Funktion "Netzwerkverwaltung": Es gelten dieselben Regeln und Bestätigungen wie beim Widget.

## Freebox Delta "Hausautomation"

Der Hausautomationsteil der Freebox Delta (Tiles, Alarm, Fernbedienung, Kameras, Home Adapters) wird auf einer eigenen Seite beschrieben: [Hausautomation]({{site.baseurl}}/plugin-freebox_os/de_DE/domotique).

## Aktualisierungsintervall (Cron) der Geräte

- Es ist möglich, den Cron-Zeitplan für die Aktualisierung jedes Geräts zu ändern. Standardmäßig gilt:

  > Home Adapter, FREEBOX – Fernbedienung (Alarmanlage), Kindersicherung und "Meine Geräte" (außer Festplatte) = **Cron wird auf 5 Minuten eingestellt**
  >
  > Festplatte = **Cron wird auf 1 Uhr eingestellt**

- Mit diesem Cron-Job können verschiedene Befehle vom Typ "Infos" aktualisiert werden; die Geräte werden automatisch aktualisiert, sobald ein Befehl ausgeführt wird.
  > Aktionsbefehle sind von diesem Cron-Job nicht betroffen.
  >
  > Je kürzer die Zeit ist, desto höher ist die Auslastung der Freebox-CPU.

- Für den **Hausautomationsteil** der Freebox Delta: siehe die Seite [Hausautomation]({{site.baseurl}}/plugin-freebox_os/de_DE/domotique).

## Aufgabenmotoren

- **FreeboxPUT**: sendet die Aktionen an die Freebox. Wird mit dem Daemon gestartet.
- **Freebox_WebSocket**: empfängt die Ereignisse der Freebox live (vernetzte Geräte, VM). Wird mit dem Daemon gestartet, nur wenn die Box kompatibel ist.
- **FreeboxGET**: aktualisiert die Info-Befehle des Hausautomationsteils (Freebox Delta). Wird mit dem Daemon gestartet, nur wenn die Option **Globale Aktualisierung der Tiles** aktiviert ist.
- **FreeboxUpdate**: übernimmt die Änderungen der Geräte 2 Minuten nach einem Update des Plugins und löscht sich danach.

> Die API-Version der Freebox wird jeden Tag von der täglichen Jeedom-Aufgabe geprüft: die Beta-Version hat keine Aufgabenmotoren **FreeboxAPI** und **RefreshToken** mehr.
