# Freebox_OS-Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Wichtig

> **_Zur Erinnerung_**: Wenn keine Informationen zum Update vorliegen, bedeutet dies, dass es sich ausschließlich um Aktualisierungen der Dokumentation, Übersetzungen oder Korrekturen kleinerer Fehler handelt.
> Die mindestens erforderliche Version des Jeedom-Cores steigt auf {{ site.data.versions.core_min }}.
> Die mindestens erforderliche Debian-Version steigt auf {{ site.data.versions.debian_min }}.
> Die mindestens erforderliche Version des Freebox Servers steigt auf {{ site.data.versions.freebox_firmware_min }}.
>
> **Achtung: Damit das Plugin funktioniert, muss die Freebox-Server-Version {{ site.data.versions.freebox_firmware_min }} installiert sein.**

## Dokumentation

## Beschreibung

Mit diesem Plugin können Sie die Informationen Ihres FreeboxOS (Freebox Server Révolution, 4K, DELTA, POP oder Ultra) abrufen und über Widgets oder Szenarien mit den erstellten Befehlen damit interagieren.

>
> **Der Freebox Server muss die Version {{ site.data.versions.freebox_firmware_min }} haben, damit das Plugin funktioniert**

Die in Jeedom verfügbaren Informationen und Befehle Ihres Freebox Servers sind (die Befehle der einzelnen Geräte stehen im Teil **Standardausstattung**):

- **System**: Informationen der Box (Modell, Firmware, IP, eingeschaltet seit...), Temperaturen und Lüfter, Sprache, Neustart und 4G _(wenn die Box es unterstützt)_
- **Freebox-Datenraten**: Upload- und Download-Raten, empfangene und gesendete Daten, Status und Art der Verbindung, IPv4 / IPv6, Glasfaser- und xDSL-4G-Informationen
- **Wifi**: WLAN ein- oder ausschalten, Zeitplan, MAC-Filterung (weiße und schwarze Liste), WPS-Sitzungen, Eco-WiFi und Steering _(wenn die Box sie unterstützt)_
- **LCD-Display**: Helligkeit, Ausrichtung, Ausblenden des WLAN-Schlüssels, LED und Lichtband _(wenn die Box sie unterstützt)_
- **Telefon** (letzte 24 Stunden): verpasste, angenommene und getätigte Anrufe (Anzahl und Liste), Sprachnachrichten, Anrufliste leeren oder alles als gelesen markieren
- **Festplatte**: Belegung der Partitionen, Temperatur, Status der RAIDs
- **Downloads**: Anzahl der Aufgaben pro Status, Geschwindigkeiten, Download-Modus, Start / Stopp
- **Netzwerkfreigaben**: Windows- und Mac-Dateifreigabe, FTP, Drucker
- **Vernetzte Geräte** und **Vernetzte Geräte im Gast-WLAN**: Anwesenheit jedes Geräts, Wake on LAN
- **Netzwerkverwaltung**: feste IP, MAC-Filterung, Gerätetyp, Wake on LAN, DHCP-Optionen
- **Player**: Status, Sender, Lautstärke, Anwendungen, Wiedergabesteuerung
- **Freeplug**, **VM** und **Air Média**: Status und Befehle jedes Geräts
- **Kindersicherung**: Status jedes Profils, zulassen, blockieren oder vorübergehend blockieren
- **Hausautomation** _(nur Freebox Delta)_: Alarmanlage, Melder, Kameras, Rollläden, Steckdosen... siehe den Teil **Freebox Delta "Hausautomation"**

## Installation und Kopplung

Sobald das Plugin installiert und aktiviert ist, muss die Kopplung durchgeführt werden, die Jeedom mit der Freebox verbindet: Auf der Hauptseite des Plugins auf **Pairing** klicken und dem unten beschriebenen Assistenten folgen.

<span style="color:red"><b>Der Daemon kann erst starten (Status OK), wenn die Kopplung durchgeführt ist.</b></span>

## Kopplung (Authentifizierung) {#appairage-authentification}

Die Kopplung ist nur einmal durchzuführen, nach der Installation des Plugins (oder nach einem Wechsel der Freebox).

> **Voraussetzungen**
>
> - Der Freebox Server muss mindestens die Version **{{ site.data.versions.freebox_firmware_min }}** haben.
> - Jeedom muss einen Namen haben (**Einstellungen → System → Konfiguration**, Reiter **Allgemein**): ohne Namen kann die Kopplung nicht fortgesetzt werden.
> - Während der Kopplung muss die Freebox erreichbar sein: Die Autorisierungsanfrage muss innerhalb kurzer Zeit auf dem Display der Freebox bestätigt werden.

Auf der Hauptseite des Plugins auf **Pairing** klicken.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-rss" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(115, 115, 115) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(115, 115, 115)">Pairing</span></span></p>

Der Assistent hat folgende Schritte: **Start**, **Einstellungen**, **Authentifizierung**, **Rechte**, **Freebox Delta**, **Scannen von Geräten** und **Ende**. Mit den Schaltflächen **Zurück** und **Weiter** wechselt man von einem Schritt zum anderen, die Schaltfläche **Dokumentation** öffnet diese Seite.

### Einstellungen

- **IP Freebox**: Verbindungsadresse der Freebox _(Standard: mafreebox.freebox.fr)_.
- **Name des angeschlossenen Geräts**: der Name von Jeedom, hier nicht änderbar.
- **API-Version der Freebox**: verwendete API-Version, nicht änderbar.
- **Automatisches Hinzufügen von erkannten Geräten in**: Standardobjekt (Raum) der erstellten Geräte.

Wenn das Log des Plugins im Modus **Debug** ist, werden zwei weitere Felder angezeigt (nicht änderbar):

- **Name der Anwendung Freebox Server** _(Standard: Plugin Freebox OS)_.
- **Id der Anwendung Freebox Server** _(Standard: plugin.freebox.jeedom)_.

Schaltflächen:

- **Speichern**: speichert die Einstellungen. Nach jeder Änderung auszuführen.
- **Reset der Konfiguration**: stellt die Standardeinstellungen wieder her:
  - **IP Freebox**: mafreebox.freebox.fr;
  - **Name des angeschlossenen Geräts**: aktueller Name von Jeedom (nützlich, wenn Jeedom seit der letzten Kopplung umbenannt wurde);
  - **API-Version der Freebox**: Standardversion des Plugins;
  - **Name der Anwendung Freebox Server**: Plugin Freebox OS;
  - **Id der Anwendung Freebox Server**: plugin.freebox.jeedom;
  - der erkannte Boxtyp wird gelöscht, er wird bei der Gerätesuche neu gelesen.

  Die Kopplung bleibt erhalten: Die Authentifizierung muss nicht erneut durchgeführt werden. Das Standardobjekt, die Einstellungen der Freebox Delta und die Geräte werden nicht geändert.

### Authentifizierung

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_03.png" alt="Authentifizierung" width="600" /></p>

Wenn die Freebox noch nicht mit Jeedom verbunden ist:

1. Sich vor die Freebox stellen (oder eine andere Person darum bitten): Für die Bestätigung bleiben nur wenige Sekunden.
2. Auf **Starten der Authentifizierung** klicken.
3. Die Autorisierungsanfrage auf dem Display der Freebox bestätigen.

Der Assistent verfolgt die Anfrage und zeigt ihren Status an:

| Meldung | Bedeutung | Was tun |
|---|---|---|
| Sie haben die Anwendung auf der Freebox noch nicht bestätigt | Anfrage ausstehend | Auf dem Display der Freebox bestätigen |
| Herzlichen Glückwunsch, Ihre Freebox ist nun mit Jeedom verbunden | Autorisierung erteilt | Auf **Weiter** klicken |
| Sie haben nicht rechtzeitig bestätigt | Zeit überschritten | Die Authentifizierung erneut starten |
| Sie haben abgelehnt | Anfrage auf der Freebox abgelehnt | Die Authentifizierung erneut starten |
| Die Anwendung hat ein ungültiges Token oder wurde widerrufen | Autorisierung in Freebox OS gelöscht | Die Authentifizierung erneut starten |

Wenn die Freebox bereits verbunden ist, direkt auf **Weiter** klicken.

### Rechte

Die Anwendung des Plugins benötigt Zugriffsrechte, die direkt in Freebox OS eingestellt werden:

1. Auf **Freebox-Schnittstelle öffnen** klicken, sich anmelden und die **Einstellungen der Freebox** öffnen.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_para.png" alt="Einstellungen der Freebox" width="100" /></p>

{:start="2"}
2. Die **Zugriffsverwaltung** öffnen _(diese Einstellung befindet sich im erweiterten Modus)_.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_gestion_acces_1.png" alt="Zugriffsverwaltung der Freebox" width="600" /></p>

{:start="3"}
3. Auf den Reiter **Anwendungen** klicken und die bei der Installation des Plugins angemeldete Anwendung wählen _(Standard: Plugin Freebox OS)_.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_gestion_acces_2.png" alt="Anwendungen der Freebox" width="500" /></p>

{:start="4"}
4. Die Kästchen der Rechte aktivieren und auf die Schaltflächen **OK** klicken.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modification_droit.png" alt="Änderung der Zugriffsrechte" width="500" /></p>

{:start="5"}
5. Zum Assistenten zurückkehren und auf **Überprüfung der Rechte** klicken: Die Tabelle zeigt den Status jedes Rechts. Wenn alle Pflichtrechte erteilt sind, erscheint die Schaltfläche **Weiter**.

> **Ignorieren Überprüfung der Rechte** geht ohne Prüfung zum nächsten Schritt (nicht empfohlen: Funktionen ohne Recht funktionieren nicht).

| Recht | Pflicht | Verwendet für |
|---|---|---|
| Zugriff auf die Kindersicherung (Parental) | Ja | Kindersicherung, Netzwerkverwaltung |
| Verwaltung der Benutzerprofile (Profile) | Ja | Profile der Kindersicherung |
| Änderung der Einstellungen der Freebox (Settings) | Ja | Wifi, System, Netzwerk, Display... |
| Verwaltung der Alarmanlage und des Smart Home (Home) | Ja | Hausautomation (Freebox Delta) |
| Steuerung der VM (VM) | Ja | Virtuelle Maschinen |
| Zugriff auf die Kameras (Camera) | Ja | Kameras |
| Steuerung des Freebox Players (Player) | Ja | Player |
| Zugriff auf die Anrufliste (Calls) | Ja | Telefon |
| Zugriff auf den Download-Manager (Download) | Ja | Downloads |
| Zugriff auf die Dateien der Freebox (Explorer) | Nein | |
| Zugriff auf den TV-Guide (TV) | Nein | |
| Programmierung der Aufnahmen (PVR) | Nein | |
| Zugriff auf die Kontakte der Freebox (Contacts) | Nein | |
| Bereitstellung der Geräte (WDO) | Nein | |

### Freebox Delta

> Dieser Schritt erscheint nur mit einer Freebox Delta: Bei den anderen Boxen geht der Assistent direkt zum nächsten Schritt.

- **Globale Aktualisierung der Tiles**: Wenn das Kästchen aktiviert ist, werden die Geräte der Hausautomation (Tiles) global aktualisiert.
  > Es wird empfohlen, diese Option zu deaktivieren, wenn Sie Rollläden mit IO-Protokoll haben.
- **Suche nach Räumen**: zeigt die in der Freebox angelegten Räume an. Für jeden Raum das Jeedom-Objekt wählen, in das seine Geräte der Hausautomation kommen.
- Auf **Speichern** klicken, um die Änderungen zu übernehmen.

### Scannen von Geräten

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_07.png" alt="Scannen von Geräten" width="600" /></p>

- **Scannen von Standardgeräten**: Systemgeräte der Freebox (System, Wifi, Netzwerk, Festplatten, Telefon, Player...).
- **Scannen der Kindersicherung**: ein Gerät pro Profil der Kindersicherung.
- **Scannen der Tiles**: Geräte der Hausautomation _(nur bei der Freebox Delta)_.

Wenn die Scans durchgeführt sind, auf **Weiter** klicken.

> Die Scans können auch später von der Hauptseite des Plugins aus erneut gestartet werden.

### Ende

Die Kopplung ist abgeschlossen: das Fenster schließen. Der Daemon des Plugins startet automatisch, wenn seine automatische Verwaltung aktiviert ist.

### Problem bei der Kopplung

Bei einem Problem das Log des Plugins in den Modus **Debug** setzen und das Log **Freebox_OS** im Forum bereitstellen. Jeder Schritt des Assistenten ist darin angegeben:

```
0000|[2024-10-11 18:53:49] INFO  ──────────▶︎ Étape : setting
0001|[2024-10-11 18:53:49] INFO  ───▶︎ IP : mafreebox.freebox.fr
0002|[2024-10-11 18:53:49] INFO  ───▶︎ Nom API : Plugin Freebox OS
0003|[2024-10-11 18:53:49] INFO  ───▶︎ Id API : plugin.freebox.jeedom
0004|[2024-10-11 18:53:49] INFO  ───▶︎ Nom de votre Jeedom : JAG Jeedom-VM2
0005|[2024-10-11 18:53:49] INFO  ───▶︎ Objet par défaut : 13
0006|[2024-10-11 18:53:49] INFO  ───▶︎ Version API Freebox : v12
0007|[2024-10-11 18:53:51] INFO  ──────────▶︎ Étape : authentification
0008|[2024-10-11 18:53:53] INFO  ──────────▶︎ Étape : rights
0013|[2024-10-11 18:53:57] INFO  ───▶︎ Les droits sont OK
0014|[2024-10-11 18:53:58] INFO  ──────────▶︎ Étape : room
0015|[2024-10-11 18:53:58] INFO  ───▶︎ Cron Global Titles ACTIVATION : NOK
0016|[2024-10-11 18:53:58] INFO  ───▶︎ Compatibilité avec la partie domotique : NOK
0017|[2024-10-11 18:53:58] INFO  ──────────▶︎ Étape : scan
0018|[2024-10-11 18:53:59] INFO  ──────────▶︎ Étape : end
```

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/debug_log.png" alt="Aktivierung des Debug-Logs" width="600" /></p>

## Standardausstattung

Auf die Schaltfläche **Scan – Standardausstattung** klicken; das Plugin erstellt die verschiedenen Standardgeräte der Freebox.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-bullseye" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan – Standardausstattung</span></span></p>

Die folgenden Geräte werden erstellt. Für jedes Gerät gibt die Tabelle seine Befehle an:

- **Sichtbar**: Anzeige des Befehls im Widget bei der Erstellung (kann danach im Reiter Befehle des Geräts geändert werden)
- **Erstellung**: Bedingung für die Erstellung des Befehls. Befehle, die von der Box abhängen, werden nur erstellt, wenn die Box die Funktion unterstützt
- _kursive_ Texte werden durch die Informationen der Freebox ersetzt (Name, Seriennummer...)

### LCD-Display

Wird immer erstellt.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | --- | --- | --- |
| Status LCD-Helligkeit<br>Helligkeit LCD-Bildschirm | Info (numerisch)<br>Aktion (Schieberegler) | Nein<br>Ja | Immer |
| Wifi-Schlüssel verstecken<br>Wifi-Schlüssel verstecken Ein / Aus | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| Staat Orientierung<br>Orientierung | Info (Text)<br>Aktion (Liste) | Nein<br>Ja | Wenn die Box die Textausrichtung unterstützt |
| Orientierung erzwingen<br>Orientierung erzwingen Ein / Ausrichtung erzwingen Aus | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Wenn die Box die Textausrichtung unterstützt |
| LED-Streifen Aus<br>Ausschalten LED Ein / Einschalten LED Aus | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Wenn die Box das Ausschalten der LED erlaubt |
| Animation des Lichtbandes<br>Auswahl Animation des Lichtbandes | Info (Text)<br>Aktion (Liste) | Nein<br>Ja | Wenn die Box einen LED-Streifen hat |
| Status Helligkeit der LED-Leiste<br>Helligkeit des LED-Streifens | Info (numerisch)<br>Aktion (Schieberegler) | Nein<br>Ja | Wenn die Box einen LED-Streifen hat |
| Status der LED-Leiste<br>LED-Streifen Ein / Aus | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Wenn die Box einen LED-Streifen hat |

### Air Média

Box im Router-Modus.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | --- | --- | --- |
| AirMedia-Player ausgewählt<br>Auswahl des AirMedia-Players | Info (Text)<br>Aktion (Liste) | Nein<br>Ja | Immer |
| Ausgewählte Medien<br>Wahl des Mediums | Info (Text)<br>Aktion (Liste) | Nein<br>Ja | Immer |
| Gewählte URL<br>URL senden | Info (Text)<br>Aktion (Nachricht) | Ja<br>Ja | Immer |
| Aktuelles Passwort<br>Passwort senden | Info (Text)<br>Aktion (Nachricht) | Nein<br>Ja | Immer |
| Start | Aktion (Taste) | Ja | Immer |
| STOP | Aktion (Taste) | Ja | Immer |

### Vernetzte Geräte und Vernetzte Geräte im Gast-WLAN

Box im Router-Modus. Pro Gerät wird ein Befehl erstellt, mit einem Widget, das seine Anwesenheit im Netzwerk anzeigt. Im Dashboard öffnet ein Klick auf ein Gerät das Fenster "Netzwerk-Tools".

| Befehl | Typ | Sichtbar | Erstellung |
| --- | --- | --- | --- |
| Nach neuen Geräten suchen | Aktion (Taste) | Ja | Immer |
| _Gerätename_ | Info (binär) | Ja (Nein für Geräte, die von der automatischen nächtlichen Suche hinzugefügt werden) | Einer pro Gerät (Anwesenheit im Netzwerk) |

### Festplatte

Nur wenn eine Festplatte vorhanden und aktiv ist.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | --- | --- | --- |
| Disque [_Seriennummer_] Temperature | Info (numerisch) | Ja | Wenn die Box die Festplattentemperatur liefert |
| Disque [_Seriennummer_] Tourne | Info (binär) | Ja | Wenn die Festplatte eine Seriennummer hat |
| _Partitionsname_ - _Typ_ - _Dateisystem_ | Info (numerisch) | Ja | Einer pro Partition (Belegung) |
| Raid _Name_ state | Info (Text) | Ja | Einer pro RAID (außer Freebox Révolution und Mini 4K) |
| Raid _Name_ sync_action | Info (Text) | Ja | Einer pro RAID (außer Freebox Révolution und Mini 4K) |
| Raid _Name_ degraded | Info (binär) | Ja | Einer pro RAID (außer Freebox Révolution und Mini 4K) |
| Etat Role Disque _Seriennummer_ | Info (Text) | Ja | Einer pro RAID-Festplatte |

### Freebox-Datenraten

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
| Verbindungstyp Glasfaser | Info (Text) | Ja | Glasfaserverbindung, wenn die Box den Verbindungstyp liefert |
| Fibre-Modul vorhanden | Info (binär) | Ja | Glasfaserverbindung |
| Glasfasersignal vorhanden | Info (binär) | Ja | Glasfaserverbindung |
| Status Stromversorgung | Info (binär) | Ja | Glasfaserverbindung |
| Übertragene Leistung | Info (numerisch) | Ja | Glasfaserverbindung |
| Empfangene Leistung | Info (numerisch) | Ja | Glasfaserverbindung |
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
| Rolle | Info (Text) | Nein | Immer |
| Modell | Info (Text) | Nein | Immer |
| Ethernet-Status | Info (Text) | Nein | Immer |
| Freeplug verbunden | Info (Text) | Nein | Immer |

### Netzwerkverwaltung

Box im Router-Modus. Siehe den Teil **Netzwerkverwaltung** weiter unten.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | --- | --- | --- |
| Gewähltes verbundenes Gerät<br>Auswahl angeschlossenes Gerät | Info (Text)<br>Aktion (Liste) | Nein<br>Nein | Immer |
| Typ des gewählten Geräts<br>Auswahl Gerätetyp | Info (Text)<br>Aktion (Liste) | Nein<br>Nein | Immer |
| Auswahl Änderung Gerät<br>Auswahl Änderung Gerät | Info (Text)<br>Aktion (Liste) | Nein<br>Nein | Immer |
| IP gewählt<br>IP-Auswahl | Info (Text)<br>Aktion (Nachricht) | Nein<br>Nein | Immer |
| Nom choisi<br>Name Gerät | Info (Text)<br>Aktion (Nachricht) | Nein<br>Nein | Immer |
| Gewählter Kommentar<br>Kommentar | Info (Text)<br>Aktion (Nachricht) | Nein<br>Nein | Immer |
| Modifier Appareil | Aktion (Taste) | Nein | Immer |
| Statische Mietverträge | Info (Text) | Nein | Immer |
| Start IP-Adresse | Info (Text) | Nein | Immer |
| Ende IP-Adresse | Info (Text) | Nein | Immer |
| IP-Gateway | Info (Text) | Nein | Immer |
| DHCP-Status: Feste IP-Zuweisung pro Gerät<br>DHCP – Feste IP-Zuweisung pro Gerät – Ein / DHCP Feste IP-Zuweisung pro Gerät Aus | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| Status: Antwort per Broadcast erzwingen<br>DHCP Broadcast-Antwort erzwingen Ein / Aus | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| Status: Anfragen außerhalb des Bereichs ignorieren<br>DHCP Anfragen außerhalb des Bereichs ignorieren Ein / Aus | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |

### Netzwerkfreigaben

Wird immer erstellt.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | --- | --- | --- |
| Druckerfreigabe<br>Druckerfreigabe aktivieren / deaktivieren | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| Windows File Sharing<br>Windows File Sharing aktivieren / deaktivieren | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| Mac-Dateifreigabe<br>Mac-Dateifreigabe aktivieren / deaktivieren | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| FTP-Freigabe<br>FTP-Freigabe aktivieren / deaktivieren | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| SMB2 - SMB3 aktivieren<br>SMB2 - SMB3 aktivieren aktivieren / deaktivieren | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| Passwort<br>Passwort aktivieren / deaktivieren | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| Gastzugang zulassen<br>Gastzugang zulassen aktivieren / deaktivieren | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| Workgroup | Info (Text) | Nein | Immer |
| Name des Benutzers | Info (Text) | Nein | Immer |
| Icône finder | Info (Text) | Nein | Immer |

> Die Druckerfreigabe ist nur verfügbar, wenn SMBv2 nicht aktiv ist.

### Player

Ein Gerät pro Player.

> **Der Player muss bei der Suche unbedingt eingeschaltet sein und darf nicht im Tiefschlaf (Révolution) sein**, sonst werden nur die Befehle **Immer** erstellt.
>
> Die Player mini4K/POP sind verfügbar, melden aber ihren Status nicht.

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
| Lautstärke<br>Auswahl der Lautstärke | Info (numerisch)<br>Aktion (Schieberegler) | Nein<br>Ja | Wenn der Player bei der Suche seinen Status liefert |
| Stummschaltung<br>Stummschaltung Ein / Aus | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Wenn der Player bei der Suche seinen Status liefert |
| Wiederaufnahme | Aktion (Taste) | Ja | Wenn der Player bei der Suche seinen Status liefert |
| IPV4-Adresse des Players | Info (Text) | Nein | Nur Box im Router-Modus |
| Verfügbar im Netzwerk | Info (binär) | Ja | Immer |
| Verfügbar seit dem | Info (Text) | Ja | Immer |
| API Verfügbar | Info (binär) | Ja | Immer |

### System

Wird immer erstellt.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | --- | --- | --- |
| Name Freebox | Info (Text) | Ja | Immer |
| Freebox-Modus | Info (Text) | Ja | Immer |
| Ip | Info (Text) | Ja | Immer |
| Freebox-Modell | Info (Text) | Ja | Immer |
| Freebox firmware version | Info (Text) | Ja | Immer |
| Mac | Info (Text) | Nein | Immer |
| Eingeschaltet seit | Info (Text) | Ja | Immer |
| Board name | Info (Text) | Nein | Immer |
| Seriennummer | Info (Text) | Nein | Immer |
| Status des Laufwerks | Info (Text) | Ja | Immer |
| Info Update Freebox Server | Info (Text) | Nein | Immer |
| Art der Freebox | Info (Text) | Ja | Immer |
| Wifi-Typ | Info (Text) | Nein | Immer |
| Wiederaufnahme | Aktion (Taste) | Ja | Immer |
| sprache der Box | Info (Text) | Ja | Immer |
| Standby-Modus verfügbar | Info (binär) | Nein | Wenn die Box den Standby-Modus unterstützt |
| Wifi-Standby-Modus | Info (binär) | Nein | Wenn die Box Eco-WiFi unterstützt |
| USB3-Unterstützung | Info (Text) | Ja | Wenn die Box den USB3-Status liefert |
| _Name_ | Info (numerisch) | Ja | Einer pro Temperatursensor |
| _Name_ | Info (numerisch) | Ja | Einer pro Lüfter |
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
| Mode Téléchargement<br>Auswahl Download-Modus | Info (Text)<br>Aktion (Liste) | Ja<br>Ja | Immer |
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
| STOP | Aktion (Taste) | Ja | Immer |
| Neu starten | Aktion (Taste) | Ja | Immer |
| CPU(s) | Info (numerisch) | Nein | Immer |
| Mac | Info (Text) | Nein | Immer |
| Speicher | Info (numerisch) | Nein | Immer |
| USB | Info (Text) | Ja | Immer |
| Virtueller Bildschirm | Info (binär) | Nein | Immer |
| Name | Info (Text) | Nein | Immer |
| Datenträgertyp | Info (Text) | Nein | Immer |
| OS | Info (Text) | Nein | Immer |
| cloudinit_hostname | Info (Text) | Nein | Immer |
| cloud-init_user-data | Info (Text) | Nein | Immer |

### Wifi

Box im Router-Modus.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | --- | --- | --- |
| Wifi-Status<br>Wifi Ein / Aus | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| Status Planung<br>Wifi Planning On / Off | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| Status Standby-Modus Zeitplan<br>Auswahl Standby-Modus Zeitplan | Info (Text)<br>Aktion (Liste) | Ja<br>Ja | Immer |
| WPS-Status<br>Wifi Session WPS (alle Sitzungen) Aus | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Immer |
| Wifi Session WPS (_Netzwerkname_) On | Aktion (Taste) | Ja | Einer pro WLAN-Netz mit aktiviertem WPS |
| Weiße Mac-Liste | Info (Text) | Ja | Immer |
| Schwarze MAC-Liste | Info (Text) | Ja | Immer |
| Unterstützung Eco-WiFi-Modus | Info (binär) | Nein | Wenn die Box Eco-WiFi unterstützt |
| Status Eco-WiFi-Modus<br>Eco-WiFi-Modus Ein / Aus | Info (binär)<br>Aktion (Taste) | Nein<br>Ja | Wenn die Box Eco-WiFi unterstützt |
| Etat Mode Steering Wifi<br>Auswahl des WLAN-Steuerungsmodus | Info (numerisch)<br>Aktion (Liste) | Nein<br>Ja | Freebox-API v16 und höher |
| Wifi-Status _Name_ | Info (Text) | Nein | Einer pro WLAN-Karte |
| Liste der mit dem WLAN verbundenen Geräte _Name_ | Info (Text) | Nein | Einer pro WLAN-Karte |

### Suche nach neuen Befehlen

Um die neuen Befehle eines Geräts hinzuzufügen (neues vernetztes Gerät, neue Festplatte...), das Gerät öffnen und auf die Schaltfläche **Suche nach Befehlen** klicken.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_commandes.png" alt="Suche nach Befehlen" width="800" /></p>

> Für die Geräte **Vernetzte Geräte**, **Vernetzte Geräte im Gast-WLAN**, **Festplatte** und **Home Adapters** wird diese Suche auch jede Nacht automatisch durchgeführt (1:02 Uhr).

## Kindersicherung

Auf die Schaltfläche **Scan – Kindersicherung** klicken; das Plugin erstellt die verschiedenen Geräte der Kindersicherung der Freebox.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-user-shield" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan – Kindersicherung</span></span></p>

Pro Profil wird ein Gerät mit den folgenden Befehlen erstellt:

| Befehl | Typ | Sichtbar | Erstellung |
| --- | --- | --- | --- |
| Zustand<br>Zulassen / Blockieren<br>Erlauben-Blockieren Temporär | Info (Text)<br>Aktion (Taste)<br>Aktion (Liste) | Ja<br>Ja<br>Ja | Immer |
| Mit dem Profil verknüpfte Ferien | Info (Text) | Ja | Immer |
| Mit dem Profil verknüpfte Geräte | Info (Text) | Ja | Immer |

## Netzwerkverwaltung

Für jedes Gerät im Netzwerk ermöglicht dieses Gerät:

> - Eine feste IP-Adresse zuweisen, ändern oder löschen
> - Die MAC-Adressfilterung (WLAN) verwalten
> - Den Gerätetyp ändern
> - Das Gerät aufwecken (Wake on LAN)
> - Die DHCP-Optionen aktivieren oder deaktivieren

Dies erfolgt über ein Szenario oder über das Fenster "Netzwerk-Tools", das über das Widget der vernetzten Geräte geöffnet wird.

### Die Aktionen

Alle Aktionen werden auf die gleiche Weise durchgeführt:

1. **Auswahl angeschlossenes Gerät**: das Gerät wählen
2. **Auswahl Änderung Gerät**: die Aktion wählen
3. Die für die Aktion nötigen Befehle ausfüllen (siehe unten)
4. **Modifier Appareil**: sendet die Änderung an die Freebox

| Aktion | Auszufüllende Befehle |
| --- | --- |
| **Feste IP hinzufügen** | **IP-Auswahl**: IP-Adresse des Geräts<br>**Name Gerät** und **Auswahl Gerätetyp** (optional): wenn leer, übernimmt das Plugin die in der Freebox eingetragenen Werte<br>**Kommentar** (optional) |
| **Fixed IP löschen** / **IP-Ausstattung ändern** | **IP-Auswahl**: IP-Adresse des Geräts<br>**Kommentar** (optional) |
| **Gerätetyp ändern** | **Auswahl Gerätetyp**<br>**Name Gerät** (optional: wenn leer, übernimmt das Plugin den in der Freebox eingetragenen Namen) |
| **Gerätetyp / IP ändern** | **Auswahl Gerätetyp**<br>**IP-Auswahl**<br>**Name Gerät** (optional) |
| **Hinzufügen/Bearbeiten der Sperrliste** / **Hinzufügen / Bearbeiten Whitelist** / **Schwarze/Weiße Liste löschen** | **Kommentar**: Kommentar (optional) |
| **Wake on LAN** | **Kommentar**: Passwort (optional) |

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_ip_fixe.png" alt="Änderung der IP" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_type.png" alt="Änderung der Geräte" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_filtrage.png" alt="Änderung der Geräte" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_wol.png" alt="Änderung der Geräte" width="800" /></p>

### Die DHCP-Optionen

Jede DHCP-Option hat einen Info-Befehl (Status) und zwei Aktionsbefehle **… Ein** und **… Aus**, um sie zu aktivieren oder zu deaktivieren:

> - DHCP Feste IP-Zuweisung pro Gerät
> - DHCP Broadcast-Antwort erzwingen
> - DHCP Anfragen außerhalb des Bereichs ignorieren

Das Gerät zeigt auch den Adressbereich des DHCP (Anfang und Ende des IP-Adressbereichs), das Gateway und die festen IPs (statische Zuweisungen) an.

## Freebox Delta "Hausautomation"

Die Freebox Delta ermöglicht ein Sicherheitspaket (Alarmanlage, Melder, Fernbedienung, Kameras) und die Steuerung einiger an die Box angeschlossener Geräte der Hausautomation (Steckdosen, Rollläden, Beleuchtung...). Die Freebox nennt diese Geräte **Tiles**.

> Dieser Teil ist **nur auf der Freebox Delta verfügbar**.

### Erstellung der Geräte

Auf der Seite des Plugins auf die Schaltfläche **Scan – Kacheln** klicken: Die Geräte und die Befehle der verschiedenen angeschlossenen Geräte werden erstellt.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-home" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan – Kacheln</span></span></p>

Die erstellten Geräte erscheinen im Teil **Meine Home - Tiles Geräte** der Seite des Plugins. Ihre Befehle hängen davon ab, was die Freebox für jedes Gerät liefert.

| Freebox-Gerät | Jeedom-Kategorie | Standard-Aktualisierung |
| --- | --- | --- |
| Alarmzentrale, Bewegungsmelder, Öffnungsmelder, Tastatur | Sicherheit | Jede Minute |
| Fernbedienung des Alarms | Sicherheit | Alle 5 Minuten |
| Kamera | Sicherheit | Alle 15 Minuten |
| Beleuchtung | Licht | Alle 5 Minuten |
| Andere Geräte (Steckdosen, Rollläden, Tore...) | Standard | Alle 5 Minuten |

> Die Standardaktualisierung gilt nur, wenn die Option **Globale Aktualisierung der Tiles** deaktiviert ist. Sie kann in jedem Gerät geändert werden.

Das Gerät **Home Adapters** (Hausautomations-Adapter der Freebox) wird leer erstellt: das Gerät öffnen und auf die Schaltfläche **Suche nach Befehlen** klicken, das Plugin erstellt einen Befehl pro Adapter.

### Alarmstatus

Das Plugin meldet den Status der Alarmanlage über den Befehl **Alarmstatus**.

![Alarmstatus]({{site.baseurl}}/plugin-freebox_os/{{site.img}}/alarme_statut.png)

| Wert | Beschreibung |
| --- | --- |
| idle | Alarm deaktiviert |
| alarm_1_arming | Der Hauptalarm wird aktiviert: Countdown, während dem nur die Sensoren außerhalb der Zone den Alarm auslösen können |
| alarm_2_arming | Der Teilalarm wird aktiviert: Countdown, während dem nur die Sensoren außerhalb der Zone den Alarm auslösen können |
| alarm_1_armed | Vollalarm aktiviert |
| alarm_2_armed | Teilalarm aktiviert |
| alarm1_alert_timer | Der Hauptalarm wurde von einem Sensor ausgelöst und die Sirene ertönt nach einem Countdown |
| alarm2_alert_timer | Der Nachtalarm wurde von einem Sensor ausgelöst und die Sirene ertönt nach einem Countdown |
| alert | Die Sirene ertönt |

Das Alarmsystem ist mit Homebridge und der mobilen App kompatibel: Es ist keine Konfiguration nötig.

Für die Integration mit dem Alarm-Plugin werden zwei Info-Befehle hinzugefügt:

| Befehl | Typ | Wert |
| --- | --- | --- |
| Actif | Info (binär) | 1 = Alarm aktiviert |
| Statut | Info (binär) | 1 = Sirene aktiv |

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/alarme_dashboard.png" alt="Alarmstatus" width="250" /></p>

### Status der Fernbedienung

Das Plugin meldet den Verlauf der Fernbedienung: Es zeigt die letzte mit der Fernbedienung ausgeführte Aktion an.

| Wert | Beschreibung |
| --- | --- |
| null oder 0 | Kein Status |
| 1 | Hauptalarm |
| 2 | Deaktivierung |
| 3 | Zweitalarm |

### Kameras

Die Kameras der Freebox werden automatisch im **Kamera-Plugin** erstellt, wenn es installiert ist.

### Nicht erkanntes Gerät (Debug Tiles)

Nicht jedes Gerät ist angesichts der Weiterentwicklung der Freebox unbedingt im Plugin integriert.

Um die neuen Geräte integrieren zu können, muss man:

1. Das Plugin in den Debug-Modus setzen (die Schaltfläche **Debug Tiles** ist nur im Debug-Modus sichtbar)
2. Den Daemon neu starten
3. Auf der Seite des Plugins auf die Schaltfläche **Debug Tiles** klicken

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-question-circle" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(115, 115, 115) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(115, 115, 115)">Debug Tiles</span></span></p>

Ein Thema in der Community eröffnen (wenn noch kein Thema diese Anfrage behandelt) und folgende Informationen bereitstellen:

- einen Screenshot des Geräts

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/tiles1.png" alt="Tiles-Gerät 1" width="800" /></p>

- einen Screenshot der Befehle des Geräts

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/tiles2.png" alt="Tiles-Gerät 2" width="800" /></p>

- die Logs als Text und nicht als Screenshot ([siehe Absatz **11** Richtig formatieren](https://community.jeedom.com/t/comment-nous-aider-a-vous-aider-ou-comment-poser-une-bonne-question/34932))

## Aktualisierungsintervall (Cron) der Geräte

- Der Aktualisierungs-Cron jedes Geräts kann geändert werden, standardmäßig:

  > Home Adapter, FREEBOX - Fernbedienung (Alarm), Kindersicherung und Meine Geräte außer Festplatte = **Cron auf 5 Minuten eingestellt**
  >
  > Festplatte = **Cron auf 1 Stunde eingestellt**

- Dieser Cron aktualisiert die Info-Befehle; das Gerät wird automatisch aktualisiert, wenn ein Befehl ausgeführt wird.
  > Aktionsbefehle sind von diesem Cron-Job nicht betroffen.
  >
  > Je kürzer die Zeit ist, desto höher ist die Auslastung der Freebox-CPU.

- Für den **Hausautomationsteil** der Freebox Delta ist standardmäßig ein globaler Aktualisierungs-Cron aktiviert (Option **Globale Aktualisierung der Tiles** im Schritt **Freebox Delta** des Kopplungsassistenten). Wenn diese Option deaktiviert ist, wird jedes Gerät von seinem eigenen Cron aktualisiert (siehe die Tabelle im Teil **Erstellung der Geräte**).

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/cron_tiles.png" alt="Aktualisierungsintervall" width="800" /></p>
