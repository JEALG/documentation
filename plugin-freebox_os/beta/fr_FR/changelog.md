# Plugin Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Info Changelog BETA

### Important

> **_Pour rappel_**, s'il n'y a pas d'information sur la mise à jour, c'est que celle-ci concerne uniquement de la mise à jour de documentation, de traduction ou de corrections de bugs mineurs.
>
> **Attention : Il est nécessaire d'avoir la Freebox serveur en version 4.8.18 pour que le plugin fonctionne.**

### Fil d'actualité

> [Voir le fil d'actualité du plugin sur Community](https://community.jeedom.com/t/info-plugin-freebox-mise-a-jour-des-composants-de-la-delta-tiles-systeme/30673)

## 2026

### xx/12/2026

EN COURS
> **ATTENTION : IL FAUT RELANCER UNE RECHERCHE DES EQUIPEMENTS STANDARDS ET DU CONTRÔLE PARENTAL**

- **Info importante**
  - Core mini : 4.6
  - Debian Mini : 12

- **Nouveautés**
  - **Mise à jour du plugin :** plus rapide. Les modifications des équipements sont faites environ 2 min après la fin de la mise à jour, par le cron FreeboxUpdate qui est supprimé une fois terminé
  - **Widgets dédiés (Dashboard et mobile) :**
    - Nouveau widget pour les équipements Gestion réseau, Partages réseau, Système, Freebox débits, Wifi, Téléphone, Téléchargements, Afficheur LCD, Disques, Contrôle parental, VM et Air Média
    - Widget dédié activé par défaut. Pour revenir au widget standard de Jeedom : décocher "Template de widget" dans la configuration avancée de l'équipement
    - Actions réservées aux administrateurs, widget en lecture seule pour les autres
    - Une commande masquée n'est pas affichée dans le widget
    - Dashboard : un clic sur la valeur d'une commande historisée ouvre la fenêtre Historique de Jeedom
  - **Gestion réseau :**
    - <span style="color:red"><b>Commandes info supprimées</b> : les choix (appareil, type, méthode, IP, nom, commentaire, profil) ne sont plus enregistrés dans des commandes info. Les scénarios qui lisaient ces commandes sont à adapter.</span>
    - <span style="color:red"><b>Actions regroupées</b> : "Ajouter / Modifier Liste Blanche", "Ajouter / Modifier Liste Noire" et "Supprimer Liste Noire / Blanche" sont remplacées par "Filtrage MAC : Ajouter / Supprimer / Changer de liste", avec la nouvelle commande "Sélection du filtrage MAC". Les scénarios qui les utilisaient sont à adapter.</span>
    - <span style="color:red"><b>IP fixe</b> : "Ajouter IP fixe", "Modifier IP Equipement" et "Supprimer IP Fixe" sont remplacées par "IP fixe : Ajouter / Supprimer / Modifier". Les anciennes valeurs restent acceptées dans les scénarios. Pour supprimer l'IP fixe, envoyer "none" dans "Choix IP".</span>
    - <span style="color:red"><b>Type de périphérique</b> : "Modifier le type de Périphérique" devient "Modifier le nom / type de l'appareil" et "Modifier le type de Périphérique / IP" est supprimée : le type se choisit avec chaque action. Les anciennes valeurs restent acceptées dans les scénarios.</span>
    - <span style="color:red"><b>Contrôle parental</b> : un appareil n'appartient qu'à un seul profil. L'ajouter à un profil le retire automatiquement de son profil actuel (sans confirmation depuis un scénario).</span>
    - <span style="color:red"><b>Scénarios</b> : les choix sont effacés après "Modifier Appareil". Chaque exécution doit renvoyer tous les choix utiles avant "Modifier Appareil".</span>
    - Actions regroupées "Profil Parental", "Filtrage MAC" et "IP fixe" : ajouter / supprimer / changer
    - Le type de périphérique peut être modifié en même temps qu'une autre action
    - Listes triées par ordre alphabétique et mises à jour à chaque actualisation
    - Fenêtre "Outils réseau" : modifications faites par Gestion réseau (mêmes règles et confirmations que le widget), et choix du profil du contrôle parental
  - **Partages réseau :**
    - Nouvelles commandes : serveur TFTP, icône finder, utilisateur Mac
  - **Gestion des ports (fenêtre "Outils réseau" d'un appareil) :**
    - Nouvelle présentation
    - Ajout d'une redirection de port directement depuis Jeedom : IP source, ports de début et de fin, protocole TCP/UDP, IP de destination, port de destination et commentaire. Si un champ est laissé vide, une valeur par défaut est utilisée : toutes les IP sources, le port de début, ou l'IP de l'appareil.
    - Modification de tous les champs d'une redirection existante, l'ID excepté.
    - Le message "Aucune redirection de port configurée" s'affiche quand l'appareil n'en a aucune.
    - Les redirections d'un appareil sont retrouvées par son adresse MAC (sans tenir compte des majuscules et minuscules) ou par son adresse IP.
    - IP fixe (bail statique) : ajout, modification de l'IP et du commentaire, suppression
    - Commentaire sur les listes blanche et noire, enregistré dans la commande
    - Lecture seule grisée pour les non-administrateurs
  - **Types de périphériques :**
    - La liste des types de l'équipement "Gestion réseau" est maintenant récupérée directement depuis la Freebox, la traduction est gérée par la Freebox
    - Mise à jour du widget des appareils connectés
  - **Appareils du réseau :**
    - La catégorie de chaque appareil, fournie par la Freebox, est enregistrée dans sa commande
    - Commandes triées dès la recherche des appareils (catégorie, connectés d'abord, puis nom)
  - Passage à l'API Freebox v16.
  - **Ajout WebSocket :**
    - Une nouvelle tâche planifiée Freebox_WebSocket, lancée avec le démon pour la partie réseau et VM
    - Appareils du réseau (mode routeur) : connecté / déconnecté, IPv4 et type mis à jour immédiatement
    - **VM :** état mis à jour immédiatement, et fin des tâches disque indiquée dans les logs
    - Un message dans les logs si un nouvel appareil ou une nouvelle VM doit être ajouté par une recherche
    - Le WebSocket n'est activé que sur une box compatible, vérifiée à la mise à jour et lors du Scan des équipements standards
    - Si le WebSocket est disponible, l'actualisation périodique des équipements "Appareils connectés" et "Wifi Invité" passe à 2 fois par heure (les changements d'état arrivent déjà en temps réel). Un rafraîchissement complet est fait à chaque connexion du WebSocket.
    - État du WebSocket affiché dans les équipements Appareils connectés, Wifi Invité et VM
    - Mise à jour de l'IPv6, de la MAC, de la bande Wifi, de la catégorie et du nom, puis nouveau tri des commandes
  - **Authentification :**
    - Ouverture de l'assistant beaucoup plus rapide.
    - Le passage à l'étape "Droits" ne redémarre plus le démon inutilement.
    - Logo Jeedom lisible en thème sombre, et la barre de progression n'est plus animée en continu.
    - Fenêtres Authentification et Santé migrées vers la nouvelle fenêtre du core (jeeDialog).
  - **Contrôle parental :**
    - L'image du profil récupérée depuis la Freebox, à la création et à chaque actualisation
    - Nouveau fond de l'image du profil
    - Le profil de chaque appareil est enregistré dans sa commande réseau et affiché dans la fenêtre "Outils réseau"

  - **VM :**
    - Nouvelle commande "Arrêt propre (ACPI)" : envoie un appui sur le bouton d'alimentation, le système de la VM s'arrête lui-même (services, bases de données et disques fermés correctement). À utiliser par exemple dans un scénario qui arrête les VM avant de redémarrer la Freebox
    - La commande "Stop" devient "Arrêt forcé" : coupure immédiate, à garder pour une VM bloquée
    - Widget : boutons "Démarrer" et "Arrêter" (arrêt propre) sur la première ligne, "Redémarrer" et "Forcer l'arrêt" sur la seconde. Ces deux actions sont immédiates, sans arrêt propre du système de la VM : une confirmation le rappelle. "Forcer l'arrêt" reste disponible quand la VM est bloquée pendant l'arrêt
    - Nouvelle commande "Adresse IP" : retrouvée grâce à l'adresse MAC de la VM parmi les appareils des équipements Réseau et Réseau invité, et affichée dans le widget
    - Nouvelles commandes des ressources de la box pour les VM : mémoire utilisée / totale, vCPU utilisés / au total, USB utilisé par une VM. Le widget les affiche avec une barre de remplissage, dans la section "Ressources de la box (toutes les VM)"
    - Nouvelles commandes masquées par défaut : "cloud-init" (activé ou non), "Chemin du disque" et "Chemin du CD-ROM"
    - Les boutons du widget dédié sont réservés aux administrateurs. Nouvelle option de l'équipement "Contrôle de la VM" : "Autoriser les non-administrateurs"
    - Correction : la commande "OS" n'était jamais mise à jour
  - **Afficheur LCD :**
    - Planning du bandeau LED (boxes avec bandeau LED) : activation, prochain changement et bouton "Planning LED" dans le widget pour modifier la grille de la semaine
    - Économiseur d'écran (toujours allumé, activé, activé la nuit) sur les boxes qui le proposent
  - **Air Média :**
    - Nouvelle option **Créer l'équipement Air Média** dans les réglages de l'assistant (fonctionnement d'AirMedia aléatoire selon les players) : non cochée pour une nouvelle installation, cochée lors de la mise à jour si l'équipement Air Média existe déjà. Non cochée, la recherche des équipements ne crée plus l'équipement Air Média
    - <span style="color:red"><b>Commandes info supprimées</b> : les choix (player, média, URL, mot de passe) ne sont plus enregistrés dans des commandes info. Les scénarios qui lisaient ces commandes sont à adapter.</span>
    - Widget : choix du player et du média (types pris en charge par le player choisi), URL de la vidéo ou chemin de la photo, mot de passe (players protégés seulement), boutons Lecture et Arrêt. Les choix sont envoyés à la box au clic sur Lecture ou Arrêt
    - "Choix du Media" ne propose que les types acceptés par la Freebox pour un envoi (photo, vidéo) et pris en charge par le player choisi
    - Player qui ne lit ni photo ni vidéo (enceintes : audio refusé par la Freebox) : "Aucun média pris en charge" dans le widget
    - Widget (Dashboard) : bouton "Choisir un fichier" à côté de l'URL, pour choisir une photo ou une vidéo sur le disque de la Freebox, ou envoyer un fichier depuis l'ordinateur ou le téléphone. Une vidéo du disque est relayée au player par Jeedom
    - Fichier envoyé : rangé dans le dossier "Jeedom AirMedia" du disque de la Freebox, puis supprimé au clic sur Arrêt, à l'envoi d'un autre fichier ou après 3 heures. Nouvelle option de l'équipement "Taille maximale d'un fichier envoyé" (200 Mo par défaut)
    - Photo : le chemin du fichier sur la Freebox (ex. /Disque dur/Photos/photo.jpg) peut être saisi en clair
    - Serveur AirMedia de la Freebox : nouvelles commandes pour l'activer, le désactiver et changer son mot de passe (vide = aucun mot de passe), aussi dans le widget

- **Corrections**
  - **Sécurité :**
    - Recherches d'équipements et modifications réservées aux administrateurs
  - **Système :**
    - La langue de la Freebox s'affichait en code ("ita") au lieu de son nom
    - Les cartes d'extension (dont la carte 4G) n'étaient pas créées : la recherche recréait à leur place le dernier ventilateur
    - Une box sans capteur de température ne créait ni ventilateurs ni cartes d'extension
  - **Air Média :**
    - Envoi impossible vers un player dont le nom contient un espace (ex. "Freebox Player")
    - Le mot de passe saisi était enregistré en clair dans une commande info
  - **Wifi :**
    - L'arrêt du WPS ne fermait que la première session : toutes les sessions WPS ouvertes sont maintenant fermées
  - **Afficheur LCD :**
    - L'orientation 180 degrés s'affichait "280 degrés"
  - **Contrôle parental :**
    - Avec plusieurs zones de vacances, seule la dernière s'affichait, avec un libellé erroné
    - L'enregistrement de l'équipement d'un profil lançait plusieurs actualisations à la suite
  - **Gestion réseau :**
    - Le premier choix d'une liste ne pouvait pas être sélectionné : une autre méthode était envoyée (par exemple "Liste blanche" au lieu du profil parental)
    - La recherche du Wifi Invité remplaçait la liste des appareils par ses seuls appareils
    - Les valeurs "faux" des options DHCP s'affichaient vides au lieu de 0
  - **Téléchargements :**
    - Les statistiques ne se mettaient plus à jour
    - Mode de téléchargement : seul le mode choisi est envoyé à la box (normal, lent, stop ou planning)
  - **VM :**
    - La commande Rafraîchir ne mettait pas à jour l'équipement
  - **Gestion des ports :**
    - Le protocole (TCP/UDP) de chaque redirection ne s'affichait pas correctement
    - Les redirections pouvaient apparaître en double quand on rechargeait le tableau
    - Un message d'erreur s'affiche maintenant si la Freebox refuse une modification ou une suppression. Avant, le plugin affichait toujours "succès".
    - Contrôles renforcés sur les actions de l'interface : vérification des commandes, des ports, des adresses IP, du protocole et de l'adresse de la Freebox (qui ne peut plus être vide).
  - **Wake on LAN :**
    - Le message de retour affichait "undefined" au lieu de la réponse de la Freebox.
  - **Authentification :**
    - La vérification des droits pouvait échouer
    - Plusieurs messages d'erreur ou de réussite ne s'affichaient pas, ou s'affichaient de façon incorrecte.
    - L'ancienne tâche planifiée RefreshToken, qui ne sert plus, est supprimée. Elle n'est plus créée à l'installation et est retirée à la mise à jour.
  - **Santé :**
    - Une batterie "N/A" s'affichait en vert
    - La page était lente avec beaucoup d'équipements
    - Les commandes Démarrer / Arrêter les téléchargements et Mode de téléchargement ne fonctionnaient pas.
  - **Démon :**
    - Les erreurs "kill: No such process" n'apparaissent plus à l'arrêt des tâches planifiées.
  - **Appareils du réseau :**
    - La case "Conserver les noms Jeedom" (anciennement "Mise à jour des noms : Désactiver") est maintenant respectée par le rafraîchissement et le WebSocket. Si elle n'est pas cochée, les noms des commandes suivent ceux de la Freebox. Cochez-la pour garder vos noms personnalisés.
  - **Nettoyage :**
    - Nettoyage du code de l'interface pour Jeedom 4.6 et plus.
    - Nettoyage du code des requêtes vers la Freebox.

### 01/11/2026

- Amélioration log et Démon

### 19/10/2026

- Correction variable "Mode réseau" : Router ou bridge

### 29/08/2026

- Déplacement documentation beta
- Correction erreur php 8.4
