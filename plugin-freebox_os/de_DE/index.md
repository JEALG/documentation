# Freebox_OS-Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />


## Beschreibung

Mit diesem Plugin können Sie Informationen von Ihrem FreeboxOS (Freebox Révolution-, 4K-, DELTA-, POP- oder Ultra-Server) abrufen und über Widgets oder Szenarien, die die erstellten Befehle enthalten, mit diesem interagieren.

>
> **Damit das Plugin funktioniert, muss die Freebox Serveur in der Version {{ site.data.freebox_os.firmware_min }} installiert sein.**

Die auf Jeedom verfügbaren Informationen zu Ihrem Freebox-Server sind:

- **Systeminformationen:**
  - WLAN ausschalten
  - Freebox neu starten
  - Internet-Übertragungsraten
  - Der Status Ihrer Verbindung
  - Verwaltung der Anruffilterung
- **Telefon:** in den letzten 24 Stunden
  - Die Anzahl der verpassten Anrufe
  - Die Anzahl der getätigten Anrufe
  - Die Anzahl der eingegangenen Anrufe
  - Anzahl der Sprachnachrichten
- **Festplatte:**
  - Der verfügbare Speicherplatz auf Ihren mit der Freebox Serveur verbundenen Festplatten.
- **Geräte, die mit dem LAN und dem Gast-WLAN verbunden sind:**
  - Der Status jedes DHCP-Geräts
  - Die Befehlsfunktion **_Wake on LAN_** kann nur im Rahmen eines Szenarios verwendet werden
- **Hausautomation (nur für das Modell DELTA):**
  - Ruft die Daten des vernetzten Hauses ab

## Installation und Konfiguration

Sobald das Plugin installiert und aktiviert ist, muss die Kopplung mit der Freebox durchgeführt werden: siehe die Seite [Kopplung]({{site.baseurl}}/plugin-freebox_os/de_DE/appairage).

<span style="color:red"><b>Der Daemon kann erst starten (Status OK), wenn die Kopplung durchgeführt wurde.</b></span>

## Kopplung (Authentifizierung)

Die Kopplung verbindet Jeedom mit der Freebox: auf der Hauptseite des Plugins auf **Pairing** klicken und dann dem Assistenten folgen (Einstellungen, Autorisierung auf der Freebox, Zugriffsrechte, Gerätesuche).

Alle Schritte, die in Freebox OS zu vergebenden Zugriffsrechte und die Fehlerbehebung sind auf der eigenen Seite beschrieben: [Kopplung]({{site.baseurl}}/plugin-freebox_os/de_DE/appairage).

# Standardausstattung

Klicken Sie auf die Schaltfläche **_Standardgeräte scannen_**. Das Plugin erstellt daraufhin die verschiedenen Standardgeräte der Freebox.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-bullseye" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan – Standardausstattung</span></span></p>

Die folgenden Geräte und Steuerungen werden angelegt:

- **LCD-Display**
  - Helligkeitseinstellung
  - Einstellung der Textausrichtung
  - WLAN-Schlüssel verbergen
  - Steuerung von Lichtbändern (sofern die Box kompatibel ist)
  - LED ausschalten (sofern die Box kompatibel ist)
- **Air Média**
  - Auswahl des aktuellen Players
  - AirMedia Start/Stopp
- **Verbundene Geräte** und **Geräte mit Gast-WLAN-Zugang**
  - Alle an die Freebox angeschlossenen Geräte
  - Möglichkeit zur Verwendung des Befehls **_Wake on LAN_** (nur im Rahmen eines Szenarios)
- **Festplatte**
  - Festplattenspeicherbelegung
  - Temperatur
  - RAID-Typ (nur für kompatible Freebox-Geräte)
- **Freebox-Übertragungsraten**
  - Freebox: Download-Geschwindigkeit, Upload-Geschwindigkeit, Bandbreite (Download), Bandbreite (Upload)
  - Freebox Media
  - Freebox-Status
  - Verbindungstyp
  - Verbindungsstatus
  - IP
  - Antwort auf den Ping
- **Player**
  - Mac
  - Typ
  - Modell
  - Version
  - API verfügbar
  - Im Netzwerk verfügbar
  - Status (ein oder aus)
    > Der Befehl wird nur erstellt, wenn der Player seinen Status zurückgibt und über eine ID verfügt.
    > **Der Player muss während der Suche unbedingt eingeschaltet sein und darf sich nicht im Ruhemodus (Révolution) befinden.**
    > Die Player mini4K/POP sind verfügbar, melden jedoch keinen Status zurück
- **Dateifreigabe zwischen Windows und Mac**
  - Dateifreigabe unter Mac, Windows und FTP aktivieren/deaktivieren
  - Druckerfreigabe aktivieren/deaktivieren (nur verfügbar, wenn SMBv2 nicht aktiv ist)
- **System**
  - Update
  - Neustart
  - Freebox-Firmware-Version
  - Mac
  - IP v4/v6
  - Lüftergeschwindigkeit
  - Temperaturen _(Temp Sw, Temp Cpub, Temp Cpum)_
  - Eingeschaltet seit
  - Board-Name
  - seriell
  - 4G, sofern die Karte in der Freebox steckt
- **Telefon** in den letzten 24 Stunden
  - Anzahl der verpassten / empfangenen / getätigten Anrufe
  - Liste der verpassten / empfangenen / getätigten Anrufe
  - Anzahl der Sprachnachrichten
  - Liste der abgehörten und neuen Sprachnachrichten
- **Downloads**
  - Anzahl der Aufgaben
  - Anzahl der aktiven, im Abruf befindlichen, in Bearbeitung befindlichen, in Überprüfung befindlichen, ausstehenden, fehlerhaften, angehaltenen und abgeschlossenen Aufgaben sowie der RSS-Feeds und ungelesenen RSS-Feeds
  - Download läuft
  - Empfangs- und Sendegeschwindigkeit
  - Start, Stopp
  - Download-Modus
  - Planungsstand
  - Anmeldestatus
- **VM** (nur für kompatible Freebox-Geräte)
  - Status
  - Mögliche Aktionen: Stopp, Neustart, Start
  - Info: Anzahl der CPUs, MAC-Adresse, Arbeitsspeicher, USB-Anschluss, virtueller Bildschirm, Festplattentyp
- **WLAN**
  - WLAN-Status
  - WLAN ein/aus
  - Verwaltung der Anruffilterung
  - Planungsstand
  - WPS-Sitzung EIN/AUS
  - Schwarze Liste für Mac
  - Weiße Mac-Liste
  - Status der WLAN-Karte

## Kindersicherung

Klicken Sie auf die Schaltfläche **_Kindersicherung scannen_**. Das Plugin erstellt daraufhin die verschiedenen Systemkomponenten der Freebox.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-user-shield" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan – Kindersicherung</span></span></p>

- Die folgenden Geräte und Steuerungen werden angelegt:
  
  > - Status
  > - Blockieren
  > - Zulassen
  > - 30 Min./1 Std./2 Std. sperren

## Besonderheiten von Home Adapters (nur Freebox Delta), vernetzte Geräte, Festplatte und System

Diese vier Geräte sind bei ihrer Erstellung standardmäßig leer, mit Ausnahme des Systems, das die für alle Freebox-Geräte gemeinsamen Informationen enthält.

Öffnen Sie jedes Gerät und klicken Sie auf die Schaltfläche „Suchen“

> Das Plugin sucht nach den verschiedenen zugehörigen Befehlen und erstellt diese.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_commandes.png" alt="Suche nach bestimmten Geräten" width="800" /></p>

> Ein täglicher Cron-Job sorgt dafür, dass automatisch nach neuen Geräten gesucht wird

## Netzwerkverwaltung

Mit dieser Anlage können Sie:

> - Eine feste IP-Adresse zuweisen
> - Verwaltung der MAC-Adressfilterung
> - Wake-on-LAN-Funktion
> - Gerätetyp ändern

### IP-Adresse zuweisen

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_ip_fixe.png" alt="IP-Änderung" width="800" /></p>

Die folgenden Felder müssen ausgefüllt sein

- Verbundenes Gerät auswählen
- Auswahl ändern Gerät mit dem nächsten Wert

  > - **Feste IP-Adresse hinzufügen**
  > - **Feste IP-Adresse löschen**
  > - **IP-Adresse des Geräts ändern**

Das geht auch mit dem Befehl
   > - **Gerätetyp / IP ändern**

- IP-Auswahl: Geben Sie die IP-Adresse des Geräts an
- Gerätenamen auswählen: Geben Sie den Namen des Geräts ein

  > Wenn das Feld „Name“ leer ist, übernimmt das Plugin den in der Freebox hinterlegten Gerätenamen.

- Kommentare: Hier können Sie einen Kommentar eingeben (optional)

### Gerätetyp ändern

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_type.png" alt="Geräte bearbeiten" width="800" /></p>

Die folgenden Felder müssen ausgefüllt sein

- Verbundenes Gerät auswählen
- Auswahl ändern Gerät mit dem nächsten Wert

  > - **Gerätetyp / IP ändern**

- Auswahl „Gerätetyp“: Wählen Sie den Gerätetyp aus

  > Wenn das Feld „Name“ leer ist, übernimmt das Plugin den in der Freebox hinterlegten Gerätenamen.
  
- Kommentare: Hier können Sie einen Kommentar eingeben
- Gerät bearbeiten: Ermöglicht es, die Änderung an die Freebox zu senden

### Verwaltung der MAC-Adressfilterung (WLAN)

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_filtrage.png" alt="Änderung der Geräte" width="800" /></p>

Dies ist über Befehle von den angeschlossenen Geräten oder über WLAN möglich.
Die folgenden Felder müssen ausgefüllt sein

- Verbundenes Gerät auswählen
- Auswahl ändern Gerät mit dem nächsten Wert

  > - **Blacklist hinzufügen/bearbeiten**
  > - **Whitelist hinzufügen/bearbeiten**
  > - **Schwarze/Weiße Liste löschen**

- Kommentare: Hier können Sie einen Kommentar oder ein Passwort eingeben
- Gerät bearbeiten: Ermöglicht es, die Änderung an die Freebox zu senden

### Wake-on-LAN-Funktion

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_wol.png" alt="Geräte bearbeiten" width="800" /></p>

- Verbundenes Gerät auswählen
- Auswahl ändern Gerät mit dem nächsten Wert

  > - **Wake-on-LAN**

- Anmerkungen: Ermöglicht die Eingabe eines Passworts
- Gerät bearbeiten: Ermöglicht es, die Änderung an die Freebox zu senden

Die Steuerung erfolgt über das Modul „Verbundene Geräte“ oder über ein Szenario.

## Freebox Delta "Hausautomation"

Der Hausautomationsteil der Freebox Delta (Tiles, Alarm, Fernbedienung, Kameras, Home Adapters) wird auf einer eigenen Seite beschrieben: [Hausautomation]({{site.baseurl}}/plugin-freebox_os/de_DE/domotique).

## Aktualisierungsintervall (Cron) der Geräte

- Es ist möglich, den Cron-Zeitplan für die Aktualisierung jedes Geräts zu ändern. Standardmäßig gilt:

  > Home Adapter, FREEBOX – Fernbedienung (Alarmanlage), Kindersicherung und „Meine Geräte“ (außer Festplatte) = **Cron wird auf 5 Minuten eingestellt**
  >
  > Festplatte = **Cron wird auf 1 Uhr eingestellt**

- Mit diesem Cron-Job können verschiedene Befehle vom Typ „Infos“ aktualisiert werden; die Geräte werden automatisch aktualisiert, sobald ein Befehl ausgeführt wird.
  > Aktionsbefehle sind von diesem Cron-Job nicht betroffen.
  >
  > Je kürzer die Zeit ist, desto höher ist die Auslastung der Freebox-CPU.

- Für den **Hausautomationsteil** der Freebox Delta: siehe die Seite [Hausautomation]({{site.baseurl}}/plugin-freebox_os/de_DE/domotique).
