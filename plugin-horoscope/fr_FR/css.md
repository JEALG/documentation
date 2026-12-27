# Plugin Horoscope

<img src="{{site.baseurl}}/plugin-horoscope/{{site.img}}/horoscope_icon.png" class="pluginLogo" width="100" />

## Documentation CSS

L'apparence du widget est définie dans le fichier `plugins/horoscope/desktop/css/horoscope_widget.css`.

> Ce fichier est remplacé à chaque mise à jour du plugin : ne le modifiez pas. Mettez vos propres règles dans la personnalisation avancée de Jeedom (**Réglages → Système → Personnalisation avancée**, partie CSS), en reprenant les classes ci-dessous.

Toutes les classes du widget commencent par `hrw-`.

| Classe | Élément du widget |
| :----- | :---------------- |
| `hrw-widget` | Racine du widget (toutes les règles commencent par `.hrw-widget`) |
| `hrw-mobile` | Racine du widget en version mobile |
| `hrw-body` | Contenu du widget, sous le titre |
| `hrw-feu`, `hrw-terre`, `hrw-air`, `hrw-eau` | Élément du signe (sur la racine du widget) |
| `hrw-hero`, `hrw-art`, `hrw-img` | En-tête, cercle et image du signe |
| `hrw-main` | Partie texte de l'en-tête (nom, dates, badges) |
| `hrw-name`, `hrw-dates` | Nom et dates du signe |
| `hrw-badges`, `hrw-badge`, `hrw-badge-element`, `hrw-badge-date` | Badges : élément, période, date |
| `hrw-card`, `hrw-text` | Cadre et texte de l'horoscope |
| `hrw-none` | Texte de l'horoscope absent (message en italique) |
| `hrw-clamp`, `hrw-open` | Texte limité à quelques lignes ; `hrw-open` : texte entier |
| `hrw-link`, `hrw-swap` | Liens Lire la suite / Réduire, Texte original / Traduction |
| `hrw-tools` | Ligne des liens sous le texte |
| `hrw-lucky`, `hrw-lucky-head`, `hrw-lucky-icon`, `hrw-lucky-numbers`, `hrw-num`, `hrw-lucky-color`, `hrw-color-dot`, `hrw-color-name` | Chance du jour : bloc, titre, étoile, nombres, couleur |
| `hrw-moon`, `hrw-moon-head`, `hrw-moon-texts`, `hrw-moon-svg`, `hrw-moon-dark`, `hrw-moon-lit` | Lune : bloc, ligne du dessin et des textes, textes, dessin, partie sombre et partie éclairée |
| `hrw-moon-phase`, `hrw-moon-sign`, `hrw-moon-next`, `hrw-moon-meaning` | Lune : phase, signe et partie éclairée, prochaines lunes, signification |
| `hrw-planet` | Planète du jour |
| `hrw-source` | Sources (liens vers les sites) |

La taille de l'image du signe (`hrw-art`) suit la largeur de la tuile (unités `cqw` : le contenu du widget, classe `hrw-body`, est un conteneur CSS). Exemple pour la fixer :

La taille des textes suit aussi la largeur de la tuile : texte de base de 10,5 à 12 px (11 px pour un contenu de 340 px, progression douce pour le texte long), et chaque texte est défini avec la variable `--hrw-u` (environ 0,9 px pour un contenu de 340 px), par exemple `font-size: calc(11 * var(--hrw-u))`. Pour agrandir ou réduire tous les textes d'un coup, redéfinir la variable sur `.hrw-widget .hrw-body`, par exemple `.hrw-widget .hrw-body { --hrw-u: calc(clamp(12px, 4cqw, 18px) / 12); }`.

```css
.hrw-widget .hrw-art { width: 70px; height: 70px; }
```

Les couleurs de l'élément sont les variables `--hrw-c1` et `--hrw-c2`.

Exemples de règles pour la personnalisation avancée :

```css
/* Texte de l'horoscope plus grand */
.hrw-widget .hrw-text { font-size: 14px; }
/* Texte entier, sans Lire la suite */
.hrw-widget .hrw-text.hrw-clamp { display: block; overflow: visible; }
/* Signes de feu en rouge */
.hrw-widget.hrw-feu { --hrw-c1: rgb(211, 47, 47); }
```
