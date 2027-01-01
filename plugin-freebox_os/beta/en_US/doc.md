# Freebox_OS Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Important

> **_Please note_**: If there is no information about the update, it means that the update consists solely of documentation updates, translations, or minor bug fixes.
> The minimum required version of the Jeedom core is now {{ site.data.versions.core_min }}.
> The minimum required version of Debian is now {{ site.data.versions.debian_min }}.
> The minimum required version of the Freebox Server is now {{ site.data.versions.freebox_firmware_min }}.

## BETA Documentation

## Description

This plugin allows you to retrieve information from your Freebox OS (Freebox Server Revolution, 4K, Delta, Pop or Ultra) and interact with it via widgets or scenarios that use the commands that have been created.

>
> **You must have Freebox Server version {{ site.data.versions.freebox_firmware_min }} for the plugin to work**

The information and commands available from your Freebox Server in Jeedom are (the details of each device's commands are in the **Standard Equipment** section):

- **System**: box information (model, firmware, IP, on since...), temperatures and fans, language, restart, standby mode and 4G _(if the box supports them)_
- **Freebox speeds**: upstream and downstream speeds, data received and sent, connection status and type, IPv4 / IPv6, fibre, xDSL and 4G information
- **Wifi**: turn the Wifi on, off or restart it, MAC filtering (white and black lists), WPS sessions, Eco-WiFi and steering _(if the box supports them)_
- **LCD display**: brightness, orientation, hiding the Wifi key, LED and LED strip _(if the box supports them)_
- **Phone** (last 24 h): missed, received and outgoing calls (number and list), voice messages, clear the log or mark everything as read
- **Hard drive**: partition usage, temperature, RAID status
- **Downloads**: number of tasks per status, speeds, download mode, start / stop
- **Network sharing**: Windows and Mac file sharing, FTP, printer, TFTP server
- **Connected devices** and **Guest Wifi connected devices**: presence of each device, Wake on LAN
- **Network management**: static IP, MAC filtering, parental control profile, device name and type, DHCP options
- **Player**: status, channel, volume, applications, remote control keys
- **VPN Server** and **VPN Client**: status of the box's VPN servers and of connected users, status of the box's connection to an external VPN _(read only)_
- **Freeplug**, **VM** and **Air Media**: status and commands of each device
- **Parental control**: status of each profile, allow, block or block temporarily
- **Home automation** _(Freebox Delta only)_: alarm, sensors, cameras, shutters, plugs... see the [Home automation]({{site.baseurl}}/plugin-freebox_os/en_US/domotique) page

## Installation and Pairing

Once the plugin is installed and active, the pairing must be done, which links Jeedom to the Freebox: on the main page of the plugin, click **Pairing**, then follow the wizard (settings, secure connection, authorization on the Freebox, access rights, device scan).

<span style="color:red"><b>The daemon can only start (OK status) once the pairing is done.</b></span>

All the steps, the access rights to give in Freebox OS and troubleshooting are described in the dedicated page: [Pairing]({{site.baseurl}}/plugin-freebox_os/en_US/appairage).

## Standard Equipment

Click the **Scan - standard equipment** button; the plugin will create the various standard Freebox devices.

> A dedicated widget is available for each device (**"Widget template"** box in the device's advanced settings). To change the colors or layout of the widgets, the device tiles and the plugin windows: [CSS Documentation]({{site.baseurl}}/plugin-freebox_os/en_US/css)

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-bullseye" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan - standard equipment</span></span></p>

The following devices will be created. For each device, the table lists its commands:

- **Visible**: whether the command is shown on the widget when it is created (can be changed afterwards in the Commands tab of the device)
- **Creation**: condition for creating the command. Commands that depend on the box are only created if the box supports the feature
- texts in _italics_ are replaced by the Freebox information (name, serial number...)

### LCD display

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_lcd.png" alt="LCD" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_LCD.png" alt="LCD display widget" width="200" /></p>

Always created.

| Command | Type | Visible | Creation |
| --- | :---: | :---: | --- |
| État Luminosité écran LCD<br>Luminosité écran LCD | Info (numeric)<br>Action (slider) | `No`<br>`Yes` | Always |
| Cacher Clef Wifi<br>Cacher Clef Wifi On / Off | Info (binary)<br>Action (button) | `No`<br>`Yes` | Always |
| État Orientation<br>Orientation | Info (text)<br>Action (list) | `No`<br>`Yes` | If the box supports text orientation |
| Forcer Orientation<br>Forcer Orientation On / Off | Info (binary)<br>Action (button) | `No`<br>`Yes` | If the box supports text orientation |
| Bandeau LED Éteint<br>Éteindre LED On / Allumer LED Off | Info (binary)<br>Action (button) | `No`<br>`Yes` | If the box can turn off the LED |
| État Économiseur écran<br>Économiseur écran | Info (text)<br>Action (list) | `No`<br>`Yes` | If the box has a screen saver |
| Animation du bandeau lumineux<br>Choix animation du bandeau lumineux | Info (text)<br>Action (list) | `No`<br>`Yes` | If the box has an LED strip |
| État Luminosité du bandeau LED<br>Luminosité du bandeau LED | Info (numeric)<br>Action (slider) | `No`<br>`Yes` | If the box has an LED strip |
| État du bandeau de LED<br>Bandeau LED On / Off | Info (binary)<br>Action (button) | `No`<br>`Yes` | If the box has an LED strip |
| Planning LED activé<br>Planning LED On / Off | Info (binary)<br>Action (button) | `No`<br>`Yes` | If the box has an LED strip |
| Prochain changement du planning LED | Info (text) | `Yes` | If the box has an LED strip |

### Air Media

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_airmedia.png" alt="airmedia" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_airmedia.png" alt="Air Media widget" width="200" /></p>

Box in router mode, and only if the **Create the Air Média device** option is ticked in the settings.

| Command | Type | Visible | Creation |
| --- | :---: | :---: | --- |
| Choix du Player AirMedia | Action (list) | `Yes` | Always |
| Choix du Média | Action (list) | `Yes` | Always |
| Envoyer URL | Action (message) | `Yes` | Always |
| Envoyer Mot de passe | Action (message) | `Yes` | Always |
| Start | Action (button) | `Yes` | Always |
| Stop | Action (button) | `Yes` | Always |
| Serveur AirMedia<br>Activer / Désactiver Serveur AirMedia | Info (binary)<br>Action (button) | `No`<br>`Yes` | Always |
| Mot de passe Serveur AirMedia | Action (message) | `Yes` | Always |

#### The Air Media send window

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_airmedia.png" alt="Air Media window" width="800" /></p>

To play media on a Player, a window lets you choose the file:

- **Freebox disk**: browse the folders and files on the box's disk (**Parent folder** button to go up), then **Choose a file**.
- **From this device**: send a file from the current device, within the **maximum size** shown.
- **Send** button to start playback.

> A file that is too large or of an incompatible type is rejected (message "File too large" or "Send failed").

### Connected devices and Guest Wifi connected devices

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_network.png" alt="network" width="40" /> <img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_networkwifiguest.png" alt="networkwifiguest" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_network.png" alt="Connected devices widget" width="200" /></p>

Box in router mode. One command per device: see the **Connected devices widget** section below.

| Command | Type | Visible | Creation |
| --- | :---: | :---: | --- |
| Rechercher les nouveaux appareils | Action (button) | `Yes` | Always |
| _Device name_ | Info (binary) | `Depending on the option` | One per device (presence on the network) |

### Hard drive

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_disk.png" alt="disk" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_disk.png" alt="Hard drive widget" width="200" /></p>

Only if a disk is present and active.

| Command | Type | Visible | Creation |
| --- | :---: | :---: | --- |
| Disque [_serial number_] Temperature | Info (numeric) | `Yes` | If the box gives the disk temperature |
| Disque [_serial number_] Tourne | Info (binary) | `Yes` | If the disk has a serial number |
| _Partition name_ - _type_ - _file system_ | Info (numeric) | `Yes` | One per partition (usage) |
| Raid _name_ state | Info (text) | `Yes` | One per RAID |
| Raid _name_ sync_action | Info (text) | `Yes` | One per RAID |
| Raid _name_ degraded | Info (binary) | `Yes` | One per RAID |
| État Rôle Disque _serial number_ | Info (text) | `Yes` | One per RAID disk |

### Freebox speeds

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_connexion.png" alt="connexion" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_connexion.png" alt="Freebox speeds widget" width="200" /></p>

Always created.

| Command | Type | Visible | Creation |
| --- | :---: | :---: | --- |
| Débit descendant | Info (numeric) | `Yes` | Always |
| Débit montant | Info (numeric) | `Yes` | Always |
| Débit descendant (max) | Info (numeric) | `Yes` | Always |
| Débit montant (max) | Info (numeric) | `Yes` | Always |
| Reçu | Info (numeric) | `Yes` | Always |
| Émis | Info (numeric) | `Yes` | Always |
| Type de connexion | Info (text) | `Yes` | Always |
| État de la connexion | Info (text) | `Yes` | Always |
| IPv4 | Info (text) | `Yes` | Always |
| IPv6 | Info (text) | `Yes` | Always |
| Réponse Ping | Info (binary) | `Yes` | Always |
| Proxy Wake on Lan | Info (binary) | `Yes` | Always |
| Type de connexion Fibre | Info (text) | `Yes` | Fibre connection, if the box gives the link type |
| Module Fibre présent | Info (binary) | `Yes` | Fibre connection |
| Signal Fibre présent | Info (binary) | `Yes` | Fibre connection |
| État Alimentation | Info (binary) | `Yes` | Fibre connection |
| Puissance transmise | Info (numeric) | `Yes` | Fibre connection |
| Puissance reçue | Info (numeric) | `Yes` | Fibre connection |
| Débit xDSL Descendant | Info (numeric) | `Yes` | If the box has 4G |
| Débit xDSL Montant | Info (numeric) | `Yes` | If the box has 4G |
| Débit xDSL Descendant (max) | Info (numeric) | `No` | If the box has 4G |
| Débit xDSL Montant (max) | Info (numeric) | `No` | If the box has 4G |
| État de la connexion xDSL 4G | Info (text) | `Yes` | If the box has 4G |

### Freeplug

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_freeplug.png" alt="freeplug" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_freeplug.png" alt="Freeplug widget" width="200" /></p>

One device per Freeplug.

| Command | Type | Visible | Creation |
| --- | :---: | :---: | --- |
| Redémarrer | Action (button) | `Yes` | Always |
| Rôle | Info (text) | `Yes` | Always |
| Modèle | Info (text) | `Yes` | Always |
| Statut Ethernet | Info (text) | `Yes` | Always |
| Freeplug connecté | Info (text) | `Yes` | Always |
| Débit réception | Info (numeric) | `Yes` | Always |
| Débit émission | Info (numeric) | `Yes` | Always |
| Vitesse Ethernet | Info (numeric) | `Yes` | Always |
| Ethernet full duplex | Info (binary) | `No` | Always |
| Branché sur la Freebox | Info (binary) | `Yes` | Always |
| Inactif depuis | Info (numeric) | `Yes` | Always |
| Réseau CPL | Info (text) | `No` | Always |

### Network management

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_management.png" alt="management" width="40" />

Box in router mode. See the **Network management** section below.

| Command | Type | Visible | Creation |
| --- | :---: | :---: | --- |
| Sélection Type de périphérique | Action (list) | `No` | Always |
| Sélection modification Appareil | Action (list) | `No` | Always |
| Choix IP | Action (message) | `No` | Always |
| Nom Appareil | Action (message) | `No` | Always |
| Commentaire | Action (message) | `No` | Always |
| Modifier Appareil | Action (button) | `No` | Always |
| Baux statiques | Info (text) | `Yes` | Always |
| Début plage adresse IP | Info (text) | `Yes` | Always |
| Fin plage adresse IP | Info (text) | `Yes` | Always |
| Gateway IP | Info (text) | `Yes` | Always |
| État Firewall IPv6 | Info (binary) | `Yes` | Always |
| Sélection du contrôle parental | Action (list) | `No` | Always |
| Sélection du filtrage MAC | Action (list) | `No` | Always |
| Redirections de ports actives | Info (text) | `Yes` | Always |
| Activer redirection de port<br>Désactiver redirection de port | Action (list)<br>Action (list) | `Yes`<br>`Yes` | Always |
| Connexions entrantes actives | Info (text) | `Yes` | Always |
| Activer connexion entrante<br>Désactiver connexion entrante | Action (list)<br>Action (list) | `Yes`<br>`Yes` | Always |
| État DHCP Assignation IP fixe par machine<br>DHCP Assignation IP fixe par machine On / Off | Info (binary)<br>Action (button) | `No`<br>`Yes` | Always |
| État Forcer la réponse en broadcast<br>DHCP Forcer la réponse en broadcast On / Off | Info (binary)<br>Action (button) | `No`<br>`Yes` | Always |
| État Ignorer les requêtes hors de la plage<br>DHCP Ignorer les requêtes hors de la plage On / Off | Info (binary)<br>Action (button) | `No`<br>`Yes` | Always |
| Sélection appareil connecté | Action (list) | `No` | Always |

### Network sharing

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_netshare.png" alt="netshare" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_netshare.png" alt="Network sharing widget" width="200" /></p>

Always created.

| Command | Type | Visible | Creation |
| --- | :---: | :---: | --- |
| Partage Imprimante<br>Activer / Désactiver Partage Imprimante | Info (binary)<br>Action (button) | `No`<br>`Yes` | Always |
| Partage de fichiers Windows<br>Activer / Désactiver Partage de fichiers Windows | Info (binary)<br>Action (button) | `No`<br>`Yes` | Always |
| Partage de fichiers Mac<br>Activer / Désactiver Partage de fichiers Mac | Info (binary)<br>Action (button) | `No`<br>`Yes` | Always |
| Partage FTP<br>Activer / Désactiver Partage FTP | Info (binary)<br>Action (button) | `No`<br>`Yes` | Always |
| Activer SMB2 - SMB3<br>Activer / Désactiver Activer SMB2 - SMB3 | Info (binary)<br>Action (button) | `No`<br>`Yes` | Always |
| Mot de passe<br>Activer / Désactiver Mot de passe | Info (binary)<br>Action (button) | `No`<br>`Yes` | Always |
| Autoriser les accès invité<br>Activer / Désactiver Autoriser les accès invité | Info (binary)<br>Action (button) | `No`<br>`Yes` | Always |
| Serveur TFTP<br>Activer / Désactiver Serveur TFTP | Info (binary)<br>Action (button) | `No`<br>`Yes` | Always |
| Workgroup | Info (text) | `No` | Always |
| Nom Utilisateur | Info (text) | `No` | Always |
| Icône finder<br>Choix Icône finder | Info (text)<br>Action (list) | `No`<br>`Yes` | Always |
| Utilisateur Mac | Info (text) | `No` | Always |

### Player

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_player.png" alt="player" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_player.png" alt="Player widget" width="200" /></p>

One device per Player.

> **The Player must absolutely be powered on and not in deep standby (Revolution) during the search**, otherwise only the **Always** commands are created.
>
> The mini4K/POP Players are available but they do not report their status.

| Command | Type | Visible | Creation |
| --- | :---: | :---: | --- |
| MAC | Info (text) | `No` | Always |
| Type | Info (text) | `No` | Always |
| Modèle | Info (text) | `No` | Always |
| Version | Info (text) | `No` | If the Player's API version is known |
| État | Info (text) | `Yes` | If the Player returns its status during the search |
| Nom de la chaîne | Info (text) | `Yes` | If the Player returns its status during the search |
| Numéro de chaîne<br>Choix de la chaîne | Info (numeric)<br>Action (slider) | `No`<br>`Yes` | If the Player returns its status during the search |
| Nom Application<br>Lancer Application | Info (text)<br>Action (list) | `No`<br>`Yes` | If the Player returns its status during the search |
| État du player<br>Contrôle player | Info (text)<br>Action (list) | `Yes`<br>`Yes` | If the Player returns its status during the search |
| Sous-titres | Info (binary) | `No` | If the Player returns its status during the search |
| Volume<br>Choix du Volume | Info (numeric)<br>Action (slider) | `No`<br>`Yes` | If the Player returns its status during the search |
| Mute<br>Mute On / Off | Info (binary)<br>Action (button) | `No`<br>`Yes` | If the Player returns its status during the search |
| Redémarrage | Action (button) | `Yes` | If the Player returns its status during the search |
| Touche télécommande | Action (list) | `Yes` | If the Player returns its status during the search |
| Adresse IPV4 du player | Info (text) | `No` | Box in router mode only |
| Disponible sur le réseau | Info (binary) | `Yes` | Always |
| Disponible depuis le | Info (text) | `Yes` | Always |
| API Disponible | Info (binary) | `Yes` | Always |

#### The Player remote control

The remote control keys of the widget (and the **Touche télécommande** command) are sent to the Player in two ways:

| Method | When | Setting |
| --- | --- | --- |
| HID | **Network remote control code** field empty (default) | None: the remote control address is found automatically by the plugin (box in router mode) |
| HTTP | **Network remote control code** field filled in | The Player's 8-digit code |

To use the HTTP method:

1. On the Player, go to **Settings > System > Information** and note the **Network remote control code** (8 digits)
2. In Jeedom, open **Plugins > Communication > Freebox OS**, then the Player's device
3. In the **Device** tab, **Specific parameters** section, enter the code in the **Network remote control code** field
4. Click **Save**

To go back to the HID method, clear the field and save.

> The HTTP method works like the Player's real remote control: try it if an application does not react to the keys sent by the HID method.
>
> Some keys are only available with one of the two methods: in that case, a message indicates it in the log.

The method used is visible in the plugin log (Debug level), for each key sent: `[Télécommande HID] Touche ...` or `[Télécommande HTTP] Touche ...`.

### System

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_system.png" alt="system" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_system.png" alt="System widget" width="200" /></p>

Always created.

| Command | Type | Visible | Creation |
| --- | :---: | :---: | --- |
| Nom Freebox | Info (text) | `Yes` | Always |
| Mode Freebox | Info (text) | `Yes` | Always |
| IP | Info (text) | `Yes` | Always |
| Freebox firmware version | Info (text) | `Yes` | Always |
| MAC | Info (text) | `No` | Always |
| Modèle de Freebox | Info (text) | `Yes` | Always |
| Allumée depuis | Info (text) | `Yes` | Always |
| Board name | Info (text) | `No` | Always |
| Numéro de série | Info (text) | `No` | Always |
| Statut du disque | Info (text) | `Yes` | Always |
| Info mise à jour Freebox Server | Info (text) | `No` | Always |
| Type de Freebox | Info (text) | `Yes` | Always |
| Type de Wifi | Info (text) | `No` | Always |
| Langue de la Box<br>Choix Langue | Info (text)<br>Action (list) | `Yes`<br>`Yes` | Always |
| Mode Standby disponible | Info (binary) | `No` | If the box supports standby mode |
| État Mode de veille<br>Mode de veille Planning On / Off | Info (binary)<br>Action (button) | `No`<br>`Yes` | If the box supports standby mode |
| État Type de mise en veille<br>Choix Type de mise en veille | Info (text)<br>Action (list) | `Yes`<br>`Yes` | If the box supports standby mode |
| Mode Veille Wifi | Info (binary) | `No` | If the box supports Eco-WiFi |
| Support USB3 | Info (text) | `Yes` | If the box gives the USB3 status |
| Redémarrage | Action (button) | `Yes` | Always |
| _name_ | Info (numeric) | `Yes` | One per temperature probe |
| _name_ | Info (numeric) | `Yes` | One per fan |
| _name_ | Info (numeric) | `Yes` | One per sensor |
| Slot _n°_ - _type_ | Info (binary) | `No` | One per expansion card slot |
| État 4G<br>4G On / Off | Info (binary)<br>Action (button) | `No`<br>`Yes` | If a 4G card is present |
| État du réseau 4G | Info (text) | `Yes` | If a 4G card is present |
| État de la radio 4G | Info (binary) | `Yes` | If a 4G card is present |

### Downloads

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_downloads.png" alt="downloads" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_downloads.png" alt="Downloads widget" width="200" /></p>

Box in router mode, and only if a disk is present and active.

| Command | Type | Visible | Creation |
| --- | :---: | :---: | --- |
| Nb de tâche(s) | Info (numeric) | `Yes` | Always |
| Nb de tâche(s) active(s) | Info (numeric) | `Yes` | Always |
| Nb de tâche(s) en extraction | Info (numeric) | `Yes` | Always |
| Nb de tâche(s) en réparation | Info (numeric) | `Yes` | Always |
| Nb de tâche(s) en vérification | Info (numeric) | `Yes` | Always |
| Nb de tâche(s) en attente | Info (numeric) | `Yes` | Always |
| Nb de tâche(s) en erreur | Info (numeric) | `Yes` | Always |
| Nb de tâche(s) stoppée(s) | Info (numeric) | `Yes` | Always |
| Nb de tâche(s) terminée(s) | Info (numeric) | `Yes` | Always |
| Nb de flux RSS | Info (numeric) | `Yes` | Always |
| Nb de flux RSS non lus | Info (numeric) | `Yes` | Always |
| État connexion | Info (binary) | `Yes` | Always |
| État Planning | Info (binary) | `Yes` | Always |
| Téléchargement en cours | Info (numeric) | `Yes` | Always |
| Vitesse réception | Info (numeric) | `Yes` | Always |
| Vitesse émission | Info (numeric) | `Yes` | Always |
| Mode Téléchargement<br>Choix Mode Téléchargement | Info (text)<br>Action (list) | `Yes`<br>`Yes` | Always |
| Start Téléchargement | Action (button) | `Yes` | Always |
| Stop Téléchargement | Action (button) | `Yes` | Always |

### Phone

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_phone.png" alt="phone" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_phone.png" alt="Phone widget" width="200" /></p>

Always created. The calls are those of the last 24 h.

| Command | Type | Visible | Creation |
| --- | :---: | :---: | --- |
| Nb Manqués | Info (numeric) | `Yes` | Always |
| Liste Manqués | Info (text) | `Yes` | Always |
| Nb Reçus | Info (numeric) | `Yes` | Always |
| Liste Reçus | Info (text) | `Yes` | Always |
| Nb Manqués (nouveau) | Info (numeric) | `No` | Always |
| Liste Manqués (nouveau) | Info (text) | `No` | Always |
| Nb Reçus (nouveau) | Info (numeric) | `No` | Always |
| Liste Reçus (nouveau) | Info (text) | `No` | Always |
| Nb Émis | Info (numeric) | `Yes` | Always |
| Liste Émis | Info (text) | `Yes` | Always |
| Vider le journal des appels | Action (button) | `Yes` | Always |
| Tout marquer comme lu | Action (button) | `Yes` | Always |
| Nb de messages vocaux | Info (numeric) | `Yes` | Always |
| Liste des messages vocaux | Info (text) | `No` | Always |
| Liste des messages vocaux (nouveau) | Info (text) | `No` | Always |
| Effacer tous les messages vocaux | Action (button) | `Yes` | Always |
| Marquer tous les messages vocaux comme lus | Action (button) | `Yes` | Always |
| Nb Contacts | Info (numeric) | `Yes` | If the "Access to contacts" right is granted |
| Liste des contacts | Info (text) | `Yes` | If the "Access to contacts" right is granted |

#### The contacts

The contacts are those of the Freebox directory (the one used by the box's phones). They require the **"Access to contacts"** right of the application in Freebox OS: this right is optional, it is checked during pairing (the "Rights" step). The **Nb Contacts** and **Liste des contacts** commands are created by the standard equipment scan only if this right is granted; if it is removed later, they are deleted at the next scan.

- **Widget**: the **Contacts** section shows the number of contacts and their list (name and numbers); a click on a line expands it
- **"Freebox contacts" window** (Dashboard): the <i class="fas fa-address-book"></i> button of the **Contacts** section opens the full list, with a search by name or number, the addition of a contact (first name, last name, company, number and type) and the deletion of a contact, after confirmation

> Adding and deleting are reserved for administrators. Other users only see the list.

### VM

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_vm.png" alt="VM" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_VM.png" alt="VM widget" width="200" /></p>

One device per VM, only if the box is compatible.

| Command | Type | Visible | Creation |
| --- | :---: | :---: | --- |
| Statut | Info (text) | `Yes` | Always |
| Start | Action (button) | `Yes` | Always |
| Arrêt propre (ACPI) | Action (button) | `Yes` | Always |
| Arrêt forcé | Action (button) | `Yes` | Always |
| Redémarrer | Action (button) | `Yes` | Always |
| CPU(s) | Info (numeric) | `Yes` | Always |
| MAC | Info (text) | `No` | Always |
| Mémoire | Info (numeric) | `Yes` | Always |
| USB | Info (text) | `Yes` | Always |
| Écran virtuel | Info (binary) | `Yes` | Always |
| Nom | Info (text) | `No` | Always |
| Type de disque | Info (text) | `No` | Always |
| OS | Info (text) | `No` | Always |
| cloudinit_hostname | Info (text) | `No` | Always |
| cloud-init_user-data | Info (text) | `No` | Always |
| Adresse IP | Info (text) | `Yes` | Always |
| cloud-init | Info (binary) | `No` | Always |
| Chemin du disque | Info (text) | `No` | Always |
| Chemin du CD-ROM | Info (text) | `No` | Always |
| Mémoire utilisée (VM) | Info (numeric) | `Yes` | Always |
| Mémoire totale (VM) | Info (numeric) | `Yes` | Always |
| vCPU utilisés (VM) | Info (numeric) | `Yes` | Always |
| vCPU au total (VM) | Info (numeric) | `Yes` | Always |
| USB utilisé par une VM | Info (binary) | `No` | Always |

### VPN Client

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_vpn_client.png" alt="vpn_client" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_vpn_client.png" alt="VPN Client widget" width="200" /></p>

Created in router mode, only if the box answers the VPN client API. Connection of the box to an external VPN (the **VPN Client** setting of Freebox OS).

| Command | Type | Visible | Creation |
| --- | :---: | :---: | --- |
| Client VPN activé | Info (binary) | `Yes` | Always |
| État de la connexion | Info (text) | `Yes` | Always |
| Configuration active | Info (text) | `Yes` | Always |
| Type de VPN | Info (text) | `Yes` | Always |
| Adresse IP VPN | Info (text) | `Yes` | Always |
| Débit descendant<br>Débit montant | Info (numeric, kB/s)<br>Info (numeric, kB/s) | `Yes`<br>`Yes` | Always |
| Dernière connexion | Info (text) | `Yes` | Always |
| Dernière erreur | Info (text) | `Yes` | Always |

**État de la connexion** and **Dernière erreur** contain the box's code (for example `up`, `down`, `authentication_failed`), usable in scenarios; the widget shows them translated.

> Read only: no command to enable or change the configuration. The VPN API is marked unstable by Free, the actions will be added when the plugin uses HTTPS access to the API. The client configurations (keys, passwords) are never read by the plugin.

### VPN Server

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_vpn_server.png" alt="vpn_server" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_vpn_server.png" alt="VPN Server widget" width="200" /></p>

Created in router mode, only if the box answers the VPN server API (the **VPN Server** setting of Freebox OS).

| Command | Type | Visible | Creation |
| --- | :---: | :---: | --- |
| Connexions VPN | Info (numeric) | `Yes` | Always |
| Utilisateurs connectés | Info (text) | `Yes` | Always |
| État _serveur_<br>Connexions _serveur_ | Info (text)<br>Info (numeric) | `Yes`<br>`Yes` | For each server of the box: OpenVPN (routed), OpenVPN (bridge), WireGuard, PPTP, IPsec |

- **Connexions VPN**: number of authenticated connections, across all servers
- **Utilisateurs connectés**: one line per connection, for example `jean - WireGuard (203.0.113.5 → 192.168.27.65)` (user, server, source IP, assigned IP)
- **État _serveur_**: the box's code (`stopped`, `starting`, `started`, `stopping`, `error`), usable in scenarios; the widget shows it translated (Stopped, Started...)

> Read only: no command to start or stop a server, nor to disconnect a user. The VPN API is marked unstable by Free, the actions will be added when the plugin uses HTTPS access to the API.

### Wifi

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_wifi.png" alt="wifi" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_wifi.png" alt="Wifi widget" width="200" /></p>

Box in router mode.

| Command | Type | Visible | Creation |
| --- | :---: | :---: | --- |
| État Wifi<br>Wifi On / Off | Info (binary)<br>Action (button) | `No`<br>`Yes` | Always |
| Redémarrer le Wifi | Action (button) | `Yes` | Always |
| État Planning<br>Wifi Planning On / Off | Info (binary)<br>Action (button) | `No`<br>`Yes` | If the box does not support standby mode (old Wifi schedule) |
| État WPS<br>Wifi Session WPS (toutes les sessions) Off | Info (binary)<br>Action (button) | `No`<br>`Yes` | Always |
| Liste MAC Blanche | Info (text) | `Yes` | Always |
| Liste MAC Noire | Info (text) | `Yes` | Always |
| État Mode filtrage MAC<br>Choix Mode filtrage MAC | Info (text)<br>Action (list) | `Yes`<br>`Yes` | Always |
| Support Mode Éco-WiFi | Info (binary) | `No` | If the box supports Eco-WiFi |
| État Mode Éco-WiFi<br>Mode Éco-WiFi On / Off | Info (binary)<br>Action (button) | `No`<br>`Yes` | If the box supports Eco-WiFi |
| État Mode Steering Wifi<br>Choix Mode Steering Wifi | Info (numeric)<br>Action (list) | `No`<br>`Yes` | Freebox API v16 and later |
| État Wifi _nom_ | Info (text) | `No` | One per Wifi card |
| Liste appareils connectés sur le Wifi _nom_ | Info (text) | `No` | One per Wifi card |
| Wifi Session WPS (_nom du réseau_) On | Action (button) | `Yes` | One per Wifi network |

### Searching for new commands

To add the new commands of a device (new connected device, new disk...), open the device and click the **Search for commands** button.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_commandes.png" alt="Search for commands" width="800" /></p>

> For the **Connected devices**, **Guest Wifi connected devices** and **Hard drive** devices, this search is also done automatically every night (1:02 a.m.).

### The "Schedule" window

<!-- <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_planning.png" alt="Schedule window" width="600" /></p> -->

Several devices have a weekly schedule, opened by a dedicated button on their widget: **System** (standby mode), **Wifi**, **Downloads** and **LCD display** (LED strip). The **Schedule** window shows a 7-day grid (Monday to Sunday) where you enable the time slots:

- **Schedule enabled** box: a disabled schedule is only taken into account once it is enabled.
- **Cancel** and **Apply** buttons to save the grid.

> Read only: changes are reserved for administrators.

## Parental control

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_parental.png" alt="parental" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_parental.png" alt="Parental control widget" width="200" /></p>

Click the **Scan - Parental control** button; the plugin will create the devices for the Freebox parental control profiles.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-user-shield" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan - Parental control</span></span></p>

One device is created per profile, with the following commands:

| Command | Type | Visible | Creation |
| --- | :---: | :---: | --- |
| État<br>Autoriser / Bloquer<br>Autoriser-Bloquer Temporairement | Info (text)<br>Action (button)<br>Action (list) | `Yes`<br>`Yes`<br>`Yes` | Always |
| Vacances associées au profil | Info (text) | `Yes` | Always |
| Appareils associés au profil | Info (text) | `Yes` | Always |
| Pauses planifiées | Info (text) | `Yes` | Always |
| Fin du mode temporaire | Info (numeric) | `Yes` | Always |
| Icône du profil | Action (list) | `Yes` | Always |

### The "Parental control schedule" window

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_parental_planning.png" alt="Parental control schedule window" width="600" /></p>

From a profile's device, a window lets you manage its schedule:

- **Vacances associées au profil**: schedule applied during school holidays, on a 7-day grid.
- **Pauses planifiées**: list of the pauses (name, times, days, enabled). The **Add a pause** button creates a pause (name, times, days), with the shortcuts **Every day**, **Monday to Friday** and **Weekend**.

### The connected devices widget

The "Connected devices" and "Guest Wifi connected devices" devices have a dedicated widget on the Dashboard and on mobile. It is enabled by default and can be disabled with the **"Widget template"** box of the device's advanced settings.

> - The devices are grouped by category (Computers and mobile devices, Network, Multimedia, Home, Others), with the number of connected devices
> - Only the devices whose command is shown appear. With the **"Show only connected"** option, disconnected devices are hidden but are still counted in the total of their category
> - On the Dashboard, a click on a device opens the "Network tools" window

## Network management

This device lets you, for each device on the network:

> - Assign, change or remove a static IP address
> - Add, remove or change the MAC filtering list (Wifi)
> - Add, remove or change the parental control profile
> - Change the device name and type
> - Wake the device (Wake on LAN)
> - Enable or disable the DHCP options
> - Enable or disable an existing port forwarding from a scenario (or in a device's "Network tools" window)
> - Enable or disable the box's incoming connections: remote access to Freebox OS, FTP, BitTorrent... (also from a scenario)

### The widget

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_management.png" alt="Network management widget" width="280" /></p>

A dedicated widget is available on the Dashboard and on mobile. It is enabled by default and can be disabled with the **"Widget template"** box of the device's advanced settings.

- **Device**: search for the device by its name, its MAC address or its IP address, then choose it from the list
  > The device information is read live: connection, MAC address, IP, static IP, parental control profile and MAC filtering list
- **Action**: choose the action, the useful fields appear, prefilled with the device's current values
- **Apply**: sends the change to the Freebox
  > A confirmation is requested before changing the parental profile, the MAC filtering list or replacing a static IP
- **DHCP options**: a switch per option
- **Incoming connections**: on the Dashboard, a button shows the number of active services and opens the "Incoming connections" window; on the mobile app, a switch per box service (name, protocol and port)
- **Device traffic** (Dashboard): a button opens the "Device traffic" window (see below)
- **Network mode** (Dashboard): a **network mode** button opens the "Network mode" window (see below)

The switches toggle as soon as the command is executed, then follow the status read back from the box.

The device type can be changed at the same time as any action.

### The actions

All the actions are done the same way (scenario or device commands):

1. **Sélection appareil connecté**: choose the device
2. **Sélection modification Appareil**: choose the action
3. Fill in the commands useful for the action (see below)
4. **Modifier Appareil**: sends the change to the Freebox

> The choices are cleared after **Modifier Appareil**: each execution must resend all the useful choices.

| Action | Commands to fill in |
| --- | --- |
| **Static IP: Add / Remove / Change** | **Choix IP**: the device's IP address, or `none` to remove the static IP<br>**Commentaire** (optional) |
| **MAC filtering: Add / Remove / Change list** | **Sélection du filtrage MAC**: White list, Black list or No list<br>**Commentaire** (optional) |
| **Parental profile: Add / Remove / Change profile** | **Sélection du contrôle parental**: the profile, or No profile |
| **Change the device name / type** | **Nom Appareil**: empty to keep the current name<br>**Sélection Type de périphérique** |
| **Wake on LAN** | **Commentaire**: password (optional) |

- **Sélection Type de périphérique** can be added to all the actions: the type is changed at the same time.
- With the **Static IP** action, leaving **Choix IP** empty and choosing a type changes only the type.
- A device belongs to only **one list** of the MAC filtering and to only **one profile** of the parental control: adding it to another list or another profile automatically removes it from the previous one.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_ip_fixe.png" alt="IP change" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_type.png" alt="Device change" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_filtrage.png" alt="Device change" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_wol.png" alt="Device change" width="800" /></p>

### The DHCP options

Each DHCP option has an info command (**État …**) and two action commands **… On** and **… Off**, to enable or disable it:

> - DHCP Assignation IP fixe par machine
> - DHCP Forcer la réponse en broadcast
> - DHCP Ignorer les requêtes hors de la plage

The device also shows the DHCP address range (**Début plage adresse IP**, **Fin plage adresse IP**), the gateway (**Gateway IP**), the IPv6 firewall status (**État Firewall IPv6**: Active or Inactive, on the Dashboard above the **See and change the IPv6 configuration** button, on mobile in the header) and the number of static IPs (**Baux statiques**).

The **Rafraîchir** command updates the device: lists, static IPs, profiles, DHCP options and port forwardings.

### Device traffic

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_management_trafic.png" alt="Device traffic window" width="800" /></p>

On the Dashboard, the **See device traffic** button of the **Network management** widget opens a window with all the devices of the local network and the guest Wifi:

| Column | Content |
| --- | --- |
| **Device** | Name of the device, followed by its IPv4 address |
| **Connection** | Wifi or Ethernet ("guest" for the guest Wifi) |
| **Received** | Data received by the device |
| **Sent** | Data sent by the device |

The list is sorted by data received (from largest to smallest). A click on a column title changes the sort. The search box filters by name or IP address, the **Connected devices only** box hides the disconnected devices (shown dimmed), and the refresh button reads the counters again.

> These are the box's counters: they restart from zero when a device reconnects or changes access point. The window records nothing (no command or history).

### The IPv6 configuration

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_management_IPV6.png" alt="IPv6 configuration window" width="800" /></p>

On the Dashboard, the **See and change the IPv6 configuration** button of the **Network management** widget opens the **Internet connection / IPv6 configuration** window, with the same tabs as Freebox OS:

| Tab | Content |
| --- | --- |
| **General** | Link-local IPv6 address (hidden, click the eye to show it), **Enable the IPv6 firewall**, **Firewall on secondary prefixes** (only if the IPv6 firewall is enabled), and the prefix delegation: each prefix (hidden, click the eye to show it) with its **Next Hop** |
| **DHCPv6** | **Enable the DHCPv6 server** |
| **IPv6 DNS** | **Force the use of custom IPv6 DNS servers**, with the primary and secondary IPv6 DNS servers |

The changes are reserved for administrators. A switch is sent to the Freebox as soon as it is clicked, as in the plugin's other windows. The **Next Hop** and the IPv6 DNS servers are sent with the **Apply** button (to force custom IPv6 DNS servers: enable the switch, enter the servers, then **Apply**). The window then shows the values read back from the box. Other users see the configuration without being able to change it.

> - A **Next Hop** on the first prefix: it is no longer announced by the Freebox on your network, the IPv6 devices no longer work without a router that handles this prefix.
> - The **DHCPv6** server: some Android devices may lose their IPv6 connection.
> - The addresses entered (Next Hop, DNS servers) must be valid IPv6 addresses, or stay empty.

The **État Firewall IPv6** command is updated by the **Rafraîchir** command and after each change in the window.

### The "Network mode" window

<!-- <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_management_lan.png" alt="Network mode window" width="600" /></p> -->

On the Dashboard, the **network mode** button of the **Network management** widget opens a window that summarizes the box's network configuration, grouped as in Freebox OS:

| Part | Content |
| --- | --- |
| **Network mode** | Mode (router or bridge), IP address of the Freebox Server, local domain |
| **Host name** | Name of the Freebox Server, DNS name, mDNS name, Netbios name |
| **DHCP server** | Enable the DHCP server, fixed assignment per machine, force the reply in broadcast, ignore requests outside the range, start and end of the address range |
| **DNS** | DNS server(s) |
| **Boot via TFTP** | TFTP server, boot file |
| **List of DHCP options** | Option / Value table (or "No option") |

> The editable settings are reserved for administrators.

### Port forwardings

An existing port forwarding can be enabled or disabled in a connected device's "Network tools" window (**Port management** tab, **Enable** column) or from a scenario, with the commands of the **Network management** device:

| Command | Role |
| --- | --- |
| **Activer redirection de port** | Enables the forwarding chosen in the list |
| **Désactiver redirection de port** | Disables the forwarding chosen in the list |
| **Redirections de ports actives** | Names of the enabled forwardings, separated by commas (empty if none) |

Each forwarding is named with its comment, followed by the protocol, the Internet-side port and the destination device: `Serveur web (TCP 8080 → 192.168.1.10:80)`. Without a comment, only the part in parentheses is shown: `TCP 8080 → 192.168.1.10:80`. This name is also shown in the "Network tools" window, in the **Name in scenarios** column.

In a scenario:

1. Add an action and choose the **Activer redirection de port** (or **Désactiver redirection de port**) command of the **Network management** device
2. Choose the forwarding in the list
3. To test a forwarding's status, use the **Redirections de ports actives** info in a condition, for example: `#[Objet][Gestion réseau][Redirections de ports actives]# matches "/Serveur web/"` (replace Objet with the device's object)

> The forwardings must first be created on the Freebox or from the "Network tools" window: these commands enable or disable an existing forwarding, they do not create one.
>
> The commands are not in the "Network tools" window: they are in the **Commands** tab of the **Network management** device, after **Sélection du filtrage MAC**. They are not shown on the widget.
>
> The list of forwardings is updated at each refresh of the **Network management** device and after each change made from the "Network tools" window. Changing a forwarding's comment changes its name: select it again in the scenario.
>
> The plugin must have the **"Change the Freebox settings"** right (see the Pairing section).
>
> After updating the plugin, run the standard equipment search again to create these commands.

### Incoming connections

The incoming connections are the box's services reachable from the Internet (the **Incoming connections** tab of the port management in Freebox OS): remote access to Freebox OS, FTP, BitTorrent...

| Command | Role |
| --- | --- |
| **Activer connexion entrante** | Enables the service chosen in the list |
| **Désactiver connexion entrante** | Disables the service chosen in the list |
| **Connexions entrantes actives** | Names of the enabled services, separated by commas (empty if none) |

Each service is named with its name, followed by the protocol and the port: `FTP (TCP 51318)`. Services known to the plugin: FTP, passive FTP, BitTorrent, BitTorrent DHT, Remote access to Freebox OS (HTTP and HTTPS), OpenVPN VPN (routed and bridge), WireGuard VPN, PPTP VPN, IPsec VPN. An unknown service keeps the name given by the box.

The services that cannot be changed on the box (for example PPTP and IPsec) are not offered in the commands.

On the Dashboard, the **Incoming connections** button of the **Network management** widget opens a window with the list of services:

| Column | Content |
| --- | --- |
| **Service** | Name of the service (with the box's technical name below it when the plugin knows it) |
| **Protocol** | TCP, UDP... |
| **Port** | Port open on the Internet |
| **In use** | Green tick if the service is currently used on the box (information, not editable) |
| **Active** | Switch: enables or disables the service right away |

> The services that cannot be changed on the box have a greyed-out switch. For a non-administrator user, the window is read only.

In a scenario, as for the forwardings: choose the **Activer connexion entrante** (or **Désactiver connexion entrante**) command of the **Network management** device, then the service in the list. To test the status: `#[Objet][Gestion réseau][Connexions entrantes actives]# matches "/FTP/"`.

> The service ports are not changed by the plugin: they are changed in Freebox OS.
>
> The list is updated at each refresh of the **Network management** device. The plugin must have the **"Change the Freebox settings"** right. After updating the plugin, run the standard equipment search again to create these commands.

### The "Network tools" window

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_network_outil.png" alt="Network tools window" width="800" /></p>

From a connected device's widget, the "Network tools" window also lets you change the type, the static IP, the white and black lists, the parental control profile and wake the device. These changes go through the "Network management" device: same rules and same confirmations as the widget.

The "Device information" table also shows:

- **Connection**: Wifi (network, band, signal) or Ethernet with the link speed, for example `Ethernet (2.5 Gb/s)`
- **Traffic since connection**: data received and sent by the device, for example `Received 245.9 GB - Sent 70.1 GB`
  > These counters are the box's: they restart from zero when the device reconnects or changes access point. The value is read when the window opens (no command or history).

The **Port management** tab (expert mode) lists the device's port forwardings:

| Column | Content |
| --- | --- |
| ID | Identifier of the forwarding on the Freebox |
| Enable | Switch: the forwarding is enabled or disabled right away |
| Source IP | IP allowed to use the forwarding (empty = all) |
| Start port / End port | Port or port range on the Internet side |
| Type | TCP or UDP |
| Destination IP / Destination port | Device and port that receive the connection |
| Comments | Free comment, used in the forwarding's name |
| Name in scenarios | Name of the forwarding in the **Activer / Désactiver redirection de port** lists (read only) |
| Buttons | Green tick icon (**Apply**): sends the changed fields of the row; red trash icon (**Delete**): deletes the forwarding (after confirmation). The button name appears on hover |

The last row of the table lets you add a forwarding (**+** icon, **Add** button): the start port is required, the destination IP is by default the device's.
> If the destination IP entered is not the device's, a confirmation is requested: the forwarding will not be shown in this device's window (it is shown in the window of the device that has this IP, and stays available in the scenario commands).

The **DMZ** row of the "Device information" table enables or disables the box's DMZ towards this device:

- **Switch**: enabled if the DMZ points to this device; a click enables it towards the device's IPv4 address or disables it, after confirmation
- **Status**: **Inactive**, or **Active towards** the DMZ address (with "this device" if it is the window's device)

> The DMZ sends to a single address all the incoming connections that are not already forwarded: the device is directly exposed to the Internet. A confirmation is requested before enabling and before disabling, with the old address if the DMZ was already active towards another device.
>
> The DMZ is a box setting (a single address for the whole network): it is shown in each device's window. The change is reserved for administrators and requires the **"Change the Freebox settings"** right.

## Freebox Delta "Home automation"

The home automation part of the Freebox Delta (Tiles, alarm, remote control, cameras, Home Adapters) is described in the dedicated page: [Home automation]({{site.baseurl}}/plugin-freebox_os/en_US/domotique).

## Refresh time (Cron) of the devices

- You can change the refresh Cron of each device, by default:

  > Home Adapter, FREEBOX - Remote control (Alarm), Parental control and My devices except Hard drive = **cron set to 5 minutes**
  >
  > Hard drive = **cron set to 1 hour**
  >
  > VPN Server and VPN Client = **cron set to once a day** (3:15 a.m.)

- This Cron refreshes the various info-type commands; the device is refreshed automatically when a command is run.
  > The action commands are not affected by this Cron.
  >
  > The shorter the time, the more load there will be on the Freebox's processor.

- For the **home automation part** of the Freebox Delta: see the [Home automation]({{site.baseurl}}/plugin-freebox_os/en_US/domotique) page.

## Task engines

- **FreeboxPUT**: sends the actions to the Freebox. Started with the daemon.
- **Freebox_WebSocket**: receives the Freebox events live (connected devices, VM). Started with the daemon, only if the box is compatible.
- **FreeboxGET**: refreshes the info commands of the home automation part (Freebox Delta). Started with the daemon, only if the **Global refresh of the Tiles** option is ticked.
- **FreeboxUpdate**: applies the device changes 2 minutes after a plugin update, then deletes itself.

> The Freebox API version is checked every day by Jeedom's daily task: the beta version no longer has a **FreeboxAPI** or **RefreshToken** task engine.
