# Plugin Temperature

<img src="{{site.baseurl}}/plugin-temperature/{{site.img}}/temperature_icon.png" class="pluginLogo" width="100" />

## Documentation CSS

L'apparence du widget est définie dans le fichier `plugins/temperature/desktop/css/meteo_widget.css` (fichier identique dans les 3 plugins).

> Ce fichier est remplacé à chaque mise à jour du plugin : ne le modifiez pas. Mettez vos propres règles dans la personnalisation avancée de Jeedom (**Réglages → Système → Personnalisation avancée**, partie CSS), en reprenant les classes ci-dessous.

### Aperçu

Exemples du widget avec le thème clair puis le thème sombre de Jeedom :

> <img src="{{site.baseurl}}/plugin-temperature/{{site.img}}/temperature_widget.png" alt="Widget, thème clair" width="700" />

> <img src="{{site.baseurl}}/plugin-temperature/{{site.img}}/temperature_widget_dark.png" alt="Widget, thème sombre" width="700" />

### Images animées

Grande image de l'en-tête selon le type de calcul (animée dans le widget) :

| Type de calcul | Thème clair | Thème sombre |
| :------------- | :---------: | :----------: |
| Température ressentie | <img src="{{site.baseurl}}/plugin-temperature/{{site.img}}/widget_temperature.svg" alt="Température ressentie" width="60" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-temperature/{{site.img}}/widget_temperature_dark.svg" alt="Température ressentie" width="60" /></span> |

### Classes
Toutes les classes du widget commencent par `mtw-`.

| Classe | Élément du widget |
| :----- | :---------------- |
| `mtw-widget` | Racine du widget (toutes les règles commencent par `.mtw-widget`) |
| `mtw-mobile` | Racine du widget en version mobile |
| `mtw-hero` | En-tête : grande icône, type de calcul, valeurs principales, message |
| `mtw-art` | Emplacement de la grande image ou icône de l'en-tête |
| `mtw-img` | Image animée du type de calcul, avec la classe du type de calcul : `mtw-img-rosee`, `mtw-img-rosee_givre`, `mtw-img-givre`, `mtw-img-humidityabs`, `mtw-img-temperature` |
| `mtw-tendance` | Image animée de la tendance (calcul Tendance) |
| `mtw-ico` | Icône de l'en-tête quand il n'y a pas d'image, avec la classe du type de calcul : `mtw-ico-rosee`, `mtw-ico-rosee_givre`, `mtw-ico-givre`, `mtw-ico-humidityabs`, `mtw-ico-temperature`, `mtw-ico-tendance` ; `mtw-ico-unknown` : point d'interrogation (pas de donnée) |
| `mtw-type` | Nom du type de calcul |
| `mtw-big`, `mtw-biglabel` | Valeur principale et son nom |
| `mtw-msg` | Message (tendance, givre, confort) |
| `mtw-scale`, `mtw-scale-bar`, `mtw-scale-cursor` | Échelle de confort de la température ressentie (du froid au chaud) |
| `mtw-measures`, `mtw-chip`, `mtw-chip-value`, `mtw-chip-label` | Mesures choisies dans la configuration (température, humidité, pression, vent), sous l'en-tête, sur toute la largeur |
| `mtw-compass`, `mtw-dirtext` | Boussole et texte de la direction du vent |
| `mtw-alerts`, `mtw-alert`, `mtw-on` | Alertes ; `mtw-on` : alerte en cours |
| `mtw-level-info`, `mtw-level-frost`, `mtw-level-warning`, `mtw-level-danger` | Niveau de l'alerte : rosée, givre, préalerte Humidex, alerte Humidex |
| `mtw-tiles`, `mtw-tile`, `mtw-tile-value`, `mtw-tile-label` | Tuiles des autres résultats |
| `mtw-stats` | Statistiques (minimum, moyenne, maximum) |
| `mtw-trendicon`, `mtw-up`, `mtw-down` | Petite flèche de tendance d'une commande historisée |

Les images animées sont dans le dossier `plugins/temperature/core/template/img/animate` : `<calcul>.svg` pour le thème clair et `<calcul>_dark.svg` pour le thème sombre (changées aussitôt quand le thème de Jeedom change).

La taille de la grande image, de l'icône et de la valeur principale suit la largeur de la tuile (unités `cqw` : le contenu du widget, classe `mtw-body`, est un conteneur CSS). Tuile étroite (contenu de moins de 380 px) : image, espaces et libellés réduits ; moins de 280 px : image au-dessus des valeurs. Exemple pour fixer la taille :

La taille des textes suit aussi la largeur de la tuile : texte de base de 10 à 16 px (12 px pour un contenu de 340 px), et chaque texte est défini avec la variable `--mtw-u` (1 px pour un contenu de 340 px), par exemple `font-size: calc(11 * var(--mtw-u))`. Pour agrandir ou réduire tous les textes d'un coup, redéfinir la variable sur `.mtw-widget .mtw-body`, par exemple `.mtw-widget .mtw-body { --mtw-u: calc(clamp(12px, 4cqw, 18px) / 12); }`.

```css
.mtw-widget .mtw-img { width: 64px; height: 64px; }
.mtw-widget .mtw-ico { font-size: 52px; }
```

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
