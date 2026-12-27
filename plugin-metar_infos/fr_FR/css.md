# Plugin Metar Infos

<img src="{{site.baseurl}}/plugin-metar_infos/{{site.img}}/metar_infos_icon.png" class="pluginLogo" width="100" />

## Documentation CSS

### Widget de l'équipement

Chaque équipement est affiché avec le widget du plugin (Dashboard et mobile) :

- en-tête : image animée du temps (version claire ou sombre selon le thème de Jeedom, changée aussitôt quand le thème change), nom de l'aéroport et code OACI, état du ciel, heure de l'observation (son âge en infobulle), badge CAVOK, température et température ressentie (si elle est différente) ; "METAR non valide" si la dernière observation n'est pas valide ;
- mesures : humidité, point de rosée, pression, visibilité (et visibilité minimale avec sa direction), vent (boussole avec la flèche dans le sens où va le vent, direction et degrés, vitesse, plage de direction si le vent est variable), rafales (seulement s'il y en a) ;
- nuages : jusqu'à 3 couches avec leur altitude ;
- score météo : barre de 0 (ciel bleu) à 14 (déluge) ;
- **Autres informations** : bloc replié (un clic sur son titre l'ouvre ou le ferme, choix gardé par le navigateur), avec le nombre d'informations présentes dans le METAR : temps récent, état des pistes, portée visuelle de piste, cisaillement du vent, remarques ("Aucune" si l'information n'est pas dans le METAR) ;
- bulletin météo, limité à quelques lignes (**Lire la suite** affiche le texte entier) ;
- prévisions (TAF) avec leur période de validité et les températures maxi / mini prévues, pour le type "Observations (METAR) + Prévisions (TAF)" ;
- **Données brutes** : affiche le METAR (et le TAF) reçus ; source des données (NOAA).

Le widget respecte la case "Afficher" des commandes : une commande décochée n'est pas affichée sur le widget (sa case, sa ligne ou son bloc est masqué). Les commandes de calcul (validité du METAR et du TAF, direction du vent en texte, heure UTC, date du TAF, plage du vent variable, direction de la visibilité minimale) restent utilisées même décochées. La commande "Remarques" (partie RMK du METAR, surtout utilisée aux États-Unis) est décochée par défaut. Il est utilisé quand la case "Template de widget" est cochée dans la configuration avancée de l'équipement (onglet Affichage). Elle est cochée par défaut. Case décochée : affichage standard de Jeedom, commande par commande.

La taille de l'image et de la température suit la largeur de la tuile.

> <img src="{{site.baseurl}}/plugin-metar_infos/{{site.img}}/metar_widget.png" alt="Widget, thème clair" width="700" />

> <img src="{{site.baseurl}}/plugin-metar_infos/{{site.img}}/metar_widget_dark.png" alt="Widget, thème sombre" width="700" />

### Images animées

Les images du temps sont dans le dossier `plugins/Metar_infos/core/template/images/animate` : `<nom>.svg` pour le thème clair (nuages gris avec un contour) et `<nom>_dark.svg` pour le thème sombre (nuages blancs). Elles sont aussi utilisées par le widget de la commande "Icône météo" (affichage standard).

| Image | Temps |
| :---- | :---- |
| `sunny`, `sunny-n` | Ciel clair (jour, nuit) |
| `few`, `few-n` | Quelques nuages |
| `scattered`, `scattered-n` | Nuages épars |
| `broken`, `broken-n` | Nuages fragmentés |
| `overcast` | Ciel couvert |
| `haze`, `haze-n` | Brume |
| `fog` | Brouillard |
| `drizzle` | Bruine |
| `rain` | Pluie |
| `snow` | Neige |

### Fichier CSS du widget

L'apparence du widget est définie dans le fichier `plugins/Metar_infos/desktop/css/Metar_infos_widget.css`.

> Ce fichier est remplacé à chaque mise à jour du plugin : ne le modifiez pas. Mettez vos propres règles dans la personnalisation avancée de Jeedom (**Réglages → Système → Personnalisation avancée**, partie CSS), en reprenant les classes ci-dessous.

Toutes les classes du widget commencent par `mtr-`.

| Classe | Élément du widget |
| :----- | :---------------- |
| `mtr-widget` | Racine du widget (toutes les règles commencent par `.mtr-widget`) |
| `mtr-mobile` | Racine du widget en version mobile |
| `mtr-invalid` | Racine du widget quand le METAR n'est pas valide (en-tête et mesures estompés) |
| `mtr-body` | Contenu du widget, sous le titre |
| `mtr-hero`, `mtr-art`, `mtr-img` | En-tête, cercle et image animée du temps |
| `mtr-main` | Partie texte de l'en-tête |
| `mtr-name`, `mtr-code` | Nom de l'aéroport et code OACI |
| `mtr-sky` | État du ciel |
| `mtr-badges`, `mtr-badge`, `mtr-badge-time`, `mtr-badge-cavok`, `mtr-badge-valid`, `mtr-badge-invalid` | Badges : heure de l'observation, CAVOK, METAR valide (vert), METAR non valide (rouge) |
| `mtr-taf-state` | Prévisions : badge de validité du TAF à côté du titre (vert : valide, rouge : non valide) |
| `mtr-tempbox`, `mtr-temp`, `mtr-feels` | Bloc température, température, température ressentie |
| `mtr-grid`, `mtr-chip`, `mtr-chip-icon`, `mtr-chip-value`, `mtr-chip-label`, `mtr-chip-sub` | Mesures : grille, case, icône colorée, valeur, nom, information complémentaire (visibilité minimale, vent variable) |
| `mtr-wind`, `mtr-wind-text` | Case du vent, vitesse |
| `mtr-dirbox`, `mtr-compass`, `mtr-compass-n`, `mtr-compass-ring`, `mtr-compass-needle`, `mtr-dirtext` | Boussole du vent : bloc, boussole, lettre N, cercle, flèche dans le sens où va le vent, direction et degrés |
| `mtr-clouds`, `mtr-clouds-head`, `mtr-layers`, `mtr-layer`, `mtr-layer-text`, `mtr-layer-alt` | Nuages : bloc, titre, couches, description et altitude |
| `mtr-clouds-body`, `mtr-cloud-scale`, `mtr-cloud-ground`, `mtr-cloud-mark`, `mtr-cloud-mark-alt` | Nuages : schéma de la hauteur des couches (sol en bas, chaque couche à sa hauteur avec son altitude) |
| `mtr-none` | Texte absent (message en italique) |
| `mtr-score-head`, `mtr-score-hint` | Score météo : titre et échelle (0 : ciel bleu, 14 : déluge) |
| `mtr-score`, `mtr-score-bar`, `mtr-score-fill`, `mtr-score-value` | Score météo : barre, partie remplie, valeur |
| `mtr-details-head`, `mtr-details-chevron`, `mtr-details-title`, `mtr-details-count`, `mtr-details-some`, `mtr-details-list` | Autres informations : titre cliquable, flèche, texte du titre, nombre d'informations présentes (`mtr-details-some` : au moins une), liste ; `mtr-open` sur `mtr-details` : bloc ouvert |
| `mtr-details`, `mtr-detail`, `mtr-detail-last`, `mtr-detail-label`, `mtr-detail-value` | Autres informations : bloc, ligne (`mtr-detail-date` pour les dates : `mtr-detail-metar-date`, `mtr-detail-taf-date` ; `mtr-detail-temps_recent`, `mtr-detail-pistes`, `mtr-detail-rvr`, `mtr-detail-cisaillement`, `mtr-detail-remarques`), dernière ligne, nom, valeur (`mtr-none` : "Aucune") |
| `mtr-card`, `mtr-card-head`, `mtr-card-title` | Cadre d'un texte, en-tête et titre |
| `mtr-bulletin`, `mtr-taf`, `mtr-taf-temps` | Bulletin météo, prévisions (TAF), températures maxi / mini prévues |
| `mtr-text`, `mtr-clamp`, `mtr-open` | Texte ; limité à quelques lignes ; `mtr-open` : texte entier |
| `mtr-link` | Liens Lire la suite / Réduire, Données brutes |
| `mtr-foot`, `mtr-raw`, `mtr-source` | Pied du widget, données brutes, source |

La couleur d'accent est la variable `--mtr-c1`. La taille de l'image (`mtr-art`), de la température et des valeurs suit la largeur de la tuile (unités `cqw` : `mtr-body` est un conteneur CSS).

Tuile étroite (contenu de moins de 320 px) : la température passe sous l'aéroport si la place manque et le schéma des nuages passe au-dessus des couches. La taille des textes suit aussi la largeur de la tuile : texte de base de 10 à 16 px (12 px pour un contenu de 340 px), et chaque texte est défini avec la variable `--mtr-u` (1 px pour un contenu de 340 px), par exemple `font-size: calc(11 * var(--mtr-u))`. Pour agrandir ou réduire tous les textes d'un coup, redéfinir la variable sur `.mtr-widget .mtr-body`, par exemple `.mtr-widget .mtr-body { --mtr-u: calc(clamp(12px, 4cqw, 18px) / 12); }`.

Exemples de règles pour la personnalisation avancée :

```css
/* Température en orange */
.mtr-widget .mtr-temp { color: rgb(240, 140, 50); }
/* Image du temps de taille fixe */
.mtr-widget .mtr-art { width: 70px; height: 70px; }
/* Sans le score météo */
.mtr-widget .mtr-score, .mtr-widget .mtr-score-head { display: none; }
/* Sans le schéma de la hauteur des nuages */
.mtr-widget .mtr-cloud-scale { display: none !important; }
```
