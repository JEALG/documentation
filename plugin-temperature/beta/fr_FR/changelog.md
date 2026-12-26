# Plugin Temperature

<img src="{{site.baseurl}}/plugin-temperature/{{site.img}}/temperature_icon.png" class="pluginLogo" width="100" />

## Important

> **_Pour rappel_**, s'il n'y a pas d'information sur la mise à jour, c'est que celle-ci concerne uniquement de la mise à jour de documentation, de traduction ou de corrections de bugs mineurs.
> La version minimale du core Jeedom requise passe à la 4.5.
> La version minimale de Debian requise passe à la 12.

> **_Autres info_**, Ce changelog est hébergé provisoirement en attendant la remise en service du site officiel

## Info Changelog BETA

## 2026

### 26/12/2026

- Sécurité : affichage de la valeur des commandes de la configuration limité aux commandes info (une commande action n'est jamais exécutée)
- Widget : taille de l'icône (ou de l'image) et de la valeur principale adaptée à la largeur de la tuile
- Widget : images animées dans l'en-tête (rosée, givre, rosée + givre, humidité absolue, température ressentie) et flèches de tendance animées, en version claire et sombre selon le thème de Jeedom
- Nouvelle icône du plugin
- Nouveau widget universel de l'équipement (Dashboard et mobile) : mesures choisies dans la configuration, résultats des calculs, statistiques et historique des commandes historisées (option "Template de widget" de la configuration avancée de l'équipement)
- Nouveau paramètre facultatif "Direction du Vent", utilisé uniquement par le widget (boussole)
- Affichage de la valeur actuelle des commandes choisies dans la configuration
- Nouvelle option "Recopier les données des paramètres dans les commandes" (Température, Humidité Relative, Vitesse du Vent) : désactivée par défaut pour les nouveaux équipements, activée à la mise à jour pour les équipements qui ont déjà ces commandes
- Optimisation du code : calculs, logs, tâches planifiées et création des commandes (fichier de description des commandes) identiques dans les plugins Rosée, Tendance Baro et Température
- Tâches planifiées : la tâche horaire est désactivée si la tâche toutes les 30 minutes est active
- Correction : les messages de l'actualisation manuelle étaient écrits dans le log du plugin Tendance Baro

### 19/12/2026

- Configuration Clef API : Désactivation et accès restreint
- Core mini : 4.5
- Debian Mini : 12
- Suppression code pour Core 3.x

### 28/08/2026

- Déplacement documentation beta