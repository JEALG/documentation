# Plugin Metar Infos

<img src="{{site.baseurl}}/plugin-metar_infos/{{site.img}}/metar_infos_icon.png" class="pluginLogo" width="100" />

## Important

> - **_Pour rappel_**, s'il n'y a pas d'information sur la mise à jour, c'est qu'elle concerne uniquement la documentation, les traductions ou des corrections de bugs mineurs.
> - La version minimale du core Jeedom requise passe à la {{ site.data.versions.core_min }}.
> - La version minimale de Debian requise passe à la {{ site.data.versions.debian_min }}.
>
> - **_Autres infos_** : ce changelog est hébergé provisoirement en attendant la remise en service du site officiel.

## Info Changelog

## 2027

### 02/01/2027

- Mise à jour de(s) widget(s)

## 2026

### 30/12/2026

- Widget : taille des textes adaptée à la largeur de la tuile (texte de base de 10 à 16 px) ; tuile étroite : température sous l'aéroport si la place manque, schéma des nuages au-dessus des couches
- Commande "Etat du ciel" renommée "État du ciel" ; renommage de la commande existante à la mise à jour du plugin, sauf si son nom a été modifié
- Correction : direction du vent bloquée à 360° (et autres commandes à valeur fixe) sur les équipements créés avec d'anciennes versions : formule de calcul réduite à un nombre (ex. 360) supprimée à la mise à jour du plugin, les formules de l'utilisateur sont conservées
- Correction : widget figé après un redessin (anciennes valeurs réaffichées, mises à jour en direct ignorées jusqu'au rechargement de la page)
- Prévisions TAF : conditions principales du TAF ajoutées (vent, visibilité, nuages sur toute la période), heure de fin de chaque période, probabilité (PROB30, PROB40), vent et rafales des évolutions ; texte en double retiré (ex. "Brouillard, Brouillard")
- TAF : températures maxi et mini prévues = plus haute et plus basse de toutes les valeurs du TAF (au lieu de la première) ; "TAF" en double au début du TAF brut retiré
- Widget : "Autres informations" dans un bloc replié (clic sur le titre pour l'ouvrir) avec le nombre d'informations présentes ; "Aucune" si l'information n'est pas dans le METAR
- Widget : vent de direction variable (VRB) affiché "Variable" (au lieu de 0°) ; visibilité minimale masquée quand elle n'est pas dans le METAR
- Commandes renommées sans apostrophe (retirée par Jeedom) : Vent variable mini, Vent variable maxi, Âge observation ; renommage des commandes existantes à la mise à jour du plugin
- Logs : une seule valeur par paramètre sur la ligne d'un élément du METAR ; score météo final affiché
- Bulletin météo : vent de direction variable (VRB) indiqué, plage de variation du vent dans le bon ordre (de ... et ...), double espace avant km/h retiré
- Widget : lien Lire la suite affiché quand le texte est coupé, période du TAF sous la forme "26 à 15h - 27 à 21h", nombres sans séparateur de milliers (1029 hPa)
- Widget : la case "Afficher" des commandes est respectée (donnée décochée masquée). Les commandes affichées par le widget sont cochées à la création et, une seule fois, à la mise à jour du plugin (sauf Remarques, masquée par défaut)
- Temps présent : intensité après le phénomène ("Bruine (faible)" au lieu de "Il y a de faibles bruine", "à proximité" pour VC, "Pluie et bruine" pour plusieurs phénomènes)
- Liste des aéroports mise à jour depuis la NOAA (5645 stations METAR actives dans 226 pays) : choix du pays puis de l'aéroport, aéroports avec prévisions marqués TAF, pays affichés dans la langue de Jeedom. Type "METAR + TAF" impossible pour un aéroport sans prévisions TAF (METAR choisi automatiquement)
- Widget : schéma de la hauteur des nuages (couches dessinées à leur hauteur au-dessus du sol) et titre "Score météo" avec son échelle
- Widget : validité du METAR et du TAF affichée (badges verts ou rouges) ; commandes METAR valide et TAF valide cochées "Afficher" (une seule fois à la mise à jour)
- Téléchargement en https et contrôle du contenu reçu (station et type METAR/TAF demandés, nouvelle tentative sinon) : plus de données d'une autre station ou d'un autre type
- Configuration : la liste Pays / Aéroport suit le code OACI saisi à la main (son pays et son aéroport, ou "hors liste") ; données mises à jour à chaque enregistrement
- Widget : dates du METAR et du TAF (avec leur âge) dans "Autres informations", date du TAF dans la langue de Jeedom
- Nuages : hauteur exacte dans les textes (152 mètres au lieu de 150), identique à la commande Altitude Nuages
- TAF : en-tête "TAF AMD" (ou COR) répété retiré, phénomènes et couches de nuages en minuscules dans les prévisions
- Nouvelles commandes : température ressentie, CAVOK, visibilité minimale et sa direction, vent variable (plage de direction), portée visuelle de piste, état des pistes, cisaillement du vent, temps récent, remarques, âge de l'observation ; TAF : début et fin de validité, températures maxi / mini prévues. Elles sont ajoutées aux équipements existants à la mise à jour du plugin (ou en sauvegardant l'équipement) et affichées dans le widget
- Images du thème clair : nuages gris plus foncés avec un contour, pour être bien visibles sur fond clair
- Widget : mesures présentées comme les plugins Rosée, Température et Tendance Baro (icône colorée, valeur, nom) ; vent affiché avec une boussole (direction et degrés)
- Nouveau widget de l'équipement (Dashboard et mobile) : image animée du temps, aéroport, état du ciel, température, mesures, vent avec flèche, nuages, score météo, bulletin, prévisions TAF, données brutes ; taille adaptée à la largeur de la tuile ; classes CSS décrites dans la Documentation CSS
- Images animées pour le thème sombre : nuages gris avec le thème clair (invisibles auparavant sur fond clair), nuages blancs avec le thème sombre, aussi pour le widget de la commande "Icône météo"
- Page de l'équipement : JavaScript sans jQuery (core 4.5)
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
- Core mini : 4.5
- Debian Mini : 12
- Suppression code pour Core 3.x

### 30/08/2026

- Déplacement documentation beta et traduction

### 06/03/2026

- Amélioration mise à jour du plugin

## 2025

### 26/01/2025

- Mise à jour lien documentation
- Amélioration log pour les problèmes de téléchargement des données
- Contrôle TAF Valide avant de faire les mises à jour des données TAF

## 2024

### 28/12/2024

- Amélioration log
- Mise à jour icône plugin
- Mise à jour screen pour le market

### 25/11/2024

- Conversion des rafales de vent en km/h
- Ajout rafales de vent pour les nouveaux équipements (Pour les anciens équipements, il suffit d'enregistrer celui-ci)
- Ajout Widget mobile sur la commande "Icône météo"
- Ajout icône pour la commande point de rosée

### 22/11/2024

- Ajout image neige pour le widget

### 13/11/2024

- Remplacement du widget "Badge" par le widget "Line" (cela s'applique uniquement sur les nouveaux équipements) [https://community.jeedom.com/t/affichage-nouveau-plugin-metar-infos-sur-mobile/133685](https://community.jeedom.com/t/affichage-nouveau-plugin-metar-infos-sur-mobile/133685)

### 12/11/2024

- Correction max de la commande "Direction du Vent (degré)"

### 04/11/2024

- Amélioration messages vocaux [https://community.jeedom.com/t/bug-humidite/133056](https://community.jeedom.com/t/bug-humidite/133056)

### 03/11/2024

- Amélioration messages vocaux [https://community.jeedom.com/t/bug-humidite/133056](https://community.jeedom.com/t/bug-humidite/133056)
- Correction de bug refresh équipement merci @jpty

### 01/11/2024

- Correction min/max humidité [https://community.jeedom.com/t/bug-humidite/133056](https://community.jeedom.com/t/bug-humidite/133056)
- Correction conversion vitesse du vent
- Suppression des parenthèses sur les messages vocaux[https://community.jeedom.com/t/bug-humidite/133056/4](https://community.jeedom.com/t/bug-humidite/133056/4)
- Traduction en français de la date pour les commandes "Bulletin météo" et "Heure locale du télégramme"

### 27/10/2024

- Amélioration du bulletin météo vocal [https://community.jeedom.com/t/demande-damelioration-de-ce-super-plugin/132881](https://community.jeedom.com/t/demande-damelioration-de-ce-super-plugin/132881)

### 05/10/2024

- Ajout image FOG nécessaire pour le widget

### 24/09/2024

- Correction des warning PHP 8
- Reprise des textes des prévisions
- Ajout des min/max/unité des commandes numériques
- Correction de bug merci @jpty [https://community.jeedom.com/t/error-debian-12-php8/127613](https://community.jeedom.com/t/error-debian-12-php8/127613)
- Nettoyage du code
- Ajout des traductions
- Correction des crons
- Mise à jour des noms des commandes (Update + Nouveau) => Intégration traduction
- Ajout commande "icône météo" => Merci @Phpvarious + ajout widget
- Suppression commande tendance
- Mise à jour code ICAO (typo)
- Reprise de l'ensemble des mises à jours des commandes => Merci @Phpvarious
- Amélioration des logs
- Changement du logicalId pour la commande "TAF valide" de "TAFvalide" à "tafvalide"

> **Attention : Il faut enregistrer les équipements pour avoir les dernières corrections ou ajout de commande.**
>
> **Version mini du Core V4.3**

### 05/02/2024

- Suppression lien community suite changement core 4.4
- Amélioration affichage sous tableau

### 14/01/2024

- Amélioration pour core V4.4

### 08/01/2024

- Correction Bug liste déroulante : Choix de l'Aéroport

### 01/01/2024

- Amélioration info vers Community pour le Core 4.4
- Typo
- Correction Warning PHP 8

## 2023

### 02/06/2024

- Ajout lien vers Community

### 02/04/2024

- Support Core 4.4