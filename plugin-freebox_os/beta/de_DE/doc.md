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

> Für jedes Gerät steht ein eigenes Widget zur Verfügung (Feld **„Widget-Vorlage“** in den erweiterten Einstellungen des Geräts). So ändern Sie die Farben oder das Layout: [CSS-Dokumentation]({{site.baseurl}}/plugin-freebox_os/fr_FR/css)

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


<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_commandes.png" alt="Suche nach bestimmten Geräten" width="800" /></p>

> Ein täglicher Cron-Job sorgt dafür, dass automatisch nach neuen Geräten gesucht wird

### Das Widget für vernetzte Geräte

Die Geräte „Vernetzte Geräte“ und „Vernetzte Geräte (Gast-WLAN)“ verfügen über ein eigenes Widget auf dem Dashboard und auf dem Smartphone. Es ist standardmäßig aktiviert und kann über das Kontrollkästchen **„Widget-Vorlage“** in den erweiterten Einstellungen des Geräts deaktiviert werden.

> - Die Geräte sind nach Kategorien geordnet (Computer und Mobilgeräte, Netzwerk, Multimedia, Haus, Sonstiges), mit Angabe der Anzahl der verbundenen Geräte
> - Es werden nur die Geräte angezeigt, deren Steuerung angezeigt wird. Mit der Option **„Nur verbundene Geräte anzeigen“** werden nicht verbundene Geräte ausgeblendet, zählen aber weiterhin zur Gesamtzahl ihrer Kategorie.
> - Auf dem Dashboard öffnet sich durch einen Klick auf ein Gerät das Fenster „Netzwerk-Tools“

> So ändern Sie die Farben oder das Erscheinungsbild des Widgets: [CSS-Dokumentation]({{site.baseurl}}/plugin-freebox_os/fr_FR/css)

## Netzwerkverwaltung

Mit dieser Anlage ist es für jedes Gerät im Netzwerk möglich, Folgendes zu tun:

> - Eine feste IP-Adresse zuweisen, ändern oder löschen
> - MAC-Filterliste (WLAN) hinzufügen, entfernen oder ändern
> - Elternkontrollprofil hinzufügen, entfernen oder ändern
> - Gerätenamen und -typ ändern
> - Gerät aktivieren (Wake on LAN)
> - DHCP-Optionen aktivieren oder deaktivieren

### Das Widget

Ein spezielles Widget ist auf dem Dashboard und auf dem Smartphone verfügbar. Es ist standardmäßig aktiviert und kann über das Kontrollkästchen **„Widget-Vorlage“** in den erweiterten Einstellungen des Geräts deaktiviert werden.

> So ändern Sie die Farben oder das Erscheinungsbild des Widgets, der Geräte-Kacheln und der Fenster: [CSS-Dokumentation]({{site.baseurl}}/plugin-freebox_os/fr_FR/css)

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

- **Auswahl „Gerätetyp“** kann zu allen Aktionen hinzugefügt werden: Der Typ wird dabei gleichzeitig geändert.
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

### Das Fenster „Netzwerk-Tools“

Über das Widget eines verbundenen Geräts können Sie im Fenster „Netzwerk-Tools“ außerdem den Typ, die feste IP-Adresse, die Whitelist und Blacklist sowie das Kindersicherungsprofil ändern und das Gerät aus dem Ruhezustand aktivieren. Diese Änderungen erfolgen über die Funktion „Netzwerkverwaltung“: Es gelten dieselben Regeln und Bestätigungen wie beim Widget.

## Freebox Delta „Hausautomation“

> Die Freebox Delta bietet ein Sicherheitspaket sowie die Anbindung an bestimmte Geräte.

Klicken Sie auf die Schaltfläche **_Scan Tiles_**. Daraufhin werden die Geräte und die Steuerelemente der verschiedenen angeschlossenen Geräte angelegt.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_tiles.png" alt="Suche nach spezifischen Freebox-Delta-Geräten" width="60" /></p>

### Besonderheiten von Home Adapters (nur Freebox Delta), vernetzte Geräte, Festplatte und System

Diese vier Geräte sind bei ihrer Erstellung standardmäßig leer, mit Ausnahme des Systems, das die für alle Freebox-Geräte gemeinsamen Informationen enthält.

Öffnen Sie jedes Gerät und klicken Sie auf die Schaltfläche „Suchen“

> Das Plugin sucht nach den verschiedenen zugehörigen Befehlen und erstellt diese.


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
