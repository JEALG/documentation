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

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_systeme.png" alt="Recherche des équipements systèmes" width="60" /></p>

Les équipements et les commandes suivants vont être créés :

- **Afficheur LCD**
  - Réglage de la luminosité
  - Réglage de l'orientation du texte
  - Cacher la clef Wifi
  - Gestion des bandeaux luminieux (si la box est compatible)
  - Eteindre la LED (si la box est compatible)
- **Air Média**
  - Choix du Player actuel 
  - AirMedia Start / Stop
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

## Spécificité de Home Adapters (Uniquement Freebox Delta), Appareils connectés, Disque Dur et système

Ces quatre équipements sont vides par défaut lors de leur création sauf pour le système qui intègre les infos communes à toutes les Freebox.

Ouvrir chaque équipement et cliquer sur le bouton "Rechercher"

> Le plugin recherchera et créera les différentes commandes associées

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_commandes.png" alt="Recherche des équipements spécifiques" width="800" /></p>

> Un Cron Journalier permet automatiquement de chercher les nouveaux équipements

## Gestion réseau

Cet équipement permet de :

> - Attribuer une adresse IP fixe
> - Gérer le filtrage des adresses MAC
> - Fonction Wake on LAN
> - Modifier le type de périphérique

### Attribuer une adresse IP

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_ip_fixe.png" alt="Modification IP" width="800" /></p>

Il faut avoir les valeurs les champs suivants renseignés

- Sélectionner l'appareil connecté
- Sélection modification Appareil avec une valeur suivante

  > - **Ajouter IP fixe**
  > - **Supprimer IP fixe**
  > - **Modifier IP l'équipement**

  il est possible aussi de le faire avec la commmande 
   > - **Modifier le type de périphérique / IP**

- Choix IP : Indiquer l'adresse IP de l'appareil
- Sélection Nom Appareil : Indiquer le nom de l'appareil

  > Si le nom est vide, le plugin récupérera le nom de l'appareil renseigné dans la Freebox

- Commentaires : permet de saisir un commentaire (Option)

### Changer le type de périphérique

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_type.png" alt="Modification des équipements" width="800" /></p>

Il faut avoir les valeurs les champs suivants renseignés

- Sélectionner l'appareil connecté
- Sélection modification Appareil avec une valeur suivante

  > - **Modifier le type de périphérique / IP**

- Sélection Type de périphérique : Sélectionner le type de périphérique

  > Si le nom est vide, le plugin récupérera le nom de l'appareil renseigné dans la Freebox
  
- Commentaires : permet de saisir un commentaire
- Modifier l'appareil : Permet d'envoyer la modification sur la Freebox

### Gérer le filtrage des adresses MAC (WIFI)

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_filtrage.png" alt="Modification des équipements" width="800" /></p>

Il est possible de faire cela avec les commandes depuis les équipements appareils connectés ou wifi
Il faut avoir les valeurs les champs suivants renseignés

- Sélectionner l'appareil connecté
- Sélection modification Appareil avec une valeur suivante

  > - **Ajouter/Modifier Liste noire**
  > - **Ajouter/Modifier Liste blanche**
  > - **Supprimer Liste noire/Blanche** 

- Commentaires : permet de saisir un commentaire ou un mot de passe
- Modifier l'appareil : Permet d'envoyer la modification sur la Freebox

### Fonction Wake on LAN

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_wol.png" alt="Modification des équipements" width="800" /></p>

- Sélectionner l'appareil connecté
- Sélection modification Appareil avec une valeur suivante

  > - **Wake on LAN**

- Commentaires : permet de saisir un mot de passe
- Modifier l'appareil : Permet d'envoyer la modification sur la Freebox

Cette gestion se fait par la modale depuis le widget des appareils connectés ou depuis un scénario.

## Freebox Delta

> La Freebox Delta permet d'avoir un pack de sécurité ainsi que la connexion avec certains équipements.

Cliquer sur le bouton **_Scan Tiles_**,les équipements et les commandes des différents équipements connectés vont être créés

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_tiles.png" alt="Recherche des équipements spécifiques Freebox delta" width="60" /></p>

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