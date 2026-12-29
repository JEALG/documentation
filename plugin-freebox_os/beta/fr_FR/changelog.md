# Plugin Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Important

> **_Pour rappel_**, s'il n'y a pas d'information sur la mise à jour, c'est qu'elle concerne uniquement la documentation, les traductions ou des corrections de bugs mineurs.
> La version minimale du core Jeedom requise passe à la 4.5.
> La version minimale de Debian requise passe à la 12.
> La version minimale du Freebox Server requise passe à la {{ site.data.freebox_os.firmware_min }}.
>
> **Attention : Il est nécessaire d'avoir la Freebox serveur en version {{ site.data.freebox_os.firmware_min }} pour que le plugin fonctionne.**

> **_Autres infos_** : ce changelog est hébergé provisoirement en attendant la remise en service du site officiel.

## Info Changelog BETA

### Fil d'actualité

> [Voir le fil d'actualité du plugin sur Community](https://community.jeedom.com/t/info-plugin-freebox-mise-a-jour-des-composants-de-la-delta-tiles-systeme/30673)

## 2026

### xx/12/2026

EN COURS
> **ATTENTION : IL FAUT RELANCER UNE RECHERCHE DES EQUIPEMENTS STANDARDS ET DU CONTRÔLE PARENTAL**

- **Info importante**
  - Core mini : 4.5
  - Debian mini : 12 (PHP 8.2)
  - Passage à l'API Freebox v16

- **Général**
  - Mise à jour du plugin plus rapide : les équipements sont mis à jour 2 minutes après, pour ne pas bloquer la mise à jour de Jeedom
  - Nouveaux logs séparés pour les recherches des équipements et pour le WebSocket
  - Erreur lors d'une requête : adresse de la requête et nom de l'équipement ajoutés au message
  - Nouveau widget dédié (Dashboard et mobile) pour tous les équipements standards et le contrôle parental, activé par défaut lors de cette mise à jour
  - Widgets : actions réservées aux administrateurs, commandes masquées non affichées, clic sur une valeur historisée pour ouvrir l'historique
  - WebSocket (box compatibles) : appareils du réseau et VM mis à jour en temps réel
  - Recherches d'équipements et modifications réservées aux administrateurs
  - Nouvel assistant d'appairage : plus rapide, plus de redémarrage inutile du démon, [page de documentation dédiée]({{site.baseurl}}/plugin-freebox_os/fr_FR/appairage)
  - Assistant d'appairage (Freebox Delta) : liaison des pièces Freebox avec les objets Jeedom remise en service, appliquée aux équipements créés lors des prochains scans des Tiles
  - Fenêtres Authentification et Santé migrées vers jeeDialog (core 4.5)
  - Droits de l'application mémorisés à l'appairage et à chaque session : les équipements et commandes qui dépendent d'un droit refusé ne sont plus créés, droits ajoutés aux informations Community
  - Jeton d'application de la box désormais chiffré en base (migration automatique lors de cette mise à jour)
  - Nouveau bouton "Réinitialiser l'affichage" (administrateurs) : affiche tous les équipements standards et remet l'affichage d'origine de leurs commandes
  - Correction :
    - Vérification des droits et messages de l'assistant
    - Commandes bloquées sur une valeur fixe (équipements créés avec d'anciennes versions) : formule de calcul réduite à un nombre supprimée à la mise à jour, les formules de l'utilisateur sont conservées
    - Fautes d'orthographe dans les messages et dans le nom de certaines commandes (ex. "Status du disque" devient "Statut du disque", "Vider le journal d appels" devient "Vider le journal des appels") : les commandes existantes sont renommées à la mise à jour (même id, scénarios et historique conservés), sauf si leur nom a été modifié
    - Gestion réseau : Baux statiques, Début / Fin plage adresse IP et Gateway IP affichés par défaut (en-tête du widget vide après "Réinitialiser l'affichage") ; à la mise à jour, si aucune commande de l'équipement n'est affichée, l'affichage d'origine est remis
    - Widgets : taille des textes adaptée à la largeur de la tuile (texte de base de 10 à 16 px), listes de choix coupées au lieu de déborder, tuile étroite : libellé et liste l'un sous l'autre ; Gestion réseau : plage DHCP et champ de recherche coupés
    - Accents sur les majuscules dans le nom des commandes, tiles compris (ex. "Etat Wifi" devient "État Wifi", "Nb Emis" devient "Nb Émis", "Ecran virtuel" devient "Écran virtuel") : les commandes existantes sont renommées à la mise à jour (même id, scénarios et historique conservés)
    - Widgets : valeurs figées après un redessin du widget (anciennes données réaffichées, mises à jour en direct ignorées)
    - Tâche RefreshToken supprimée
    - Santé : page lente, batterie "N/A" en vert, commandes des téléchargements
    - Démon : erreurs "kill: No such process" à l'arrêt
    - Fautes d'orthographe dans les noms des commandes
    - Noms des équipements et des commandes non traduits (langues autres que le français)
  - Nettoyage du code pour Jeedom 4.5

- **Sécurisation des données**
  - Connexion sécurisée (HTTPS) avec la Freebox : nouvelle étape "Sécurité" de l'assistant d'appairage, avant l'authentification
    - Échanges chiffrés : le jeton de session et les réglages envoyés à la box ne circulent plus en clair sur le réseau
    - Certificat de la box vérifié avec les autorités de certification Freebox (et Iliadbox pour l'Italie) fournies avec le plugin
    - Utiliser l'adresse mafreebox.freebox.fr : avec une adresse IP, la vérification du certificat échoue
    - État affiché dans la fenêtre Santé et dans les informations Community
  - Logs :
    - Mots de passe, clés, tokens et configuration des VM (clés SSH) masqués
    - Nom du réseau Wifi masqué, y compris dans les noms des commandes WPS
    - Adresses MAC partiellement masquées (fabricant conservé)
    - Adresses IP partiellement masquées : IP locale réduite aux 3 premiers nombres, IP publique et IPv6 masquées
    - Domaine et ports d'accès à distance masqués, ainsi que les ports ouverts depuis Internet
    - Numéros de série, identifiants, numéros de téléphone, contacts et journal d'appels partiellement masqués
    - VPN : uniquement OK / NOK
    - Messages d'erreur masqués de la même façon
    - Test de la connexion sécurisée (https) en OK / NOK, sans le domaine ni le port
    - OK en vert et NOK en rouge dans les logs
  - Widgets : adresses IP de la connexion, IP de la box et noms des réseaux WPS masqués, avec un oeil pour les afficher
  - Fenêtre "Outils réseau" : nom du réseau Wifi et adresse MAC masqués, avec un oeil pour les afficher
  - Fenêtre "Réseau local" (Gestion réseau) : adresse IP de la box masquée partout (mode réseau, DNS, TFTP, options DHCP), avec un oeil pour l'afficher
  - Assistant d'appairage : adresse et certificat du test de la connexion sécurisée masqués, avec un oeil pour les afficher
  - Fenêtres ouvertes depuis les widgets : seules les commandes du plugin Freebox_OS sont acceptées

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
  - Nouvelle fenêtre "Réseau local" (Dashboard) : mode réseau, adresse IP de la box, domaine local, noms de la box (DNS, mDNS, Netbios) et serveur DHCP (plage d'adresses, DNS, démarrage TFTP, options) ; options DHCP modifiables (assignation fixe, broadcast, requêtes hors de la plage)
  - Nouvelle fenêtre "Configuration IPv6" (Dashboard) : firewall IPv6, firewall sur les préfixes secondaires, délégation de préfixe (Next Hop), serveur DHCPv6 et serveurs DNS IPv6 personnalisés, modifiables par les administrateurs
  - Nouvelle commande "État Firewall IPv6", affichée dans le widget (Actif / Inactif) : au-dessus du bouton "Configuration IPv6" sur le Dashboard, dans l'en-tête sur mobile

- **Partages réseau**
  - Nouvelles commandes : serveur TFTP, icône Finder, utilisateur Mac

- **Player**
  - Widget télécommande : uniquement pour les appareils compatibles
  - Les touches de la télécommande sont désactivées quand le Player est éteint
  - Après une action, seules les infos utiles sont relues

- **Téléphone**
  - Contacts de la Freebox : nombre et liste dans le widget, fenêtre "Contacts de la Freebox" (recherche, ajout, suppression), créés seulement si le droit "Accès aux contacts" est accordé (contrôlé à l'appairage)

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
