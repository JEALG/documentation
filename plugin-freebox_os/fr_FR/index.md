# Plugin Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Important

> **_Pour rappel_**, s'il n'y a pas d'information sur la mise à jour, c'est que celle-ci concerne uniquement de la mise à jour de documentation, de traduction ou de corrections de bugs mineurs.
> La version minimale du core Jeedom requise passe à la 4.5.
> La version minimale de Debian requise passe à la 12.
> La version minimale du Freebox Server requise passe à la {{ site.data.freebox_os.firmware_min }}.

> **_Autres info_**, Ce changelog est hébergé provisoirement en attendant la remise en service du site officiel

## Documentation

## Description

Ce plugin permet de récupérer les informations de votre FreeboxOS (Serveur Freebox Révolution ou 4K ou DELTA ou POP ou Ultra) et d’interagir avec via des widgets ou des scénarios reprenant les commandes créées.

>
> **Il est nécessaire d'avoir la Freebox Serveur en version {{ site.data.freebox_os.firmware_min }} pour que le plugin fonctionne**

Les informations et les commandes disponibles de votre Freebox Server dans Jeedom sont (le détail des commandes de chaque équipement est dans la partie **Les équipements standards**) :

- **Système** : informations de la box (modèle, firmware, IP, allumée depuis...), températures et ventilateurs, langue, redémarrage et 4G _(si la box la gère)_
- **Freebox débits** : débits montant et descendant, données reçues et émises, état et type de connexion, IPv4 / IPv6, informations fibre et xDSL 4G
- **Wifi** : activer ou couper le Wifi, planning, filtrage MAC (listes blanche et noire), sessions WPS, Éco-WiFi et steering _(si la box les gère)_
- **Afficheur LCD** : luminosité, orientation, masquage de la clé Wifi, LED et bandeau lumineux _(si la box les gère)_
- **Téléphone** (dernières 24h) : appels manqués, reçus et passés (nombre et liste), messages vocaux, vider le journal ou tout marquer comme lu
- **Disque Dur** : occupation des partitions, température, état des RAID
- **Téléchargements** : nombre de tâches par état, vitesses, mode de téléchargement, démarrer / arrêter
- **Partages réseau** : partages de fichiers Windows et Mac, FTP, imprimante
- **Appareils connectés** et **Appareils connectés Wifi Invité** : présence de chaque appareil, Wake on LAN
- **Gestion réseau** : IP fixe, filtrage MAC, type des appareils, Wake on LAN, options DHCP
- **Player** : état, chaîne, volume, applications, contrôle de la lecture
- **Freeplug**, **VM** et **Air Média** : état et commandes de chaque équipement
- **Contrôle parental** : état de chaque profil, autoriser, bloquer ou bloquer temporairement
- **Domotique** _(uniquement Freebox Delta)_ : alarme, détecteurs, caméras, volets, prises... voir la partie **Freebox Delta "Domotique"**

## Installation et Appairage

Une fois le plugin installé et actif, il faut faire l'appairage, qui relie Jeedom à la Freebox : sur la page principale du plugin, cliquer sur **Appairage** puis suivre l'assistant décrit ci-dessous.

<span style="color:red"><b>Le démon ne pourra démarrer (statut OK) qu'une fois l'appairage fait.</b></span>

## Appairage (Authentification) {#appairage-authentification}

L'appairage est à faire une seule fois, après l'installation du plugin (ou après un changement de Freebox).

> **Prérequis**
>
> - Le Freebox Server doit être en version **{{ site.data.freebox_os.firmware_min }}** minimum.
> - Jeedom doit avoir un nom (**Réglages → Système → Configuration**, onglet **Général**) : sans nom, l'appairage ne peut pas continuer.
> - Il faut pouvoir accéder à la Freebox pendant l'appairage : la demande d'autorisation est à valider sur l'écran de la Freebox, dans un délai court.

Sur la page principale du plugin, cliquer sur **Appairage**.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-rss" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(115, 115, 115) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(115, 115, 115)">Appairage</span></span></p>

L'assistant comporte les étapes suivantes : **Accueil**, **Réglages**, **Authentification**, **Droits**, **Freebox Delta**, **Scan des équipements** et **Fin**. Les boutons **Précédent** et **Suivant** permettent de passer d'une étape à l'autre, le bouton **Documentation** ouvre cette page.

### Réglages

- **IP Freebox** : adresse de connexion de la Freebox _(par défaut : mafreebox.freebox.fr)_.
- **Nom de l'équipement connecté** : le nom de Jeedom, non modifiable ici.
- **Version API de la Freebox** : version de l'API utilisée, non modifiable.
- **Ajouter automatiquement les équipements détectés dans** : objet (pièce) par défaut des équipements créés.

Quand le log du plugin est en mode **Debug**, deux champs supplémentaires s'affichent (non modifiables) :

- **Nom de l'application Freebox serveur** _(par défaut : Plugin Freebox OS)_.
- **Id de l'application Freebox serveur** _(par défaut : plugin.freebox.jeedom)_.

Boutons :

- **Sauvegarder** : enregistre les réglages. À faire après chaque modification.
- **Reset de la configuration** : remet les réglages par défaut :
  - **IP Freebox** : mafreebox.freebox.fr ;
  - **Nom de l'équipement connecté** : nom actuel de Jeedom (utile si Jeedom a été renommé depuis le dernier appairage) ;
  - **Version API de la Freebox** : version par défaut du plugin ;
  - **Nom de l'application Freebox serveur** : Plugin Freebox OS ;
  - **Id de l'application Freebox serveur** : plugin.freebox.jeedom ;
  - le type de box détecté est effacé, il sera relu lors de la recherche des équipements.

  L'appairage est conservé : il n'est pas nécessaire de refaire l'authentification. L'objet par défaut, les réglages de la Freebox Delta et les équipements ne sont pas modifiés.

### Authentification

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_04_authentification.png" alt="Authentification" width="600" /></p>

Si la Freebox n'est pas encore reliée à Jeedom :

1. Se placer devant la Freebox (ou demander à une personne de s'y placer) : le délai de validation est de quelques secondes.
2. Cliquer sur **Lancement de l'authentification**.
3. Valider la demande d'autorisation sur l'écran de la Freebox.

L'assistant suit la demande et affiche son état :

| Message | Signification | Que faire |
|---|---|---|
| Vous n'avez pas encore validé l'application sur la Freebox | Demande en attente | Valider sur l'écran de la Freebox |
| Félicitation votre Freebox est maintenant reliée à Jeedom | Autorisation accordée | Cliquer sur **Suivant** |
| Vous n'avez pas validé à temps | Délai dépassé | Relancer l'authentification |
| Vous avez refusé | Demande refusée sur la Freebox | Relancer l'authentification |
| L'application a un token invalide ou a été révoqué | Autorisation supprimée dans Freebox OS | Relancer l'authentification |

Si la Freebox est déjà reliée, cliquer directement sur **Suivant**.

### Droits

L'application du plugin doit avoir des droits d'accès, à régler directement dans Freebox OS :

1. Cliquer sur **Ouvrir Interface Freebox**, se connecter puis ouvrir les **Paramètres de la Freebox**.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_para.png" alt="Paramètres de la Freebox" width="100" /></p>

{:start="2"}
2. Ouvrir la **Gestion des accès** _(ce réglage se trouve dans le mode avancé)_.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_gestion_acces_1.png" alt="Gestion des accès de la Freebox" width="600" /></p>

{:start="3"}
3. Cliquer sur l'onglet **Applications** et choisir l'application déclarée lors de l'installation du plugin _(par défaut : Plugin Freebox OS)_.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_gestion_acces_2.png" alt="Applications de la Freebox" width="500" /></p>

{:start="4"}
4. Cocher les cases des droits et cliquer sur les boutons **OK**.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modification_droit.png" alt="Modification des droits d'accès" width="500" /></p>

{:start="5"}
5. Revenir dans l'assistant et cliquer sur **Vérification des droits** : le tableau indique l'état de chaque droit. Quand tous les droits obligatoires sont accordés, le bouton **Suivant** devient visible.

> **Ignorer Vérification des droits** passe à l'étape suivante sans vérification (déconseillé : les fonctions sans droit ne marcheront pas).

| Droit | Obligatoire | Utilisé pour |
|---|---|---|
| Accès au contrôle parental (Parental) | Oui | Contrôle parental, gestion réseau |
| Gestion des profils utilisateur (Profile) | Oui | Profils du contrôle parental |
| Modification des réglages de la Freebox (Settings) | Oui | Wifi, système, réseau, afficheur... |
| Gestion de l'alarme et maison connectée (Home) | Oui | Domotique (Freebox Delta) |
| Contrôle de la VM (VM) | Oui | Machines virtuelles |
| Accès aux caméras (Camera) | Oui | Caméras |
| Contrôle du Freebox Player (Player) | Oui | Players |
| Accès au journal d'appels (Calls) | Oui | Téléphone |
| Accès au gestionnaire de téléchargements (Download) | Oui | Téléchargements |
| Accès aux fichiers de la Freebox (Explorer) | Non | |
| Accès au guide TV (TV) | Non | |
| Programmation des enregistrements (PVR) | Non | |
| Accès à la base de contacts de la Freebox (Contacts) | Non | |
| Provisionnement des équipements (WDO) | Non | |

### Freebox Delta

> Cette étape n'apparaît qu'avec une Freebox Delta : pour les autres box, l'assistant passe directement à l'étape suivante.

- **Actualisation Globale des Tiles** : si la case est cochée, l'actualisation des équipements domotiques (tiles) est faite de façon globale.
  > Il est conseillé de désactiver cette option si vous avez des volets sous protocole IO.
- **Recherche des Pièces** : affiche les pièces déclarées dans la Freebox. Pour chacune, choisir l'objet Jeedom où ranger ses équipements domotiques.
- Cliquer sur **Sauvegarder** pour prendre en compte les changements.

### Scan des équipements

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_07_scan.png" alt="Scan des équipements" width="600" /></p>

- **Scan des équipements standards** : équipements système de la Freebox (système, Wifi, réseau, disques, téléphone, players...).
- **Scan des Contrôles parentaux** : un équipement par profil du contrôle parental.
- **Scan des Tiles** : équipements domotiques _(uniquement sur la Freebox Delta)_.

Une fois les scans effectués, cliquer sur **Suivant**.

> Les scans peuvent aussi être relancés plus tard depuis la page principale du plugin.

### Fin

L'appairage est terminé : fermer la fenêtre. Le démon du plugin démarre automatiquement si sa gestion automatique est activée.

### Problème d'appairage

En cas de problème, passer le log du plugin en mode **Debug** et fournir le log **Freebox_OS** sur le forum. Chaque étape de l'assistant y est indiquée :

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

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/debug_log.png" alt="Activation du log en debug" width="600" /></p>

## Les équipements standards

Cliquer sur le bouton **Scan - équipements standards**, le plugin va créer les différents équipements standards de la Freebox.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-bullseye" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan - équipements standards</span></span></p>

Les équipements suivants vont être créés. Pour chaque équipement, le tableau donne ses commandes :

- **Visible** : affichage de la commande sur le widget à la création (modifiable ensuite dans l'onglet Commandes de l'équipement)
- **Création** : condition de création de la commande. Les commandes qui dépendent de la box ne sont créées que si la box gère la fonction
- les textes en _italique_ sont remplacés par les informations de la Freebox (nom, numéro de série...)

### Afficheur LCD

Toujours créé.

| Commande | Type | Visible | Création |
| --- | --- | --- | --- |
| Etat Lumininosité écran LCD<br>Lumininosité écran LCD | Info (numérique)<br>Action (curseur) | Non<br>Oui | Toujours |
| Cacher Clef Wifi<br>Cacher Clef Wifi On / Off | Info (binaire)<br>Action (bouton) | Non<br>Oui | Toujours |
| Etat Orientation<br>Orientation | Info (texte)<br>Action (liste) | Non<br>Oui | Si la box gère l'orientation du texte |
| Forcer Orientation<br>Forcer Orientation On / Off | Info (binaire)<br>Action (bouton) | Non<br>Oui | Si la box gère l'orientation du texte |
| Bandeau LED Eteint<br>Eteindre LED On / Allumer LED Off | Info (binaire)<br>Action (bouton) | Non<br>Oui | Si la box permet d'éteindre la LED |
| Animation du bandeau lumineux<br>Choix animation du bandeau lumineux | Info (texte)<br>Action (liste) | Non<br>Oui | Si la box a un bandeau LED |
| Etat Luninosité du bandeau LED<br>Luninosité du bandeau LED | Info (numérique)<br>Action (curseur) | Non<br>Oui | Si la box a un bandeau LED |
| Etat du bandeau de LED<br>Bandeau LED On / Off | Info (binaire)<br>Action (bouton) | Non<br>Oui | Si la box a un bandeau LED |

### Air Média

Box en mode routeur.

| Commande | Type | Visible | Création |
| --- | --- | --- | --- |
| Player AirMedia choisi<br>Choix du Player AirMedia | Info (texte)<br>Action (liste) | Non<br>Oui | Toujours |
| Media choisi<br>Choix du Media | Info (texte)<br>Action (liste) | Non<br>Oui | Toujours |
| URL choisi<br>Envoyer URL | Info (texte)<br>Action (message) | Oui<br>Oui | Toujours |
| Mot de Passe actuel<br>Envoyer Mot de passe | Info (texte)<br>Action (message) | Non<br>Oui | Toujours |
| Start | Action (bouton) | Oui | Toujours |
| Stop | Action (bouton) | Oui | Toujours |

### Appareils connectés et Appareils connectés Wifi Invité

Box en mode routeur. Une commande est créée par appareil, avec un widget qui affiche sa présence sur le réseau. Depuis le Dashboard, un clic sur un appareil ouvre la fenêtre "Outils réseau".

| Commande | Type | Visible | Création |
| --- | --- | --- | --- |
| Rechercher les nouveaux appareils | Action (bouton) | Oui | Toujours |
| _Nom de l'appareil_ | Info (binaire) | Oui (Non pour les appareils ajoutés par la recherche automatique de la nuit) | Une par appareil (présence sur le réseau) |

### Disque Dur

Seulement si un disque est présent et actif.

| Commande | Type | Visible | Création |
| --- | --- | --- | --- |
| Disque [_n° de série_] Temperature | Info (numérique) | Oui | Si la box donne la température du disque |
| Disque [_n° de série_] Tourne | Info (binaire) | Oui | Si le disque a un numéro de série |
| _Nom de la partition_ - _type_ - _système de fichiers_ | Info (numérique) | Oui | Une par partition (occupation) |
| Raid _nom_ state | Info (texte) | Oui | Un par RAID (sauf Freebox Révolution et Mini 4K) |
| Raid _nom_ sync_action | Info (texte) | Oui | Un par RAID (sauf Freebox Révolution et Mini 4K) |
| Raid _nom_ degraded | Info (binaire) | Oui | Un par RAID (sauf Freebox Révolution et Mini 4K) |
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
| Rôle | Info (texte) | Non | Toujours |
| Modèle | Info (texte) | Non | Toujours |
| Statut Ethernet | Info (texte) | Non | Toujours |
| Freeplug connecté | Info (texte) | Non | Toujours |

### Gestion réseau

Box en mode routeur. Voir la partie **Gestion réseau** plus bas.

| Commande | Type | Visible | Création |
| --- | --- | --- | --- |
| Appareil connecté choisi<br>Sélection appareil connecté | Info (texte)<br>Action (liste) | Non<br>Non | Toujours |
| Type de périphérique choisi<br>Sélection Type de périphérique | Info (texte)<br>Action (liste) | Non<br>Non | Toujours |
| Choix modification Appareil<br>Sélection modification Appareil | Info (texte)<br>Action (liste) | Non<br>Non | Toujours |
| IP choisi<br>Choix IP | Info (texte)<br>Action (message) | Non<br>Non | Toujours |
| Nom choisi<br>Nom Appareil | Info (texte)<br>Action (message) | Non<br>Non | Toujours |
| Commentaire choisi<br>Commentaire | Info (texte)<br>Action (message) | Non<br>Non | Toujours |
| Modifier Appareil | Action (bouton) | Non | Toujours |
| Baux statiques | Info (texte) | Non | Toujours |
| Début plage adresse IP | Info (texte) | Non | Toujours |
| Fin plage adresse IP | Info (texte) | Non | Toujours |
| Gateway IP | Info (texte) | Non | Toujours |
| Etat DHCP Assignation IP fixe par machine<br>DHCP Assignation IP fixe par machine On / Off | Info (binaire)<br>Action (bouton) | Non<br>Oui | Toujours |
| Etat Forcer la réponse en brodcast<br>DHCP Forcer la réponse en brodcast On / Off | Info (binaire)<br>Action (bouton) | Non<br>Oui | Toujours |
| Etat Ignorer les requêtes hors de la plage<br>DHCP Ignorer les requêtes hors de la plage On / Off | Info (binaire)<br>Action (bouton) | Non<br>Oui | Toujours |

### Partages réseau

Toujours créé.

| Commande | Type | Visible | Création |
| --- | --- | --- | --- |
| Partage Imprimante<br>Activer / Désactiver Partage Imprimante | Info (binaire)<br>Action (bouton) | Non<br>Oui | Toujours |
| Partage de fichiers Windows<br>Activer / Désactiver Partage de fichiers Windows | Info (binaire)<br>Action (bouton) | Non<br>Oui | Toujours |
| Partage de fichiers Mac<br>Activer / Désactiver Partage de fichiers Mac | Info (binaire)<br>Action (bouton) | Non<br>Oui | Toujours |
| Partage FTP<br>Activer / Désactiver Partage FTP | Info (binaire)<br>Action (bouton) | Non<br>Oui | Toujours |
| Activer SMB2 - SMB3<br>Activer / Désactiver Activer SMB2 - SMB3 | Info (binaire)<br>Action (bouton) | Non<br>Oui | Toujours |
| Mot de passe<br>Activer / Désactiver Mot de passe | Info (binaire)<br>Action (bouton) | Non<br>Oui | Toujours |
| Autoriser les accès invité<br>Activer / Désactiver Autoriser les accès invité | Info (binaire)<br>Action (bouton) | Non<br>Oui | Toujours |
| Workgroup | Info (texte) | Non | Toujours |
| Nom Utilisateur | Info (texte) | Non | Toujours |
| Icône finder | Info (texte) | Non | Toujours |

> Le partage imprimante n'est disponible que si SMBv2 n'est pas actif.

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
| Numéro de chaîne<br>Choix de la chaîne | Info (numérique)<br>Action (curseur) | Non<br>Oui | Si le Player renvoie son état lors de la recherche |
| Nom Application<br>Lancer Application | Info (texte)<br>Action (liste) | Non<br>Oui | Si le Player renvoie son état lors de la recherche |
| Etat du player<br>Contrôle player | Info (texte)<br>Action (liste) | Oui<br>Oui | Si le Player renvoie son état lors de la recherche |
| Volume<br>Choix du Volume | Info (numérique)<br>Action (curseur) | Non<br>Oui | Si le Player renvoie son état lors de la recherche |
| Mute<br>Mute On / Off | Info (binaire)<br>Action (bouton) | Non<br>Oui | Si le Player renvoie son état lors de la recherche |
| Redémarrage | Action (bouton) | Oui | Si le Player renvoie son état lors de la recherche |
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
| Modele de Freebox | Info (texte) | Oui | Toujours |
| Freebox firmware version | Info (texte) | Oui | Toujours |
| Mac | Info (texte) | Non | Toujours |
| Allumée depuis | Info (texte) | Oui | Toujours |
| Board name | Info (texte) | Non | Toujours |
| Numéro de série | Info (texte) | Non | Toujours |
| Status du disque | Info (texte) | Oui | Toujours |
| Info mise à jour Freebox Server | Info (texte) | Non | Toujours |
| Type de Freebox | Info (texte) | Oui | Toujours |
| Type de Wifi | Info (texte) | Non | Toujours |
| Redémarrage | Action (bouton) | Oui | Toujours |
| langue de la Box | Info (texte) | Oui | Toujours |
| Mode Standby disponible | Info (binaire) | Non | Si la box gère le mode de veille |
| Mode Veille Wifi | Info (binaire) | Non | Si la box gère l'Éco-WiFi |
| Support USB3 | Info (texte) | Oui | Si la box donne l'état de l'USB3 |
| _nom_ | Info (numérique) | Oui | Une par sonde de température |
| _nom_ | Info (numérique) | Oui | Une par ventilateur |
| Slot _n°_ - _type_ | Info (binaire) | Non | Une par emplacement de carte d'extension |
| Etat 4G<br>4G On / Off | Info (binaire)<br>Action (bouton) | Non<br>Oui | Si une carte 4G est présente |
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
| Mode Téléchargement<br>Choix Mode Téléchargement | Info (texte)<br>Action (liste) | Oui<br>Oui | Toujours |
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
| Stop | Action (bouton) | Oui | Toujours |
| Redémarrer | Action (bouton) | Oui | Toujours |
| CPU(s) | Info (numérique) | Non | Toujours |
| Mac | Info (texte) | Non | Toujours |
| Mémoire | Info (numérique) | Non | Toujours |
| USB | Info (texte) | Oui | Toujours |
| Ecran virtuel | Info (binaire) | Non | Toujours |
| Nom | Info (texte) | Non | Toujours |
| Type de disque | Info (texte) | Non | Toujours |
| OS | Info (texte) | Non | Toujours |
| cloudinit_hostname | Info (texte) | Non | Toujours |
| cloud-init_user-data | Info (texte) | Non | Toujours |

### Wifi

Box en mode routeur.

| Commande | Type | Visible | Création |
| --- | --- | --- | --- |
| Etat Wifi<br>Wifi On / Off | Info (binaire)<br>Action (bouton) | Non<br>Oui | Toujours |
| Etat Planning<br>Wifi Planning On / Off | Info (binaire)<br>Action (bouton) | Non<br>Oui | Toujours |
| Etat Mode de veille planning<br>Choix Mode de veille planning | Info (texte)<br>Action (liste) | Oui<br>Oui | Toujours |
| Etat WPS<br>Wifi Session WPS (toutes les sessions) Off | Info (binaire)<br>Action (bouton) | Non<br>Oui | Toujours |
| Wifi Session WPS (_nom du réseau_) On | Action (bouton) | Oui | Une par réseau Wifi avec le WPS activé |
| Liste Mac Blanche | Info (texte) | Oui | Toujours |
| Liste MAC Noire | Info (texte) | Oui | Toujours |
| Support Mode Éco-WiFi | Info (binaire) | Non | Si la box gère l'Éco-WiFi |
| Etat Mode Éco-WiFi<br>Mode Éco-WiFi On / Off | Info (binaire)<br>Action (bouton) | Non<br>Oui | Si la box gère l'Éco-WiFi |
| Etat Mode Steering Wifi<br>Choix Mode Steering Wifi | Info (numérique)<br>Action (liste) | Non<br>Oui | API Freebox v16 et plus |
| Etat Wifi _nom_ | Info (texte) | Non | Une par carte Wifi |
| Liste appareils connectés sur le Wifi _nom_ | Info (texte) | Non | Une par carte Wifi |

### Recherche des nouvelles commandes

Pour ajouter les nouvelles commandes d'un équipement (nouvel appareil connecté, nouveau disque...), ouvrir l'équipement et cliquer sur le bouton **Recherche des commandes**.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_commandes.png" alt="Recherche des commandes" width="800" /></p>

> Pour les équipements **Appareils connectés**, **Appareils connectés Wifi Invité**, **Disque Dur** et **Home Adapters**, cette recherche est aussi faite automatiquement chaque nuit (1h02).

## Le contrôle parental

Cliquer sur le bouton **Scan - Contrôle parental**, le plugin va créer les différents équipements du contrôle parental de la Freebox.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-user-shield" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan - Contrôle parental</span></span></p>

Un équipement est créé par profil, avec les commandes suivantes :

| Commande | Type | Visible | Création |
| --- | --- | --- | --- |
| Etat<br>Autoriser / Bloquer<br>Autoriser-Bloquer Temporairement | Info (texte)<br>Action (bouton)<br>Action (liste) | Oui<br>Oui<br>Oui | Toujours |
| Vacances associées au profil | Info (texte) | Oui | Toujours |
| Appareils associées au profil | Info (texte) | Oui | Toujours |

## Gestion réseau

Cet équipement permet, pour chaque appareil du réseau, de :

> - Attribuer, modifier ou supprimer une adresse IP fixe
> - Gérer le filtrage des adresses MAC (Wifi)
> - Modifier le type de périphérique
> - Réveiller l'appareil (Wake on LAN)
> - Activer ou désactiver les options DHCP

Cette gestion se fait depuis un scénario ou par la fenêtre "Outils réseau", ouverte depuis le widget des appareils connectés.

### Les actions

Toutes les actions se font de la même façon :

1. **Sélection appareil connecté** : choisir l'appareil
2. **Sélection modification Appareil** : choisir l'action
3. Renseigner les commandes utiles à l'action (voir ci-dessous)
4. **Modifier Appareil** : envoie la modification à la Freebox

| Action | Commandes à renseigner |
| --- | --- |
| **Ajouter IP fixe** | **Choix IP** : adresse IP de l'appareil<br>**Nom Appareil** et **Sélection Type de périphérique** (facultatifs) : s'ils sont vides, le plugin reprend ceux renseignés dans la Freebox<br>**Commentaire** (facultatif) |
| **Supprimer IP Fixe** / **Modifier IP Equipement** | **Choix IP** : adresse IP de l'appareil<br>**Commentaire** (facultatif) |
| **Modifier le type de Périphérique** | **Sélection Type de périphérique**<br>**Nom Appareil** (facultatif : s'il est vide, le plugin reprend le nom renseigné dans la Freebox) |
| **Modifier le type de Périphérique / IP** | **Sélection Type de périphérique**<br>**Choix IP**<br>**Nom Appareil** (facultatif) |
| **Ajouter / Modifier Liste Noire** / **Ajouter / Modifier Liste Blanche** / **Supprimer Liste Noire / Blanche** | **Commentaire** : commentaire (facultatif) |
| **Wake on LAN** | **Commentaire** : mot de passe (facultatif) |

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_ip_fixe.png" alt="Modification IP" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_type.png" alt="Modification des équipements" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_filtrage.png" alt="Modification des équipements" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_wol.png" alt="Modification des équipements" width="800" /></p>

### Les options DHCP

Chaque option DHCP a une commande info (**Etat …**) et deux commandes action **… On** et **… Off**, pour l'activer ou la désactiver :

> - DHCP Assignation IP fixe par machine
> - DHCP Forcer la réponse en brodcast
> - DHCP Ignorer les requêtes hors de la plage

L'équipement affiche aussi la plage d'adresses du DHCP (**Début plage adresse IP**, **Fin plage adresse IP**), la passerelle (**Gateway IP**) et les IP fixes (**Baux statiques**).

## Freebox Delta "Domotique"

La Freebox Delta permet d'avoir un pack de sécurité (alarme, détecteurs, télécommande, caméras) et de piloter certains équipements domotiques connectés à la box (prises, volets, éclairages...). Ces équipements sont appelés **Tiles** par la Freebox.

> Cette partie est **uniquement disponible sur la Freebox Delta**.

### Création des équipements

Cliquer sur le bouton **Scan - Tiles** de la page du plugin : les équipements et les commandes des différents équipements connectés vont être créés.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-home" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan - Tiles</span></span></p>

Les équipements créés apparaissent dans la partie **Mes Equipements Home - Tiles** de la page du plugin. Leurs commandes dépendent de ce que la Freebox renvoie pour chaque équipement.

| Équipement Freebox | Catégorie Jeedom | Rafraîchissement par défaut |
| --- | --- | --- |
| Centrale d'alarme, détecteurs de mouvement, détecteurs d'ouverture, clavier | Sécurité | Toutes les minutes |
| Télécommande de l'alarme | Sécurité | Toutes les 5 minutes |
| Caméra | Sécurité | Toutes les 15 minutes |
| Éclairage | Lumière | Toutes les 5 minutes |
| Autres équipements (prises, volets, portails...) | Défaut | Toutes les 5 minutes |

> Le rafraîchissement par défaut s'applique seulement si l'option **Actualisation Globale des Tiles** est décochée. Il peut être modifié dans chaque équipement.

L'équipement **Home Adapters** (adaptateurs domotiques de la Freebox) est créé vide : ouvrir l'équipement et cliquer sur le bouton **Recherche des commandes**, le plugin crée une commande par adaptateur.

### Statut de l'alarme

Le plugin remonte l'état de l'alarme par la commande **État de l'alarme**.

![État de l'alarme]({{site.baseurl}}/plugin-freebox_os/{{site.img}}/alarme_statut.png)

| Valeur | Description |
| --- | --- |
| idle | Alarme désactivée |
| alarm_1_arming | L'alarme principale est en cours d'activation : compte à rebours pendant lequel seuls les capteurs ne se trouvant pas dans la zone peuvent déclencher l'alerte |
| alarm_2_arming | L'alarme partielle est en cours d'activation : compte à rebours pendant lequel seuls les capteurs ne se trouvant pas dans la zone peuvent déclencher l'alerte |
| alarm_1_armed | Alarme totale activée |
| alarm_2_armed | Alarme partielle activée |
| alarm1_alert_timer | L'alarme principale a été déclenchée par un capteur et la sirène sonnera après un compte à rebours |
| alarm2_alert_timer | L'alarme de nuit a été déclenchée par un capteur et la sirène sonnera après un compte à rebours |
| alert | La sirène sonne |

Le système d'alarme est compatible avec Homebridge et l'application mobile : aucune configuration n'est à faire.

Pour permettre l'intégration avec le plugin Alarme, deux commandes info sont ajoutées :

| Commande | Type | Valeur |
| --- | --- | --- |
| Actif | Info (binaire) | 1 = alarme activée |
| Statut | Info (binaire) | 1 = sirène active |

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/alarme_dashboard.png" alt="Statut de l'alarme" width="250" /></p>

### Statut de la télécommande

Le plugin remonte l'historique de la télécommande : il affiche la dernière action faite avec la télécommande.

| Valeur | Description |
| --- | --- |
| null ou 0 | Aucun état |
| 1 | Alarme principale |
| 2 | Désactivation |
| 3 | Alarme secondaire |

### Les caméras

Les caméras de la Freebox sont créées automatiquement dans le **plugin Caméra**, s'il est installé.

### Équipement non reconnu (Debug Tiles)

Chaque équipement n'est pas forcément intégré dans le plugin, vu l'évolution de la Freebox.

Afin de pouvoir intégrer les nouveaux équipements, il faut :

1. Mettre le plugin en mode debug (le bouton **Debug Tiles** n'est visible qu'en mode debug)
2. Redémarrer le démon
3. Cliquer sur le bouton **Debug Tiles** de la page du plugin

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-question-circle" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(115, 115, 115) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(115, 115, 115)">Debug Tiles</span></span></p>

Ouvrir un sujet sur le community (si aucun sujet ne traite déjà cette demande) et fournir les infos suivantes :

- une copie d'écran de l'équipement

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/tiles1.png" alt="Équipement tiles 1" width="800" /></p>

- une copie d'écran des commandes de l'équipement

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/tiles2.png" alt="Équipement tiles 2" width="800" /></p>

- les logs sous forme de texte et non une copie d'écran ([voir le paragraphe **11** Formatez correctement](https://community.jeedom.com/t/comment-nous-aider-a-vous-aider-ou-comment-poser-une-bonne-question/34932))

## Temps de rafraichissement (Cron) des équipements

- Il est possible de modifier le Cron de rafraichissement de chaque équipement, par défaut :

  > Home Adapter, FREEBOX - Télécommande (Alarme), Contrôle parental et Mes équipements sauf disque Dur = **Cron sera réglé à 5 minutes**
  >
  > Disque Dur = **Cron sera réglé à 1 heure**

- Ce Cron permet de rafraichir les différentes commandes de type infos, l'équipement est actualisé automatiquement en cas d'action d'une commande.
  > Les commandes d'action ne sont pas concernées par ce Cron.
  >
  > Plus le temps est court, plus il y aura de la charge sur la CPU de la Freebox.

- Pour la **partie domotique** de la Freebox Delta, un cron d'actualisation global est activé par défaut (option **Actualisation Globale des Tiles** de l'étape **Freebox Delta** de l'assistant d'appairage). Si cette option est désactivée, chaque équipement est actualisé par son propre cron (voir le tableau de la partie **Création des équipements**).

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/cron_tiles.png" alt="Temps de rafraichissement" width="800" /></p>
