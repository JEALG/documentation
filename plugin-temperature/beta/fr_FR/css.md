# Plugin Temperature

<img src="{{site.baseurl}}/plugin-temperature/{{site.img}}/temperature_icon.png" class="pluginLogo" width="100" />

## Documentation CSS BETA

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
