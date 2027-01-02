# Plugin Temperature

<img src="{{site.baseurl}}/plugin-temperature/{{site.img}}/temperature_icon.png" class="pluginLogo" width="100" />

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

- Widget : taille des textes adaptée à la largeur de la tuile (texte de base de 10 à 16 px)
- Widget : présentation adaptée à la largeur de la tuile (tuile étroite : image et espaces réduits, image au-dessus des valeurs si très étroite) ; mesures sous l'en-tête, sur toute la largeur (grande image alignée sur les valeurs principales)
- Correction : fautes d'orthographe dans les messages, commande "Pré Alerte Humidex" renommée "Préalerte Humidex" à la mise à jour (même id, scénarios et historique conservés), sauf si son nom a été modifié
- Calculs : contrôle des commandes sources, une valeur non mise à jour depuis plus de 24 h est signalée dans le log et par un message dans le centre de messages (retiré automatiquement quand la valeur est de nouveau à jour)
- Configuration : paramètre "Direction du Vent", utilisé uniquement par le widget, déplacé dans la nouvelle rubrique "Paramètres supplémentaires pour le widget"
- Configuration : nouvelle rubrique "Récupérer les infos météo", remplit les champs avec les commandes des plugins Metar, Météo, weatherForecast ou des sondes Netatmo, une source par mesure (modifiable)
- Widget : direction du vent du plugin Metar en vent variable (VRB) affichée "Variable" sans flèche, comme le widget Metar (au lieu de N 0°)
- Correction : commandes bloquées sur une valeur fixe sur les équipements créés avec d'anciennes versions : formule de calcul réduite à un nombre (ex. 360) supprimée à la mise à jour du plugin, les formules de l'utilisateur sont conservées
- Correction : widget figé après un redessin (anciennes valeurs réaffichées, mises à jour en direct ignorées jusqu'au rechargement de la page)
- Sécurité : affichage de la valeur des commandes de la configuration limité aux commandes info (une commande action n'est jamais exécutée)
- Widget : taille de l'icône (ou de l'image) et de la valeur principale adaptée à la largeur de la tuile
- Widget : images animées dans l'en-tête (rosée, givre, rosée + givre, humidité absolue, température ressentie) et flèches de tendance animées, en version claire et sombre selon le thème de Jeedom
- Nouvelle icône du plugin
- Nouveau widget universel de l'équipement (Dashboard et mobile) : mesures choisies dans la configuration, résultats des calculs et historique des commandes historisées (option "Template de widget" de la configuration avancée de l'équipement)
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

### 30/08/2026

- Déplacement documentation beta et traduction

### 06/03/2026

- Amélioration mise à jour du plugin

## 2025

### 19/04/2025

- Migration Github Plugin

### 06/02/2025

- Mise à jour lien de la documentation

### 15-16/01/2025

- Ajout contrôle unité pour la vitesse du vent

### 14/01/2025

- Correction calcul température ressentie :https://community.jeedom.com/t/erreur-calcul-de-la-temperature-ressentie/136577?u=jag

## 2024

### 28/12/2024

- Typo
- Amélioration log

### 27/09/2024

- Correction bug installation depuis Market

### 20/09/2024

- Traduction

### 13/09/2024

- Amélioration log plugin
- Reprise de la création des commandes
- Correction bug sur la mise à jour (2 crons actifs en même temps)
- Modification du nom de la commande vent
- Traduction merci a @Mips
- Correction warning PHP8

> **Attention : Cette mise à jour supprime la commande message, elle est recrée automatiquement après la mise à jour.**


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

### Version 20201208

- Correction Bug Calcul Humidex
- Correction Bug divers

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
- Correction variable non définie
- Correction Bug création des commandes
- Amélioration de la liste des objets parents

### Version 20200523

- Ajout de log supplémentaire en mode DEBUG
- Nettoyage log
- Ajout bouton pour recréer les commandes
- Modification création des commandes
- Résolution Bug cron
- Amélioration affichage V4
- Mise à jour de la doc
- Ajout widget core sur les commandes
- Correction bug enregistrement individuel de chaque équipement
- Enregistrement des équipements après chaque mise à jour
- Modification documentations

> Info : Penser à sauvegarder chaque équipement

## Autres

### Version 3.1.1

- Correction Images dans la doc

### Version 3.1

- Ajout d’un cron 30
- Amélioration de l'affichage pour le Core V4
- Possibilité de renommer les commandes
- Commande Refresh (sur la tuile, scénario etc)
- Amélioration des logs
- Correction type de générique
- Correction Bug : l'actualisation des données ne se fait plus si l'équipement est désactivé
- Nettoyage des dossiers
- Ajout une pré-alarme pour le seuil Humidex
- Reprise des niveaux Humidex
- Correction documentation

> *Important : Il faut récréer les équipements pour avoir l'ajout de la pré-alarme Humidex
> *Remarque : Il est conseillé de supprimer le plugin et ensuite le réinstaller\*

### Version 3.0

- Support de PHP 7.3
- Migration vers font-awesome 5
- Migration affichage au format core V4

### Version 2.0

- Mise à jour pour compatibilité Jeedom V3

### Version 1.1

- Correction Doc
