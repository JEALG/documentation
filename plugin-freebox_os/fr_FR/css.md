# Plugin Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Documentation CSS

Tous les styles du plugin sont regroupés dans un seul fichier : **`plugins/Freebox_OS/desktop/css/Freebox_OS.css`**.

Ce fichier est utilisé par :

- le **widget dédié** des équipements (Dashboard et mobile), quand l'option **Widget dédié** est cochée sur l'équipement ;
- la **tuile d'un appareil réseau** (équipements Gestion réseau / Wifi invité) ;
- les fenêtres **Outil réseau**, **Planning** (Wifi, téléchargements) et **Pauses planifiées** (contrôle parental).

> **Important**
>
> Ce fichier est remplacé à chaque mise à jour du plugin : ne le modifiez pas directement, vos changements seraient perdus.
>
> Mettez vos propres règles dans la personnalisation avancée de Jeedom : **Réglages → Système → Personnalisation avancée**, onglet CSS (voir la [documentation Jeedom de la personnalisation avancée](https://doc.jeedom.com/core/4.6/fr_FR/custom)). Elles sont conservées lors des mises à jour. Si une règle n'est pas prise en compte, ajoutez `!important` à la fin de la valeur.

## Les couleurs du plugin

| Exemple | Couleur | Valeur | Utilisation |
| :---: | --- | --- | --- |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(150, 201, 39)"></span> | Vert | `rgb(150, 201, 39)` | Boutons "Appliquer" / "Démarrer", état actif, coche verte, débit descendant, curseurs |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(80, 140, 220)"></span> | Bleu | `rgb(80, 140, 220)` | Débit montant, badges d'information |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | Orange | `rgb(240, 160, 60)` | Attention (disque bientôt plein, nom de pause déjà utilisé) |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | Rouge | `rgb(220, 70, 60)` | Erreur, arrêt, disque plein, valeur en alerte |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 155)"></span> | Rouge pâle | `rgb(240, 160, 155)` | Boutons "Arrêter" / "Redémarrer" |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(205, 30, 37)"></span> | Rouge Free | `rgb(205, 30, 37)` | Icône de l'en-tête du widget |

Les gris (traits, fonds, barres vides) suivent automatiquement le thème clair ou sombre de Jeedom.

## Le widget dédié

Le widget est construit à partir de la classe **`fbx-widget`** (et **`fbx-mobile`** en plus sur la version mobile).

| Élément | Classe | Description |
| --- | --- | --- |
| Corps | `fbx-body` | En-tête puis parties empilées |
| En-tête | `fbx-head` | Icône ou image, titre, sous-titre et badge d'état |
| Texte secondaire | `fbx-muted` | Sous-titre, titre de partie |
| Partie | `fbx-section` | Groupe de lignes ; `fbx-sep` ajoute le trait de séparation |
| Titre de partie | `fbx-title` | Titre à gauche, boutons d'outil (`fbx-tool`) à droite, ex. le calendrier |
| Ligne d'info | `fbx-info` | Libellé à gauche, valeur à droite |
| Valeur en alerte | `fbx-alert` | Valeur affichée en rouge |
| Barre | `fbx-bar` | Barre sous une ligne (débits, disques) ; `fbx-up` = bleu, `fbx-warn` = orange, `fbx-full` = rouge |
| Interrupteur | `fbx-switch` | Libellé à gauche, bascule On / Off à droite |
| Ligne avec contrôle | `fbx-line` | Liste de choix ou curseur à droite |
| Curseur | `fbx-slider` | Piste fine, partie remplie en vert, valeur à droite |
| Boutons | `fbx-buttons` | Boutons côte à côte (`fbx-vertical` : l'un sous l'autre) |
| Bouton vert | `fbx-start`, `fbx-apply` | Démarrer, appliquer |
| Bouton rouge pâle | `fbx-stop` | Arrêter, redémarrer |
| Liste dépliable | `fbx-group`, `fbx-list` | Ligne de titre cliquable puis éléments ; `fbx-new` = élément nouveau (en gras) |
| Icône d'élément | `fbx-flag` | Coche verte (`fbx-ok`) ou croix rouge devant un élément (pauses planifiées) |
| En attente | `fbx-wait` | Commande envoyée, en attente de la réponse de la Freebox |

## La tuile d'un appareil réseau

| Élément | Classe | Description |
| --- | --- | --- |
| Tuile | `fbxNet-tile` | Un appareil ; `fbxNet-on` = connecté, `fbxNet-off` = déconnecté |
| Carte | `fbxNet-card` | Carré arrondi contenant l'icône, le nom et l'adresse IP |
| Icône | `fbxNet-iconBox` | Image de la Freebox, ou `fbxNet-fallback` si la box n'en a pas pour ce type |
| Nom | `fbxNet-name` | Deux lignes au plus |
| Adresse IP | `fbxNet-ip` | En italique, sous le nom |
| Clic | `fbxNet-click` | Dashboard : ouvre la fenêtre Outil réseau |

## Les variables CSS

| Variable | Origine | Rôle |
| --- | --- | --- |
| `--contrast-color` | Jeedom | Gris du thème clair / sombre |
| `--logo-primary-color` | Jeedom | Couleur principale du thème (bordure d'un appareil connecté, état choisi dans le planning) |
| `--fbx-pct` | Plugin | Partie remplie d'un curseur, calculée par le widget : ne pas la modifier |
| `--fbxNet-line` | Plugin | Bordure d'une tuile réseau |
| `--fbxNet-soft` | Plugin | Fond d'une tuile réseau |
| `--fbxNet-hover` | Plugin | Fond d'une tuile réseau au survol |
| `--fbxNet-accent` | Plugin | Bordure d'un appareil connecté |
| `--fbxPlanning-…` | Plugin | Couleurs des cases du planning (voir "Couleurs du planning") |

## Les fenêtres

Chaque fenêtre a son propre identifiant, ce qui permet de cibler ses éléments sans toucher aux autres pages de Jeedom :

| Fenêtre | Identifiant principal |
| --- | --- |
| Outil réseau | `#table_hostInfo`, `#table_redir`, `#hostInfo_icon` |
| Planning (Wifi, téléchargements) | `#fbxPlanning` (grille : `#fbxPlanning_grid`, légende : `#fbxPlanning_legend`) |
| Pauses planifiées | `#fbxPauses` (liste : `#fbxPauses_table`, formulaire : `#fbxPauses_form`) |

### Couleurs du planning

Les couleurs des cases du planning (et de la légende) sont des variables CSS, modifiables comme le reste :

| Exemple | Variable | Valeur par défaut | État |
| :---: | --- | --- | --- |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(76, 168, 52)"></span> | `--fbxPlanning-wifi-on` | `rgb(76, 168, 52)` | Wifi actif |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(155, 32, 23)"></span> | `--fbxPlanning-wifi-off` | `rgb(155, 32, 23)` | Wifi en veille |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(150, 201, 39)"></span> | `--fbxPlanning-dl-normal` | `rgb(150, 201, 39)` | Téléchargements : normal |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | `--fbxPlanning-dl-slow` | `rgb(240, 160, 60)` | Téléchargements : lent |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | `--fbxPlanning-dl-hibernate` | `rgb(220, 70, 60)` | Téléchargements : arrêt |

> Redéfinissez ces variables sur `body` (et non sur `:root`) pour qu'elles passent avant celles du plugin.

## Exemples

Les règles ci-dessous sont à copier dans **Réglages → Système → Personnalisation avancée**, onglet CSS (voir la [documentation Jeedom de la personnalisation avancée](https://doc.jeedom.com/core/4.6/fr_FR/custom)).

- **Changer la couleur des barres de débit descendant**

```css
.fbx-widget .fbx-bar > span { background: rgb(0, 150, 136); }
```

- **Boutons "Appliquer" et "Démarrer" en bleu**

```css
.fbx-widget .btn.fbx-start, .fbx-widget .btn.fbx-apply { background: rgb(80, 140, 220) !important; border-color: rgb(80, 140, 220) !important; }
```

- **Tuiles réseau plus grandes**

```css
.eqLogic-widget .cmds:has(.fbxNet-tile) { grid-template-columns: repeat(auto-fill, 100px); }
.fbxNet-card { width: 100px; height: 110px; }
```

- **Planning Wifi : veille en gris au lieu du rouge**

```css
body { --fbxPlanning-wifi-off: rgb(140, 140, 140); }
```

- **Bordure orange pour les appareils connectés**

```css
.eqLogic-widget .cmds:has(.fbxNet-tile) { --fbxNet-accent: rgb(240, 160, 60); }
```
