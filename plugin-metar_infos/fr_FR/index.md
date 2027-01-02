# Plugin Metar Infos

<img src="{{site.baseurl}}/plugin-metar_infos/{{site.img}}/metar_infos_icon.png" class="pluginLogo" width="100" />

## Important

> - **_Pour rappel_**, s'il n'y a pas d'information sur la mise à jour, c'est qu'elle concerne uniquement la documentation, les traductions ou des corrections de bugs mineurs.
> - La version minimale du core Jeedom requise passe à la {{ site.data.versions.core_min }}.
> - La version minimale de Debian requise passe à la {{ site.data.versions.debian_min }}.
>
> - **_Autres infos_** : ce changelog est hébergé provisoirement en attendant la remise en service du site officiel.

## Description

Plugin permettant de recevoir les observations météo des aéroports (METAR) ainsi que les prévisions (TAF)

Un METAR (officiellement METeorological Aerodrome Report, mais parfois défini par METeorological Airport Report) est un rapport d'observation (et non de prévision) météorologique pour l'aviation. 
Ce plugin vous permet de récupérer et décoder les informations METAR d'un aéroport. Dans sa version actuelle, les infos suivantes sont disponibles (mais les données dépendent directement de ce qui est transmis par l'aéroport choisi) : 

> - État du ciel
> - Bulletin météo détaillé
> - Metar Data
> - Metar Valide
> - Heure UTC du télégramme
> - Heure Locale du télégramme
> - Vitesse du vent
> - Direction du vent
> - Direction du vent (cap)
> - Visibilité
> - Température
> - Point de rosée
> - Humidité
> - Pression Atmosphérique
> - Nuages niveau 1 à 3
> - Altitude Nuages niveau 1 à 3

## Configuration

Le plugin ne comporte pas de configuration particulière.

> Dans l'équipement il faut choisir l'aéroport ou saisir manuellement le code OACI 

<img src="../images/choix_aeroport.png" alt="Choix de l'Aéroport" width="900" />

> Type d'information : choisir le type de données : METAR, ou METAR et TAF

<img src="../images/choix_metar.png" alt="Choix de l'Aéroport" width="900" />
