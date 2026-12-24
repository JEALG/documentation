# Plugin Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Info Changelog BETA

### Important

> **_Pour rappel_**, s'il n'y a pas d'information sur la mise à jour, c'est que celle-ci concerne uniquement de la mise à jour de documentation, de traduction ou de corrections de bugs mineurs.
>
> **Attention : Il est nécessaire d'avoir la Freebox serveur en version {{ site.data.freebox_os.firmware_min }} pour que le plugin fonctionne.**

### Fil d'actualité

> [Voir le fil d'actualité du plugin sur Community](https://community.jeedom.com/t/info-plugin-freebox-mise-a-jour-des-composants-de-la-delta-tiles-systeme/30673)

## 2026

### xx/12/2026

EN COURS
> **ATTENTION : IL FAUT RELANCER UNE RECHERCHE DES EQUIPEMENTS STANDARDS ET DU CONTRÔLE PARENTAL**

- **Info importante**
  - Core mini : 4.6
  - Debian mini : 12 (PHP 8.2)
  - Passage à l'API Freebox v16

- **Général**
  - Mise à jour du plugin plus rapide : les équipements sont mis à jour 2 minutes après, pour ne pas bloquer la mise à jour de Jeedom
  - Nouveaux logs séparés pour les recherches des équipements et pour le WebSocket
  - Erreur lors d'une requête : adresse de la requête et nom de l'équipement ajoutés au message
  - Nouveau widget dédié (Dashboard et mobile) pour tous les équipements standards et le contrôle parental, activé par défaut lors de cette mise à jour
  - Widgets : actions réservées aux administrateurs, commandes masquées non affichées, clic sur une valeur historisée pour ouvrir l'historique, statistiques et tendance comme les widgets du core
  - WebSocket (box compatibles) : appareils du réseau et VM mis à jour en temps réel
  - Recherches d'équipements et modifications réservées aux administrateurs
  - Nouvel assistant d'appairage : plus rapide, plus de redémarrage inutile du démon, [page de documentation dédiée]({{site.baseurl}}/plugin-freebox_os/fr_FR/appairage)
  - Assistant d'appairage (Freebox Delta) : liaison des pièces Freebox avec les objets Jeedom remise en service, appliquée aux équipements créés lors des prochains scans des Tiles
  - Fenêtres Authentification et Santé migrées vers jeeDialog (core 4.6)
  - Correction :
    - Vérification des droits et messages de l'assistant
    - Tâche RefreshToken supprimée
    - Santé : page lente, batterie "N/A" en vert, commandes des téléchargements
    - Démon : erreurs "kill: No such process" à l'arrêt
    - Fautes d'orthographe dans les noms des commandes
  - Nettoyage du code pour Jeedom 4.6

- **Afficheur LCD**
  - Planning du bandeau LED et économiseur d'écran (selon la box)
  - Correction : orientation 180 degrés affichée "280 degrés"

- **Air Média**
  - Cet équipement n'est plus créé automatiquement pour les nouvelles installations
  - Cette fonction n'est plus maintenue par Free
  - Quelques améliorations ont été faites, mais elles ne fonctionnent que sur peu d'appareils vu l'obsolescence de la fonction

- **Appareils du réseau**
  - Catégorie enregistrée, commandes triées (catégorie, connectés, nom), nom de remplacement pour un appareil sans nom
  - WebSocket (mode routeur) : connexion, IP, type et nom mis à jour en temps réel, l'actualisation complète de l'équipement est réduite à 2 fois par heure
  - Fenêtre "Outils réseau" : reprise complète de cette page
  - Correction : la case "Conserver les noms Jeedom" est respectée
  - Correction redirections de ports : protocole, doublons, refus de la Freebox affiché
  - Correction Wake on LAN : message "undefined"
  - Récupération des images des équipements de la Freebox

- **Contrôle parental**
  - Image du profil récupérée depuis la Freebox, nouvelle commande "Icône du profil"
  - Profil de chaque appareil affiché dans la fenêtre "Outils réseau"
  - Correction : plusieurs zones de vacances, actualisations en double

- **Freeplug**
  - Nouvelles commandes : débits, vitesse Ethernet, branché sur la Freebox, inactif depuis, rôle "Coordinateur proxy"
  - Correction : la recherche ne créait pas les Freeplug

- **Gestion réseau**
  - <span style="color:red"><b>Scénarios à adapter</b> : les choix (appareil, type, méthode, IP, nom, commentaire, profil) ne sont plus des commandes info, et ils sont effacés après "Modifier Appareil"</span>
  - <span style="color:red"><b>Actions regroupées</b> : "Filtrage MAC" (listes blanche et noire, nouvelle commande "Sélection du filtrage MAC"), "IP fixe : Ajouter / Supprimer / Modifier" ("none" pour supprimer), "Modifier le nom / type de l'appareil"</span>
  - <span style="color:red"><b>Contrôle parental</b> : un appareil n'appartient qu'à un seul profil, l'ajouter à un profil le retire de l'ancien</span>
  - Types de périphériques lus sur la Freebox, listes triées et mises à jour à chaque actualisation

- **Partages réseau**
  - Nouvelles commandes : serveur TFTP, icône Finder, utilisateur Mac

- **Player**
  - Widget télécommande : uniquement pour les appareils compatibles
  - Les touches de la télécommande sont désactivées quand le Player est éteint
  - Après une action, seules les infos utiles sont relues

- **Système**
  - Mode de veille : commandes déplacées du Wifi vers l'équipement Système, avec sa fenêtre de planning (scénarios et historiques conservés)
  - Correction :
    - Langue affichée en code ("ita")
    - Cartes d'extension (4G) non créées, box sans capteur de température

- **Téléchargements**
  - Correction : statistiques figées, seul le mode choisi est envoyé à la box

- **VM**
  - Nouvelles commandes :
    - "Arrêt propre (ACPI)", "Adresse IP", ressources de la box (mémoire, vCPU, USB), cloud-init et chemins des disques (masquées)
    - "Stop" devient "Arrêt forcé"
  - Widget : Démarrer, Arrêter, Redémarrer, Forcer l'arrêt (avec confirmation), option "Autoriser les non-administrateurs"
  - WebSocket : état et fin des tâches disque en temps réel
  - Correction : commande "OS" jamais mise à jour

- **Wifi**
  - Nouvelle commande "Redémarrer le Wifi"
  - Nouvelles commandes "Etat Mode filtrage MAC" et "Choix Mode filtrage MAC", dans la partie Filtrage MAC du widget. Le filtrage n'est jamais activé si l'adresse MAC de Jeedom n'est pas trouvée, si Jeedom n'est pas dans la liste blanche ou s'il est dans la liste noire
  - Une commande WPS par réseau Wifi (comme dans Freebox OS), anciennes commandes WPS supprimées
  - Correction : l'arrêt du WPS ne fermait que la première session

### 01/11/2026

- Amélioration log et Démon

### 19/10/2026

- Correction variable "Mode réseau" : Router ou bridge

### 29/08/2026

- Déplacement documentation beta
- Correction erreur php 8.4
