# Plugin Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Important

> - **_Pour rappel_**, s'il n'y a pas d'information sur la mise à jour, c'est qu'elle concerne uniquement la documentation, les traductions ou des corrections de bugs mineurs.
> - La version minimale du core Jeedom requise passe à la {{ site.data.versions.core_min }}.
> - La version minimale de Debian requise passe à la {{ site.data.versions.debian_min }}.
> - La version minimale du Freebox Server requise passe à la {{ site.data.versions.freebox_firmware_min }}.

## Documentation BETA

## Description

Ce plugin permet de récupérer les informations de votre Freebox OS (Freebox Server Révolution, 4K, Delta, Pop ou Ultra) et d'interagir avec elle via des widgets ou des scénarios reprenant les commandes créées.

>
> **Il est nécessaire d'avoir la Freebox Serveur en version {{ site.data.versions.freebox_firmware_min }} pour que le plugin fonctionne**

Les informations et les commandes disponibles de votre Freebox Server dans Jeedom sont (le détail des commandes de chaque équipement est dans la partie **Les équipements standards**) :

- **Système** : informations de la box (modèle, firmware, IP, allumée depuis...), températures et ventilateurs, langue, redémarrage, mode de veille et 4G _(si la box les gère)_
- **Freebox débits** : débits montant et descendant, données reçues et émises, état et type de connexion, IPv4 / IPv6, informations fibre, xDSL et 4G
- **Wifi** : activer, couper ou redémarrer le Wifi, filtrage MAC (listes blanche et noire), sessions WPS, Éco-WiFi et steering _(si la box les gère)_
- **Afficheur LCD** : luminosité, orientation, masquage de la clé Wifi, LED et bandeau lumineux _(si la box les gère)_
- **Téléphone** (dernières 24 h) : appels manqués, reçus et passés (nombre et liste), messages vocaux, vider le journal ou tout marquer comme lu
- **Disque Dur** : occupation des partitions, température, état des RAID
- **Téléchargements** : nombre de tâches par état, vitesses, mode de téléchargement, démarrer / arrêter
- **Partages réseau** : partages de fichiers Windows et Mac, FTP, imprimante, serveur TFTP
- **Appareils connectés** et **Appareils connectés Wifi Invité** : présence de chaque appareil, Wake on LAN
- **Gestion réseau** : IP fixe, filtrage MAC, profil du contrôle parental, nom et type des appareils, options DHCP
- **Player** : état, chaîne, volume, applications, touches de la télécommande
- **VPN Serveur** et **VPN Client** : état des serveurs VPN de la box et des utilisateurs connectés, état de la connexion de la box à un VPN externe _(lecture seule)_
- **Freeplug**, **VM** et **Air Média** : état et commandes de chaque équipement
- **Contrôle parental** : état de chaque profil, autoriser, bloquer ou bloquer temporairement
- **Domotique** _(uniquement Freebox Delta)_ : alarme, détecteurs, caméras, volets, prises... voir la page [Domotique]({{site.baseurl}}/plugin-freebox_os/fr_FR/domotique)

## Installation et Appairage

Une fois le plugin installé et actif, il faut faire l'appairage, qui relie Jeedom à la Freebox : sur la page principale du plugin, cliquer sur **Appairage** puis suivre l'assistant (réglages, connexion sécurisée, autorisation sur la Freebox, droits d'accès, scan des équipements).

<span style="color:red"><b>Le démon ne pourra démarrer (statut OK) qu'une fois l'appairage fait.</b></span>

Toutes les étapes, les droits d'accès à donner dans Freebox OS et la résolution des problèmes sont décrits dans la page dédiée : [Appairage]({{site.baseurl}}/plugin-freebox_os/fr_FR/appairage).

## Les équipements standards

Cliquer sur le bouton **Scan - équipements standards**, le plugin va créer les différents équipements standards de la Freebox.

> Un widget dédié est disponible pour chaque équipement (case **"Template de widget"** de la configuration avancée de l'équipement). Pour changer les couleurs ou la présentation des widgets, des tuiles des appareils et des fenêtres du plugin : [Documentation CSS]({{site.baseurl}}/plugin-freebox_os/fr_FR/css)

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-bullseye" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan - équipements standards</span></span></p>

Les équipements suivants vont être créés. Pour chaque équipement, le tableau donne ses commandes :

- **Visible** : affichage de la commande sur le widget à la création (modifiable ensuite dans l'onglet Commandes de l'équipement)
- **Création** : condition de création de la commande. Les commandes qui dépendent de la box ne sont créées que si la box gère la fonction
- les textes en _italique_ sont remplacés par les informations de la Freebox (nom, numéro de série...)

### Afficheur LCD

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_lcd.png" alt="LCD" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_LCD.png" alt="Widget Afficheur LCD" width="200" /></p>

Toujours créé.

| Commande | Type | Visible | Création |
| --- | :---: | :---: | --- |
| État Luminosité écran LCD<br>Luminosité écran LCD | Info (numérique)<br>Action (curseur) | `Non`<br>`Oui` | Toujours |
| Cacher Clef Wifi<br>Cacher Clef Wifi On / Off | Info (binaire)<br>Action (bouton) | `Non`<br>`Oui` | Toujours |
| État Orientation<br>Orientation | Info (texte)<br>Action (liste) | `Non`<br>`Oui` | Si la box gère l'orientation du texte |
| Forcer Orientation<br>Forcer Orientation On / Off | Info (binaire)<br>Action (bouton) | `Non`<br>`Oui` | Si la box gère l'orientation du texte |
| Bandeau LED Éteint<br>Éteindre LED On / Allumer LED Off | Info (binaire)<br>Action (bouton) | `Non`<br>`Oui` | Si la box permet d'éteindre la LED |
| État Économiseur écran<br>Économiseur écran | Info (texte)<br>Action (liste) | `Non`<br>`Oui` | Si la box a un économiseur d'écran |
| Animation du bandeau lumineux<br>Choix animation du bandeau lumineux | Info (texte)<br>Action (liste) | `Non`<br>`Oui` | Si la box a un bandeau LED |
| État Luminosité du bandeau LED<br>Luminosité du bandeau LED | Info (numérique)<br>Action (curseur) | `Non`<br>`Oui` | Si la box a un bandeau LED |
| État du bandeau de LED<br>Bandeau LED On / Off | Info (binaire)<br>Action (bouton) | `Non`<br>`Oui` | Si la box a un bandeau LED |
| Planning LED activé<br>Planning LED On / Off | Info (binaire)<br>Action (bouton) | `Non`<br>`Oui` | Si la box a un bandeau LED |
| Prochain changement du planning LED | Info (texte) | `Oui` | Si la box a un bandeau LED |

### Air Média

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_airmedia.png" alt="airmedia" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_airmedia.png" alt="Widget Air Média" width="200" /></p>

Box en mode routeur, et seulement si l'option **Créer l'équipement Air Média** est cochée dans les réglages.

| Commande | Type | Visible | Création |
| --- | :---: | :---: | --- |
| Choix du Player AirMedia | Action (liste) | `Oui` | Toujours |
| Choix du Média | Action (liste) | `Oui` | Toujours |
| Envoyer URL | Action (message) | `Oui` | Toujours |
| Envoyer Mot de passe | Action (message) | `Oui` | Toujours |
| Start | Action (bouton) | `Oui` | Toujours |
| Stop | Action (bouton) | `Oui` | Toujours |
| Serveur AirMedia<br>Activer / Désactiver Serveur AirMedia | Info (binaire)<br>Action (bouton) | `Non`<br>`Oui` | Toujours |
| Mot de passe Serveur AirMedia | Action (message) | `Oui` | Toujours |

#### La fenêtre d'envoi Air Média

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_airmedia.png" alt="Fenêtre Air Média" width="800" /></p>

Pour diffuser un média sur un Player, une fenêtre permet de choisir le fichier :

- **Disque de la Freebox** : parcourir les dossiers et fichiers du disque de la box (bouton **Dossier parent** pour remonter), puis **Choisir un fichier**.
- **Depuis cet appareil** : envoyer un fichier depuis l'appareil courant, dans la limite de la **taille maximale** indiquée.
- Bouton **Envoyer** pour lancer la diffusion.

> Un fichier trop volumineux ou d'un type non compatible est refusé (message "Fichier trop volumineux" ou "Envoi impossible").

### Appareils connectés et Appareils connectés Wifi Invité

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_network.png" alt="network" width="40" /> <img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_networkwifiguest.png" alt="networkwifiguest" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_network.png" alt="Widget Appareils connectés" width="200" /></p>

Box en mode routeur. Une commande par appareil : voir la partie **Le widget des appareils connectés** plus bas.

| Commande | Type | Visible | Création |
| --- | :---: | :---: | --- |
| Rechercher les nouveaux appareils | Action (bouton) | `Oui` | Toujours |
| _Nom de l'appareil_ | Info (binaire) | `Selon l'option` | Une par appareil (présence sur le réseau) |

### Disque Dur

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_disk.png" alt="disk" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_disk.png" alt="Widget Disque Dur" width="200" /></p>

Seulement si un disque est présent et actif.

| Commande | Type | Visible | Création |
| --- | :---: | :---: | --- |
| Disque [_n° de série_] Temperature | Info (numérique) | `Oui` | Si la box donne la température du disque |
| Disque [_n° de série_] Tourne | Info (binaire) | `Oui` | Si le disque a un numéro de série |
| _Nom de la partition_ - _type_ - _système de fichiers_ | Info (numérique) | `Oui` | Une par partition (occupation) |
| Raid _nom_ state | Info (texte) | `Oui` | Un par RAID |
| Raid _nom_ sync_action | Info (texte) | `Oui` | Un par RAID |
| Raid _nom_ degraded | Info (binaire) | `Oui` | Un par RAID |
| État Rôle Disque _n° de série_ | Info (texte) | `Oui` | Un par disque du RAID |

### Freebox débits

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_connexion.png" alt="connexion" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_connexion.png" alt="Widget Freebox débits" width="200" /></p>

Toujours créé.

| Commande | Type | Visible | Création |
| --- | :---: | :---: | --- |
| Débit descendant | Info (numérique) | `Oui` | Toujours |
| Débit montant | Info (numérique) | `Oui` | Toujours |
| Débit descendant (max) | Info (numérique) | `Oui` | Toujours |
| Débit montant (max) | Info (numérique) | `Oui` | Toujours |
| Reçu | Info (numérique) | `Oui` | Toujours |
| Émis | Info (numérique) | `Oui` | Toujours |
| Type de connexion | Info (texte) | `Oui` | Toujours |
| État de la connexion | Info (texte) | `Oui` | Toujours |
| IPv4 | Info (texte) | `Oui` | Toujours |
| IPv6 | Info (texte) | `Oui` | Toujours |
| Réponse Ping | Info (binaire) | `Oui` | Toujours |
| Proxy Wake on Lan | Info (binaire) | `Oui` | Toujours |
| Type de connexion Fibre | Info (texte) | `Oui` | Connexion fibre, si la box donne le type de lien |
| Module Fibre présent | Info (binaire) | `Oui` | Connexion fibre |
| Signal Fibre présent | Info (binaire) | `Oui` | Connexion fibre |
| État Alimentation | Info (binaire) | `Oui` | Connexion fibre |
| Puissance transmise | Info (numérique) | `Oui` | Connexion fibre |
| Puissance reçue | Info (numérique) | `Oui` | Connexion fibre |
| Débit xDSL Descendant | Info (numérique) | `Oui` | Si la box a la 4G |
| Débit xDSL Montant | Info (numérique) | `Oui` | Si la box a la 4G |
| Débit xDSL Descendant (max) | Info (numérique) | `Non` | Si la box a la 4G |
| Débit xDSL Montant (max) | Info (numérique) | `Non` | Si la box a la 4G |
| État de la connexion xDSL 4G | Info (texte) | `Oui` | Si la box a la 4G |

### Freeplug

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_freeplug.png" alt="freeplug" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_freeplug.png" alt="Widget Freeplug" width="200" /></p>

Un équipement par Freeplug.

| Commande | Type | Visible | Création |
| --- | :---: | :---: | --- |
| Redémarrer | Action (bouton) | `Oui` | Toujours |
| Rôle | Info (texte) | `Oui` | Toujours |
| Modèle | Info (texte) | `Oui` | Toujours |
| Statut Ethernet | Info (texte) | `Oui` | Toujours |
| Freeplug connecté | Info (texte) | `Oui` | Toujours |
| Débit réception | Info (numérique) | `Oui` | Toujours |
| Débit émission | Info (numérique) | `Oui` | Toujours |
| Vitesse Ethernet | Info (numérique) | `Oui` | Toujours |
| Ethernet full duplex | Info (binaire) | `Non` | Toujours |
| Branché sur la Freebox | Info (binaire) | `Oui` | Toujours |
| Inactif depuis | Info (numérique) | `Oui` | Toujours |
| Réseau CPL | Info (texte) | `Non` | Toujours |

### Gestion réseau

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_management.png" alt="management" width="40" />

Box en mode routeur. Voir la partie **Gestion réseau** plus bas.

| Commande | Type | Visible | Création |
| --- | :---: | :---: | --- |
| Sélection Type de périphérique | Action (liste) | `Non` | Toujours |
| Sélection modification Appareil | Action (liste) | `Non` | Toujours |
| Choix IP | Action (message) | `Non` | Toujours |
| Nom Appareil | Action (message) | `Non` | Toujours |
| Commentaire | Action (message) | `Non` | Toujours |
| Modifier Appareil | Action (bouton) | `Non` | Toujours |
| Baux statiques | Info (texte) | `Oui` | Toujours |
| Début plage adresse IP | Info (texte) | `Oui` | Toujours |
| Fin plage adresse IP | Info (texte) | `Oui` | Toujours |
| Gateway IP | Info (texte) | `Oui` | Toujours |
| État Firewall IPv6 | Info (binaire) | `Oui` | Toujours |
| Sélection du contrôle parental | Action (liste) | `Non` | Toujours |
| Sélection du filtrage MAC | Action (liste) | `Non` | Toujours |
| Redirections de ports actives | Info (texte) | `Oui` | Toujours |
| Activer redirection de port<br>Désactiver redirection de port | Action (liste)<br>Action (liste) | `Oui`<br>`Oui` | Toujours |
| Connexions entrantes actives | Info (texte) | `Oui` | Toujours |
| Activer connexion entrante<br>Désactiver connexion entrante | Action (liste)<br>Action (liste) | `Oui`<br>`Oui` | Toujours |
| État DHCP Assignation IP fixe par machine<br>DHCP Assignation IP fixe par machine On / Off | Info (binaire)<br>Action (bouton) | `Non`<br>`Oui` | Toujours |
| État Forcer la réponse en broadcast<br>DHCP Forcer la réponse en broadcast On / Off | Info (binaire)<br>Action (bouton) | `Non`<br>`Oui` | Toujours |
| État Ignorer les requêtes hors de la plage<br>DHCP Ignorer les requêtes hors de la plage On / Off | Info (binaire)<br>Action (bouton) | `Non`<br>`Oui` | Toujours |
| Sélection appareil connecté | Action (liste) | `Non` | Toujours |

### Partages réseau

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_netshare.png" alt="netshare" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_netshare.png" alt="Widget Partages réseau" width="200" /></p>

Toujours créé.

| Commande | Type | Visible | Création |
| --- | :---: | :---: | --- |
| Partage Imprimante<br>Activer / Désactiver Partage Imprimante | Info (binaire)<br>Action (bouton) | `Non`<br>`Oui` | Toujours |
| Partage de fichiers Windows<br>Activer / Désactiver Partage de fichiers Windows | Info (binaire)<br>Action (bouton) | `Non`<br>`Oui` | Toujours |
| Partage de fichiers Mac<br>Activer / Désactiver Partage de fichiers Mac | Info (binaire)<br>Action (bouton) | `Non`<br>`Oui` | Toujours |
| Partage FTP<br>Activer / Désactiver Partage FTP | Info (binaire)<br>Action (bouton) | `Non`<br>`Oui` | Toujours |
| Activer SMB2 - SMB3<br>Activer / Désactiver Activer SMB2 - SMB3 | Info (binaire)<br>Action (bouton) | `Non`<br>`Oui` | Toujours |
| Mot de passe<br>Activer / Désactiver Mot de passe | Info (binaire)<br>Action (bouton) | `Non`<br>`Oui` | Toujours |
| Autoriser les accès invité<br>Activer / Désactiver Autoriser les accès invité | Info (binaire)<br>Action (bouton) | `Non`<br>`Oui` | Toujours |
| Serveur TFTP<br>Activer / Désactiver Serveur TFTP | Info (binaire)<br>Action (bouton) | `Non`<br>`Oui` | Toujours |
| Workgroup | Info (texte) | `Non` | Toujours |
| Nom Utilisateur | Info (texte) | `Non` | Toujours |
| Icône finder<br>Choix Icône finder | Info (texte)<br>Action (liste) | `Non`<br>`Oui` | Toujours |
| Utilisateur Mac | Info (texte) | `Non` | Toujours |

### Player

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_player.png" alt="player" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_player.png" alt="Widget Player" width="200" /></p>

Un équipement par Player.

> **Il faut absolument que le Player soit sous tension et pas en veille prolongée (Révolution) lors de la recherche**, sinon seules les commandes **Toujours** sont créées.
>
> Les Player mini4K/POP sont disponibles mais ils ne remontent pas l'état.

| Commande | Type | Visible | Création |
| --- | :---: | :---: | --- |
| MAC | Info (texte) | `Non` | Toujours |
| Type | Info (texte) | `Non` | Toujours |
| Modèle | Info (texte) | `Non` | Toujours |
| Version | Info (texte) | `Non` | Si la version de l'API du Player est connue |
| État | Info (texte) | `Oui` | Si le Player renvoie son état lors de la recherche |
| Nom de la chaîne | Info (texte) | `Oui` | Si le Player renvoie son état lors de la recherche |
| Numéro de chaîne<br>Choix de la chaîne | Info (numérique)<br>Action (curseur) | `Non`<br>`Oui` | Si le Player renvoie son état lors de la recherche |
| Nom Application<br>Lancer Application | Info (texte)<br>Action (liste) | `Non`<br>`Oui` | Si le Player renvoie son état lors de la recherche |
| État du player<br>Contrôle player | Info (texte)<br>Action (liste) | `Oui`<br>`Oui` | Si le Player renvoie son état lors de la recherche |
| Sous-titres | Info (binaire) | `Non` | Si le Player renvoie son état lors de la recherche |
| Volume<br>Choix du Volume | Info (numérique)<br>Action (curseur) | `Non`<br>`Oui` | Si le Player renvoie son état lors de la recherche |
| Mute<br>Mute On / Off | Info (binaire)<br>Action (bouton) | `Non`<br>`Oui` | Si le Player renvoie son état lors de la recherche |
| Redémarrage | Action (bouton) | `Oui` | Si le Player renvoie son état lors de la recherche |
| Touche télécommande | Action (liste) | `Oui` | Si le Player renvoie son état lors de la recherche |
| Adresse IPV4 du player | Info (texte) | `Non` | Box en mode routeur seulement |
| Disponible sur le réseau | Info (binaire) | `Oui` | Toujours |
| Disponible depuis le | Info (texte) | `Oui` | Toujours |
| API Disponible | Info (binaire) | `Oui` | Toujours |

#### La télécommande du Player

Les touches de la télécommande du widget (et la commande **Touche télécommande**) sont envoyées au Player de deux façons :

| Méthode | Quand | Réglage |
| --- | --- | --- |
| HID | Champ **Code télécommande réseau** vide (par défaut) | Aucun : l'adresse de la télécommande est trouvée automatiquement par le plugin (box en mode routeur) |
| HTTP | Champ **Code télécommande réseau** rempli | Code à 8 chiffres du Player |

Pour utiliser la méthode HTTP :

1. Sur le Player, aller dans **Réglages > Système > Informations** et noter le **Code télécommande réseau** (8 chiffres)
2. Dans Jeedom, ouvrir **Plugins > Communication > Freebox OS**, puis l'équipement du Player
3. Dans l'onglet **Équipement**, partie **Paramètres spécifiques**, saisir le code dans le champ **Code télécommande réseau**
4. Cliquer sur **Sauvegarder**

Pour revenir à la méthode HID, vider le champ et sauvegarder.

> La méthode HTTP fonctionne comme la vraie télécommande du Player : elle est à essayer si une application ne réagit pas aux touches envoyées par la méthode HID.
>
> Certaines touches ne sont disponibles qu'avec une seule des deux méthodes : dans ce cas, un message l'indique dans le log.

La méthode utilisée est visible dans le log du plugin (niveau Debug), à chaque touche envoyée : `[Télécommande HID] Touche ...` ou `[Télécommande HTTP] Touche ...`.

### Système

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_system.png" alt="system" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_system.png" alt="Widget Système" width="200" /></p>

Toujours créé.

| Commande | Type | Visible | Création |
| --- | :---: | :---: | --- |
| Nom Freebox | Info (texte) | `Oui` | Toujours |
| Mode Freebox | Info (texte) | `Oui` | Toujours |
| IP | Info (texte) | `Oui` | Toujours |
| Freebox firmware version | Info (texte) | `Oui` | Toujours |
| MAC | Info (texte) | `Non` | Toujours |
| Modèle de Freebox | Info (texte) | `Oui` | Toujours |
| Allumée depuis | Info (texte) | `Oui` | Toujours |
| Board name | Info (texte) | `Non` | Toujours |
| Numéro de série | Info (texte) | `Non` | Toujours |
| Statut du disque | Info (texte) | `Oui` | Toujours |
| Info mise à jour Freebox Server | Info (texte) | `Non` | Toujours |
| Type de Freebox | Info (texte) | `Oui` | Toujours |
| Type de Wifi | Info (texte) | `Non` | Toujours |
| Langue de la Box<br>Choix Langue | Info (texte)<br>Action (liste) | `Oui`<br>`Oui` | Toujours |
| Mode Standby disponible | Info (binaire) | `Non` | Si la box gère le mode de veille |
| État Mode de veille<br>Mode de veille Planning On / Off | Info (binaire)<br>Action (bouton) | `Non`<br>`Oui` | Si la box gère le mode de veille |
| État Type de mise en veille<br>Choix Type de mise en veille | Info (texte)<br>Action (liste) | `Oui`<br>`Oui` | Si la box gère le mode de veille |
| Mode Veille Wifi | Info (binaire) | `Non` | Si la box gère l'Éco-WiFi |
| Support USB3 | Info (texte) | `Oui` | Si la box donne l'état de l'USB3 |
| Redémarrage | Action (bouton) | `Oui` | Toujours |
| _nom_ | Info (numérique) | `Oui` | Une par sonde de température |
| _nom_ | Info (numérique) | `Oui` | Une par ventilateur |
| _nom_ | Info (numérique) | `Oui` | Une par capteur |
| Slot _n°_ - _type_ | Info (binaire) | `Non` | Une par emplacement de carte d'extension |
| État 4G<br>4G On / Off | Info (binaire)<br>Action (bouton) | `Non`<br>`Oui` | Si une carte 4G est présente |
| État du réseau 4G | Info (texte) | `Oui` | Si une carte 4G est présente |
| État de la radio 4G | Info (binaire) | `Oui` | Si une carte 4G est présente |

### Téléchargements

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_downloads.png" alt="downloads" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_downloads.png" alt="Widget Téléchargements" width="200" /></p>

Box en mode routeur, et seulement si un disque est présent et actif.

| Commande | Type | Visible | Création |
| --- | :---: | :---: | --- |
| Nb de tâche(s) | Info (numérique) | `Oui` | Toujours |
| Nb de tâche(s) active(s) | Info (numérique) | `Oui` | Toujours |
| Nb de tâche(s) en extraction | Info (numérique) | `Oui` | Toujours |
| Nb de tâche(s) en réparation | Info (numérique) | `Oui` | Toujours |
| Nb de tâche(s) en vérification | Info (numérique) | `Oui` | Toujours |
| Nb de tâche(s) en attente | Info (numérique) | `Oui` | Toujours |
| Nb de tâche(s) en erreur | Info (numérique) | `Oui` | Toujours |
| Nb de tâche(s) stoppée(s) | Info (numérique) | `Oui` | Toujours |
| Nb de tâche(s) terminée(s) | Info (numérique) | `Oui` | Toujours |
| Nb de flux RSS | Info (numérique) | `Oui` | Toujours |
| Nb de flux RSS non lus | Info (numérique) | `Oui` | Toujours |
| État connexion | Info (binaire) | `Oui` | Toujours |
| État Planning | Info (binaire) | `Oui` | Toujours |
| Téléchargement en cours | Info (numérique) | `Oui` | Toujours |
| Vitesse réception | Info (numérique) | `Oui` | Toujours |
| Vitesse émission | Info (numérique) | `Oui` | Toujours |
| Mode Téléchargement<br>Choix Mode Téléchargement | Info (texte)<br>Action (liste) | `Oui`<br>`Oui` | Toujours |
| Start Téléchargement | Action (bouton) | `Oui` | Toujours |
| Stop Téléchargement | Action (bouton) | `Oui` | Toujours |

### Téléphone

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_phone.png" alt="phone" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_phone.png" alt="Widget Téléphone" width="200" /></p>

Toujours créé. Les appels sont ceux des dernières 24 h.

| Commande | Type | Visible | Création |
| --- | :---: | :---: | --- |
| Nb Manqués | Info (numérique) | `Oui` | Toujours |
| Liste Manqués | Info (texte) | `Oui` | Toujours |
| Nb Reçus | Info (numérique) | `Oui` | Toujours |
| Liste Reçus | Info (texte) | `Oui` | Toujours |
| Nb Manqués (nouveau) | Info (numérique) | `Non` | Toujours |
| Liste Manqués (nouveau) | Info (texte) | `Non` | Toujours |
| Nb Reçus (nouveau) | Info (numérique) | `Non` | Toujours |
| Liste Reçus (nouveau) | Info (texte) | `Non` | Toujours |
| Nb Émis | Info (numérique) | `Oui` | Toujours |
| Liste Émis | Info (texte) | `Oui` | Toujours |
| Vider le journal des appels | Action (bouton) | `Oui` | Toujours |
| Tout marquer comme lu | Action (bouton) | `Oui` | Toujours |
| Nb de messages vocaux | Info (numérique) | `Oui` | Toujours |
| Liste des messages vocaux | Info (texte) | `Non` | Toujours |
| Liste des messages vocaux (nouveau) | Info (texte) | `Non` | Toujours |
| Effacer tous les messages vocaux | Action (bouton) | `Oui` | Toujours |
| Marquer tous les messages vocaux comme lus | Action (bouton) | `Oui` | Toujours |
| Nb Contacts | Info (numérique) | `Oui` | Si le droit "Accès aux contacts" est accordé |
| Liste des contacts | Info (texte) | `Oui` | Si le droit "Accès aux contacts" est accordé |

#### Les contacts

Les contacts sont ceux du répertoire de la Freebox (celui des téléphones de la box). Ils demandent le droit **"Accès aux contacts"** de l'application dans Freebox OS : ce droit est facultatif, il est contrôlé lors de l'appairage (étape "Droits"). Les commandes **Nb Contacts** et **Liste des contacts** sont créées par la recherche des équipements standards seulement si ce droit est accordé ; s'il est retiré ensuite, elles sont supprimées à la recherche suivante.

- **Widget** : la partie **Contacts** affiche le nombre de contacts et leur liste (nom et numéros), un clic sur la ligne la déplie
- **Fenêtre "Contacts de la Freebox"** (Dashboard) : le bouton <i class="fas fa-address-book"></i> de la partie **Contacts** ouvre la liste complète, avec une recherche par nom ou par numéro, l'ajout d'un contact (prénom, nom, société, numéro et type) et la suppression d'un contact, après confirmation

> L'ajout et la suppression sont réservés aux administrateurs. Les autres utilisateurs voient seulement la liste.

### VM

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_vm.png" alt="VM" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_VM.png" alt="Widget VM" width="200" /></p>

Un équipement par VM, seulement si la box est compatible.

| Commande | Type | Visible | Création |
| --- | :---: | :---: | --- |
| Statut | Info (texte) | `Oui` | Toujours |
| Start | Action (bouton) | `Oui` | Toujours |
| Arrêt propre (ACPI) | Action (bouton) | `Oui` | Toujours |
| Arrêt forcé | Action (bouton) | `Oui` | Toujours |
| Redémarrer | Action (bouton) | `Oui` | Toujours |
| CPU(s) | Info (numérique) | `Oui` | Toujours |
| MAC | Info (texte) | `Non` | Toujours |
| Mémoire | Info (numérique) | `Oui` | Toujours |
| USB | Info (texte) | `Oui` | Toujours |
| Écran virtuel | Info (binaire) | `Oui` | Toujours |
| Nom | Info (texte) | `Non` | Toujours |
| Type de disque | Info (texte) | `Non` | Toujours |
| OS | Info (texte) | `Non` | Toujours |
| cloudinit_hostname | Info (texte) | `Non` | Toujours |
| cloud-init_user-data | Info (texte) | `Non` | Toujours |
| Adresse IP | Info (texte) | `Oui` | Toujours |
| cloud-init | Info (binaire) | `Non` | Toujours |
| Chemin du disque | Info (texte) | `Non` | Toujours |
| Chemin du CD-ROM | Info (texte) | `Non` | Toujours |
| Mémoire utilisée (VM) | Info (numérique) | `Oui` | Toujours |
| Mémoire totale (VM) | Info (numérique) | `Oui` | Toujours |
| vCPU utilisés (VM) | Info (numérique) | `Oui` | Toujours |
| vCPU au total (VM) | Info (numérique) | `Oui` | Toujours |
| USB utilisé par une VM | Info (binaire) | `Non` | Toujours |

### VPN Client

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_vpn_client.png" alt="vpn_client" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_vpn_client.png" alt="Widget VPN Client" width="200" /></p>

Créé en mode routeur, seulement si la box répond à l'API du client VPN. Connexion de la box à un VPN externe (réglage **Client VPN** de Freebox OS).

| Commande | Type | Visible | Création |
| --- | :---: | :---: | --- |
| Client VPN activé | Info (binaire) | `Oui` | Toujours |
| État de la connexion | Info (texte) | `Oui` | Toujours |
| Configuration active | Info (texte) | `Oui` | Toujours |
| Type de VPN | Info (texte) | `Oui` | Toujours |
| Adresse IP VPN | Info (texte) | `Oui` | Toujours |
| Débit descendant<br>Débit montant | Info (numérique, ko/s)<br>Info (numérique, ko/s) | `Oui`<br>`Oui` | Toujours |
| Dernière connexion | Info (texte) | `Oui` | Toujours |
| Dernière erreur | Info (texte) | `Oui` | Toujours |

**État de la connexion** et **Dernière erreur** contiennent le code de la box (par exemple `up`, `down`, `authentication_failed`), utilisable dans les scénarios ; le widget les affiche traduits.

> Lecture seule : aucune commande pour activer ou changer de configuration. L'API VPN est marquée instable par Free, les actions seront ajoutées quand le plugin utilisera l'accès HTTPS à l'API. Les configurations du client (clés, mots de passe) ne sont jamais lues par le plugin.

### VPN Serveur

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_vpn_server.png" alt="vpn_server" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_vpn_server.png" alt="Widget VPN Serveur" width="200" /></p>

Créé en mode routeur, seulement si la box répond à l'API du serveur VPN (réglage **Serveur VPN** de Freebox OS).

| Commande | Type | Visible | Création |
| --- | :---: | :---: | --- |
| Connexions VPN | Info (numérique) | `Oui` | Toujours |
| Utilisateurs connectés | Info (texte) | `Oui` | Toujours |
| État _serveur_<br>Connexions _serveur_ | Info (texte)<br>Info (numérique) | `Oui`<br>`Oui` | Pour chaque serveur de la box : OpenVPN (routé), OpenVPN (bridge), WireGuard, PPTP, IPsec |

- **Connexions VPN** : nombre de connexions authentifiées, tous serveurs confondus
- **Utilisateurs connectés** : une ligne par connexion, par exemple `jean - WireGuard (203.0.113.5 → 192.168.27.65)` (utilisateur, serveur, IP d'origine, IP attribuée)
- **État _serveur_** : code de la box (`stopped`, `starting`, `started`, `stopping`, `error`), utilisable dans les scénarios ; le widget l'affiche traduit (Arrêté, Démarré...)

> Lecture seule : aucune commande pour démarrer ou arrêter un serveur, ni pour déconnecter un utilisateur. L'API VPN est marquée instable par Free, les actions seront ajoutées quand le plugin utilisera l'accès HTTPS à l'API.

### Wifi

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_wifi.png" alt="wifi" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_wifi.png" alt="Widget Wifi" width="200" /></p>

Box en mode routeur.

| Commande | Type | Visible | Création |
| --- | :---: | :---: | --- |
| État Wifi<br>Wifi On / Off | Info (binaire)<br>Action (bouton) | `Non`<br>`Oui` | Toujours |
| Redémarrer le Wifi | Action (bouton) | `Oui` | Toujours |
| État Planning<br>Wifi Planning On / Off | Info (binaire)<br>Action (bouton) | `Non`<br>`Oui` | Si la box ne gère pas le mode de veille (ancien planning Wifi) |
| État WPS<br>Wifi Session WPS (toutes les sessions) Off | Info (binaire)<br>Action (bouton) | `Non`<br>`Oui` | Toujours |
| Liste MAC Blanche | Info (texte) | `Oui` | Toujours |
| Liste MAC Noire | Info (texte) | `Oui` | Toujours |
| État Mode filtrage MAC<br>Choix Mode filtrage MAC | Info (texte)<br>Action (liste) | `Oui`<br>`Oui` | Toujours |
| Support Mode Éco-WiFi | Info (binaire) | `Non` | Si la box gère l'Éco-WiFi |
| État Mode Éco-WiFi<br>Mode Éco-WiFi On / Off | Info (binaire)<br>Action (bouton) | `Non`<br>`Oui` | Si la box gère l'Éco-WiFi |
| État Mode Steering Wifi<br>Choix Mode Steering Wifi | Info (numérique)<br>Action (liste) | `Non`<br>`Oui` | API Freebox v16 et plus |
| État Wifi _nom_ | Info (texte) | `Non` | Une par carte Wifi |
| Liste appareils connectés sur le Wifi _nom_ | Info (texte) | `Non` | Une par carte Wifi |
| Wifi Session WPS (_nom du réseau_) On | Action (bouton) | `Oui` | Une par réseau Wifi |

### Recherche des nouvelles commandes

Pour ajouter les nouvelles commandes d'un équipement (nouvel appareil connecté, nouveau disque...), ouvrir l'équipement et cliquer sur le bouton **Recherche des commandes**.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_commandes.png" alt="Recherche des commandes" width="800" /></p>

> Pour les équipements **Appareils connectés**, **Appareils connectés Wifi Invité** et **Disque Dur**, cette recherche est aussi faite automatiquement chaque nuit (1 h 02).

### La fenêtre "Planning"

<!-- <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_planning.png" alt="Fenêtre Planning" width="600" /></p> -->

Plusieurs équipements disposent d'un planning hebdomadaire, ouvert par un bouton dédié sur leur widget : **Système** (mode de veille), **Wifi**, **Téléchargements** et **Afficheur LCD** (bandeau LED). La fenêtre **Planning** présente une grille de 7 jours (du lundi au dimanche) où l'on active les créneaux :

- Case **Planning activé** : un planning désactivé n'est pris en compte qu'une fois activé.
- Boutons **Annuler** et **Appliquer** pour enregistrer la grille.

> Lecture seule : les modifications sont réservées aux administrateurs.

## Le contrôle parental

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_parental.png" alt="parental" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_parental.png" alt="Widget Contrôle parental" width="200" /></p>

Cliquer sur le bouton **Scan - Contrôle parental**, le plugin va créer les équipements des profils du contrôle parental de la Freebox.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-user-shield" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan - Contrôle parental</span></span></p>

Un équipement est créé par profil, avec les commandes suivantes :

| Commande | Type | Visible | Création |
| --- | :---: | :---: | --- |
| État<br>Autoriser / Bloquer<br>Autoriser-Bloquer Temporairement | Info (texte)<br>Action (bouton)<br>Action (liste) | `Oui`<br>`Oui`<br>`Oui` | Toujours |
| Vacances associées au profil | Info (texte) | `Oui` | Toujours |
| Appareils associés au profil | Info (texte) | `Oui` | Toujours |
| Pauses planifiées | Info (texte) | `Oui` | Toujours |
| Fin du mode temporaire | Info (numérique) | `Oui` | Toujours |
| Icône du profil | Action (liste) | `Oui` | Toujours |

### La fenêtre "Planning du contrôle parental"

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_parental_planning.png" alt="Fenêtre Planning du contrôle parental" width="600" /></p>

Depuis l'équipement d'un profil, une fenêtre permet de gérer son planning :

- **Vacances associées au profil** : planning appliqué pendant les vacances scolaires, sur une grille de 7 jours.
- **Pauses planifiées** : liste des pauses (nom, horaires, jours, activée). Le bouton **Ajouter une pause** crée une pause (nom, horaires, jours), avec les raccourcis **Tous les jours**, **Du lundi au vendredi** et **Le week-end**.

### Le widget des appareils connectés

Les équipements "Appareils connectés" et "Appareils connectés Wifi Invité" ont un widget dédié sur le Dashboard et sur le mobile. Il est activé par défaut et peut être désactivé avec la case **"Template de widget"** de la configuration avancée de l'équipement.

> - Les appareils sont regroupés par catégorie (Ordinateurs et appareils mobiles, Réseau, Multimédia, Maison, Autres), avec le nombre d'appareils connectés
> - Seuls les appareils dont la commande est affichée apparaissent. Avec l'option **"Afficher uniquement les connectés"**, les appareils déconnectés sont masqués mais restent comptés dans le total de leur catégorie
> - Sur le Dashboard, un clic sur un appareil ouvre la fenêtre "Outils réseau"

## Gestion réseau

Cet équipement permet, pour chaque appareil du réseau, de :

> - Attribuer, modifier ou supprimer une adresse IP fixe
> - Ajouter, retirer ou changer de liste du filtrage MAC (Wifi)
> - Ajouter, retirer ou changer de profil du contrôle parental
> - Modifier le nom et le type de périphérique
> - Réveiller l'appareil (Wake on LAN)
> - Activer ou désactiver les options DHCP
> - Activer ou désactiver une redirection de port existante depuis un scénario (ou dans la fenêtre "Outils réseau" d'un appareil)
> - Activer ou désactiver les connexions entrantes de la box : accès à distance à Freebox OS, FTP, BitTorrent... (aussi depuis un scénario)

### Le widget

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_management.png" alt="Widget Gestion réseau" width="280" /></p>

Un widget dédié est disponible sur le Dashboard et sur le mobile. Il est activé par défaut et peut être désactivé avec la case **"Template de widget"** de la configuration avancée de l'équipement.

- **Appareil** : rechercher l'appareil par son nom, son adresse MAC ou son adresse IP, puis le choisir dans la liste
  > Les informations de l'appareil sont lues en direct : connexion, adresse MAC, IP, IP fixe, profil du contrôle parental et liste du filtrage MAC
- **Action** : choisir l'action, les champs utiles s'affichent, préremplis avec les valeurs actuelles de l'appareil
- **Appliquer** : envoie la modification à la Freebox
  > Une confirmation est demandée avant de changer de profil parental, de liste du filtrage MAC ou de remplacer une IP fixe
- **Options DHCP** : un interrupteur par option
- **Connexions entrantes** : sur le Dashboard, un bouton affiche le nombre de services actifs et ouvre la fenêtre "Connexions entrantes" ; sur l'application mobile, un interrupteur par service de la box (nom, protocole et port)
- **Trafic des appareils** (Dashboard) : un bouton ouvre la fenêtre "Trafic des appareils" (voir plus bas)
- **Mode réseau** (Dashboard) : un bouton **mode réseau** ouvre la fenêtre "Mode réseau" (voir plus bas)

Les interrupteurs basculent dès que la commande est exécutée, puis suivent l'état relu sur la box.

Le type de périphérique peut être modifié en même temps que n'importe quelle action.

### Les actions

Toutes les actions se font de la même façon (scénario ou commandes de l'équipement) :

1. **Sélection appareil connecté** : choisir l'appareil
2. **Sélection modification Appareil** : choisir l'action
3. Renseigner les commandes utiles à l'action (voir ci-dessous)
4. **Modifier Appareil** : envoie la modification à la Freebox

> Les choix sont effacés après **Modifier Appareil** : chaque exécution doit renvoyer tous les choix utiles.

| Action | Commandes à renseigner |
| --- | --- |
| **IP fixe : Ajouter / Supprimer / Modifier** | **Choix IP** : adresse IP de l'appareil, ou `none` pour supprimer l'IP fixe<br>**Commentaire** (facultatif) |
| **Filtrage MAC : Ajouter / Supprimer / Changer de liste** | **Sélection du filtrage MAC** : Liste blanche, Liste noire ou Aucune liste<br>**Commentaire** (facultatif) |
| **Profil Parental : Ajouter / Supprimer / Changer de profil** | **Sélection du contrôle parental** : le profil, ou Aucun profil |
| **Modifier le nom / type de l'appareil** | **Nom Appareil** : vide pour garder le nom actuel<br>**Sélection Type de périphérique** |
| **Wake on LAN** | **Commentaire** : mot de passe (facultatif) |

- **Sélection Type de périphérique** peut être ajoutée à toutes les actions : le type est modifié en même temps.
- Avec l'action **IP fixe**, laisser **Choix IP** vide et choisir un type modifie seulement le type.
- Un appareil n'appartient qu'à **une seule liste** du filtrage MAC et qu'à **un seul profil** du contrôle parental : l'ajouter à une autre liste ou à un autre profil le retire automatiquement du précédent.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_ip_fixe.png" alt="Modification IP" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_type.png" alt="Modification des équipements" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_filtrage.png" alt="Modification des équipements" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_wol.png" alt="Modification des équipements" width="800" /></p>

### Les options DHCP

Chaque option DHCP a une commande info (**État …**) et deux commandes action **… On** et **… Off**, pour l'activer ou la désactiver :

> - DHCP Assignation IP fixe par machine
> - DHCP Forcer la réponse en broadcast
> - DHCP Ignorer les requêtes hors de la plage

L'équipement affiche aussi la plage d'adresses du DHCP (**Début plage adresse IP**, **Fin plage adresse IP**), la passerelle (**Gateway IP**), l'état du firewall IPv6 (**État Firewall IPv6** : Actif ou Inactif, sur le Dashboard au-dessus du bouton **Voir et modifier la configuration IPv6**, sur mobile dans l'en-tête) et le nombre d'IP fixes (**Baux statiques**).

La commande **Rafraîchir** met à jour l'équipement : listes, IP fixes, profils, options DHCP et redirections de ports.

### Le trafic des appareils

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_management_trafic.png" alt="Fenêtre Trafic des appareils" width="800" /></p>

Sur le Dashboard, le bouton **Voir le trafic des appareils** du widget **Gestion réseau** ouvre une fenêtre avec tous les appareils du réseau local et du Wifi invité :

| Colonne | Contenu |
| --- | --- |
| **Appareil** | Nom de l'appareil, suivi de son adresse IPv4 |
| **Connexion** | Wifi ou Ethernet ("invité" pour le Wifi invité) |
| **Reçu** | Données reçues par l'appareil |
| **Envoyé** | Données envoyées par l'appareil |

La liste est triée par données reçues (de la plus grande à la plus petite). Un clic sur un titre de colonne change le tri. La zone de recherche filtre par nom ou adresse IP, la case **Appareils connectés seulement** masque les appareils déconnectés (affichés estompés), et le bouton d'actualisation relit les compteurs.

> Ce sont les compteurs de la box : ils repartent de zéro quand un appareil se reconnecte ou change de point d'accès. La fenêtre n'enregistre rien (pas de commande ni d'historique).

### La configuration IPv6

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_management_IPV6.png" alt="Fenêtre Configuration IPv6" width="800" /></p>

Sur le Dashboard, le bouton **Voir et modifier la configuration IPv6** du widget **Gestion réseau** ouvre la fenêtre **Connexion Internet / Configuration IPv6**, avec les mêmes onglets que Freebox OS :

| Onglet | Contenu |
| --- | --- |
| **Général** | Adresse IPv6 lien local (masquée, cliquez sur l'œil pour l'afficher), **Activer le firewall IPv6**, **Firewall sur les préfixes secondaires** (seulement si le firewall IPv6 est activé), et la délégation de préfixe : chaque préfixe (masqué, cliquez sur l'œil pour l'afficher) avec son **Next Hop** |
| **DHCPv6** | **Activer le serveur DHCPv6** |
| **DNS IPv6** | **Forcer l'utilisation de serveurs DNS IPv6 personnalisés**, avec les serveurs DNS IPv6 primaire et secondaire |

Les modifications sont réservées aux administrateurs. Un interrupteur est envoyé à la Freebox dès le clic, comme dans les autres fenêtres du plugin. Les **Next Hop** et les serveurs DNS IPv6 sont envoyés avec le bouton **Appliquer** (pour forcer des serveurs DNS IPv6 personnalisés : activer l'interrupteur, saisir les serveurs, puis **Appliquer**). La fenêtre affiche ensuite les valeurs relues sur la box. Les autres utilisateurs voient la configuration sans pouvoir la modifier.

> - Un **Next Hop** sur le premier préfixe : il n'est plus annoncé par la Freebox sur votre réseau, les appareils en IPv6 ne fonctionnent plus sans un routeur qui gère ce préfixe.
> - Le serveur **DHCPv6** : certains appareils Android peuvent perdre leur connexion IPv6.
> - Les adresses saisies (Next Hop, serveurs DNS) doivent être des adresses IPv6 valides, ou rester vides.

La commande **État Firewall IPv6** est mise à jour par la commande **Rafraîchir** et après chaque modification dans la fenêtre.

### La fenêtre "Mode réseau"

<!-- <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_management_lan.png" alt="Fenêtre Mode réseau" width="600" /></p> -->

Sur le Dashboard, le bouton **mode réseau** du widget **Gestion réseau** ouvre une fenêtre qui récapitule la configuration réseau de la box, regroupée comme dans Freebox OS :

| Partie | Contenu |
| --- | --- |
| **Mode réseau** | Mode (routeur ou bridge), adresse IP du Freebox Server, domaine local |
| **Nom d'hôte** | Nom du Freebox Server, nom DNS, nom mDNS, nom Netbios |
| **Serveur DHCP** | Activer le serveur DHCP, assignation fixe par machine, forcer la réponse en broadcast, ignorer les requêtes hors de la plage, début et fin de la plage d'adresses |
| **DNS** | Serveur(s) DNS |
| **Démarrage par TFTP** | Serveur TFTP, fichier de démarrage |
| **Liste des options DHCP** | Tableau Option / Valeur (ou "Aucune option") |

> Les réglages modifiables sont réservés aux administrateurs.

### Les redirections de ports

Une redirection de port existante peut être activée ou désactivée dans la fenêtre "Outils réseau" d'un appareil connecté (onglet **Gestion des ports**, colonne **Activer**) ou depuis un scénario, avec les commandes de l'équipement **Gestion réseau** :

| Commande | Rôle |
| --- | --- |
| **Activer redirection de port** | Active la redirection choisie dans la liste |
| **Désactiver redirection de port** | Désactive la redirection choisie dans la liste |
| **Redirections de ports actives** | Noms des redirections activées, séparés par des virgules (vide si aucune) |

Chaque redirection est nommée avec son commentaire, suivi du protocole, du port côté Internet et de l'appareil de destination : `Serveur web (TCP 8080 → 192.168.1.10:80)`. Sans commentaire, seule la partie entre parenthèses est affichée : `TCP 8080 → 192.168.1.10:80`. Ce nom est aussi affiché dans la fenêtre "Outils réseau", colonne **Nom dans les scénarios**.

Dans un scénario :

1. Ajouter une action et choisir la commande **Activer redirection de port** (ou **Désactiver redirection de port**) de l'équipement **Gestion réseau**
2. Choisir la redirection dans la liste
3. Pour tester l'état d'une redirection, utiliser l'info **Redirections de ports actives** dans une condition, par exemple : `#[Objet][Gestion réseau][Redirections de ports actives]# matches "/Serveur web/"` (remplacer Objet par l'objet de l'équipement)

> Les redirections doivent d'abord être créées sur la Freebox ou depuis la fenêtre "Outils réseau" : ces commandes activent ou désactivent une redirection existante, elles n'en créent pas.
>
> Les commandes ne sont pas dans la fenêtre "Outils réseau" : elles se trouvent dans l'onglet **Commandes** de l'équipement **Gestion réseau**, après **Sélection du filtrage MAC**. Elles ne sont pas affichées sur le widget.
>
> La liste des redirections est mise à jour à chaque actualisation de l'équipement **Gestion réseau** et après chaque modification faite depuis la fenêtre "Outils réseau". Modifier le commentaire d'une redirection change son nom : la reprendre dans le scénario.
>
> Le plugin doit avoir le droit **"Modification des réglages de la Freebox"** (voir la partie Appairage).
>
> Après la mise à jour du plugin, relancer la recherche des équipements standards pour créer ces commandes.

### Les connexions entrantes

Les connexions entrantes sont les services de la box joignables depuis Internet (onglet **Connexions entrantes** de la gestion des ports dans Freebox OS) : accès à distance à Freebox OS, FTP, BitTorrent...

| Commande | Rôle |
| --- | --- |
| **Activer connexion entrante** | Active le service choisi dans la liste |
| **Désactiver connexion entrante** | Désactive le service choisi dans la liste |
| **Connexions entrantes actives** | Noms des services activés, séparés par des virgules (vide si aucun) |

Chaque service est nommé avec son nom, suivi du protocole et du port : `FTP (TCP 51318)`. Services connus du plugin : FTP, FTP passif, BitTorrent, BitTorrent DHT, Accès à distance à Freebox OS (HTTP et HTTPS), VPN OpenVPN (routé et bridge), VPN WireGuard, VPN PPTP, VPN IPsec. Un service inconnu garde le nom donné par la box.

Les services non modifiables sur la box (par exemple PPTP et IPsec) ne sont pas proposés dans les commandes.

Sur le Dashboard, le bouton **Connexions entrantes** du widget **Gestion réseau** ouvre une fenêtre avec la liste des services :

| Colonne | Contenu |
| --- | --- |
| **Service** | Nom du service (avec le nom technique de la box en dessous quand le plugin le connaît) |
| **Protocole** | TCP, UDP... |
| **Port** | Port ouvert sur Internet |
| **En service** | Coche verte si le service est utilisé en ce moment sur la box (information, non modifiable) |
| **Active** | Interrupteur : active ou désactive le service tout de suite |

> Les services non modifiables sur la box ont un interrupteur grisé. Pour un utilisateur non administrateur, la fenêtre est en lecture seule.

Dans un scénario, comme pour les redirections : choisir la commande **Activer connexion entrante** (ou **Désactiver connexion entrante**) de l'équipement **Gestion réseau**, puis le service dans la liste. Pour tester l'état : `#[Objet][Gestion réseau][Connexions entrantes actives]# matches "/FTP/"`.

> Les ports des services ne sont pas modifiés par le plugin : ils se changent dans Freebox OS.
>
> La liste est mise à jour à chaque actualisation de l'équipement **Gestion réseau**. Le plugin doit avoir le droit **"Modification des réglages de la Freebox"**. Après la mise à jour du plugin, relancer la recherche des équipements standards pour créer ces commandes.

### La fenêtre "Outils réseau"

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_network_outil.png" alt="Fenêtre Outils réseau" width="800" /></p>

Depuis le widget d'un appareil connecté, la fenêtre "Outils réseau" permet aussi de modifier le type, l'IP fixe, les listes blanche et noire, le profil du contrôle parental et de réveiller l'appareil. Ces modifications passent par l'équipement "Gestion réseau" : mêmes règles et mêmes confirmations que le widget.

Le tableau "Informations de l'appareil" affiche aussi :

- **Connexion** : Wifi (réseau, bande, signal) ou Ethernet avec la vitesse du lien, par exemple `Ethernet (2,5 Gb/s)`
- **Trafic depuis la connexion** : données reçues et envoyées par l'appareil, par exemple `Reçu 245,9 Go - Envoyé 70,1 Go`
  > Ces compteurs sont ceux de la box : ils repartent de zéro quand l'appareil se reconnecte ou change de point d'accès. La valeur est lue à l'ouverture de la fenêtre (pas de commande ni d'historique).

L'onglet **Gestion des ports** (mode expert) liste les redirections de ports de l'appareil :

| Colonne | Contenu |
| --- | --- |
| ID | Identifiant de la redirection sur la Freebox |
| Activer | Interrupteur : la redirection est activée ou désactivée tout de suite |
| IP source | IP autorisée à utiliser la redirection (vide = toutes) |
| Port de début / Port de Fin | Port ou plage de ports côté Internet |
| Type | TCP ou UDP |
| IP Destination / Port de destination | Appareil et port qui reçoivent la connexion |
| Commentaires | Commentaire libre, repris dans le nom de la redirection |
| Nom dans les scénarios | Nom de la redirection dans les listes **Activer / Désactiver redirection de port** (lecture seule) |
| Boutons | Icône coche verte (**Appliquer**) : envoie les champs modifiés de la ligne ; icône corbeille rouge (**Supprimer**) : supprime la redirection (après confirmation). Le nom du bouton s'affiche au survol |

La dernière ligne du tableau permet d'ajouter une redirection (icône **+**, bouton **Ajouter**) : le port de début est obligatoire, l'IP de destination est par défaut celle de l'appareil.
> Si l'IP de destination saisie n'est pas celle de l'appareil, une confirmation est demandée : la redirection ne sera pas affichée dans la fenêtre de cet appareil (elle est affichée dans la fenêtre de l'appareil qui a cette IP, et reste disponible dans les commandes de scénario).

La ligne **DMZ** du tableau "Informations de l'appareil" active ou désactive la DMZ de la box vers cet appareil :

- **Interrupteur** : activé si la DMZ pointe vers cet appareil ; un clic l'active vers l'adresse IPv4 de l'appareil ou la désactive, après confirmation
- **État** : **Inactive**, ou **Active vers** l'adresse de la DMZ (avec "cet appareil" si c'est l'appareil de la fenêtre)

> La DMZ envoie vers une seule adresse toutes les connexions entrantes qui ne sont pas déjà redirigées : l'appareil est directement exposé à Internet. Une confirmation est demandée avant l'activation et avant la désactivation, avec l'ancienne adresse si la DMZ était déjà active vers un autre appareil.
>
> La DMZ est un réglage de la box (une seule adresse pour tout le réseau) : elle est affichée dans la fenêtre de chaque appareil. La modification est réservée aux administrateurs et demande le droit **"Modification des réglages de la Freebox"**.

## Freebox Delta "Domotique"

La partie domotique de la Freebox Delta (Tiles, alarme, télécommande, caméras, Home Adapters) est décrite dans la page dédiée : [Domotique]({{site.baseurl}}/plugin-freebox_os/fr_FR/domotique).

## Temps de rafraichissement (Cron) des équipements

- Il est possible de modifier le Cron de rafraichissement de chaque équipement, par défaut :

  > Home Adapter, FREEBOX - Télécommande (Alarme), Contrôle parental et Mes équipements sauf Disque Dur = **cron réglé à 5 minutes**
  >
  > Disque Dur = **cron réglé à 1 heure**
  >
  > VPN Serveur et VPN Client = **cron réglé à 1 fois par jour** (3 h 15)

- Ce Cron permet de rafraichir les différentes commandes de type info, l'équipement est actualisé automatiquement en cas d'action d'une commande.
  > Les commandes d'action ne sont pas concernées par ce Cron.
  >
  > Plus le temps est court, plus il y aura de charge sur le processeur de la Freebox.

- Pour la **partie domotique** de la Freebox Delta : voir la page [Domotique]({{site.baseurl}}/plugin-freebox_os/fr_FR/domotique).

## Moteurs de tâches

- **FreeboxPUT** : envoie les actions vers la Freebox. Démarré avec le démon.
- **Freebox_WebSocket** : reçoit en direct les événements de la Freebox (appareils connectés, VM). Démarré avec le démon, seulement si la box est compatible.
- **FreeboxGET** : actualise les commandes info de la partie domotique (Freebox Delta). Démarré avec le démon, seulement si l'option **Actualisation Globale des Tiles** est cochée.
- **FreeboxUpdate** : applique les modifications des équipements 2 minutes après une mise à jour du plugin, puis se supprime.

> La version de l'API de la Freebox est vérifiée chaque jour par la tâche journalière de Jeedom : la version beta n'a plus de moteur de tâches **FreeboxAPI**, ni **RefreshToken**.
