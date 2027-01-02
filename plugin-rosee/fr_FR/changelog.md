# Plugin Rosée - Givre - Tendance

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_icon.png" class="pluginLogo" width="100" />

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
- Optimisation des calculs (humidité absolue, point de rosée, point de givrage, tendance, température ressentie)
- Optimisation des logs
- Nouvelles icônes du widget Tendance, adaptées aux thèmes clair et sombre
- Nouveau widget universel de l'équipement (Dashboard et mobile) : mesures choisies dans la configuration, résultats des calculs, icône de la tendance et historique des commandes historisées (option "Template de widget" de la configuration avancée de l'équipement)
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

### 30/08/2026

- Déplacement documentation beta et traduction

### 06/03/2026

- Amélioration mise à jour du plugin

## 2025

### 05/05/2025

- Ajout commande "Pression de vapeur réelle" en Pa
_ Correction unité
- Ajout commande "rapport de mélange" en g/Kg :https://fr.m.wikipedia.org/wiki/Rapport_de_mélange


### 25/01/2025

- Mise à jour lien documentation

### 15-16/01/2025

- Ajout contrôle unité pour la vitesse du vent


### 14/01/2025

- Correction calcul température ressentie :https://community.jeedom.com/t/erreur-calcul-de-la-temperature-ressentie/136577

## 2024

### 30/12/2024

- Amélioration log + traduction

### 28/12/2024

- Amélioration log

### 01/11/2024

- Typo

### 25/09/2024

- Correction bug setConfiguration sur la création des commandes

### 22/09/2024

- Tendance : en cas d'absence de données dans l'historique, les données de tendance et tendance numérique ne sont pas mis à jour
- Traduction  (Merci @Mips)

### 14/09/2024

- Traduction (Merci @Mips)
- correction Php 8

### 21/08/2024

- Traduction
- Amélioration mise à jour des commandes
- Changement logicalId pour la commande givrage (givrage => frost_point)
- Changement logicalId pour la commande Humidité Relative (humidityabs => humidityabs_m3)
- Tendance : plus de calcul si l'historique est null
- Typo CRON
- Amélioration Log core 4.4

### 28/05/2024

- Correction valeur nulle

### 26/05/2024

- Contrôle de la valeur des paramètres spécifiques : Arrêt des calculs si pas de valeur
- Amélioration des logs

### 04/02/2024

- Suppression lien community suite changement core 4.4
- Amélioration affichage sous tableau

### 14/01/2024

- Amélioration pour core V4.4

## 2023

### 08/10/2023

- Amélioration info vers Community pour le Core 4.4
- Typo

### 02/06/2023

- Mise à jour info market

### 02/04/2023

- Correction pour core 4.4
- Version mini Core pour le plugin est 4.2

### 20230327

- Typo

## 2022

### Version 20220212

- Affichage Core v4.2
- Fonction Core v4.3
- La méthode js jeedom.eqLogic.builSelectCmd a été renommée correctement : jeedom.eqLogic.buildSelectCmd.

## 2021

### Version 20211101

- Ajout Info Json
- Ajout info pression et correction création des commandes
- Correction création des commandes tendance

### Version 20211023

- Mise à jour suite au changement du core v4.2

### Version 20210728

- Amélioration pour Core v4.2

### Version 20210510

- Ajout info dans log

### Version 20210226

- Correction température ressentie

### Version 20210213

- Affichage tableau Core v4.2 (beta)
- Correction Objet Parent
- Amélioration générale de l'affichage

## 2020

### Version 20201208

- Correction Bug Calcul Humidex
- Correction Bug divers

### Version 20201207

- Correction Bug création des commandes
- Correction Bug Min et Max des commandes numériques
- Ajout calcul température ressentie pour l'hiver https://community.jeedom.com/t/temperature-ressentie/44377/2

### Version 20201129

- Amélioration de l'affichage, ajout info bulle sur les commandes
- Amélioration mise à jour des commandes

### Version 20201105

- Correction affichage chiffre pour les seuils et l'offset https://community.jeedom.com/t/pas-dalerte-givre/41213/8

### Version 20201031

- Amélioration de la liste des objets parents

### Version 20201027

- Amélioration Visu sur dashboard

### Version 20201026

- Amélioration création des commandes
- Amélioration mise à jour des commandes
- Modification affichage des commandes
- Ajout BP reset de recherche
- Clean Log + code
- Correction Bug Rosee \_eqNameID (erreur de TEST)
- Correction bug suppression commande Refresh
- Correction Warning PHP
- Correction variable non défini
- Amélioration si pb historique pression
- Correction Bug création des commandes

### Version 20200525

- Correction Bug Recréation des commandes
- Fin clean suite à déplacement de la documentation
- Amélioration code (gestion affichage de paramètres suivant le mode de calcul)

### Version 20200512

- Déplacement documentation
- Correction bug enregistrement individuel de chaque équipement
- Enregistrement des équipements après chaque mise à jour
- Modification widget pour la tendance

### Version 20200430

- Correction ajout widget Core par défaut sur les nouveaux équipements

### Version 20200418

- Ajout calcul "Tendance Météo"
- Nettoyage log
- Corrections bugs
- Corrections bug sur le choix d'équipement obligatoire
- Ajout Cron 10/15/Heures
- Remplacement Cron5 par Cron30 (les calculs se feront par défaut toutes les 30 minutes)
  > **Info : Penser à vérifier que le Cron 30 est actif sinon il faut l'activer**
- Ajout widget Core pour les commandes (uniquement pour les nouveaux équipements)
- Ajout widget pour la tendance (uniquement pour le Core V4 et les nouveaux équipements)

### Version 20200409

- Séparation des calculs
- Nettoyage des infos dans les logs
- Ajout bouton pour recréer les commandes
- Résolution Bug Liste déroulante choix calcul vide
- Masquage des paramètres non nécessaire suivant le mode de calcul
- Modification création des commandes cela tient compte désormais du mode de calcul
- Suppression de certains calculs intermédiaires
- Affectation valeur Min et Max sur le "Message numérique"

> Info : Penser à sauvegarder chaque équipement

### Version 20200226

- Le point de givre est égal à 5 si la température dépasse 5°
- Possibilité de sélectionner uniquement une partie du calcul (Rosée et givre, Humidité absolue, Givre, Point de rosée)
- Ajout offset sur la température (valeur par défaut : 0)

### Version 20200210

- Le point de givre est égal à la température quand la température est supérieure à 10°C

### Version 20200209

> _Info : Changement de l'auteur du plugin, merci @claude.metzger_

- Ajout de log supplémentaire en mode DEBUG
- Nettoyage du code
- Nouveau calcul pour la gestion de l'alerte givre
- Ajout d'un message pour le type de givre ainsi que d'une valeur numérique suivant le code <a href="https://pon.fr/dzvents-alerte-givre-et-calcul-humidite-absolue/">https://pon.fr/dzvents-alerte-givre-et-calcul-humidite-absolue</a>
  > - CAS N°0 : Message = _Aucun risque de Givre_, Alerte givre = _0_, Message numérique = _0_
  > - CAS N°1 : Message = _Givre peu probable malgré la température_, Alerte givre = _1_, Message numérique = _1_
  > - CAS N°2 : Message = _Risque de givre_, Alerte givre = _1_, Message numérique = _2_
  > - CAS N°3 : Message = _Givre, Présence de givre_, Alerte givre = _1_, Message numérique = _3_
- Changement du logo du plugin merci @mich0111
- Correction type de générique
- Possibilité d'enregistrer l'équipement sans les champs obligatoires si l'équipement n'est pas actif
- Modification affichage des commandes
  > - Ajout de la possibilité d'inverser les commandes binaires
  > - Suppression de l'historique sur les commandes messages
- Ajout des nouvelles commandes en automatique sans recréer les commandes (Merci à Kiboost et à Mips)
- Modification du type de données pour les seuils => Uniquement numérique
- Ajout d'un seuil d'humidité absolue pour le calcul de l'alerte de givre
- Pas de calcul des infos de givres si la température est supérieure à 10°C

  > _Remarque : Il est obligatoire de sauvegarder chaque équipement pour avoir les nouvelles commandes_


## <2020

### Version 3.3.2

- Ajout de log supplémentaire en mode DEBUG
- Suppression visibilité pour le calcul du point de rosée et du point de givrage

### Version 3.3.1

- Correction Documentation

### Version 3.3

- Correction Bug

### Version 3.2

- Ajout d’un Cron 30 (Merci à kiboost)
- Amélioration de l'affichage pour le Core V4 (Merci à kiboost)
- Possibilité de renommer les commandes (Merci à kiboost)
- Correction des historiques (Merci à kiboost)
- Commande Refresh (sur la tuile, scénario etc) (Merci à kiboost)
- Amélioration des logs
- Correction type de Generic
- Correction Bug : l'actualisation des données ne se fait plus si l'équipement est désactivé
- Les alertes sont visible par défaut (plus de masquage si l'alerte est à 0)
- Nettoyage des dossiers (Merci à kiboost)
- Mise à jour de la documentation

> _Remarque : Il est conseillé de supprimer le plugin et ensuite le réinstaller_

### Version 3.1

- La recherche des cmd pour mise à jour ne se fait plus par getConfiguration('data') mais par leur logicalId. Les cmd perdent leur data de configuration. (merci à jpty)

### Version 3.0

- Support de PHP 7.3
- Migration vers font-awesome 5
- Migration affichage au format core V4

### Version 2.1

- Correction affichage point de rosée et givres défaillants

### Version 2.0

- Mise à jour pour compatibilité V3 Jeedom

### Version 1.5.2

- Correction de bug dans rosee.class.php dans l'appel de la fonction cron15() (merci à mika-nt28 et Mika)

### Version 1.5.1

- Correction de bug dans la prise en compte du seuil d’alerte rosée

### Version 1.5

- Gestion des alertes rosée et givre par changement d’état (merci Toregreb)

### Version 1.4

- Seuil d’alerte du point de rosée configurable dans Informations. Valeur par défaut 2°C

### Version 1.3.1

- Réglage du seuil d’alerte du point de rosée et du point de givrage à 2°C (dépression du point de rosée)

### Version 1.3

- Ajout d’une alerte point de rosée et d’une alerte point de givrage

### Version 1.2

- Sélection de la température et de l’humidité (possibles par un bouton de recherche) (merci Lunarok)

### Version 1.1

- Ajout du point de givre

### Version 1.0

- Création du plugin