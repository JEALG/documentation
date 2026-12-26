# Plugin Rosée - Givre - Tendance

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_icon.png" class="pluginLogo" width="100" />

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
- Optimisation des calculs (humidité absolue, point de rosée, point de givrage, tendance, température ressentie)
- Optimisation des logs
- Nouvelles icônes du widget Tendance, adaptées aux thèmes clair et sombre
- Nouveau widget universel de l'équipement (Dashboard et mobile) : mesures choisies dans la configuration, résultats des calculs, icône de la tendance, statistiques et historique des commandes historisées (option "Template de widget" de la configuration avancée de l'équipement)
- Température ressentie : nouveau paramètre facultatif "Direction du Vent", utilisé uniquement par le widget (boussole)
- Nouvelle option "Recopier les données des paramètres dans les commandes" (Température, Humidité Relative, Pression Atmosphérique, Vitesse du Vent) : désactivée par défaut pour les nouveaux équipements, activée à la mise à jour pour les équipements qui ont déjà ces commandes
- Création des commandes à partir d'un fichier de description (core/config/json/cmd/rosee.json)
- Tendance numérique : historisée à la création, avec la case "Afficher les statistiques" cochée
- Correction : erreur si une commande source (température, humidité, pression, vent) ne renvoie pas un nombre
- Correction : un équipement en erreur n'empêche plus la mise à jour des autres équipements par le cron
- Correction : contrôle des commandes orphelines (température, humidité, pression, vent de l'équipement)
- Correction : la mise à jour du plugin crée les nouvelles commandes des équipements
- Correction : l'alerte historique de la pression ne concerne plus que la tendance

### 19/12/2026

- Configuration Clef API : Désactivation et accès restreint
- Core mini : 4.5
- Debian Mini : 12
- Suppression code pour Core 3.x

### 21/11/2026

- Amélioration tri "Type de Calcul"

### 29/08/2026

- Déplacement documentation beta