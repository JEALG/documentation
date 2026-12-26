# Plugin Tendance Baro

<img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/baro_icon.png" class="pluginLogo" width="100" />

## Documentation BETA

## Description

Ce plugin permet de calculer la tendance météo à venir en se basant sur les évolutions de la pression atmosphérique des dernières heures.

## Configuration

Le plugin ne comporte pas de configuration générale. Pour chaque équipement :

- **Recopie de la mesure** (case "Recopier la donnée du paramètre dans la commande") :

  - Cochée : recopie la pression atmosphérique choisie dans une commande info de l'équipement.
  - Décochée (par défaut pour un nouvel équipement) : cette commande n'est pas créée, et celle déjà créée n'est plus mise à jour (elle peut être supprimée). La valeur reste disponible dans la commande choisie.
  - À la mise à jour du plugin, la case est cochée pour les équipements qui avaient déjà cette commande.

- La valeur actuelle de chaque commande choisie est affichée à droite du champ.
- Pour la pression atmosphérique, une coche verte indique que l'historique de la commande est actif, une croix rouge qu'il ne l'est pas : la tendance a besoin de l'historique.

| Paramètre | Unité | Infos |
| :-------- | :---: | :---- |
| Pression Atmosphérique | hPa | Obligatoire : commande historisée, avec "Répéter les valeurs identiques" sur Oui |

## Commandes créées

Une commande existante n'est jamais modifiée par le plugin : vos réglages (nom, affichage, historique) sont conservés.

| Commande | LogicalId | Unité | Affichée | Historisée |
| :------- | :-------- | :---: | :------: | :--------: |
| dPdT | dPdT | hPa/h | Non | Non |
| Pression Atmosphérique (1) | pressure | hPa | Non | Non |
| Tendance | td |  | Oui | Non |
| Tendance numérique | td_num |  | Oui | Oui |
| Rafraichir | refresh |  | Oui | |

(1) Commande créée et mise à jour seulement si la case de recopie est cochée.

## Tendance Météo

> Sources :
>
> - <a href="http://www.freescale.com/files/sensors/doc/app_note/AN3914.pdf">http://www.freescale.com/files/sensors/doc/app_note/AN3914.pdf</a>
> - <a href="https://www.parallax.com/sites/default/files/downloads/29124-Altimeter-Application-Note-501.pdf">https://www.parallax.com/sites/default/files/downloads/29124-Altimeter-Application-Note-501.pdf</a>

La tendance est calculée avec l'historique de la pression atmosphérique : dernière mesure, mesures 2 h et 4 h plus tôt. La commande de pression doit donc être historisée.

> Si l'historique est incomplet (par exemple juste après l'activation de l'historique), la tendance et la tendance numérique ne sont pas mises à jour : il faut attendre 4 h d'historique.

Le plugin calcule 6 niveaux d'information. L'icône suit le thème de Jeedom (clair ou sombre) :

|  Niveau  | Tendance | Thème clair | Thème sombre |
| :------: | :------- | :---------: | :----------: |
| <b>0</b> | Forte dégradation, instable | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_0_light.svg" alt="Tendance 0" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_0_dark.svg" alt="Tendance 0" width="40" /></span> |
| <b>1</b> | Dégradation, mauvais temps durable | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_1_light.svg" alt="Tendance 1" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_1_dark.svg" alt="Tendance 1" width="40" /></span> |
| <b>2</b> | Lente dégradation, temps stable | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_2_light.svg" alt="Tendance 2" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_2_dark.svg" alt="Tendance 2" width="40" /></span> |
| <b>3</b> | Lente amélioration, temps stable | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_3_light.svg" alt="Tendance 3" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_3_dark.svg" alt="Tendance 3" width="40" /></span> |
| <b>4</b> | Amélioration, beau temps durable | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_4_light.svg" alt="Tendance 4" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_4_dark.svg" alt="Tendance 4" width="40" /></span> |
| <b>5</b> | Forte embellie, instable | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_5_light.svg" alt="Tendance 5" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_5_dark.svg" alt="Tendance 5" width="40" /></span> |

Le plugin met à disposition deux widgets de commande pour la tendance numérique :

> - Baro/Tendance : icône 40x40 (widget par défaut)
> - Baro/Tendance 80x80 : icône 80x80

## Widget de l'équipement

Chaque équipement est affiché avec le widget du plugin (Dashboard et mobile). Ce widget est le même dans les plugins Rosée, Tendance Baro et Température : grande icône du type de calcul, valeurs principales et message, mesures choisies dans la configuration (sauf les seuils et l'offset), alertes et résultats.

- Le widget est utilisé quand la case "Template de widget" est cochée dans la configuration avancée de l'équipement (onglet Affichage). Elle est cochée par défaut. Case décochée : affichage standard de Jeedom.
- Commande historisée : un clic sur sa valeur ouvre l'historique, et une petite flèche indique la tendance (hausse, baisse ou stable).
- Les statistiques (minimum | moyenne | maximum) sont affichées si l'option "Afficher statistiques sur les widgets" de Jeedom est active et si la case "Afficher les statistiques" de la commande est cochée.
- Un point d'interrogation gris remplace l'icône tant qu'il n'y a pas de donnée.

### Fichier CSS du widget

L'apparence du widget est définie dans le fichier `plugins/baro/desktop/css/meteo_widget.css` (fichier identique dans les 3 plugins).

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
.mtw-widget[data-eqType="baro"] .mtw-msg { font-style: italic; }
```

## Fréquence des calculs

La fréquence des calculs se règle dans la page de configuration du plugin (partie Fonctionnalités) : toutes les 5, 10, 15 ou 30 minutes, ou toutes les heures. Par défaut : toutes les 30 minutes.

- Seuls les équipements actifs sont calculés ; l'erreur d'un équipement (réglage vide par exemple) n'empêche pas le calcul des suivants.
- La tâche horaire est désactivée automatiquement si la tâche toutes les 30 minutes est active.
- La commande Rafraichir de l'équipement lance le calcul immédiatement.
