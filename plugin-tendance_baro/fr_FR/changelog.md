# Plugin Tendance Baro

<img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/baro_icon.png" class="pluginLogo" width="100" />

## Important

> - **_Pour rappel_**, s'il n'y a pas d'information sur la mise à jour, c'est qu'elle concerne uniquement la documentation, les traductions ou des corrections de bugs mineurs.
> - La version minimale du core Jeedom requise passe à la {{ site.data.versions.core_min }}.
> - La version minimale de Debian requise passe à la {{ site.data.versions.debian_min }}.

## Info Changelog

## 2027

### 02/01/2027

- Mise à jour de(s) widget(s)

## 2026

### 30/12/2026

- Widget : taille des textes adaptée à la largeur de la tuile (texte de base de 10 à 16 px) ; pression en Pa d'une source en hPa (Netatmo, Météo) affichée en hPa
- Widget : présentation adaptée à la largeur de la tuile (tuile étroite : image et espaces réduits, image au-dessus des valeurs si très étroite) ; mesures sous l'en-tête, sur toute la largeur (grande image alignée sur les valeurs principales)
- Calculs : contrôle des commandes sources, une valeur non mise à jour depuis plus de 24 h est signalée dans le log et par un message dans le centre de messages (retiré automatiquement quand la valeur est de nouveau à jour)
- Configuration : nouvelle rubrique "Récupérer les infos météo", remplit les champs avec les commandes des plugins Metar, Météo, weatherForecast ou des sondes Netatmo, une source par mesure (modifiable)
- Widget : direction du vent du plugin Metar en vent variable (VRB) affichée "Variable" sans flèche, comme le widget Metar (au lieu de N 0°)
- Correction : commandes bloquées sur une valeur fixe sur les équipements créés avec d'anciennes versions : formule de calcul réduite à un nombre (ex. 360) supprimée à la mise à jour du plugin, les formules de l'utilisateur sont conservées
- Correction : widget figé après un redessin (anciennes valeurs réaffichées, mises à jour en direct ignorées jusqu'au rechargement de la page)
- Sécurité : affichage de la valeur des commandes de la configuration limité aux commandes info (une commande action n'est jamais exécutée)
- Widget : taille de l'icône (ou de l'image) et de la valeur principale adaptée à la largeur de la tuile
- Widget : images animées dans l'en-tête (rosée, givre, rosée + givre, humidité absolue, température ressentie) et flèches de tendance animées, en version claire et sombre selon le thème de Jeedom
- Nouvelle icône du plugin
- Nouvelles icônes du widget Tendance, adaptées aux thèmes clair et sombre
- Tendance numérique : historisée à la création, avec la case "Afficher les statistiques" cochée
- Nouveau widget universel de l'équipement (Dashboard et mobile) : mesures choisies dans la configuration, résultats des calculs, icône de la tendance et historique des commandes historisées (option "Template de widget" de la configuration avancée de l'équipement)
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

### 30/08/2026

- Déplacement documentation beta et traduction

### 06/03/2026

- Amélioration mise à jour du plugin

## 2025

### 19/04/2025

- Migration Github Plugin

### 06/02/2025

- Mise à jour lien de la documentation

### 15/01/2025

- Typo

## 2024

### 30/12/2024

- Amélioration log + traduction

### 28/12/2024

- Typo
- Amélioration log

### 27/09/2024

- Correction bug installation depuis Market

#### 25/09/2024

- Correction bug setConfiguration sur la création des commandes

### 22/09/2024

- Tendance : en cas d'absence de données dans l'historique, les données de tendance et tendance numérique ne sont pas mis à jour
- Traduction

### 13/09/2024

- Amélioration log plugin
- Reprise de la création des commandes
- Correction bug sur la mise à jour (2 crons actifs en même temps)
- Traduction merci a @Mips
- Tendance : plus de calcul si l'historique est null
- Correction warning PHP8

### 04/02/2024

- Suppression lien community suite changement core 4.4
- Amélioration barre de recherche

## 2023 

### 08/10/2023

- Amélioration info vers Community pour le Core 4.4
- Typo

### 02/04/2023

- Correction pour core 4.4
- Version mini Core pour le plugin est 4.2

### Version 20230327

- Typo

## 2022 

### Version 20220909

- Ajout fonctionnalité Core V4.3

### Version 20220205

- Affichage Core v4.2

## 2021

### Version 20210728

- Affichage tableau Core v4.2 (beta)
- Correction Objet Parent
- Amélioration générale de l'affichage

## 2020

### Version 20201129

- Amélioration de l'affichage, ajout info bulle sur les commandes
- Amélioration mise à jour des commandes

### Version 20201027

- Amélioration Visu sur dashboard
- Amélioration création des commandes
- Amélioration mise à jour des commandes
- Modification affichage des commandes
- Ajout BP reset de recherche
- Clean Log + code
- Correction bug suppression commande Refresh
- Correction Warning PHP
- Correction variable non définis
- Correction Bug création des commandes
- Amélioration de la liste des objets parents

### Version 20200525

- Correction bug recréation des commandes
- Fin clean suite à déplacement de la documentation
- Amélioration code (gestion affichage de paramètres suivant le mode de calcul)

### Version 20200523

- Update documentations

### Version 20200512

- Correction bug enregistrement individuel de chaque équipement
- Enregistrement des équipements après chaque mise à jour
- Modification widget pour la tendance

### Version 20200418

- Ajout widget core pour les commandes sauf pour tendance
- Ajout widget pour la tendance (uniquement pour le Core V4)
- Mise à jour de la doc
- Modification des variables internes aux calculs

### Version 20200414

- Résolution Bug calcul tendance

### Version 20200413

- Ajout de log supplémentaire en mode DEBUG
- Nettoyage log
- Résolution Bug calcul tendance
- Ajout bouton pour recréer les commandes
- Modification création des commandes
- Affectation valeur Min et Max sur la "Tendance numérique"
- Amélioration affichage V4

> \*Info : Penser à sauvegarder chaque équipement

## <2020

### Version 2.2

- Ajout d’un cron 30
- Amélioration de l'affichage pour le Core V4
- Possibilité de renommer les commandes
- Correction des historiques
- Commande Refresh (sur la tuile, scénario etc)
- Amélioration des logs
- Correction type de generique
- Correction Bug : l'actualisation des données ne se fait plus si l'équipement est désactivé
- Nettoyage des dossiers

> _Remarque : Il est conseillé de supprimer le plugin et ensuite le réinstaller_

### Version 2.1

- Support de PHP 7.3
- Migration vers font-awesome 5
- Migration affichage au format core V4

### Version 2.0

- Mise à jour pour compatibilité Jeedom V3

### Version 1.0

- Création du plugin