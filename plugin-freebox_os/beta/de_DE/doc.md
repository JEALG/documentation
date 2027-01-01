# Plugin Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Wichtig

> **_Zur Erinnerung_**: Wenn keine Informationen zum Update vorliegen, bedeutet dies, dass es sich ausschließlich um Aktualisierungen der Dokumentation, Übersetzungen oder Korrekturen kleinerer Fehler handelt.
> Die mindestens erforderliche Version des Jeedom-Cores steigt auf {{ site.data.versions.core_min }}.
> Die mindestens erforderliche Debian-Version steigt auf {{ site.data.versions.debian_min }}.
> Die mindestens erforderliche Version des Freebox Servers steigt auf {{ site.data.versions.freebox_firmware_min }}.

## Dokumentation BETA

## Beschreibung

Mit diesem Plugin können Sie die Informationen Ihres Freebox OS (Freebox Server Révolution, 4K, Delta, Pop oder Ultra) abrufen und über Widgets oder Szenarien mit den erstellten Befehlen damit interagieren.

>
> **Damit das Plugin funktioniert, muss die Freebox-Server-Version {{ site.data.versions.freebox_firmware_min }} installiert sein.**

Die Informationen und Befehle Ihres Freebox Servers, die in Jeedom verfügbar sind (die Befehle jedes Geräts sind im Teil **Die Standardgeräte** im Detail beschrieben):

- **System**: Informationen der Box (Modell, Firmware, IP, eingeschaltet seit...), Temperaturen und Lüfter, Sprache, Neustart, Standby-Modus und 4G _(wenn die Box sie unterstützt)_
- **Freebox-Datenraten**: Upload- und Download-Raten, empfangene und gesendete Daten, Status und Art der Verbindung, IPv4 / IPv6, Glasfaser-, xDSL- und 4G-Informationen
- **Wifi**: WLAN ein-, ausschalten oder neu starten, MAC-Filterung (weiße und schwarze Liste), WPS-Sitzungen, Eco-WiFi und Steering _(wenn die Box sie unterstützt)_
- **LCD-Display**: Helligkeit, Ausrichtung, Ausblenden des WLAN-Schlüssels, LED und Lichtband _(wenn die Box sie unterstützt)_
- **Telefon** (letzte 24 Stunden): verpasste, angenommene und getätigte Anrufe (Anzahl und Liste), Sprachnachrichten, Anrufliste leeren oder alles als gelesen markieren
- **Festplatte**: Belegung der Partitionen, Temperatur, Status der RAIDs
- **Downloads**: Anzahl der Aufgaben pro Status, Geschwindigkeiten, Download-Modus, Start / Stopp
- **Netzwerkfreigaben**: Windows- und Mac-Dateifreigabe, FTP, Drucker, TFTP-Server
- **Vernetzte Geräte** und **Vernetzte Geräte im Gast-WLAN**: Anwesenheit jedes Geräts, Wake on LAN
- **Netzwerkverwaltung**: feste IP, MAC-Filterung, Profil der Kindersicherung, Name und Typ der Geräte, DHCP-Optionen
- **Player**: Status, Sender, Lautstärke, Anwendungen, Tasten der Fernbedienung
- **VPN-Server** und **VPN-Client**: Status der VPN-Server der Box und der verbundenen Benutzer, Status der Verbindung der Box zu einem externen VPN _(schreibgeschützt)_
- **Freeplug**, **VM** und **Air Média**: Status und Befehle jedes Geräts
- **Kindersicherung**: Status jedes Profils, zulassen, blockieren oder vorübergehend blockieren
- **Hausautomation** _(nur Freebox Delta)_: Alarmanlage, Melder, Kameras, Rollläden, Steckdosen... siehe die Seite [Hausautomation]({{site.baseurl}}/plugin-freebox_os/de_DE/domotique)

## Installation und Kopplung

Sobald das Plugin installiert und aktiv ist, muss die Kopplung durchgeführt werden, die Jeedom mit der Freebox verbindet: Klicken Sie auf der Hauptseite des Plugins auf **Kopplung** und folgen Sie dann dem Assistenten (Einstellungen, sichere Verbindung, Autorisierung auf der Freebox, Zugriffsrechte, Geräte-Scan).

<span style="color:red"><b>Der Daemon kann erst starten (Status OK), wenn die Kopplung abgeschlossen ist.</b></span>

Alle Schritte, die in Freebox OS zu erteilenden Zugriffsrechte und die Fehlerbehebung sind auf der dedizierten Seite beschrieben: [Kopplung]({{site.baseurl}}/plugin-freebox_os/de_DE/appairage).

## Die Standardgeräte

Klicken Sie auf die Schaltfläche **Scan - Standardgeräte**; das Plugin erstellt die verschiedenen Standardgeräte der Freebox.

> Für jedes Gerät steht ein dediziertes Widget zur Verfügung (Kästchen **„Widget-Vorlage"** in der erweiterten Konfiguration des Geräts). Um die Farben oder die Darstellung der Widgets, der Gerätekacheln und der Fenster des Plugins zu ändern: [CSS-Dokumentation]({{site.baseurl}}/plugin-freebox_os/de_DE/css)

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-bullseye" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan - Standardgeräte</span></span></p>

Die folgenden Geräte werden erstellt. Für jedes Gerät listet die Tabelle seine Befehle auf:

- **Sichtbar**: Anzeige des Befehls auf dem Widget bei der Erstellung (danach in der Registerkarte Befehle des Geräts änderbar)
- **Erstellung**: Bedingung für die Erstellung des Befehls. Befehle, die von der Box abhängen, werden nur erstellt, wenn die Box die Funktion unterstützt
- die Texte in _Kursivschrift_ werden durch die Informationen der Freebox ersetzt (Name, Seriennummer...)

### LCD-Display

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_lcd.png" alt="LCD" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_LCD.png" alt="Widget LCD-Display" width="200" /></p>

Immer erstellt.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | :---: | :---: | --- |
| État Luminosité écran LCD<br>Luminosité écran LCD | Info (numerisch)<br>Aktion (Schieberegler) | `Nein`<br>`Ja` | Immer |
| Cacher Clef Wifi<br>Cacher Clef Wifi On / Off | Info (binär)<br>Aktion (Schaltfläche) | `Nein`<br>`Ja` | Immer |
| État Orientation<br>Orientation | Info (Text)<br>Aktion (Liste) | `Nein`<br>`Ja` | Wenn die Box die Textausrichtung unterstützt |
| Forcer Orientation<br>Forcer Orientation On / Off | Info (binär)<br>Aktion (Schaltfläche) | `Nein`<br>`Ja` | Wenn die Box die Textausrichtung unterstützt |
| Bandeau LED Éteint<br>Éteindre LED On / Allumer LED Off | Info (binär)<br>Aktion (Schaltfläche) | `Nein`<br>`Ja` | Wenn die Box die LED ausschalten kann |
| État Économiseur écran<br>Économiseur écran | Info (Text)<br>Aktion (Liste) | `Nein`<br>`Ja` | Wenn die Box einen Bildschirmschoner hat |
| Animation du bandeau lumineux<br>Choix animation du bandeau lumineux | Info (Text)<br>Aktion (Liste) | `Nein`<br>`Ja` | Wenn die Box ein LED-Band hat |
| État Luminosité du bandeau LED<br>Luminosité du bandeau LED | Info (numerisch)<br>Aktion (Schieberegler) | `Nein`<br>`Ja` | Wenn die Box ein LED-Band hat |
| État du bandeau de LED<br>Bandeau LED On / Off | Info (binär)<br>Aktion (Schaltfläche) | `Nein`<br>`Ja` | Wenn die Box ein LED-Band hat |
| Planning LED activé<br>Planning LED On / Off | Info (binär)<br>Aktion (Schaltfläche) | `Nein`<br>`Ja` | Wenn die Box ein LED-Band hat |
| Prochain changement du planning LED | Info (Text) | `Ja` | Wenn die Box ein LED-Band hat |

### Air Média

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_airmedia.png" alt="airmedia" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_airmedia.png" alt="Widget Air Média" width="200" /></p>

Box im Router-Modus, und nur wenn die Option **Air-Média-Gerät erstellen** in den Einstellungen aktiviert ist.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | :---: | :---: | --- |
| Choix du Player AirMedia | Aktion (Liste) | `Ja` | Immer |
| Choix du Média | Aktion (Liste) | `Ja` | Immer |
| Envoyer URL | Aktion (Nachricht) | `Ja` | Immer |
| Envoyer Mot de passe | Aktion (Nachricht) | `Ja` | Immer |
| Start | Aktion (Schaltfläche) | `Ja` | Immer |
| Stop | Aktion (Schaltfläche) | `Ja` | Immer |
| Serveur AirMedia<br>Activer / Désactiver Serveur AirMedia | Info (binär)<br>Aktion (Schaltfläche) | `Nein`<br>`Ja` | Immer |
| Mot de passe Serveur AirMedia | Aktion (Nachricht) | `Ja` | Immer |

#### Das Air-Média-Sendefenster

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_airmedia.png" alt="Air-Média-Fenster" width="800" /></p>

Um ein Medium auf einem Player wiederzugeben, können Sie in einem Fenster die Datei auswählen:

- **Festplatte der Freebox**: die Ordner und Dateien auf der Festplatte der Box durchsuchen (Schaltfläche **Übergeordneter Ordner**, um nach oben zu gehen), dann **Eine Datei auswählen**.
- **Von diesem Gerät**: eine Datei vom aktuellen Gerät senden, innerhalb der angegebenen **maximalen Größe**.
- Schaltfläche **Senden**, um die Wiedergabe zu starten.

> Eine zu große Datei oder eine Datei eines nicht kompatiblen Typs wird abgelehnt (Meldung „Datei zu groß" oder „Senden nicht möglich").

### Vernetzte Geräte und Vernetzte Geräte im Gast-WLAN

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_network.png" alt="network" width="40" /> <img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_networkwifiguest.png" alt="networkwifiguest" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_network.png" alt="Widget Vernetzte Geräte" width="200" /></p>

Box im Router-Modus. Ein Befehl pro Gerät: siehe den Teil **Das Widget der vernetzten Geräte** weiter unten.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | :---: | :---: | --- |
| Rechercher les nouveaux appareils | Aktion (Schaltfläche) | `Ja` | Immer |
| _Gerätename_ | Info (binär) | `Je nach Option` | Einer pro Gerät (Anwesenheit im Netzwerk) |

### Festplatte

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_disk.png" alt="disk" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_disk.png" alt="Widget Festplatte" width="200" /></p>

Nur wenn eine Festplatte vorhanden und aktiv ist.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | :---: | :---: | --- |
| Disque [_Seriennummer_] Temperature | Info (numerisch) | `Ja` | Wenn die Box die Temperatur der Festplatte angibt |
| Disque [_Seriennummer_] Tourne | Info (binär) | `Ja` | Wenn die Festplatte eine Seriennummer hat |
| _Partitionsname_ - _Typ_ - _Dateisystem_ | Info (numerisch) | `Ja` | Eine pro Partition (Belegung) |
| Raid _nom_ state | Info (Text) | `Ja` | Einer pro RAID |
| Raid _nom_ sync_action | Info (Text) | `Ja` | Einer pro RAID |
| Raid _nom_ degraded | Info (binär) | `Ja` | Einer pro RAID |
| État Rôle Disque _Seriennummer_ | Info (Text) | `Ja` | Eine pro Festplatte des RAID |

### Freebox-Datenraten

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_connexion.png" alt="connexion" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_connexion.png" alt="Widget Freebox-Datenraten" width="200" /></p>

Immer erstellt.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | :---: | :---: | --- |
| Débit descendant | Info (numerisch) | `Ja` | Immer |
| Débit montant | Info (numerisch) | `Ja` | Immer |
| Débit descendant (max) | Info (numerisch) | `Ja` | Immer |
| Débit montant (max) | Info (numerisch) | `Ja` | Immer |
| Reçu | Info (numerisch) | `Ja` | Immer |
| Émis | Info (numerisch) | `Ja` | Immer |
| Type de connexion | Info (Text) | `Ja` | Immer |
| État de la connexion | Info (Text) | `Ja` | Immer |
| IPv4 | Info (Text) | `Ja` | Immer |
| IPv6 | Info (Text) | `Ja` | Immer |
| Réponse Ping | Info (binär) | `Ja` | Immer |
| Proxy Wake on Lan | Info (binär) | `Ja` | Immer |
| Type de connexion Fibre | Info (Text) | `Ja` | Glasfaserverbindung, wenn die Box den Verbindungstyp angibt |
| Module Fibre présent | Info (binär) | `Ja` | Glasfaserverbindung |
| Signal Fibre présent | Info (binär) | `Ja` | Glasfaserverbindung |
| État Alimentation | Info (binär) | `Ja` | Glasfaserverbindung |
| Puissance transmise | Info (numerisch) | `Ja` | Glasfaserverbindung |
| Puissance reçue | Info (numerisch) | `Ja` | Glasfaserverbindung |
| Débit xDSL Descendant | Info (numerisch) | `Ja` | Wenn die Box 4G hat |
| Débit xDSL Montant | Info (numerisch) | `Ja` | Wenn die Box 4G hat |
| Débit xDSL Descendant (max) | Info (numerisch) | `Nein` | Wenn die Box 4G hat |
| Débit xDSL Montant (max) | Info (numerisch) | `Nein` | Wenn die Box 4G hat |
| État de la connexion xDSL 4G | Info (Text) | `Ja` | Wenn die Box 4G hat |

### Freeplug

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_freeplug.png" alt="freeplug" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_freeplug.png" alt="Widget Freeplug" width="200" /></p>

Ein Gerät pro Freeplug.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | :---: | :---: | --- |
| Redémarrer | Aktion (Schaltfläche) | `Ja` | Immer |
| Rôle | Info (Text) | `Ja` | Immer |
| Modèle | Info (Text) | `Ja` | Immer |
| Statut Ethernet | Info (Text) | `Ja` | Immer |
| Freeplug connecté | Info (Text) | `Ja` | Immer |
| Débit réception | Info (numerisch) | `Ja` | Immer |
| Débit émission | Info (numerisch) | `Ja` | Immer |
| Vitesse Ethernet | Info (numerisch) | `Ja` | Immer |
| Ethernet full duplex | Info (binär) | `Nein` | Immer |
| Branché sur la Freebox | Info (binär) | `Ja` | Immer |
| Inactif depuis | Info (numerisch) | `Ja` | Immer |
| Réseau CPL | Info (Text) | `Nein` | Immer |

### Netzwerkverwaltung

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_management.png" alt="management" width="40" />

Box im Router-Modus. Siehe den Teil **Netzwerkverwaltung** weiter unten.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | :---: | :---: | --- |
| Sélection Type de périphérique | Aktion (Liste) | `Nein` | Immer |
| Sélection modification Appareil | Aktion (Liste) | `Nein` | Immer |
| Choix IP | Aktion (Nachricht) | `Nein` | Immer |
| Nom Appareil | Aktion (Nachricht) | `Nein` | Immer |
| Commentaire | Aktion (Nachricht) | `Nein` | Immer |
| Modifier Appareil | Aktion (Schaltfläche) | `Nein` | Immer |
| Baux statiques | Info (Text) | `Ja` | Immer |
| Début plage adresse IP | Info (Text) | `Ja` | Immer |
| Fin plage adresse IP | Info (Text) | `Ja` | Immer |
| Gateway IP | Info (Text) | `Ja` | Immer |
| État Firewall IPv6 | Info (binär) | `Ja` | Immer |
| Sélection du contrôle parental | Aktion (Liste) | `Nein` | Immer |
| Sélection du filtrage MAC | Aktion (Liste) | `Nein` | Immer |
| Redirections de ports actives | Info (Text) | `Ja` | Immer |
| Activer redirection de port<br>Désactiver redirection de port | Aktion (Liste)<br>Aktion (Liste) | `Ja`<br>`Ja` | Immer |
| Connexions entrantes actives | Info (Text) | `Ja` | Immer |
| Activer connexion entrante<br>Désactiver connexion entrante | Aktion (Liste)<br>Aktion (Liste) | `Ja`<br>`Ja` | Immer |
| État DHCP Assignation IP fixe par machine<br>DHCP Assignation IP fixe par machine On / Off | Info (binär)<br>Aktion (Schaltfläche) | `Nein`<br>`Ja` | Immer |
| État Forcer la réponse en broadcast<br>DHCP Forcer la réponse en broadcast On / Off | Info (binär)<br>Aktion (Schaltfläche) | `Nein`<br>`Ja` | Immer |
| État Ignorer les requêtes hors de la plage<br>DHCP Ignorer les requêtes hors de la plage On / Off | Info (binär)<br>Aktion (Schaltfläche) | `Nein`<br>`Ja` | Immer |
| Sélection appareil connecté | Aktion (Liste) | `Nein` | Immer |

### Netzwerkfreigaben

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_netshare.png" alt="netshare" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_netshare.png" alt="Widget Netzwerkfreigaben" width="200" /></p>

Immer erstellt.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | :---: | :---: | --- |
| Partage Imprimante<br>Activer / Désactiver Partage Imprimante | Info (binär)<br>Aktion (Schaltfläche) | `Nein`<br>`Ja` | Immer |
| Partage de fichiers Windows<br>Activer / Désactiver Partage de fichiers Windows | Info (binär)<br>Aktion (Schaltfläche) | `Nein`<br>`Ja` | Immer |
| Partage de fichiers Mac<br>Activer / Désactiver Partage de fichiers Mac | Info (binär)<br>Aktion (Schaltfläche) | `Nein`<br>`Ja` | Immer |
| Partage FTP<br>Activer / Désactiver Partage FTP | Info (binär)<br>Aktion (Schaltfläche) | `Nein`<br>`Ja` | Immer |
| Activer SMB2 - SMB3<br>Activer / Désactiver Activer SMB2 - SMB3 | Info (binär)<br>Aktion (Schaltfläche) | `Nein`<br>`Ja` | Immer |
| Mot de passe<br>Activer / Désactiver Mot de passe | Info (binär)<br>Aktion (Schaltfläche) | `Nein`<br>`Ja` | Immer |
| Autoriser les accès invité<br>Activer / Désactiver Autoriser les accès invité | Info (binär)<br>Aktion (Schaltfläche) | `Nein`<br>`Ja` | Immer |
| Serveur TFTP<br>Activer / Désactiver Serveur TFTP | Info (binär)<br>Aktion (Schaltfläche) | `Nein`<br>`Ja` | Immer |
| Workgroup | Info (Text) | `Nein` | Immer |
| Nom Utilisateur | Info (Text) | `Nein` | Immer |
| Icône finder<br>Choix Icône finder | Info (Text)<br>Aktion (Liste) | `Nein`<br>`Ja` | Immer |
| Utilisateur Mac | Info (Text) | `Nein` | Immer |

### Player

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_player.png" alt="player" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_player.png" alt="Widget Player" width="200" /></p>

Ein Gerät pro Player.

> **Der Player muss während der Suche unbedingt eingeschaltet und nicht im Tiefschlaf (Révolution) sein**, sonst werden nur die **Immer**-Befehle erstellt.
>
> Die Player mini4K/POP sind verfügbar, melden aber ihren Status nicht.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | :---: | :---: | --- |
| MAC | Info (Text) | `Nein` | Immer |
| Type | Info (Text) | `Nein` | Immer |
| Modèle | Info (Text) | `Nein` | Immer |
| Version | Info (Text) | `Nein` | Wenn die API-Version des Players bekannt ist |
| État | Info (Text) | `Ja` | Wenn der Player seinen Status während der Suche meldet |
| Nom de la chaîne | Info (Text) | `Ja` | Wenn der Player seinen Status während der Suche meldet |
| Numéro de chaîne<br>Choix de la chaîne | Info (numerisch)<br>Aktion (Schieberegler) | `Nein`<br>`Ja` | Wenn der Player seinen Status während der Suche meldet |
| Nom Application<br>Lancer Application | Info (Text)<br>Aktion (Liste) | `Nein`<br>`Ja` | Wenn der Player seinen Status während der Suche meldet |
| État du player<br>Contrôle player | Info (Text)<br>Aktion (Liste) | `Ja`<br>`Ja` | Wenn der Player seinen Status während der Suche meldet |
| Sous-titres | Info (binär) | `Nein` | Wenn der Player seinen Status während der Suche meldet |
| Volume<br>Choix du Volume | Info (numerisch)<br>Aktion (Schieberegler) | `Nein`<br>`Ja` | Wenn der Player seinen Status während der Suche meldet |
| Mute<br>Mute On / Off | Info (binär)<br>Aktion (Schaltfläche) | `Nein`<br>`Ja` | Wenn der Player seinen Status während der Suche meldet |
| Redémarrage | Aktion (Schaltfläche) | `Ja` | Wenn der Player seinen Status während der Suche meldet |
| Touche télécommande | Aktion (Liste) | `Ja` | Wenn der Player seinen Status während der Suche meldet |
| Adresse IPV4 du player | Info (Text) | `Nein` | Nur mit der Box im Router-Modus |
| Disponible sur le réseau | Info (binär) | `Ja` | Immer |
| Disponible depuis le | Info (Text) | `Ja` | Immer |
| API Disponible | Info (binär) | `Ja` | Immer |

#### Die Fernbedienung des Players

Die Tasten der Fernbedienung des Widgets (und der Befehl **Touche télécommande**) werden auf zwei Arten an den Player gesendet:

| Methode | Wann | Einstellung |
| --- | --- | --- |
| HID | Feld **Netzwerk-Fernbedienungscode** leer (Standard) | Keine: die Adresse der Fernbedienung wird vom Plugin automatisch gefunden (Box im Router-Modus) |
| HTTP | Feld **Netzwerk-Fernbedienungscode** ausgefüllt | 8-stelliger Code des Players |

Um die HTTP-Methode zu verwenden:

1. Gehen Sie auf dem Player zu **Einstellungen > System > Informationen** und notieren Sie den **Netzwerk-Fernbedienungscode** (8 Ziffern)
2. Öffnen Sie in Jeedom **Plugins > Kommunikation > Freebox OS** und dann das Gerät des Players
3. Geben Sie in der Registerkarte **Gerät**, Teil **Spezifische Parameter**, den Code in das Feld **Netzwerk-Fernbedienungscode** ein
4. Klicken Sie auf **Speichern**

Um zur HID-Methode zurückzukehren, leeren Sie das Feld und speichern Sie.

> Die HTTP-Methode funktioniert wie die echte Fernbedienung des Players: Sie sollte ausprobiert werden, wenn eine Anwendung nicht auf die von der HID-Methode gesendeten Tasten reagiert.
>
> Einige Tasten sind nur mit einer der beiden Methoden verfügbar: in diesem Fall weist eine Meldung im Log darauf hin.

Die verwendete Methode ist im Log des Plugins (Debug-Ebene) bei jeder gesendeten Taste sichtbar: `[Télécommande HID] Touche ...` oder `[Télécommande HTTP] Touche ...`.

### System

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_system.png" alt="system" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_system.png" alt="Widget System" width="200" /></p>

Immer erstellt.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | :---: | :---: | --- |
| Nom Freebox | Info (Text) | `Ja` | Immer |
| Mode Freebox | Info (Text) | `Ja` | Immer |
| IP | Info (Text) | `Ja` | Immer |
| Freebox firmware version | Info (Text) | `Ja` | Immer |
| MAC | Info (Text) | `Nein` | Immer |
| Modèle de Freebox | Info (Text) | `Ja` | Immer |
| Allumée depuis | Info (Text) | `Ja` | Immer |
| Board name | Info (Text) | `Nein` | Immer |
| Numéro de série | Info (Text) | `Nein` | Immer |
| Statut du disque | Info (Text) | `Ja` | Immer |
| Info mise à jour Freebox Server | Info (Text) | `Nein` | Immer |
| Type de Freebox | Info (Text) | `Ja` | Immer |
| Type de Wifi | Info (Text) | `Nein` | Immer |
| Langue de la Box<br>Choix Langue | Info (Text)<br>Aktion (Liste) | `Ja`<br>`Ja` | Immer |
| Mode Standby disponible | Info (binär) | `Nein` | Wenn die Box den Standby-Modus unterstützt |
| État Mode de veille<br>Mode de veille Planning On / Off | Info (binär)<br>Aktion (Schaltfläche) | `Nein`<br>`Ja` | Wenn die Box den Standby-Modus unterstützt |
| État Type de mise en veille<br>Choix Type de mise en veille | Info (Text)<br>Aktion (Liste) | `Ja`<br>`Ja` | Wenn die Box den Standby-Modus unterstützt |
| Mode Veille Wifi | Info (binär) | `Nein` | Wenn die Box Eco-WiFi unterstützt |
| Support USB3 | Info (Text) | `Ja` | Wenn die Box den Status von USB3 angibt |
| Redémarrage | Aktion (Schaltfläche) | `Ja` | Immer |
| _nom_ | Info (numerisch) | `Ja` | Eine pro Temperatursonde |
| _nom_ | Info (numerisch) | `Ja` | Einer pro Lüfter |
| _nom_ | Info (numerisch) | `Ja` | Einer pro Sensor |
| Slot _n°_ - _type_ | Info (binär) | `Nein` | Einer pro Erweiterungskartensteckplatz |
| État 4G<br>4G On / Off | Info (binär)<br>Aktion (Schaltfläche) | `Nein`<br>`Ja` | Wenn eine 4G-Karte vorhanden ist |
| État du réseau 4G | Info (Text) | `Ja` | Wenn eine 4G-Karte vorhanden ist |
| État de la radio 4G | Info (binär) | `Ja` | Wenn eine 4G-Karte vorhanden ist |

### Downloads

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_downloads.png" alt="downloads" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_downloads.png" alt="Widget Downloads" width="200" /></p>

Box im Router-Modus, und nur wenn eine Festplatte vorhanden und aktiv ist.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | :---: | :---: | --- |
| Nb de tâche(s) | Info (numerisch) | `Ja` | Immer |
| Nb de tâche(s) active(s) | Info (numerisch) | `Ja` | Immer |
| Nb de tâche(s) en extraction | Info (numerisch) | `Ja` | Immer |
| Nb de tâche(s) en réparation | Info (numerisch) | `Ja` | Immer |
| Nb de tâche(s) en vérification | Info (numerisch) | `Ja` | Immer |
| Nb de tâche(s) en attente | Info (numerisch) | `Ja` | Immer |
| Nb de tâche(s) en erreur | Info (numerisch) | `Ja` | Immer |
| Nb de tâche(s) stoppée(s) | Info (numerisch) | `Ja` | Immer |
| Nb de tâche(s) terminée(s) | Info (numerisch) | `Ja` | Immer |
| Nb de flux RSS | Info (numerisch) | `Ja` | Immer |
| Nb de flux RSS non lus | Info (numerisch) | `Ja` | Immer |
| État connexion | Info (binär) | `Ja` | Immer |
| État Planning | Info (binär) | `Ja` | Immer |
| Téléchargement en cours | Info (numerisch) | `Ja` | Immer |
| Vitesse réception | Info (numerisch) | `Ja` | Immer |
| Vitesse émission | Info (numerisch) | `Ja` | Immer |
| Mode Téléchargement<br>Choix Mode Téléchargement | Info (Text)<br>Aktion (Liste) | `Ja`<br>`Ja` | Immer |
| Start Téléchargement | Aktion (Schaltfläche) | `Ja` | Immer |
| Stop Téléchargement | Aktion (Schaltfläche) | `Ja` | Immer |

### Telefon

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_phone.png" alt="phone" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_phone.png" alt="Widget Telefon" width="200" /></p>

Immer erstellt. Die Anrufe sind die der letzten 24 Stunden.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | :---: | :---: | --- |
| Nb Manqués | Info (numerisch) | `Ja` | Immer |
| Liste Manqués | Info (Text) | `Ja` | Immer |
| Nb Reçus | Info (numerisch) | `Ja` | Immer |
| Liste Reçus | Info (Text) | `Ja` | Immer |
| Nb Manqués (nouveau) | Info (numerisch) | `Nein` | Immer |
| Liste Manqués (nouveau) | Info (Text) | `Nein` | Immer |
| Nb Reçus (nouveau) | Info (numerisch) | `Nein` | Immer |
| Liste Reçus (nouveau) | Info (Text) | `Nein` | Immer |
| Nb Émis | Info (numerisch) | `Ja` | Immer |
| Liste Émis | Info (Text) | `Ja` | Immer |
| Vider le journal des appels | Aktion (Schaltfläche) | `Ja` | Immer |
| Tout marquer comme lu | Aktion (Schaltfläche) | `Ja` | Immer |
| Nb de messages vocaux | Info (numerisch) | `Ja` | Immer |
| Liste des messages vocaux | Info (Text) | `Nein` | Immer |
| Liste des messages vocaux (nouveau) | Info (Text) | `Nein` | Immer |
| Effacer tous les messages vocaux | Aktion (Schaltfläche) | `Ja` | Immer |
| Marquer tous les messages vocaux comme lus | Aktion (Schaltfläche) | `Ja` | Immer |
| Nb Contacts | Info (numerisch) | `Ja` | Wenn das Recht „Zugriff auf die Kontakte" erteilt ist |
| Liste des contacts | Info (Text) | `Ja` | Wenn das Recht „Zugriff auf die Kontakte" erteilt ist |

#### Die Kontakte

Die Kontakte sind die des Verzeichnisses der Freebox (das der Telefone der Box). Sie erfordern das Recht **„Zugriff auf die Kontakte"** der Anwendung in Freebox OS: dieses Recht ist optional, es wird bei der Kopplung überprüft (Schritt „Rechte"). Die Befehle **Nb Contacts** und **Liste des contacts** werden vom Scan der Standardgeräte nur erstellt, wenn dieses Recht erteilt ist; wird es danach entzogen, werden sie beim nächsten Scan gelöscht.

- **Widget**: der Teil **Kontakte** zeigt die Anzahl der Kontakte und ihre Liste (Name und Nummern) an; ein Klick auf die Zeile klappt sie auf
- **Fenster „Kontakte der Freebox"** (Dashboard): die Schaltfläche <i class="fas fa-address-book"></i> des Teils **Kontakte** öffnet die vollständige Liste, mit einer Suche nach Name oder Nummer, dem Hinzufügen eines Kontakts (Vorname, Name, Firma, Nummer und Typ) und dem Löschen eines Kontakts nach Bestätigung

> Das Hinzufügen und Löschen ist den Administratoren vorbehalten. Die anderen Benutzer sehen nur die Liste.

### VM

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_vm.png" alt="VM" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_VM.png" alt="Widget VM" width="200" /></p>

Ein Gerät pro VM, nur wenn die Box kompatibel ist.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | :---: | :---: | --- |
| Statut | Info (Text) | `Ja` | Immer |
| Start | Aktion (Schaltfläche) | `Ja` | Immer |
| Arrêt propre (ACPI) | Aktion (Schaltfläche) | `Ja` | Immer |
| Arrêt forcé | Aktion (Schaltfläche) | `Ja` | Immer |
| Redémarrer | Aktion (Schaltfläche) | `Ja` | Immer |
| CPU(s) | Info (numerisch) | `Ja` | Immer |
| MAC | Info (Text) | `Nein` | Immer |
| Mémoire | Info (numerisch) | `Ja` | Immer |
| USB | Info (Text) | `Ja` | Immer |
| Écran virtuel | Info (binär) | `Ja` | Immer |
| Nom | Info (Text) | `Nein` | Immer |
| Type de disque | Info (Text) | `Nein` | Immer |
| OS | Info (Text) | `Nein` | Immer |
| cloudinit_hostname | Info (Text) | `Nein` | Immer |
| cloud-init_user-data | Info (Text) | `Nein` | Immer |
| Adresse IP | Info (Text) | `Ja` | Immer |
| cloud-init | Info (binär) | `Nein` | Immer |
| Chemin du disque | Info (Text) | `Nein` | Immer |
| Chemin du CD-ROM | Info (Text) | `Nein` | Immer |
| Mémoire utilisée (VM) | Info (numerisch) | `Ja` | Immer |
| Mémoire totale (VM) | Info (numerisch) | `Ja` | Immer |
| vCPU utilisés (VM) | Info (numerisch) | `Ja` | Immer |
| vCPU au total (VM) | Info (numerisch) | `Ja` | Immer |
| USB utilisé par une VM | Info (binär) | `Nein` | Immer |

### VPN-Client

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_vpn_client.png" alt="vpn_client" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_vpn_client.png" alt="Widget VPN-Client" width="200" /></p>

Im Router-Modus erstellt, nur wenn die Box auf die API des VPN-Clients antwortet. Verbindung der Box zu einem externen VPN (Einstellung **VPN-Client** von Freebox OS).

| Befehl | Typ | Sichtbar | Erstellung |
| --- | :---: | :---: | --- |
| Client VPN activé | Info (binär) | `Ja` | Immer |
| État de la connexion | Info (Text) | `Ja` | Immer |
| Configuration active | Info (Text) | `Ja` | Immer |
| Type de VPN | Info (Text) | `Ja` | Immer |
| Adresse IP VPN | Info (Text) | `Ja` | Immer |
| Débit descendant<br>Débit montant | Info (numerisch, kB/s)<br>Info (numerisch, kB/s) | `Ja`<br>`Ja` | Immer |
| Dernière connexion | Info (Text) | `Ja` | Immer |
| Dernière erreur | Info (Text) | `Ja` | Immer |

**État de la connexion** und **Dernière erreur** enthalten den Code der Box (zum Beispiel `up`, `down`, `authentication_failed`), der in den Szenarien verwendbar ist; das Widget zeigt sie übersetzt an.

> Schreibgeschützt: kein Befehl zum Aktivieren oder Ändern der Konfiguration. Die VPN-API ist von Free als instabil gekennzeichnet, die Aktionen werden hinzugefügt, sobald das Plugin den HTTPS-Zugriff auf die API verwendet. Die Konfigurationen des Clients (Schlüssel, Passwörter) werden vom Plugin niemals gelesen.

### VPN-Server

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_vpn_server.png" alt="vpn_server" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_vpn_server.png" alt="Widget VPN-Server" width="200" /></p>

Im Router-Modus erstellt, nur wenn die Box auf die API des VPN-Servers antwortet (Einstellung **VPN-Server** von Freebox OS).

| Befehl | Typ | Sichtbar | Erstellung |
| --- | :---: | :---: | --- |
| Connexions VPN | Info (numerisch) | `Ja` | Immer |
| Utilisateurs connectés | Info (Text) | `Ja` | Immer |
| État _serveur_<br>Connexions _serveur_ | Info (Text)<br>Info (numerisch) | `Ja`<br>`Ja` | Für jeden Server der Box: OpenVPN (geroutet), OpenVPN (bridge), WireGuard, PPTP, IPsec |

- **Connexions VPN**: Anzahl der authentifizierten Verbindungen über alle Server
- **Utilisateurs connectés**: eine Zeile pro Verbindung, zum Beispiel `jean - WireGuard (203.0.113.5 → 192.168.27.65)` (Benutzer, Server, Ursprungs-IP, zugewiesene IP)
- **État _serveur_**: Code der Box (`stopped`, `starting`, `started`, `stopping`, `error`), in den Szenarien verwendbar; das Widget zeigt ihn übersetzt an (Gestoppt, Gestartet...)

> Schreibgeschützt: kein Befehl zum Starten oder Stoppen eines Servers, noch zum Trennen eines Benutzers. Die VPN-API ist von Free als instabil gekennzeichnet, die Aktionen werden hinzugefügt, sobald das Plugin den HTTPS-Zugriff auf die API verwendet.

### Wifi

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_wifi.png" alt="wifi" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_wifi.png" alt="Widget Wifi" width="200" /></p>

Box im Router-Modus.

| Befehl | Typ | Sichtbar | Erstellung |
| --- | :---: | :---: | --- |
| État Wifi<br>Wifi On / Off | Info (binär)<br>Aktion (Schaltfläche) | `Nein`<br>`Ja` | Immer |
| Redémarrer le Wifi | Aktion (Schaltfläche) | `Ja` | Immer |
| État Planning<br>Wifi Planning On / Off | Info (binär)<br>Aktion (Schaltfläche) | `Nein`<br>`Ja` | Wenn die Box den Standby-Modus nicht unterstützt (alter Wifi-Zeitplan) |
| État WPS<br>Wifi Session WPS (toutes les sessions) Off | Info (binär)<br>Aktion (Schaltfläche) | `Nein`<br>`Ja` | Immer |
| Liste MAC Blanche | Info (Text) | `Ja` | Immer |
| Liste MAC Noire | Info (Text) | `Ja` | Immer |
| État Mode filtrage MAC<br>Choix Mode filtrage MAC | Info (Text)<br>Aktion (Liste) | `Ja`<br>`Ja` | Immer |
| Support Mode Éco-WiFi | Info (binär) | `Nein` | Wenn die Box Eco-WiFi unterstützt |
| État Mode Éco-WiFi<br>Mode Éco-WiFi On / Off | Info (binär)<br>Aktion (Schaltfläche) | `Nein`<br>`Ja` | Wenn die Box Eco-WiFi unterstützt |
| État Mode Steering Wifi<br>Choix Mode Steering Wifi | Info (numerisch)<br>Aktion (Liste) | `Nein`<br>`Ja` | Freebox-API v16 und höher |
| État Wifi _nom_ | Info (Text) | `Nein` | Eine pro Wifi-Karte |
| Liste appareils connectés sur le Wifi _nom_ | Info (Text) | `Nein` | Eine pro Wifi-Karte |
| Wifi Session WPS (_nom du réseau_) On | Aktion (Schaltfläche) | `Ja` | Eine pro Wifi-Netzwerk |

### Suche nach neuen Befehlen

Um die neuen Befehle eines Geräts hinzuzufügen (neues vernetztes Gerät, neue Festplatte...), öffnen Sie das Gerät und klicken Sie auf die Schaltfläche **Befehlssuche**.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_commandes.png" alt="Befehlssuche" width="800" /></p>

> Für die Geräte **Vernetzte Geräte**, **Vernetzte Geräte im Gast-WLAN** und **Festplatte** wird diese Suche auch jede Nacht automatisch durchgeführt (1:02 Uhr).

### Das Fenster „Planung"

<!-- <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_planning.png" alt="Fenster Planung" width="600" /></p> -->

Mehrere Geräte verfügen über einen Wochenzeitplan, der durch eine dedizierte Schaltfläche auf ihrem Widget geöffnet wird: **System** (Standby-Modus), **Wifi**, **Downloads** und **LCD-Display** (LED-Band). Das Fenster **Planung** zeigt ein Raster von 7 Tagen (Montag bis Sonntag), in dem die Zeitfenster aktiviert werden:

- Kästchen **Planung aktiviert**: eine deaktivierte Planung wird erst berücksichtigt, wenn sie aktiviert ist.
- Schaltflächen **Abbrechen** und **Anwenden**, um das Raster zu speichern.

> Schreibgeschützt: die Änderungen sind den Administratoren vorbehalten.

## Die Kindersicherung

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_parental.png" alt="parental" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_parental.png" alt="Widget Kindersicherung" width="200" /></p>

Klicken Sie auf die Schaltfläche **Scan - Kindersicherung**; das Plugin erstellt die Geräte der Profile der Kindersicherung der Freebox.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-user-shield" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan - Kindersicherung</span></span></p>

Pro Profil wird ein Gerät erstellt, mit den folgenden Befehlen:

| Befehl | Typ | Sichtbar | Erstellung |
| --- | :---: | :---: | --- |
| État<br>Autoriser / Bloquer<br>Autoriser-Bloquer Temporairement | Info (Text)<br>Aktion (Schaltfläche)<br>Aktion (Liste) | `Ja`<br>`Ja`<br>`Ja` | Immer |
| Vacances associées au profil | Info (Text) | `Ja` | Immer |
| Appareils associés au profil | Info (Text) | `Ja` | Immer |
| Pauses planifiées | Info (Text) | `Ja` | Immer |
| Fin du mode temporaire | Info (numerisch) | `Ja` | Immer |
| Icône du profil | Aktion (Liste) | `Ja` | Immer |

### Das Fenster „Planung der Kindersicherung"

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_parental_planning.png" alt="Fenster Planung der Kindersicherung" width="600" /></p>

Vom Gerät eines Profils aus können Sie in einem Fenster seine Planung verwalten:

- **Vacances associées au profil**: Planung, die während der Schulferien angewendet wird, auf einem Raster von 7 Tagen.
- **Pauses planifiées**: Liste der Pausen (Name, Uhrzeiten, Tage, aktiviert). Die Schaltfläche **Eine Pause hinzufügen** erstellt eine Pause (Name, Uhrzeiten, Tage), mit den Verknüpfungen **Jeden Tag**, **Montag bis Freitag** und **Am Wochenende**.

### Das Widget der vernetzten Geräte

Die Geräte „Vernetzte Geräte" und „Vernetzte Geräte im Gast-WLAN" haben ein dediziertes Widget auf dem Dashboard und auf dem Mobilgerät. Es ist standardmäßig aktiviert und kann mit dem Kästchen **„Widget-Vorlage"** der erweiterten Konfiguration des Geräts deaktiviert werden.

> - Die Geräte sind nach Kategorie gruppiert (Computer und Mobilgeräte, Netzwerk, Multimedia, Haus, Sonstige), mit der Anzahl der vernetzten Geräte
> - Es erscheinen nur die Geräte, deren Befehl angezeigt wird. Mit der Option **„Nur die verbundenen anzeigen"** werden die getrennten Geräte ausgeblendet, aber weiterhin in der Summe ihrer Kategorie gezählt
> - Auf dem Dashboard öffnet ein Klick auf ein Gerät das Fenster „Netzwerk-Tools"

## Netzwerkverwaltung

Mit diesem Gerät können Sie für jedes Gerät des Netzwerks:

> - Eine feste IP-Adresse zuweisen, ändern oder entfernen
> - Die Liste der MAC-Filterung (Wifi) hinzufügen, entfernen oder wechseln
> - Das Profil der Kindersicherung hinzufügen, entfernen oder wechseln
> - Den Namen und den Gerätetyp ändern
> - Das Gerät aufwecken (Wake on LAN)
> - Die DHCP-Optionen aktivieren oder deaktivieren
> - Eine bestehende Portweiterleitung aus einem Szenario aktivieren oder deaktivieren (oder im Fenster „Netzwerk-Tools" eines Geräts)
> - Die eingehenden Verbindungen der Box aktivieren oder deaktivieren: Fernzugriff auf Freebox OS, FTP, BitTorrent... (auch aus einem Szenario)

### Das Widget

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_management.png" alt="Widget Netzwerkverwaltung" width="280" /></p>

Ein dediziertes Widget steht auf dem Dashboard und auf dem Mobilgerät zur Verfügung. Es ist standardmäßig aktiviert und kann mit dem Kästchen **„Widget-Vorlage"** der erweiterten Konfiguration des Geräts deaktiviert werden.

- **Gerät**: das Gerät nach seinem Namen, seiner MAC-Adresse oder seiner IP-Adresse suchen und dann aus der Liste auswählen
  > Die Informationen des Geräts werden live gelesen: Verbindung, MAC-Adresse, IP, feste IP, Profil der Kindersicherung und Liste der MAC-Filterung
- **Aktion**: die Aktion auswählen, die nützlichen Felder erscheinen, vorausgefüllt mit den aktuellen Werten des Geräts
- **Anwenden**: sendet die Änderung an die Freebox
  > Eine Bestätigung wird angefordert, bevor das Profil der Kindersicherung, die Liste der MAC-Filterung geändert oder eine feste IP ersetzt wird
- **DHCP-Optionen**: ein Schalter pro Option
- **Eingehende Verbindungen**: auf dem Dashboard zeigt eine Schaltfläche die Anzahl der aktiven Dienste an und öffnet das Fenster „Eingehende Verbindungen"; in der mobilen App ein Schalter pro Dienst der Box (Name, Protokoll und Port)
- **Datenverkehr der Geräte** (Dashboard): eine Schaltfläche öffnet das Fenster „Datenverkehr der Geräte" (siehe weiter unten)
- **Netzwerkmodus** (Dashboard): eine Schaltfläche **Netzwerkmodus** öffnet das Fenster „Netzwerkmodus" (siehe weiter unten)

Die Schalter schalten um, sobald der Befehl ausgeführt wird, und folgen dann dem von der Box zurückgelesenen Status.

Der Gerätetyp kann gleichzeitig mit jeder beliebigen Aktion geändert werden.

### Die Aktionen

Alle Aktionen werden auf die gleiche Weise durchgeführt (Szenario oder Befehle des Geräts):

1. **Sélection appareil connecté**: das Gerät auswählen
2. **Sélection modification Appareil**: die Aktion auswählen
3. Die für die Aktion nützlichen Befehle ausfüllen (siehe unten)
4. **Modifier Appareil**: sendet die Änderung an die Freebox

> Die Auswahlen werden nach **Modifier Appareil** gelöscht: jede Ausführung muss alle nützlichen Auswahlen erneut senden.

| Aktion | Auszufüllende Befehle |
| --- | --- |
| **Feste IP: Hinzufügen / Entfernen / Ändern** | **Choix IP**: IP-Adresse des Geräts, oder `none`, um die feste IP zu entfernen<br>**Commentaire** (optional) |
| **MAC-Filterung: Hinzufügen / Entfernen / Liste wechseln** | **Sélection du filtrage MAC**: Weiße Liste, Schwarze Liste oder Keine Liste<br>**Commentaire** (optional) |
| **Profil der Kindersicherung: Hinzufügen / Entfernen / Profil wechseln** | **Sélection du contrôle parental**: das Profil, oder Kein Profil |
| **Den Namen / Typ des Geräts ändern** | **Nom Appareil**: leer, um den aktuellen Namen zu behalten<br>**Sélection Type de périphérique** |
| **Wake on LAN** | **Commentaire**: Passwort (optional) |

- **Sélection Type de périphérique** kann zu allen Aktionen hinzugefügt werden: der Typ wird gleichzeitig geändert.
- Bei der Aktion **Feste IP** ändert das Leerlassen von **Choix IP** und die Auswahl eines Typs nur den Typ.
- Ein Gerät gehört nur zu **einer Liste** der MAC-Filterung und zu **einem Profil** der Kindersicherung: das Hinzufügen zu einer anderen Liste oder einem anderen Profil entfernt es automatisch aus dem vorherigen.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_ip_fixe.png" alt="IP-Änderung" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_type.png" alt="Geräteänderung" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_filtrage.png" alt="Geräteänderung" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_wol.png" alt="Geräteänderung" width="800" /></p>

### Die DHCP-Optionen

Jede DHCP-Option hat einen Info-Befehl (**État …**) und zwei Aktionsbefehle **… On** und **… Off**, um sie zu aktivieren oder zu deaktivieren:

> - DHCP Assignation IP fixe par machine
> - DHCP Forcer la réponse en broadcast
> - DHCP Ignorer les requêtes hors de la plage

Das Gerät zeigt auch den Adressbereich des DHCP (**Début plage adresse IP**, **Fin plage adresse IP**), das Gateway (**Gateway IP**), den Status der IPv6-Firewall (**État Firewall IPv6**: Aktiv oder Inaktiv, auf dem Dashboard über der Schaltfläche **IPv6-Konfiguration ansehen und ändern**, auf dem Mobilgerät in der Kopfzeile) und die Anzahl der festen IPs (**Baux statiques**) an.

Der Befehl **Rafraîchir** aktualisiert das Gerät: Listen, feste IPs, Profile, DHCP-Optionen und Portweiterleitungen.

### Der Datenverkehr der Geräte

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_management_trafic.png" alt="Fenster Datenverkehr der Geräte" width="800" /></p>

Auf dem Dashboard öffnet die Schaltfläche **Den Datenverkehr der Geräte ansehen** des Widgets **Netzwerkverwaltung** ein Fenster mit allen Geräten des lokalen Netzwerks und des Gast-WLANs:

| Spalte | Inhalt |
| --- | --- |
| **Gerät** | Name des Geräts, gefolgt von seiner IPv4-Adresse |
| **Verbindung** | Wifi oder Ethernet („Gast" für das Gast-WLAN) |
| **Empfangen** | Vom Gerät empfangene Daten |
| **Gesendet** | Vom Gerät gesendete Daten |

Die Liste ist nach empfangenen Daten sortiert (vom größten zum kleinsten). Ein Klick auf einen Spaltentitel ändert die Sortierung. Das Suchfeld filtert nach Name oder IP-Adresse, das Kästchen **Nur verbundene Geräte** blendet die getrennten Geräte aus (abgeblendet dargestellt), und die Aktualisierungsschaltfläche liest die Zähler erneut.

> Es sind die Zähler der Box: sie beginnen wieder bei null, wenn ein Gerät sich neu verbindet oder den Zugangspunkt wechselt. Das Fenster speichert nichts (kein Befehl, keine Historie).

### Die IPv6-Konfiguration

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_management_IPV6.png" alt="Fenster IPv6-Konfiguration" width="800" /></p>

Auf dem Dashboard öffnet die Schaltfläche **IPv6-Konfiguration ansehen und ändern** des Widgets **Netzwerkverwaltung** das Fenster **Internetverbindung / IPv6-Konfiguration**, mit den gleichen Registerkarten wie Freebox OS:

| Registerkarte | Inhalt |
| --- | --- |
| **Allgemein** | Link-lokale IPv6-Adresse (ausgeblendet, klicken Sie auf das Auge, um sie anzuzeigen), **Die IPv6-Firewall aktivieren**, **Firewall auf den sekundären Präfixen** (nur wenn die IPv6-Firewall aktiviert ist), und die Präfix-Delegation: jedes Präfix (ausgeblendet, klicken Sie auf das Auge, um es anzuzeigen) mit seinem **Next Hop** |
| **DHCPv6** | **Den DHCPv6-Server aktivieren** |
| **IPv6-DNS** | **Die Verwendung benutzerdefinierter IPv6-DNS-Server erzwingen**, mit dem primären und sekundären IPv6-DNS-Server |

Die Änderungen sind den Administratoren vorbehalten. Ein Schalter wird beim Klick sofort an die Freebox gesendet, wie in den anderen Fenstern des Plugins. Die **Next Hop** und die IPv6-DNS-Server werden mit der Schaltfläche **Anwenden** gesendet (um benutzerdefinierte IPv6-DNS-Server zu erzwingen: den Schalter aktivieren, die Server eingeben, dann **Anwenden**). Das Fenster zeigt danach die von der Box zurückgelesenen Werte an. Die anderen Benutzer sehen die Konfiguration, ohne sie ändern zu können.

> - Ein **Next Hop** auf dem ersten Präfix: es wird von der Freebox nicht mehr in Ihrem Netzwerk angekündigt, die Geräte in IPv6 funktionieren ohne einen Router, der dieses Präfix verwaltet, nicht mehr.
> - Der **DHCPv6**-Server: einige Android-Geräte können ihre IPv6-Verbindung verlieren.
> - Die eingegebenen Adressen (Next Hop, DNS-Server) müssen gültige IPv6-Adressen sein oder leer bleiben.

Der Befehl **État Firewall IPv6** wird durch den Befehl **Rafraîchir** und nach jeder Änderung im Fenster aktualisiert.

### Das Fenster „Netzwerkmodus"

<!-- <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_management_lan.png" alt="Fenster Netzwerkmodus" width="600" /></p> -->

Auf dem Dashboard öffnet die Schaltfläche **Netzwerkmodus** des Widgets **Netzwerkverwaltung** ein Fenster, das die Netzwerkkonfiguration der Box zusammenfasst, gruppiert wie in Freebox OS:

| Teil | Inhalt |
| --- | --- |
| **Netzwerkmodus** | Modus (Router oder Bridge), IP-Adresse des Freebox Servers, lokale Domäne |
| **Hostname** | Name des Freebox Servers, DNS-Name, mDNS-Name, Netbios-Name |
| **DHCP-Server** | Den DHCP-Server aktivieren, feste Zuweisung pro Maschine, die Antwort per Broadcast erzwingen, Anfragen außerhalb des Bereichs ignorieren, Anfang und Ende des Adressbereichs |
| **DNS** | DNS-Server |
| **Start über TFTP** | TFTP-Server, Startdatei |
| **Liste der DHCP-Optionen** | Tabelle Option / Wert (oder „Keine Option") |

> Die änderbaren Einstellungen sind den Administratoren vorbehalten.

### Die Portweiterleitungen

Eine bestehende Portweiterleitung kann im Fenster „Netzwerk-Tools" eines vernetzten Geräts (Registerkarte **Portverwaltung**, Spalte **Aktivieren**) oder aus einem Szenario mit den Befehlen des Geräts **Netzwerkverwaltung** aktiviert oder deaktiviert werden:

| Befehl | Rolle |
| --- | --- |
| **Activer redirection de port** | Aktiviert die in der Liste ausgewählte Weiterleitung |
| **Désactiver redirection de port** | Deaktiviert die in der Liste ausgewählte Weiterleitung |
| **Redirections de ports actives** | Namen der aktivierten Weiterleitungen, durch Kommas getrennt (leer, wenn keine) |

Jede Weiterleitung wird mit ihrem Kommentar benannt, gefolgt vom Protokoll, dem Port auf der Internetseite und dem Zielgerät: `Serveur web (TCP 8080 → 192.168.1.10:80)`. Ohne Kommentar wird nur der Teil in Klammern angezeigt: `TCP 8080 → 192.168.1.10:80`. Dieser Name wird auch im Fenster „Netzwerk-Tools", Spalte **Name in den Szenarien**, angezeigt.

In einem Szenario:

1. Eine Aktion hinzufügen und den Befehl **Activer redirection de port** (oder **Désactiver redirection de port**) des Geräts **Netzwerkverwaltung** auswählen
2. Die Weiterleitung in der Liste auswählen
3. Um den Status einer Weiterleitung zu testen, die Info **Redirections de ports actives** in einer Bedingung verwenden, zum Beispiel: `#[Objet][Gestion réseau][Redirections de ports actives]# matches "/Serveur web/"` (Objet durch das Objekt des Geräts ersetzen)

> Die Weiterleitungen müssen zuerst auf der Freebox oder über das Fenster „Netzwerk-Tools" erstellt werden: diese Befehle aktivieren oder deaktivieren eine bestehende Weiterleitung, sie erstellen keine.
>
> Die Befehle befinden sich nicht im Fenster „Netzwerk-Tools": sie befinden sich in der Registerkarte **Befehle** des Geräts **Netzwerkverwaltung**, nach **Sélection du filtrage MAC**. Sie werden nicht auf dem Widget angezeigt.
>
> Die Liste der Weiterleitungen wird bei jeder Aktualisierung des Geräts **Netzwerkverwaltung** und nach jeder über das Fenster „Netzwerk-Tools" vorgenommenen Änderung aktualisiert. Das Ändern des Kommentars einer Weiterleitung ändert ihren Namen: sie im Szenario erneut auswählen.
>
> Das Plugin muss das Recht **„Änderung der Einstellungen der Freebox"** haben (siehe den Teil Kopplung).
>
> Nach der Aktualisierung des Plugins die Suche nach Standardgeräten erneut starten, um diese Befehle zu erstellen.

### Die eingehenden Verbindungen

Die eingehenden Verbindungen sind die von Internet aus erreichbaren Dienste der Box (Registerkarte **Eingehende Verbindungen** der Portverwaltung in Freebox OS): Fernzugriff auf Freebox OS, FTP, BitTorrent...

| Befehl | Rolle |
| --- | --- |
| **Activer connexion entrante** | Aktiviert den in der Liste ausgewählten Dienst |
| **Désactiver connexion entrante** | Deaktiviert den in der Liste ausgewählten Dienst |
| **Connexions entrantes actives** | Namen der aktivierten Dienste, durch Kommas getrennt (leer, wenn keiner) |

Jeder Dienst wird mit seinem Namen benannt, gefolgt vom Protokoll und dem Port: `FTP (TCP 51318)`. Dem Plugin bekannte Dienste: FTP, passives FTP, BitTorrent, BitTorrent DHT, Fernzugriff auf Freebox OS (HTTP und HTTPS), OpenVPN-VPN (geroutet und bridge), WireGuard-VPN, PPTP-VPN, IPsec-VPN. Ein unbekannter Dienst behält den von der Box vergebenen Namen.

Die auf der Box nicht änderbaren Dienste (zum Beispiel PPTP und IPsec) werden in den Befehlen nicht angeboten.

Auf dem Dashboard öffnet die Schaltfläche **Eingehende Verbindungen** des Widgets **Netzwerkverwaltung** ein Fenster mit der Liste der Dienste:

| Spalte | Inhalt |
| --- | --- |
| **Dienst** | Name des Dienstes (mit dem technischen Namen der Box darunter, wenn das Plugin ihn kennt) |
| **Protokoll** | TCP, UDP... |
| **Port** | Im Internet geöffneter Port |
| **In Betrieb** | Grünes Häkchen, wenn der Dienst derzeit auf der Box verwendet wird (Information, nicht änderbar) |
| **Aktiv** | Schalter: aktiviert oder deaktiviert den Dienst sofort |

> Die auf der Box nicht änderbaren Dienste haben einen ausgegrauten Schalter. Für einen Nicht-Administrator-Benutzer ist das Fenster schreibgeschützt.

In einem Szenario, wie bei den Weiterleitungen: den Befehl **Activer connexion entrante** (oder **Désactiver connexion entrante**) des Geräts **Netzwerkverwaltung** auswählen, dann den Dienst in der Liste. Um den Status zu testen: `#[Objet][Gestion réseau][Connexions entrantes actives]# matches "/FTP/"`.

> Die Ports der Dienste werden nicht vom Plugin geändert: sie werden in Freebox OS geändert.
>
> Die Liste wird bei jeder Aktualisierung des Geräts **Netzwerkverwaltung** aktualisiert. Das Plugin muss das Recht **„Änderung der Einstellungen der Freebox"** haben. Nach der Aktualisierung des Plugins die Suche nach Standardgeräten erneut starten, um diese Befehle zu erstellen.

### Das Fenster „Netzwerk-Tools"

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_network_outil.png" alt="Fenster Netzwerk-Tools" width="800" /></p>

Vom Widget eines vernetzten Geräts aus ermöglicht das Fenster „Netzwerk-Tools" auch, den Typ, die feste IP, die weiße und schwarze Liste, das Profil der Kindersicherung zu ändern und das Gerät aufzuwecken. Diese Änderungen laufen über das Gerät „Netzwerkverwaltung": gleiche Regeln und gleiche Bestätigungen wie das Widget.

Die Tabelle „Informationen des Geräts" zeigt auch:

- **Verbindung**: Wifi (Netzwerk, Band, Signal) oder Ethernet mit der Verbindungsgeschwindigkeit, zum Beispiel `Ethernet (2,5 Gb/s)`
- **Datenverkehr seit der Verbindung**: vom Gerät empfangene und gesendete Daten, zum Beispiel `Empfangen 245,9 GB - Gesendet 70,1 GB`
  > Diese Zähler sind die der Box: sie beginnen wieder bei null, wenn das Gerät sich neu verbindet oder den Zugangspunkt wechselt. Der Wert wird beim Öffnen des Fensters gelesen (kein Befehl, keine Historie).

Die Registerkarte **Portverwaltung** (Expertenmodus) listet die Portweiterleitungen des Geräts auf:

| Spalte | Inhalt |
| --- | --- |
| ID | Kennung der Weiterleitung auf der Freebox |
| Aktivieren | Schalter: die Weiterleitung wird sofort aktiviert oder deaktiviert |
| Quell-IP | IP, die die Weiterleitung verwenden darf (leer = alle) |
| Startport / Endport | Port oder Portbereich auf der Internetseite |
| Typ | TCP oder UDP |
| Ziel-IP / Zielport | Gerät und Port, die die Verbindung empfangen |
| Kommentare | Freier Kommentar, im Namen der Weiterleitung verwendet |
| Name in den Szenarien | Name der Weiterleitung in den Listen **Activer / Désactiver redirection de port** (schreibgeschützt) |
| Schaltflächen | Symbol grünes Häkchen (**Anwenden**): sendet die geänderten Felder der Zeile; Symbol roter Papierkorb (**Löschen**): löscht die Weiterleitung (nach Bestätigung). Der Name der Schaltfläche erscheint beim Überfahren |

Die letzte Zeile der Tabelle ermöglicht das Hinzufügen einer Weiterleitung (Symbol **+**, Schaltfläche **Hinzufügen**): der Startport ist obligatorisch, die Ziel-IP ist standardmäßig die des Geräts.
> Wenn die eingegebene Ziel-IP nicht die des Geräts ist, wird eine Bestätigung angefordert: die Weiterleitung wird nicht im Fenster dieses Geräts angezeigt (sie wird im Fenster des Geräts angezeigt, das diese IP hat, und bleibt in den Szenario-Befehlen verfügbar).

Die Zeile **DMZ** der Tabelle „Informationen des Geräts" aktiviert oder deaktiviert die DMZ der Box zu diesem Gerät:

- **Schalter**: aktiviert, wenn die DMZ auf dieses Gerät zeigt; ein Klick aktiviert sie zur IPv4-Adresse des Geräts oder deaktiviert sie, nach Bestätigung
- **Status**: **Inaktiv**, oder **Aktiv zu** der DMZ-Adresse (mit „dieses Gerät", wenn es das Gerät des Fensters ist)

> Die DMZ sendet zu einer einzigen Adresse alle eingehenden Verbindungen, die nicht bereits weitergeleitet sind: das Gerät ist direkt dem Internet ausgesetzt. Eine Bestätigung wird vor der Aktivierung und vor der Deaktivierung angefordert, mit der alten Adresse, wenn die DMZ bereits zu einem anderen Gerät aktiv war.
>
> Die DMZ ist eine Einstellung der Box (eine einzige Adresse für das gesamte Netzwerk): sie wird im Fenster jedes Geräts angezeigt. Die Änderung ist den Administratoren vorbehalten und erfordert das Recht **„Änderung der Einstellungen der Freebox"**.

## Freebox Delta "Hausautomation"

Der Hausautomationsteil der Freebox Delta (Tiles, Alarmanlage, Fernbedienung, Kameras, Home Adapters) ist auf der dedizierten Seite beschrieben: [Hausautomation]({{site.baseurl}}/plugin-freebox_os/de_DE/domotique).

## Aktualisierungszeit (Cron) der Geräte

- Sie können den Aktualisierungs-Cron jedes Geräts ändern, standardmäßig:

  > Home Adapter, FREEBOX - Fernbedienung (Alarmanlage), Kindersicherung und Meine Geräte außer Festplatte = **Cron auf 5 Minuten eingestellt**
  >
  > Festplatte = **Cron auf 1 Stunde eingestellt**
  >
  > VPN-Server und VPN-Client = **Cron auf 1-mal pro Tag eingestellt** (3:15 Uhr)

- Dieser Cron ermöglicht es, die verschiedenen Befehle vom Typ Info zu aktualisieren; das Gerät wird bei einer Aktion eines Befehls automatisch aktualisiert.
  > Die Aktionsbefehle sind von diesem Cron nicht betroffen.
  >
  > Je kürzer die Zeit, desto mehr Last entsteht auf dem Prozessor der Freebox.

- Für den **Hausautomationsteil** der Freebox Delta: siehe die Seite [Hausautomation]({{site.baseurl}}/plugin-freebox_os/de_DE/domotique).

## Aufgabenmodule

- **FreeboxPUT**: sendet die Aktionen an die Freebox. Mit dem Daemon gestartet.
- **Freebox_WebSocket**: empfängt die Ereignisse der Freebox live (vernetzte Geräte, VM). Mit dem Daemon gestartet, nur wenn die Box kompatibel ist.
- **FreeboxGET**: aktualisiert die Info-Befehle des Hausautomationsteils (Freebox Delta). Mit dem Daemon gestartet, nur wenn die Option **Globale Aktualisierung der Tiles** aktiviert ist.
- **FreeboxUpdate**: wendet die Geräteänderungen 2 Minuten nach einem Plugin-Update an und löscht sich dann selbst.

> Die API-Version der Freebox wird jeden Tag von der täglichen Aufgabe von Jeedom überprüft: die Beta-Version hat kein Aufgabenmodul **FreeboxAPI** oder **RefreshToken** mehr.
