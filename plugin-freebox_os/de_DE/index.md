# Freebox_OS-Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />


## Beschreibung

Mit diesem Plugin können Sie Informationen von Ihrem FreeboxOS (Freebox Révolution-, 4K-, DELTA-, POP- oder Ultra-Server) abrufen und über Widgets oder Szenarien, die die erstellten Befehle enthalten, mit diesem interagieren.

>
> **Damit das Plugin funktioniert, muss die Freebox Serveur in der Version 4.12.1 installiert sein.**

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

Sobald das Plugin installiert und aktiviert ist, ist keine weitere Konfiguration erforderlich.

## Kopplung (Authentifizierung)

Die Kopplung verbindet Jeedom mit der Freebox: auf der Hauptseite des Plugins auf **Pairing** klicken und dann dem Assistenten folgen (Einstellungen, Autorisierung auf der Freebox, Zugriffsrechte, Gerätesuche).

Alle Schritte, die in Freebox OS zu vergebenden Zugriffsrechte und die Fehlerbehebung sind auf der eigenen Seite beschrieben: [Kopplung]({{site.baseurl}}/plugin-freebox_os/de_DE/appairage).

# Standardausstattung

Klicken Sie auf die Schaltfläche **_Standardgeräte scannen_**. Das Plugin erstellt daraufhin die verschiedenen Standardgeräte der Freebox.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_systeme.png" alt="Suche nach Systemgeräten" width="60" /></p>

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

> Diese Steuerungsfunktionen wurden mit Version 4.2 der Freebox eingeführt.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_parental.png" alt="Suche nach Kindersicherung" width="60" /></p>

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

## Freebox Delta

> Die Freebox Delta bietet ein Sicherheitspaket sowie die Anbindung an bestimmte Geräte.

Klicken Sie auf die Schaltfläche **_Scan Tiles_**. Daraufhin werden die Geräte und die Steuerelemente der verschiedenen angeschlossenen Geräte angelegt.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_tiles.png" alt="Suche nach spezifischen Freebox-Delta-Geräten" width="60" /></p>

### Alarmstatus

> Das Plugin meldet den Alarmstatus über den Befehl „Alarmstatus“

![Alarmstatus]({{site.baseurl}}/plugin-freebox_os/{{site.img}}/alarme_statut.png)
Mögliche Werte sind:

> **idle** = Alarm deaktiviert
> **alarm_1_arming** = Der Hauptalarm ist aktiviert. Es handelt sich um einen Countdown, bei dem nur Sensoren, die sich nicht im Bereich befinden, den Alarm auslösen können.
> **alarm_2_arming** = Die Teilalarmfunktion ist aktiviert. Es handelt sich um einen Countdown, bei dem nur Sensoren, die sich nicht im Überwachungsbereich befinden, den Alarm auslösen können.
> **alarm_1_armed** = Vollalarm aktiviert
> **alarm_2_armed** = Teilalarm aktiviert
> **alarm1_alert_timer** = Der Hauptalarm wurde durch einen Sensor in der Zeitzone ausgelöst, und die Sirene wird nach Ablauf eines Countdowns ertönen
> **alarm2_alert_timer** = Der Nachtalarm wurde durch einen Sensor in der Zeitzone ausgelöst, und die Sirene wird nach Ablauf eines Countdowns ertönen
> **Alarm** = Die Sirene ertönt

> Das Alarmsystem ist mit Homebridge und der mobilen App kompatibel: Es sind keine Einstellungen erforderlich.
> Um die Integration zu ermöglichen, wurden Informationsbefehle hinzugefügt, die die Interaktion mit dem Alarm-Plugin ermöglichen.
>
> - **Aktiv** = Binärinformation (1 = Alarm aktiviert)
> - **Status** = Binäre Information (1 = Sirene aktiv)

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/alarme_dashboard.png" alt="Alarmstatus" width="250" /></p>

### Status der Fernbedienung

> Das Plugin protokolliert den Verlauf der Fernbedienung und zeigt die zuletzt mit der Fernbedienung ausgeführte Aktion an.

- Mögliche Werte sind:
  > **null** oder **0** = Kein Status
  > **1** = Hauptalarm
  > **2** = Deaktivierung
  > **3** = Sekundärer Alarm

### Kameras

> Die Kameras werden automatisch erstellt, wenn das Kamera-Plugin installiert ist

## Aktualisierungsintervall (Cron) der Geräte

- Es ist möglich, den Cron-Zeitplan für die Aktualisierung jedes Geräts zu ändern. Standardmäßig gilt:

  > Home Adapter, FREEBOX – Fernbedienung (Alarmanlage), Kindersicherung und „Meine Geräte“ (außer Festplatte) = **Cron wird auf 5 Minuten eingestellt**
  >
  > Festplatte = **Cron wird auf 1 Uhr eingestellt**

- Mit diesem Cron-Job können verschiedene Befehle vom Typ „Infos“ aktualisiert werden; die Geräte werden automatisch aktualisiert, sobald ein Befehl ausgeführt wird.
  > Aktionsbefehle sind von diesem Cron-Job nicht betroffen.
  >
  > Je kürzer die Zeit ist, desto höher ist die Auslastung der Freebox-CPU.

- Seit der Plugin-Version 20210507 gilt für den **Bereich Hausautomation**
  > Ein globaler Aktualisierungs-Cron-Job ist standardmäßig aktiviert
  >
  > <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/cron_tiles.png" alt="Aktualisierungszeit" width="800" /></p>
  >
  > Wenn diese Option deaktiviert ist, wird der **Cron auf 1 Minute eingestellt**

## Die Kacheln

*Aufgrund der Weiterentwicklung der Freebox*S sind möglicherweise nicht alle Geräte in das System integriert.*

- Um die neuen Systeme integrieren zu können, ist Folgendes erforderlich:

  > Das Plugin in den Debug-Modus versetzen
  > Den Daemon neu starten
  > **_Debug Tiles_** erstellen

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/debug.png" alt="Debug-Kacheln" width="60" /></p>

Eröffnen Sie ein Thema (sofern noch kein Thema diese Anfrage behandelt) in der Community und geben Sie folgende Informationen an

- Einen Screenshot der Anlage erstellen

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/tiles1.png" alt="Ausstattung Tiles 1" width="800" /></p>

- Einen Screenshot der Steuerelemente des Geräts erstellen

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/tiles2.png" alt="Tiles 2-Ausstattung" width="800" /></p>

- Bitte reichen Sie die Protokolle im Textformat ein und nicht als Screenshot.
  > [Siehe Absatz **11**: Richtig formatieren](https://community.jeedom.com/t/comment-nous-aider-a-vous-aider-ou-comment-poser-une-bonne-question/34932)

```
    [2020-08-24 07:37:41][DEBUG] : ┌───────── Commande trouvée pour l'équipement FREEBOX : FREEBOX - Eclairage Canapé -- Pièce : Salon (Node ID 9)
[2020-08-24 07:37:41][DEBUG] : │ Label : Enclenché -- Name : switch_state
[2020-08-24 07:37:41][DEBUG] : │ Type (eq) : light -- Action (eq): intensity_picker
[2020-08-24 07:37:41][DEBUG] : │ Index : 0 -- Value Type : bool -- Access : rw
[2020-08-24 07:37:41][DEBUG] : │ Valeur actuelle :
[2020-08-24 07:37:41][DEBUG] : │ Range : ----- -- Range color : -
[2020-08-24 07:37:41][DEBUG] : │ Name: Etat -- Type : info -- LogicalID : 0 -- Template Widget / Ligne : core::light/0-- Type de générique : LIGHT_STATE -- Inverser : 0 -- Icône :  -- Min/Max : default/default
[2020-08-24 07:37:41][DEBUG] : │ No Repeat pour l'info avec le nom : Etat
[2020-08-24 07:37:41][DEBUG] : │ Name: On -- Type : action -- LogicalID : PB_On -- Template Widget / Ligne : core::light/1-- Type de générique : LIGHT_ON -- Inverser : 0 -- Icône :  -- Min/Max : default/default
[2020-08-24 07:37:41][DEBUG] : │ Name: Off -- Type : action -- LogicalID : PB_Off -- Template Widget / Ligne : core::light/0-- Type de générique : LIGHT_OFF -- Inverser : 0 -- Icône :  -- Min/Max : default/default
[2020-08-24 07:37:41][DEBUG] : └─────────
[2020-08-24 07:37:41][DEBUG] : ┌───────── Commande trouvée pour l'équipement FREEBOX : FREEBOX - Eclairage Canapé -- Pièce : Salon (Node ID 9)
[2020-08-24 07:37:41][DEBUG] : │ Label : Luminosité -- Name : luminosity
[2020-08-24 07:37:41][DEBUG] : │ Type (eq) : light -- Action (eq): intensity_picker
[2020-08-24 07:37:41][DEBUG] : │ Index : 2 -- Value Type : int -- Access : rw
[2020-08-24 07:37:41][DEBUG] : │ Valeur actuelle : 254
[2020-08-24 07:37:41][DEBUG] : │ Range : ----- -- Range color : -
[2020-08-24 07:37:41][DEBUG] : │ Name: Etat Luminosité -- Type : info -- LogicalID : 2 -- Template Widget / Ligne : /0-- Type de générique : LIGHT_COLOR -- Inverser : 0 -- Icône :  -- Min/Max : 0/255
[2020-08-24 07:37:41][DEBUG] : │ No Repeat pour l'info avec le nom : Etat Luminosité
[2020-08-24 07:37:41][DEBUG] : │ Name: Luminosité -- Type : action -- LogicalID : 2 -- Template Widget / Ligne : default/0-- Type de générique : LIGHT_SET_COLOR -- Inverser : 0 -- Icône :  -- Min/Max : 0/255
[2020-08-24 07:37:41][DEBUG] : └─────────
```
