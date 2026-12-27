# Plugin Tendance Baro

<img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/baro_icon.png" class="pluginLogo" width="100" />

## Important

> **_Pour rappel_**, s'il n'y a pas d'information sur la mise à jour, c'est qu'elle concerne uniquement la documentation, les traductions ou des corrections de bugs mineurs.
> La version minimale du core Jeedom requise passe à la 4.5.
> La version minimale de Debian requise passe à la 12.

> **_Autres infos_** : ce changelog est hébergé provisoirement en attendant la remise en service du site officiel.

## Info Changelog BETA

## 2026

### 27/12/2026

- Widget : taille des textes adaptée à la largeur de la tuile (texte de base de 10 à 16 px) ; pression en Pa d'une source en hPa (Netatmo, Météo) affichée en hPa
- Widget : présentation adaptée à la largeur de la tuile (tuile étroite : image et espaces réduits, image au-dessus des valeurs si très étroite) ; mesures sous l'en-tête, sur toute la largeur (grande image alignée sur les valeurs principales)
- Calculs : contrôle des commandes sources, une valeur non mise à jour depuis plus de 24 h est signalée dans le log et par un message dans le centre de messages (retiré automatiquement quand la valeur est de nouveau à jour)
- Configuration : nouvelle rubrique "Récupérer les infos météo", remplit les champs avec les commandes des plugins Metar, Météo, weatherForecast ou des sondes Netatmo, une source par mesure (modifiable)
- Widget : direction du vent du plugin Metar en vent variable (VRB) affichée "Variable" sans flèche, comme le widget Metar (au lieu de N 0°)
- Correction : commandes bloquées sur une valeur fixe sur les équipements créés avec d'anciennes versions : formule de calcul réduite à un nombre (ex. 360) supprimée à la mise à jour du plugin, les formules de l'utilisateur sont conservées
- Correction : widget figé après un redessin (anciennes valeurs réaffichées, mises à jour en direct ignorées jusqu'au rechargement de la page)

### 26/12/2026

- Sécurité : affichage de la valeur des commandes de la configuration limité aux commandes info (une commande action n'est jamais exécutée)
- Widget : taille de l'icône (ou de l'image) et de la valeur principale adaptée à la largeur de la tuile
- Widget : images animées dans l'en-tête (rosée, givre, rosée + givre, humidité absolue, température ressentie) et flèches de tendance animées, en version claire et sombre selon le thème de Jeedom
- Nouvelle icône du plugin
- Nouvelles icônes du widget Tendance, adaptées aux thèmes clair et sombre
- Tendance numérique : historisée à la création, avec la case "Afficher les statistiques" cochée
- Nouveau widget universel de l'équipement (Dashboard et mobile) : mesures choisies dans la configuration, résultats des calculs, icône de la tendance, statistiques et historique des commandes historisées (option "Template de widget" de la configuration avancée de l'équipement)
- Affichage de la valeur actuelle de la commande choisie dans la configuration
- Nouvelle option "Recopier la donnée du paramètre dans la commande" (Pression Atmosphérique) : désactivée par défaut pour les nouveaux équipements, activée à la mise à jour pour les équipements qui ont déjà la commande
- Correction : erreur si le champ Pression Atmosphérique est vide
- Optimisation du code : calculs, logs, tâches planifiées et création des commandes (fichier de description des commandes) identiques dans les plugins Rosée, Tendance Baro et Température
- Tâches planifiées : la tâche horaire est désactivée si la tâche toutes les 30 minutes est active

### 19/12/2026

- Configuration Clef API : Désactivation et accès restreint
- Core mini : 4.5
- Debian Mini : 12
- Suppression code pour Core 3.x

### 29/08/2026

- Déplacement documentation beta