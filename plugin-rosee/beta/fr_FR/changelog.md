# Plugin Rosée - Givre - Tendance

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_icon.png" class="pluginLogo" width="100" />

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
- Correction : fautes d'orthographe dans les messages, commande "Pré Alerte Humidex" renommée "Préalerte Humidex" à la mise à jour (même id, scénarios et historique conservés), sauf si son nom a été modifié
- Calculs : contrôle des commandes sources, une valeur non mise à jour depuis plus de 24 h est signalée dans le log et par un message dans le centre de messages (retiré automatiquement quand la valeur est de nouveau à jour)
- Configuration : paramètre "Direction du Vent", utilisé uniquement par le widget, déplacé dans la nouvelle rubrique "Paramètres supplémentaires pour le widget"
- Configuration : nouvelle rubrique "Récupérer les infos météo", remplit les champs avec les commandes des plugins Metar, Météo, weatherForecast ou des sondes Netatmo, une source par mesure (modifiable)
- Widget : direction du vent du plugin Metar en vent variable (VRB) affichée "Variable" sans flèche, comme le widget Metar (au lieu de N 0°)
- Correction : commandes bloquées sur une valeur fixe sur les équipements créés avec d'anciennes versions : formule de calcul réduite à un nombre (ex. 360) supprimée à la mise à jour du plugin, les formules de l'utilisateur sont conservées
- Correction : widget figé après un redessin (anciennes valeurs réaffichées, mises à jour en direct ignorées jusqu'au rechargement de la page)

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