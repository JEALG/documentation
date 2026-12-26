# Plugin Metar Infos

<img src="{{site.baseurl}}/plugin-metar_infos/{{site.img}}/metar_infos_icon.png" class="pluginLogo" width="100" />

## Info Changelog BETA

### Important

> **_Pour rappel_**, s'il n'y a pas d'information sur la mise à jour, c'est que celle-ci concerne uniquement de la mise à jour de documentation, de traduction ou de corrections de bugs mineurs.

### Info

> Ce changelog est hébergé provisoirement en attendant la remise en service du site officiel

## 2026

### 26/12/2026

- Création des commandes depuis un fichier de description (core/config/json/cmd/Metar_infos.json), comme les plugins Rosée, Tendance Baro, Température et Horoscope ; les commandes TAF sont créées seulement pour le type "Observations (METAR) + Prévisions (TAF)"
- Mise à jour du plugin : le nom, l'icône, le widget et les valeurs min/max des commandes ne sont plus remplacés à chaque mise à jour (réglages de l'utilisateur conservés) ; seules les anciennes corrections sont appliquées si besoin (TAF valide, conversion du vent en km/h)
- TAF : la période de validité (ex. 2609/2715 = du 26 à 09:00 au 27 à 15:00 UTC) est décodée au lieu d'être signalée comme un élément inconnu dans le log
- Nouvel équipement : type d'informations "Observations (METAR)" sélectionné par défaut
- Logs harmonisés avec les autres plugins (blocs Mise à jour et Création des commandes, décodage du METAR au niveau debug, une seule ligne par élément du METAR avec les méthodes essayées et les valeurs trouvées) ; erreur d'un équipement ajoutée au log sans bloquer la mise à jour des suivants
- Informations pour Community : équipements désactivés et code OACI indiqués
- Téléchargement des METAR et TAF avec la fonction HTTP du core Jeedom (com_http) ; une station inconnue (erreur HTTP) est maintenant signalée comme une erreur de téléchargement

### 19/12/2026

- Configuration Clef API : Désactivation et accès restreint
- Core mini : 4.6
- Debian Mini : 12
- Suppression code pour Core 3.x

### 29/08/2026

- Déplacement documentation beta