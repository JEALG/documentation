# Plugin Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />


## Description

Ce plugin permet de récupérer les informations de votre FreeboxOS (Serveur Freebox Révolution ou 4K ou DELTA ou POP ou Ultra) et d’interagir avec via des widgets ou des scénarios reprenant les commandes créées.

>
> **Il est nécessaire d'avoir la Freebox Serveur en version 4.12.1 pour que le plugin fonctionne**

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

Les équipements et les commandes suivants vont être créés :

- **Afficheur LCD**
  - Réglage de la luminosité
  - Réglage de l'orientation du texte
  - Cacher la clef Wifi
  - Gestion des bandeaux luminieux (si la box est compatible)
  - Eteindre la LED (si la box est compatible)
- **Air Média** (seulement si l'option **Créer l'équipement Air Média** est cochée dans les réglages)
  - Choix du player et du type de média (photo, vidéo) pris en charge par ce player
  - URL de la vidéo ou chemin de la photo sur la Freebox, mot de passe du player s'il est protégé
  - AirMedia Start / Stop
  - Serveur AirMedia de la Freebox : état, activation / désactivation, mot de passe
- **Appareils connectés** et **Appareils connectés Wifi Invité**
  - Ensemble des appareils connectés à la Freebox
  - Possibilité d'utiliser la commande **_Wake on LAN_** (uniquement par scénario)
- **Disque Dur**
  - Occupation du disque
  - Température
  - Type de raid (uniquement pour les Freebox compatible)
- **Freebox Débits**
  - Freebox rate down, rate up, bandwidth up, bandwidth down
  - Freebox media
  - Freebox state
  - Type de connexion
  - État de la connexion
  - IP
  - Réponse au ping
- **Player**
  - Mac
  - Type
  - Modèle
  - Version
  - API disponible
  - Disponible sur le réseau
  - État (allumé ou éteint)
    > La commande est créée uniquement si le Player renvoie son état et possède un ID.
    > **Il faut absolument que le Player soit sous tension et pas en veille prolongée (Révolution) lors de la recherche**
    > Les Player mini4K/POP sont disponibles mais ils ne remontent pas l'état
- **Partage Windows - Mac**
  - Activer / Désactiver le Partage de fichiers Mac, Windows, FTP
  - Activer / Désactiver le Partage Imprimante (disponible uniquement si SMBv2 n'est pas actif)
- **Système**
  - Update
  - Reboot
  - Freebox firmware version
  - Mac
  - IP v4/v6
  - Vitesse ventilateur
  - Températures _(temp sw, temp cpub, temp cpum)_
  - Allumée depuis
  - board name
  - serial
  - 4G si la carte est présente dans la Freebox
- **Téléphone** sur les dernières 24h
  - Nombre Appels Manqués / Reçus / Passés
  - Liste Appels Manqués / Reçus / Passés
  - Le nombre de message vocal
  - Liste des messages vocaux Lu et nouveau
- **Téléchargements**
  - Nombre de tâches
  - Nombre de tâches actives, en extraction, en réparation, en vérification, en attente, en erreur, stoppées, terminées, de flux RSS, de flux RSS non lus
  - Téléchargement en cours
  - Vitesse réception, émission
  - Start, Stop
  - Mode de téléchargement
  - État du planning
  - État connexion
- **VM** (uniquement pour les Freebox compatible)
  - Statut
  - Action possible : Stop, Redémarrer, Start
  - info : Nb de CPU, Adresse Mac, Mémoire, Port USB, Écran Virtuel, Type de Disque
- **Wifi**
  - Statut du wifi
  - Wifi On Off
  - Gestion du filtrage des appels
  - État du planning
  - Session WPS ON/OFF
  - Liste mac noire
  - Liste mac blanche
  - État carte wifi

## Le contrôle parental

Cliquer sur le bouton **_Scan Contrôle parental_**, le plugin va créer les différents équipements système de la Freebox.

> Ces contrôles ont été implantés avec la version 4.2 de la Freebox.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_parental.png" alt="Recherche des contrôles parentaux" width="60" /></p>

- Les équipements et les commandes suivants vont être créés :
  
  > - État
  > - Bloquer
  > - Autoriser
  > - Bloquer 30min/1h/2h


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

> La Freebox Delta permet d'avoir un pack de sécurité ainsi que la connexion avec certains équipements.

Cliquer sur le bouton **_Scan Tiles_**,les équipements et les commandes des différents équipements connectés vont être créés

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_tiles.png" alt="Recherche des équipements spécifiques Freebox delta" width="60" /></p>

### Spécificité de Home Adapters (Uniquement Freebox Delta), Appareils connectés, Disque Dur et système

Ces quatre équipements sont vides par défaut lors de leur création sauf pour le système qui intègre les infos communes à toutes les Freebox.

Ouvrir chaque équipement et cliquer sur le bouton "Rechercher"

> Le plugin recherchera et créera les différentes commandes associées


### Statut Alarme

> Le plugin remonte l'état de l'alarme par la commande "État de l’alarme"

![État de l'alarme]({{site.baseurl}}/plugin-freebox_os/{{site.img}}/alarme_statut.png)
Les valeurs possibles sont :

> **idle** = Alarme désactivée
> **alarm_1_arming** = L'alarme principale est activée, c'est un compte à rebours lorsque seuls les capteurs ne se trouvant pas dans la zone peuvent déclencher l'alerte
> **alarm_2_arming** = L'alarme partielle est activée, c'est un compte à rebours lorsque seuls les capteurs ne se trouvant pas dans la zone peuvent déclencher l'alerte
> **alarm_1_armed** = Alarme totale activée
> **alarm_2_armed** = Alarme partielle activée
> **alarm1_alert_timer** = L'alarme principale a été déclenchée par un capteur dans le fuseau horaire et la sirène sonnera après un compte à rebours
> **alarm2_alert_timer** = L'alarme de nuit a été déclenchée par un capteur dans le fuseau horaire et la sirène sonnera après un compte à rebours
> **alert** = La sirène sonne

> le système d'alarme est compatible avec Homebridge et l'application mobile : aucune configuration n'est à faire.
> Pour permettre l'intégration, des commandes d'infos ont été ajoutées pour permettre d'interagir avec le plugin Alarme.
>
> - **Actif** = Info Binaire (1 = Alarme Activée)
> - **Statut** = Info Binaire (1 = Sirène active)

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/alarme_dashboard.png" alt="Statut de l'alarme" width="250" /></p>

### Statut de la télécommande

> Le plugin remonte l'historique de la télécommande, il affichera la dernière action faite par la télécommande.

- Les valeurs possibles sont :
  > **null** ou **0** = Aucun état
  > **1** = Alarme principale
  > **2** = Désactivation
  > **3** = Alarme secondaire

### Les caméras

> les caméras sont créées automatiquement si le plugin caméra est installé

## Temps de rafraichissement (Cron) des équipements

- Il est possible de modifier le Cron de rafraichissement de chaque équipement, par défaut :

  > Home Adapter, FREEBOX - Télécommande (Alarme), Contrôle parental et Mes équipements sauf disque Dur = **Cron sera réglé à 5 minutes**
  >
  > Disque Dur = **Cron sera réglé à 1 heure**

- Ce Cron permet de rafraichir les différentes commandes de type infos, l'équipement est actualisé automatiquement en cas d'action d'une commande.
  > Les commandes d'action ne sont pas concernées par ce Cron.
  >
  > Plus le temps est court, plus il y aura de la charge sur la CPU de la Freebox.

- Depuis la version du plugin 20210507, pour la **partie domotique**
  > Un Cron d'actualisation global est activé par défaut
  >
  > <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/cron_tiles.png" alt="Temps de rafraichissement" width="800" /></p>
  >
  > si cette option est désactivé, le **Cron sera réglé à 1 minute**

## Les tiles

*Chaque équipement n'est pas forcément intégré dans le système vue l'évolution de la Freebox*S

- Afin de pouvoir intégrer les nouveaux systèmes, il faut :

  > Mettre le plugin en mode débug
  > Redémarrer le Démon
  > Faire **_Debug Tiles_**

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/debug.png" alt="Debug Tiles" width="60" /></p>

Ouvrir un sujet (si aucun sujet ne traite pas déjà cette demande) sur le community et fournir les infos suivantes

- Faire une copie d'écran de l'équipement

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/tiles1.png" alt="Équipement tiles 1" width="800" /></p>

- Faire une copie d'écran des commandes de l'équipement

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/tiles2.png" alt="Équipement tiles 2" width="800" /></p>

- Fournir les logs sous forme de texte et non une copie d'écran
  > [Voir le paragraphe **11** Formatez correctement](https://community.jeedom.com/t/comment-nous-aider-a-vous-aider-ou-comment-poser-une-bonne-question/34932)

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