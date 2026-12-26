# Plugin Horoscope

<img src="{{site.baseurl}}/plugin-horoscope/{{site.img}}/horoscope_icon.png" class="pluginLogo" width="100" />

## Important

> **_Pour rappel_**, s'il n'y a pas d'information sur la mise à jour, c'est que celle-ci concerne uniquement de la mise à jour de documentation, de traduction ou de corrections de bugs mineurs.
> La version minimale du core Jeedom requise passe à la 4.5.
> La version minimale de Debian requise passe à la 12.

> **_Autres info_**, Ce changelog est hébergé provisoirement en attendant la remise en service du site officiel

## Info Changelog

## 2026

### 19/12/2026

- Configuration Clef API : Désactivation et accès restreint
- Core mini : 4.5
- Debian Mini : 12
- Suppression code pour Core 3.x

### 21/11/2026

- Suppression contrôle "type horoscope dans le Pré-save
- Contrôle du type d'horoscope au post save si la case "Activer" est coché.
- Contrôle du type de signe au post save si la case "Activer" est coché.

### 01/11/2026

- Amélioration données horoscope Jour pour la source "astroway.info" : Résultat en français
- Amélioration log

### 24/10/2026

- Ajout de l’API FreeHoroscopeAPI (en anglais), avec intégration d’un traducteur automatique en français.
- Ajout de l’API Astroway.info (attention à limiter le nombre de requêtes).

### 21/09/2026

- Ajout source "SIGASTRA"
- Amélioration récupération des données
- Ajout option http ou https pour mise à jour des données
- Déplacement documentation beta
- Ajout image "default"
- Amélioration suite changement site "astro"

### 30/08/2026

- Déplacement documentation beta et traduction
- Ajout image "default"
- Amélioration suite changement site "astro"

### 07/07/2026

- Changement des sources des horoscopes (Merci a Noodom)

### 08/03/2026

- Changement des sources des horoscopes (l'ensemble des commandes ont été changé)
- Ajout horoscopes jour et hebdomadaire

## 2025

### 25/01/2025

- Mise à jour lien documentation

## 2024

### 02/11/2024

- Problème de création des requêtes [https://community.jeedom.com/t/debian-12-et-jeedom-4-4-19/133047](https://community.jeedom.com/t/debian-12-et-jeedom-4-4-19/133047)

### 01/11/2024

- Typo

### 22/09/2024

- Traduction

> **Attention : la traduction est uniquement faite sur l'interface, la source des horoscopes est uniquement en français**

### 13/09/2024

- Correction PHP 8
- Traduction

### 05/09/2024

- Correction PHP 8

### 21/08/2024

- Traduction
- Typo Log core 4.4
- Amélioration Log core 4.4

### 04/02/2024

- Suppression lien community suite changement core 4.4
- Amélioration barre de recherche

### 14/01/2024

- Amélioration pour core V4.4

## 2023

### 16/12/2023

- Ajout type d'horosocope (Normal ou condensé)
- Modification de la création des commandes
- Possibilité de supprimer les commandes

### 08/10/2023

- Amélioration info vers Community pour le Core 4.4
- Typo
- Changement du sous type de commande pour le nombre de chance en numérique

### 02/06/2023

- Récupèration plugin
- Version mini Core pour le plugin est 4.2