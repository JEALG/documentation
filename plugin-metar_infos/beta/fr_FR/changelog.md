# Plugin Metar Infos

<img src="{{site.baseurl}}/plugin-metar_infos/{{site.img}}/metar_infos_icon.png" class="pluginLogo" width="100" />

## Info Changelog BETA

### Important

> **_Pour rappel_**, s'il n'y a pas d'information sur la mise à jour, c'est que celle-ci concerne uniquement de la mise à jour de documentation, de traduction ou de corrections de bugs mineurs.

### Info

> Ce changelog est hébergé provisoirement en attendant la remise en service du site officiel

## 2026

### 26/12/2026

- Prévisions TAF : conditions principales du TAF ajoutées (vent, visibilité, nuages sur toute la période), heure de fin de chaque période, probabilité (PROB30, PROB40), vent et rafales des évolutions ; texte en double retiré (ex. "Brouillard, Brouillard")
- TAF : températures maxi et mini prévues = plus haute et plus basse de toutes les valeurs du TAF (au lieu de la première) ; "TAF" en double au début du TAF brut retiré
- Widget : "Autres informations" dans un bloc replié (clic sur le titre pour l'ouvrir) avec le nombre d'informations présentes ; "Aucune" si l'information n'est pas dans le METAR
- Widget : vent de direction variable (VRB) affiché "Variable" (au lieu de 0°) ; visibilité minimale masquée quand elle n'est pas dans le METAR
- Commandes renommées sans apostrophe (retirée par Jeedom) : Vent variable mini, Vent variable maxi, Âge observation ; renommage des commandes existantes à la mise à jour du plugin
- Logs : une seule valeur par paramètre sur la ligne d'un élément du METAR ; score météo final affiché
- Nouvelles commandes : température ressentie, CAVOK, visibilité minimale et sa direction, vent variable (plage de direction), portée visuelle de piste, état des pistes, cisaillement du vent, temps récent, remarques, âge de l'observation ; TAF : début et fin de validité, températures maxi / mini prévues. Elles sont ajoutées aux équipements existants à la mise à jour du plugin (ou en sauvegardant l'équipement) et affichées dans le widget
- Images du thème clair : nuages gris plus foncés avec un contour, pour être bien visibles sur fond clair
- Widget : mesures présentées comme les plugins Rosée, Température et Tendance Baro (icône colorée, valeur, nom) ; vent affiché avec une boussole (direction et degrés)
- Nouveau widget de l'équipement (Dashboard et mobile) : image animée du temps, aéroport, état du ciel, température, mesures, vent avec flèche, nuages, score météo, bulletin, prévisions TAF, données brutes ; taille adaptée à la largeur de la tuile ; classes CSS décrites dans la Documentation CSS
- Images animées pour le thème sombre : nuages gris avec le thème clair (invisibles auparavant sur fond clair), nuages blancs avec le thème sombre, aussi pour le widget de la commande "Icône météo"
- Page de l'équipement : JavaScript sans jQuery (core 4.6)
- Traductions du décodage : épaisseur et étendue des dépôts sur piste, moins, de / jusqu'à (prévisions), cumulus / cumulonimbus et contamination traduits ; plus de seconde traduction de textes déjà traduits
- PHP 8 : TAF sans prévisions ou sans station lu sans avertissement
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