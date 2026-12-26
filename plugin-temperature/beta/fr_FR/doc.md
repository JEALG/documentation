# Plugin Temperature

<img src="{{site.baseurl}}/plugin-temperature/{{site.img}}/temperature_icon.png" class="pluginLogo" width="100" />

## Documentation BETA

## Description

Ce plugin permet de calculer l'effet du vent sur la température ressentie, windchill (plutôt lorsque les températures sont basses), ainsi que l'effet d'inconfort provoqué par le taux d'humidité lorsque les températures sont élevées (humidex).

## Configuration

Le plugin ne comporte pas de configuration générale. Pour chaque équipement :

- **Recopie des mesures** (case "Recopier les données des paramètres dans les commandes") :

  - Cochée : recopie les mesures choisies (température, humidité, vitesse du vent) dans des commandes info de l'équipement.
  - Décochée (par défaut pour un nouvel équipement) : ces commandes ne sont pas créées, et celles déjà créées ne sont plus mises à jour (elles peuvent être supprimées). La valeur reste disponible dans la commande choisie.
  - À la mise à jour du plugin, la case est cochée pour les équipements qui avaient déjà ces commandes.

- La valeur actuelle de chaque commande choisie est affichée à droite du champ.

| Paramètre | Unité | Infos |
| :-------- | :---: | :---- |
| Température | °C | Obligatoire |
| Offset Température | °C | Facultatif, 0 par défaut : à ajuster en fonction des observations locales et de la position de la sonde |
| Humidité Relative | % | Obligatoire |
| Vitesse du Vent | km/h | Obligatoire ; une commande en m/s est convertie en km/h |
| Direction du Vent | ° ou N, NE, E... | Facultatif : sert uniquement au widget (boussole), pas aux calculs |
| Seuil Préalerte Humidex | °C | 30 °C par défaut |
| Seuil Alerte Haute Humidex | °C | 40 °C par défaut (seuil de danger) |

## Commandes créées

Une commande existante n'est jamais modifiée par le plugin : vos réglages (nom, affichage, historique) sont conservés.

| Commande | LogicalId | Unité | Affichée | Historisée |
| :------- | :-------- | :---: | :------: | :--------: |
| Pré Alerte Humidex | alert_1 |  | Oui | Non |
| Alerte Humidex | alert_2 |  | Oui | Non |
| Température ressentie | windchill | °C | Non | Non |
| Indice de Chaleur (Humidex) | humidex |  | Non | Non |
| Message | td |  | Oui | Non |
| Message numérique | td_num |  | Non | Non |
| Température (1) | temperature | °C | Non | Non |
| Humidité Relative (1) | humidityrel | % | Non | Non |
| Vitesse du Vent (1) | wind | km/h (2) | Non | Non |
| Rafraichir | refresh |  | Oui | |

(1) Commande créée et mise à jour seulement si la case de recopie est cochée.<br/>(2) Unité de la commande de vitesse du vent choisie (km/h si elle est en m/s, valeur convertie, ou sans unité).

## Températures ressenties

> Sources :
>
> - <a href="https://fr.m.wikipedia.org/wiki/Refroidissement_éolien#Calcul">https://fr.m.wikipedia.org/wiki/Refroidissement_éolien#Calcul</a>
> - <a href="http://www.meteo-mussidan.fr/hum.php">http://www.meteo-mussidan.fr/hum.php</a>

| Message numérique | Message                                                                                                            |
| :---------------: | :----------------------------------------------------------------------------------------------------------------- |
|     <b>-7</b>     | Danger ! Risque extrêmement élevé de gelures en moins de 2 minutes (voir note) et d\'hypothermie. Rester à l\'abri |
|     <b>-6</b>     | Risque très élevé de gelures en 2 à 5 minutes (voir note) sans protection intégrale ni activité                    |
|     <b>-5</b>     | Risque élevé de gelures en 5 à 10 minutes (voir note) de la peau exposée et d’hypothermie                          |
|     <b>-4</b>     | Risque modéré de gelures en 10 à 30 minutes de la peau exposée et d’hypothermie'                                   |
|     <b>-3</b>     | Faible risque de gelures et d’hypothermie                                                                          |
|     <b>-2</b>     | Faible risque de gelures                                                                                           |
|     <b>-1</b>     | Pas de risque de gelures ni d’hypothermie (pour une exposition normale)                                            |
|     <b>1</b>      | Sensation de frais ou de froid                                                                                     |
|     <b>2</b>      | Aucun inconfort                                                                                                    |
|     <b>3</b>      | Sensation de bien être                                                                                             |
|     <b>4</b>      | Sensation d'inconfort plus ou moins grande                                                                         |
|     <b>5</b>      | Sensation d'inconfort assez grande. Prudence. Ralentir certaines activités en plein air.                           |
|     <b>6</b>      | Sensation d'inconfort généralisée. Danger. Éviter les efforts.                                                     |
|     <b>7</b>      | Danger extrême. Arrêt de travail dans de nombreux domaines.                                                        |
|     <b>8</b>      | Coup de chaleur imminent (danger de mort).                                                                         |

## Widget de l'équipement

Chaque équipement est affiché avec le widget du plugin (Dashboard et mobile). Ce widget est le même dans les plugins Rosée, Tendance Baro et Température : grande icône du type de calcul, valeurs principales et message, mesures choisies dans la configuration (sauf les seuils et l'offset), alertes et résultats.

- Le widget est utilisé quand la case "Template de widget" est cochée dans la configuration avancée de l'équipement (onglet Affichage). Elle est cochée par défaut. Case décochée : affichage standard de Jeedom.
- Commande historisée : un clic sur sa valeur ouvre l'historique, et une petite flèche indique la tendance (hausse, baisse ou stable).
- Les statistiques (minimum | moyenne | maximum) sont affichées si l'option "Afficher statistiques sur les widgets" de Jeedom est active et si la case "Afficher les statistiques" de la commande est cochée.
- Un point d'interrogation gris remplace l'icône tant qu'il n'y a pas de donnée.

### Fichier CSS du widget

L'apparence du widget est définie dans le fichier `plugins/temperature/desktop/css/meteo_widget.css` (fichier identique dans les 3 plugins).

> Ce fichier est remplacé à chaque mise à jour du plugin : ne le modifiez pas. Mettez vos propres règles dans la personnalisation avancée de Jeedom (**Réglages → Système → Personnalisation avancée**, partie CSS), en reprenant les classes ci-dessous.

Toutes les classes du widget commencent par `mtw-`.

| Classe | Élément du widget |
| :----- | :---------------- |
| `mtw-widget` | Racine du widget (toutes les règles commencent par `.mtw-widget`) |
| `mtw-mobile` | Racine du widget en version mobile |
| `mtw-hero` | En-tête : grande icône, type de calcul, valeurs principales, message |
| `mtw-ico` | Grande icône de l'en-tête, avec la classe du type de calcul : `mtw-ico-rosee`, `mtw-ico-rosee_givre`, `mtw-ico-givre`, `mtw-ico-humidityabs`, `mtw-ico-temperature`, `mtw-ico-tendance` ; `mtw-ico-unknown` : point d'interrogation (pas de donnée) |
| `mtw-type` | Nom du type de calcul |
| `mtw-big`, `mtw-biglabel` | Valeur principale et son nom |
| `mtw-msg` | Message (tendance, givre, confort) |
| `mtw-scale`, `mtw-scale-bar`, `mtw-scale-cursor` | Échelle de confort de la température ressentie (du froid au chaud) |
| `mtw-measures`, `mtw-chip`, `mtw-chip-value`, `mtw-chip-label` | Mesures choisies dans la configuration (température, humidité, pression, vent) |
| `mtw-compass`, `mtw-dirtext` | Boussole et texte de la direction du vent |
| `mtw-alerts`, `mtw-alert`, `mtw-on` | Alertes ; `mtw-on` : alerte en cours |
| `mtw-level-info`, `mtw-level-frost`, `mtw-level-warning`, `mtw-level-danger` | Niveau de l'alerte : rosée, givre, préalerte Humidex, alerte Humidex |
| `mtw-tiles`, `mtw-tile`, `mtw-tile-value`, `mtw-tile-label` | Tuiles des autres résultats |
| `mtw-stats` | Statistiques (minimum, moyenne, maximum) |
| `mtw-trendicon`, `mtw-up`, `mtw-down` | Petite flèche de tendance d'une commande historisée |

La couleur d'une alerte en cours est la variable `--mtw-alert` de son niveau.

Exemples de règles pour la personnalisation avancée :

```css
/* Valeur principale plus grande */
.mtw-widget .mtw-big { font-size: 36px; }
/* Alerte rosée en cours en bleu */
.mtw-widget .mtw-level-info { --mtw-alert: rgb(60, 140, 220); }
/* Tuiles sans fond */
.mtw-widget .mtw-tile { background: none; }
/* Règle pour les équipements de ce plugin seulement */
.mtw-widget[data-eqType="temperature"] .mtw-msg { font-style: italic; }
```

## Fréquence des calculs

La fréquence des calculs se règle dans la page de configuration du plugin (partie Fonctionnalités) : toutes les 5, 10, 15 ou 30 minutes, ou toutes les heures. Par défaut : toutes les 30 minutes.

- Seuls les équipements actifs sont calculés ; l'erreur d'un équipement (réglage vide par exemple) n'empêche pas le calcul des suivants.
- La tâche horaire est désactivée automatiquement si la tâche toutes les 30 minutes est active.
- La commande Rafraichir de l'équipement lance le calcul immédiatement.
