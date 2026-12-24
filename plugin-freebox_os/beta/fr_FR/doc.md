# Plugin Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />


## Description

Ce plugin permet de récupérer les informations de votre FreeboxOS (Serveur Freebox Révolution ou 4K ou DELTA ou POP ou Ultra) et d’interagir avec via des widgets ou des scénarios reprenant les commandes créées.

>
> **Il est nécessaire d'avoir la Freebox Serveur en version {{ site.data.freebox_os.firmware_min }} pour que le plugin fonctionne**

Les informations disponibles de votre Freebox Serveur sur Jeedom sont :

- **Les informations système :**
  - Couper le wifi
  - Redémarrer votre Freebox
  - Les débits internet
  - L'état de votre connexion
  - Gestion du filtrage des appels
- **Téléphone :** sur les dernières 24h
  - Le nombre d'appels en absence
  - Le nombre d'appels passés
  - Le nombre d'appels reçus
  - Le nombre de message vocal
- **Disque Dur :**
  - La place disponible dans vos disques connectés à la Freebox Serveur.
- **Appareils connectés sur le LAN et le Wifi Invité:**
  - L’état de chaque équipement DHCP
  - Possibilité d'utiliser la commande **_Wake on LAN_** uniquement par scénario
- **Domotique (uniquement pour la DELTA) :**
  - Récupère les infos de la maison connectée

## Installation et Configuration

Une fois le plugin installé et actif, aucune configuration n'est nécessaire.

## Appairage (Authentification)

L'appairage relie Jeedom à la Freebox : sur la page principale du plugin, cliquer sur **Appairage** puis suivre l'assistant (réglages, autorisation sur la Freebox, droits d'accès, scan des équipements).

Toutes les étapes, les droits d'accès à donner dans Freebox OS et la résolution des problèmes sont décrits dans la page dédiée : [Appairage]({{site.baseurl}}/plugin-freebox_os/fr_FR/appairage).

# Les équipements standards

Cliquer sur le bouton **_Scan équipements standards_**, le plugin va créer les différents équipements standards de la Freebox.

> Un widget dédié est disponible pour chaque équipement (case **"Template de widget"** de la configuration avancée de l'équipement). Pour changer ses couleurs ou sa présentation : [Documentation CSS]({{site.baseurl}}/plugin-freebox_os/fr_FR/css)

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_systeme.png" alt="Recherche des équipements systèmes" width="60" /></p>

Les équipements suivants vont être créés. Pour chaque équipement, le tableau donne ses commandes :

- **Visible** : affichage de la commande sur le widget à la création (modifiable ensuite dans l'onglet Commandes de l'équipement)
- **Création** : condition de création de la commande. Les commandes qui dépendent de la box ne sont créées que si la box gère la fonction
- les textes en _italique_ sont remplacés par les informations de la Freebox (nom, numéro de série...)

### Afficheur LCD

Toujours créé.

| Commande | Type | Visible | Création |
| --- | --- | --- | --- |
| Etat Luminosité écran LCD | Info (numérique) | Non | Toujours |
| Luminosité écran LCD | Action (curseur) | Oui | Toujours |
| Cacher Clef Wifi | Info (binaire) | Non | Toujours |
| Cacher Clef Wifi On | Action (bouton) | Oui | Toujours |
| Cacher Clef Wifi Off | Action (bouton) | Oui | Toujours |
| Etat Orientation | Info (texte) | Non | Si la box gère l'orientation du texte |
| Orientation | Action (liste) | Oui | Si la box gère l'orientation du texte |
| Forcer Orientation | Info (binaire) | Non | Si la box gère l'orientation du texte |
| Forcer Orientation On | Action (bouton) | Oui | Si la box gère l'orientation du texte |
| Forcer Orientation Off | Action (bouton) | Oui | Si la box gère l'orientation du texte |
| Bandeau LED Eteint | Info (binaire) | Non | Si la box permet d'éteindre la LED |
| Eteindre LED On | Action (bouton) | Oui | Si la box permet d'éteindre la LED |
| Allumer LED Off | Action (bouton) | Oui | Si la box permet d'éteindre la LED |
| Etat Economiseur écran | Info (texte) | Non | Si la box a un économiseur d'écran |
| Economiseur écran | Action (liste) | Oui | Si la box a un économiseur d'écran |
| Animation du bandeau lumineux | Info (texte) | Non | Si la box a un bandeau LED |
| Choix animation du bandeau lumineux | Action (liste) | Oui | Si la box a un bandeau LED |
| Etat Luminosité du bandeau LED | Info (numérique) | Non | Si la box a un bandeau LED |
| Luminosité du bandeau LED | Action (curseur) | Oui | Si la box a un bandeau LED |
| Etat du bandeau de LED | Info (binaire) | Non | Si la box a un bandeau LED |
| Bandeau LED On | Action (bouton) | Oui | Si la box a un bandeau LED |
| Bandeau LED Off | Action (bouton) | Oui | Si la box a un bandeau LED |
| Planning LED activé | Info (binaire) | Non | Si la box a un bandeau LED |
| Planning LED On | Action (bouton) | Oui | Si la box a un bandeau LED |
| Planning LED Off | Action (bouton) | Oui | Si la box a un bandeau LED |
| Prochain changement du planning LED | Info (texte) | Oui | Si la box a un bandeau LED |

### Air Média

Box en mode routeur, et seulement si l'option **Créer l'équipement Air Média** est cochée dans les réglages.

| Commande | Type | Visible | Création |
| --- | --- | --- | --- |
| Choix du Player AirMedia | Action (liste) | Oui | Toujours |
| Choix du Media | Action (liste) | Oui | Toujours |
| Envoyer URL | Action (message) | Oui | Toujours |
| Envoyer Mot de passe | Action (message) | Oui | Toujours |
| Start | Action (bouton) | Oui | Toujours |
| Stop | Action (bouton) | Oui | Toujours |
| Serveur AirMedia | Info (binaire) | Non | Toujours |
| Activer Serveur AirMedia | Action (bouton) | Oui | Toujours |
| Désactiver Serveur AirMedia | Action (bouton) | Oui | Toujours |
| Mot de passe Serveur AirMedia | Action (message) | Oui | Toujours |

### Appareils connectés et Appareils connectés Wifi Invité

Box en mode routeur. Une commande par appareil : voir la partie **Le widget des appareils connectés** plus bas.

| Commande | Type | Visible | Création |
| --- | --- | --- | --- |
| Rechercher les nouveaux appareils | Action (bouton) | Oui | Toujours |
| _Nom de l'appareil_ | Info (binaire) | Selon l'option | Une par appareil (présence sur le réseau) |

### Disque Dur

Seulement si un disque est présent et actif.

| Commande | Type | Visible | Création |
| --- | --- | --- | --- |
| Disque [_n° de série_] Temperature | Info (numérique) | Oui | Si la box donne la température du disque |
| Disque [_n° de série_] Tourne | Info (binaire) | Oui | Si le disque a un numéro de série |
| _Nom de la partition_ - _type_ - _système de fichiers_ | Info (numérique) | Oui | Une par partition (occupation) |
| Raid _nom_ state | Info (texte) | Oui | Un par RAID |
| Raid _nom_ sync_action | Info (texte) | Oui | Un par RAID |
| Raid _nom_ degraded | Info (binaire) | Oui | Un par RAID |
| Etat Role Disque _n° de série_ | Info (texte) | Oui | Un par disque du RAID |

### Freebox débits

Toujours créé.

| Commande | Type | Visible | Création |
| --- | --- | --- | --- |
| Débit descendant | Info (numérique) | Oui | Toujours |
| Débit montant | Info (numérique) | Oui | Toujours |
| Débit descendant (max) | Info (numérique) | Oui | Toujours |
| Débit montant (max) | Info (numérique) | Oui | Toujours |
| Reçu | Info (numérique) | Oui | Toujours |
| Émis | Info (numérique) | Oui | Toujours |
| Type de connexion | Info (texte) | Oui | Toujours |
| Etat de la connexion | Info (texte) | Oui | Toujours |
| IPv4 | Info (texte) | Oui | Toujours |
| IPv6 | Info (texte) | Oui | Toujours |
| Réponse Ping | Info (binaire) | Oui | Toujours |
| Proxy Wake on Lan | Info (binaire) | Oui | Toujours |
| Type de connexion Fibre | Info (texte) | Oui | Connexion fibre, si la box donne le type de lien |
| Module Fibre présent | Info (binaire) | Oui | Connexion fibre |
| Signal Fibre présent | Info (binaire) | Oui | Connexion fibre |
| Etat Alimentation | Info (binaire) | Oui | Connexion fibre |
| Puissance transmise | Info (numérique) | Oui | Connexion fibre |
| Puissance reçue | Info (numérique) | Oui | Connexion fibre |
| Débit xDSL Descendant | Info (numérique) | Oui | Si la box a la 4G |
| Débit xDSL Montant | Info (numérique) | Oui | Si la box a la 4G |
| Débit xDSL Descendant (max) | Info (numérique) | Non | Si la box a la 4G |
| Débit xDSL Montant (max) | Info (numérique) | Non | Si la box a la 4G |
| Etat de la connexion xDSL 4G | Info (texte) | Oui | Si la box a la 4G |

### Freeplug

Un équipement par Freeplug.

| Commande | Type | Visible | Création |
| --- | --- | --- | --- |
| Redémarrer | Action (bouton) | Oui | Toujours |
| Rôle | Info (texte) | Oui | Toujours |
| Modèle | Info (texte) | Oui | Toujours |
| Statut Ethernet | Info (texte) | Oui | Toujours |
| Freeplug connecté | Info (texte) | Oui | Toujours |
| Débit réception | Info (numérique) | Oui | Toujours |
| Débit émission | Info (numérique) | Oui | Toujours |
| Vitesse Ethernet | Info (numérique) | Oui | Toujours |
| Ethernet full duplex | Info (binaire) | Non | Toujours |
| Branché sur la Freebox | Info (binaire) | Oui | Toujours |
| Inactif depuis | Info (numérique) | Oui | Toujours |
| Réseau CPL | Info (texte) | Non | Toujours |

### Gestion réseau

Box en mode routeur. Voir la partie **Gestion réseau** plus bas.

| Commande | Type | Visible | Création |
| --- | --- | --- | --- |
| Sélection Type de périphérique | Action (liste) | Non | Toujours |
| Sélection modification Appareil | Action (liste) | Non | Toujours |
| Choix IP | Action (message) | Non | Toujours |
| Nom Appareil | Action (message) | Non | Toujours |
| Commentaire | Action (message) | Non | Toujours |
| Modifier Appareil | Action (bouton) | Non | Toujours |
| Baux statiques | Info (texte) | Non | Toujours |
| Début plage adresse IP | Info (texte) | Non | Toujours |
| Fin plage adresse IP | Info (texte) | Non | Toujours |
| Gateway IP | Info (texte) | Non | Toujours |
| Sélection du contrôle parental | Action (liste) | Non | Toujours |
| Sélection du filtrage MAC | Action (liste) | Non | Toujours |
| Etat DHCP Assignation IP fixe par machine | Info (binaire) | Non | Toujours |
| DHCP Assignation IP fixe par machine On | Action (bouton) | Oui | Toujours |
| DHCP Assignation IP fixe par machine Off | Action (bouton) | Oui | Toujours |
| Etat Forcer la réponse en broadcast | Info (binaire) | Non | Toujours |
| DHCP Forcer la réponse en broadcast On | Action (bouton) | Oui | Toujours |
| DHCP Forcer la réponse en broadcast Off | Action (bouton) | Oui | Toujours |
| Etat Ignorer les requêtes hors de la plage | Info (binaire) | Non | Toujours |
| DHCP Ignorer les requêtes hors de la plage On | Action (bouton) | Oui | Toujours |
| DHCP Ignorer les requêtes hors de la plage Off | Action (bouton) | Oui | Toujours |
| Sélection appareil connecté | Action (liste) | Non | Toujours |

### Partages réseau

Toujours créé.

| Commande | Type | Visible | Création |
| --- | --- | --- | --- |
| Partage Imprimante | Info (binaire) | Non | Toujours |
| Activer Partage Imprimante | Action (bouton) | Oui | Toujours |
| Désactiver Partage Imprimante | Action (bouton) | Oui | Toujours |
| Partage de fichiers Windows | Info (binaire) | Non | Toujours |
| Activer Partage de fichiers Windows | Action (bouton) | Oui | Toujours |
| Désactiver Partage de fichiers Windows | Action (bouton) | Oui | Toujours |
| Partage de fichiers Mac | Info (binaire) | Non | Toujours |
| Activer Partage de fichiers Mac | Action (bouton) | Oui | Toujours |
| Désactiver Partage de fichiers Mac | Action (bouton) | Oui | Toujours |
| Partage FTP | Info (binaire) | Non | Toujours |
| Activer Partage FTP | Action (bouton) | Oui | Toujours |
| Désactiver Partage FTP | Action (bouton) | Oui | Toujours |
| Activer SMB2 - SMB3 | Info (binaire) | Non | Toujours |
| Activer Activer SMB2 - SMB3 | Action (bouton) | Oui | Toujours |
| Désactiver Activer SMB2 - SMB3 | Action (bouton) | Oui | Toujours |
| Mot de passe | Info (binaire) | Non | Toujours |
| Activer Mot de passe | Action (bouton) | Oui | Toujours |
| Désactiver Mot de passe | Action (bouton) | Oui | Toujours |
| Autoriser les accès invité | Info (binaire) | Non | Toujours |
| Activer Autoriser les accès invité | Action (bouton) | Oui | Toujours |
| Désactiver Autoriser les accès invité | Action (bouton) | Oui | Toujours |
| Serveur TFTP | Info (binaire) | Non | Toujours |
| Activer Serveur TFTP | Action (bouton) | Oui | Toujours |
| Désactiver Serveur TFTP | Action (bouton) | Oui | Toujours |
| Workgroup | Info (texte) | Non | Toujours |
| Nom Utilisateur | Info (texte) | Non | Toujours |
| Icône finder | Info (texte) | Non | Toujours |
| Choix Icône finder | Action (liste) | Oui | Toujours |
| Utilisateur Mac | Info (texte) | Non | Toujours |

### Player

Un équipement par Player.

> **Il faut absolument que le Player soit sous tension et pas en veille prolongée (Révolution) lors de la recherche**, sinon seules les commandes **Toujours** sont créées.
>
> Les Player mini4K/POP sont disponibles mais ils ne remontent pas l'état.

| Commande | Type | Visible | Création |
| --- | --- | --- | --- |
| Mac | Info (texte) | Non | Toujours |
| Type | Info (texte) | Non | Toujours |
| Modèle | Info (texte) | Non | Toujours |
| Version | Info (texte) | Non | Si la version de l'API du Player est connue |
| Etat | Info (texte) | Oui | Si le Player renvoie son état lors de la recherche |
| Nom de la chaîne | Info (texte) | Oui | Si le Player renvoie son état lors de la recherche |
| Numéro de chaîne | Info (numérique) | Non | Si le Player renvoie son état lors de la recherche |
| Choix de la chaîne | Action (curseur) | Oui | Si le Player renvoie son état lors de la recherche |
| Nom Application | Info (texte) | Non | Si le Player renvoie son état lors de la recherche |
| Lancer Application | Action (liste) | Oui | Si le Player renvoie son état lors de la recherche |
| Etat du player | Info (texte) | Oui | Si le Player renvoie son état lors de la recherche |
| Sous-titres | Info (binaire) | Non | Si le Player renvoie son état lors de la recherche |
| Contrôle player | Action (liste) | Oui | Si le Player renvoie son état lors de la recherche |
| Volume | Info (numérique) | Non | Si le Player renvoie son état lors de la recherche |
| Choix du Volume | Action (curseur) | Oui | Si le Player renvoie son état lors de la recherche |
| Mute | Info (binaire) | Non | Si le Player renvoie son état lors de la recherche |
| Mute On | Action (bouton) | Oui | Si le Player renvoie son état lors de la recherche |
| Mute Off | Action (bouton) | Oui | Si le Player renvoie son état lors de la recherche |
| Redémarrage | Action (bouton) | Oui | Si le Player renvoie son état lors de la recherche |
| Touche télécommande | Action (liste) | Oui | Si le Player renvoie son état lors de la recherche |
| Adresse IPV4 du player | Info (texte) | Non | Box en mode routeur seulement |
| Disponible sur le réseau | Info (binaire) | Oui | Toujours |
| Disponible depuis le | Info (texte) | Oui | Toujours |
| API Disponible | Info (binaire) | Oui | Toujours |

### Système

Toujours créé.

| Commande | Type | Visible | Création |
| --- | --- | --- | --- |
| Nom Freebox | Info (texte) | Oui | Toujours |
| Mode Freebox | Info (texte) | Oui | Toujours |
| Ip | Info (texte) | Oui | Toujours |
| Freebox firmware version | Info (texte) | Oui | Toujours |
| Mac | Info (texte) | Non | Toujours |
| Modele de Freebox | Info (texte) | Oui | Toujours |
| Allumée depuis | Info (texte) | Oui | Toujours |
| Board name | Info (texte) | Non | Toujours |
| Numéro de série | Info (texte) | Non | Toujours |
| Status du disque | Info (texte) | Oui | Toujours |
| Info mise à jour Freebox Server | Info (texte) | Non | Toujours |
| Type de Freebox | Info (texte) | Oui | Toujours |
| Type de Wifi | Info (texte) | Non | Toujours |
| langue de la Box | Info (texte) | Oui | Toujours |
| Choix Langue | Action (liste) | Oui | Toujours |
| Mode Standby disponible | Info (binaire) | Non | Si la box gère le mode de veille |
| Etat Mode de veille | Info (binaire) | Non | Si la box gère le mode de veille |
| Mode de veille Planning On | Action (bouton) | Oui | Si la box gère le mode de veille |
| Mode de veille Planning Off | Action (bouton) | Oui | Si la box gère le mode de veille |
| Etat Type de mise en veille | Info (texte) | Oui | Si la box gère le mode de veille |
| Choix Type de mise en veille | Action (liste) | Oui | Si la box gère le mode de veille |
| Mode Veille Wifi | Info (binaire) | Non | Si la box gère l'Éco-WiFi |
| Support USB3 | Info (texte) | Oui | Si la box donne l'état de l'USB3 |
| Redémarrage | Action (bouton) | Oui | Toujours |
| _nom_ | Info (numérique) | Oui | Une par sonde de température |
| _nom_ | Info (numérique) | Oui | Une par ventilateur |
| _nom_ | Info (numérique) | Oui | Une par capteur |
| Slot _n°_ - _type_ | Info (binaire) | Non | Une par emplacement de carte d'extension |
| Etat 4G | Info (binaire) | Non | Si une carte 4G est présente |
| 4G On | Action (bouton) | Oui | Si une carte 4G est présente |
| 4G Off | Action (bouton) | Oui | Si une carte 4G est présente |
| Etat du réseau 4G | Info (texte) | Oui | Si une carte 4G est présente |
| Etat de la radio 4G | Info (binaire) | Oui | Si une carte 4G est présente |

### Téléchargements

Box en mode routeur, et seulement si un disque est présent et actif.

| Commande | Type | Visible | Création |
| --- | --- | --- | --- |
| Nb de tâche(s) | Info (numérique) | Oui | Toujours |
| Nb de tâche(s) active | Info (numérique) | Oui | Toujours |
| Nb de tâche(s) en extraction | Info (numérique) | Oui | Toujours |
| Nb de tâche(s) en réparation | Info (numérique) | Oui | Toujours |
| Nb de tâche(s) en vérification | Info (numérique) | Oui | Toujours |
| Nb de tâche(s) en attente | Info (numérique) | Oui | Toujours |
| Nb de tâche(s) en erreur | Info (numérique) | Oui | Toujours |
| Nb de tâche(s) stoppée(s) | Info (numérique) | Oui | Toujours |
| Nb de tâche(s) terminée(s) | Info (numérique) | Oui | Toujours |
| Nb de flux RSS | Info (numérique) | Oui | Toujours |
| Nb de flux RSS Non Lu | Info (numérique) | Oui | Toujours |
| Etat connexion | Info (binaire) | Oui | Toujours |
| Etat Planning | Info (binaire) | Oui | Toujours |
| Téléchargement en cours | Info (numérique) | Oui | Toujours |
| Vitesse réception | Info (numérique) | Oui | Toujours |
| Vitesse émission | Info (numérique) | Oui | Toujours |
| Mode Téléchargement | Info (texte) | Oui | Toujours |
| Choix Mode Téléchargement | Action (liste) | Oui | Toujours |
| Start Téléchargement | Action (bouton) | Oui | Toujours |
| Stop Téléchargement | Action (bouton) | Oui | Toujours |

### Téléphone

Toujours créé. Les appels sont ceux des dernières 24h.

| Commande | Type | Visible | Création |
| --- | --- | --- | --- |
| Nb Manqués | Info (numérique) | Oui | Toujours |
| Liste Manqués | Info (texte) | Oui | Toujours |
| Nb Reçus | Info (numérique) | Oui | Toujours |
| Liste Reçus | Info (texte) | Oui | Toujours |
| Nb Manqués (nouveau) | Info (numérique) | Non | Toujours |
| Liste Manqués (nouveau) | Info (texte) | Non | Toujours |
| Nb Reçus (nouveau) | Info (numérique) | Non | Toujours |
| Liste Reçus (nouveau) | Info (texte) | Non | Toujours |
| Nb Emis | Info (numérique) | Oui | Toujours |
| Liste Emis | Info (texte) | Oui | Toujours |
| Vider le journal d appels | Action (bouton) | Oui | Toujours |
| Tout marquer comme lu | Action (bouton) | Oui | Toujours |
| Nb de message vocal | Info (numérique) | Oui | Toujours |
| Liste des messages vocaux | Info (texte) | Non | Toujours |
| Liste des messages vocaux (nouveau) | Info (texte) | Non | Toujours |
| Effacer tous les messages vocaux | Action (bouton) | Oui | Toujours |
| Marquer tous les messages vocaux comme lu | Action (bouton) | Oui | Toujours |

### VM

Un équipement par VM, seulement si la box est compatible.

| Commande | Type | Visible | Création |
| --- | --- | --- | --- |
| Status | Info (texte) | Oui | Toujours |
| Start | Action (bouton) | Oui | Toujours |
| Arrêt propre (ACPI) | Action (bouton) | Oui | Toujours |
| Arrêt forcé | Action (bouton) | Oui | Toujours |
| Redémarrer | Action (bouton) | Oui | Toujours |
| CPU(s) | Info (numérique) | Oui | Toujours |
| Mac | Info (texte) | Non | Toujours |
| Mémoire | Info (numérique) | Oui | Toujours |
| USB | Info (texte) | Oui | Toujours |
| Ecran virtuel | Info (binaire) | Oui | Toujours |
| Nom | Info (texte) | Non | Toujours |
| Type de disque | Info (texte) | Non | Toujours |
| OS | Info (texte) | Non | Toujours |
| cloudinit_hostname | Info (texte) | Non | Toujours |
| cloud-init_user-data | Info (texte) | Non | Toujours |
| Adresse IP | Info (texte) | Oui | Toujours |
| cloud-init | Info (binaire) | Non | Toujours |
| Chemin du disque | Info (texte) | Non | Toujours |
| Chemin du CD-ROM | Info (texte) | Non | Toujours |
| Mémoire utilisée (VM) | Info (numérique) | Oui | Toujours |
| Mémoire totale (VM) | Info (numérique) | Oui | Toujours |
| vCPU utilisés (VM) | Info (numérique) | Oui | Toujours |
| vCPU au total (VM) | Info (numérique) | Oui | Toujours |
| USB utilisé par une VM | Info (binaire) | Non | Toujours |

### Wifi

Box en mode routeur.

| Commande | Type | Visible | Création |
| --- | --- | --- | --- |
| Etat Wifi | Info (binaire) | Non | Toujours |
| Wifi On | Action (bouton) | Oui | Toujours |
| Wifi Off | Action (bouton) | Oui | Toujours |
| Redémarrer le Wifi | Action (bouton) | Oui | Toujours |
| Etat Planning | Info (binaire) | Non | Si la box ne gère pas le mode de veille (ancien planning Wifi) |
| Wifi Planning On | Action (bouton) | Oui | Si la box ne gère pas le mode de veille (ancien planning Wifi) |
| Wifi Planning Off | Action (bouton) | Oui | Si la box ne gère pas le mode de veille (ancien planning Wifi) |
| Etat WPS | Info (binaire) | Non | Toujours |
| Wifi Session WPS (toutes les sessions) Off | Action (bouton) | Oui | Toujours |
| Liste Mac Blanche | Info (texte) | Oui | Toujours |
| Liste MAC Noire | Info (texte) | Oui | Toujours |
| Etat Mode filtrage MAC | Info (texte) | Oui | Toujours |
| Choix Mode filtrage MAC | Action (liste) | Oui | Toujours |
| Support Mode Éco-WiFi | Info (binaire) | Non | Si la box gère l'Éco-WiFi |
| Etat Mode Éco-WiFi | Info (binaire) | Non | Si la box gère l'Éco-WiFi |
| Mode Éco-WiFi On | Action (bouton) | Oui | Si la box gère l'Éco-WiFi |
| Mode Éco-WiFi Off | Action (bouton) | Oui | Si la box gère l'Éco-WiFi |
| Etat Mode Steering Wifi | Info (numérique) | Non | API Freebox v16 et plus |
| Choix Mode Steering Wifi | Action (liste) | Oui | API Freebox v16 et plus |
| Etat Wifi _nom_ | Info (texte) | Non | Une par carte Wifi |
| Liste appareils connectés sur le Wifi _nom_ | Info (texte) | Non | Une par carte Wifi |
| Wifi Session WPS (_nom du réseau_) On | Action (bouton) | Oui | Une par réseau Wifi |

## Le contrôle parental

Cliquer sur le bouton **_Scan Contrôle parental_**, le plugin va créer les différents équipements système de la Freebox.

> Ces contrôles ont été implantés avec la version 4.2 de la Freebox.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_parental.png" alt="Recherche des contrôles parentaux" width="60" /></p>

Un équipement est créé par profil, avec les commandes suivantes :

| Commande | Type | Visible | Création |
| --- | --- | --- | --- |
| Etat | Info (texte) | Oui | Toujours |
| Autoriser | Action (bouton) | Oui | Toujours |
| Bloquer | Action (bouton) | Oui | Toujours |
| Autoriser-Bloquer Temporairement | Action (liste) | Oui | Toujours |
| Vacances associées au profil | Info (texte) | Oui | Toujours |
| Appareils associées au profil | Info (texte) | Oui | Toujours |
| Pauses planifiées | Info (texte) | Oui | Toujours |
| Fin du mode temporaire | Info (numérique) | Oui | Toujours |
| Icône du profil | Action (liste) | Oui | Toujours |

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_commandes.png" alt="Recherche des équipements spécifiques" width="800" /></p>

> Un Cron Journalier permet automatiquement de chercher les nouveaux équipements

### Le widget des appareils connectés

Les équipements "Appareils connectés" et "Appareils connectés Wifi Invité" ont un widget dédié sur le Dashboard et sur le mobile. Il est activé par défaut et peut être désactivé avec la case **"Template de widget"** de la configuration avancée de l'équipement.

> - Les appareils sont regroupés par catégorie (Ordinateurs et appareils mobiles, Réseau, Multimédia, Maison, Autres), avec le nombre d'appareils connectés
> - Seuls les appareils dont la commande est affichée apparaissent. Avec l'option **"Afficher uniquement les connectés"**, les appareils déconnectés sont masqués mais restent comptés dans le total de leur catégorie
> - Sur le Dashboard, un clic sur un appareil ouvre la fenêtre "Outils réseau"

> Pour changer les couleurs ou la présentation du widget : [Documentation CSS]({{site.baseurl}}/plugin-freebox_os/fr_FR/css)

## Gestion réseau

Cet équipement permet, pour chaque appareil du réseau, de :

> - Attribuer, modifier ou supprimer une adresse IP fixe
> - Ajouter, retirer ou changer de liste du filtrage MAC (Wifi)
> - Ajouter, retirer ou changer de profil du contrôle parental
> - Modifier le nom et le type de périphérique
> - Réveiller l'appareil (Wake on LAN)
> - Activer ou désactiver les options DHCP

### Le widget

Un widget dédié est disponible sur le Dashboard et sur le mobile. Il est activé par défaut et peut être désactivé avec la case **"Template de widget"** de la configuration avancée de l'équipement.

> Pour changer les couleurs ou la présentation du widget, des tuiles des appareils et des fenêtres : [Documentation CSS]({{site.baseurl}}/plugin-freebox_os/fr_FR/css)

- **Appareil** : rechercher l'appareil par son nom, son adresse MAC ou son adresse IP, puis le choisir dans la liste
  > Les informations de l'appareil sont lues en direct : connexion, adresse MAC, IP, IP fixe, profil du contrôle parental et liste du filtrage MAC
- **Action** : choisir l'action, les champs utiles s'affichent, préremplis avec les valeurs actuelles de l'appareil
- **Appliquer** : envoie la modification à la Freebox
  > Une confirmation est demandée avant de changer de profil parental, de liste du filtrage MAC ou de remplacer une IP fixe
- **Options DHCP** : un interrupteur par option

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

Chaque option DHCP a une commande info (**Etat …**) et deux commandes action **… On** et **… Off**, pour l'activer ou la désactiver :

> - DHCP Assignation IP fixe par machine
> - DHCP Forcer la réponse en broadcast
> - DHCP Ignorer les requêtes hors de la plage

L'équipement affiche aussi la plage d'adresses du DHCP (**Début plage adresse IP**, **Fin plage adresse IP**), la passerelle (**Gateway IP**) et le nombre d'IP fixes (**Baux statiques**).

La commande **Rafraîchir** met à jour l'équipement : listes, IP fixes, profils et options DHCP.

### La fenêtre "Outils réseau"

Depuis le widget d'un appareil connecté, la fenêtre "Outils réseau" permet aussi de modifier le type, l'IP fixe, les listes blanche et noire, le profil du contrôle parental et de réveiller l'appareil. Ces modifications passent par l'équipement "Gestion réseau" : mêmes règles et mêmes confirmations que le widget.

## Freebox Delta "Domotique"

La partie domotique de la Freebox Delta (Tiles, alarme, télécommande, caméras, Home Adapters) est décrite dans la page dédiée : [Domotique]({{site.baseurl}}/plugin-freebox_os/fr_FR/domotique).

## Temps de rafraichissement (Cron) des équipements

- Il est possible de modifier le Cron de rafraichissement de chaque équipement, par défaut :

  > Home Adapter, FREEBOX - Télécommande (Alarme), Contrôle parental et Mes équipements sauf disque Dur = **Cron sera réglé à 5 minutes**
  >
  > Disque Dur = **Cron sera réglé à 1 heure**

- Ce Cron permet de rafraichir les différentes commandes de type infos, l'équipement est actualisé automatiquement en cas d'action d'une commande.
  > Les commandes d'action ne sont pas concernées par ce Cron.
  >
  > Plus le temps est court, plus il y aura de la charge sur la CPU de la Freebox.

- Pour la **partie domotique** de la Freebox Delta : voir la page [Domotique]({{site.baseurl}}/plugin-freebox_os/fr_FR/domotique).
