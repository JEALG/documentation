# Plugin Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Documentation CSS

Tous les styles du plugin sont regroupés dans un seul fichier : **`plugins/Freebox_OS/desktop/css/Freebox_OS.css`**.

Ce fichier est utilisé par :

- le **widget dédié** des équipements (Dashboard et mobile), quand la case **Template de widget** est cochée dans la configuration avancée de l'équipement ;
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
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(80, 140, 220)"></span> | Bleu | `rgb(80, 140, 220)` | Débit montant, badges d'information, icône des boutons planning |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | Orange | `rgb(240, 160, 60)` | Attention (disque bientôt plein, nom de pause déjà utilisé) |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | Rouge | `rgb(220, 70, 60)` | Erreur, arrêt, disque plein, valeur en alerte |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(205, 30, 37)"></span> | Rouge Free | `rgb(205, 30, 37)` | Icône de l'en-tête du widget |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(190, 0, 0)"></span> | Rouge Jeedom | `var(--al-danger-color)` | Boutons "Arrêter", "Bloquer", "Vider le journal d'appels" et "Effacer tous les messages vocaux" : fond au rouge du thème Jeedom (clair ou sombre), texte blanc |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 173, 78)"></span> | Orange Jeedom | `var(--al-warning-color)` | Boutons "Redémarrer" : fond à l'orange du thème Jeedom (clair ou sombre), texte blanc |

Les gris (traits, fonds, barres vides) suivent automatiquement le thème clair ou sombre de Jeedom.

### Aperçu des boutons

| Exemple | Classe | Utilisation |
| :---: | --- | --- |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(150, 201, 39);border:1px solid rgb(150, 201, 39);color:rgb(22, 26, 31)"><i class="fas fa-check"></i> Appliquer</span> | `fbx-apply`, `fbx-start` | Appliquer, démarrer |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(190, 0, 0);border:1px solid rgb(190, 0, 0);color:rgb(255, 255, 255)"><i class="fas fa-stop"></i> Arrêter</span> | `fbx-danger` | Arrêter (VM, téléchargements, session WPS), vider le journal d'appels, effacer tous les messages vocaux |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(190, 0, 0);border:1px solid rgb(190, 0, 0);color:rgb(255, 255, 255)"><i class="fas fa-user-lock"></i> Bloquer</span> | `fbx-block` | Bloquer (contrôle parental) |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(240, 173, 78);border:1px solid rgb(240, 173, 78);color:rgb(255, 255, 255)"><i class="fas fa-sync"></i> Redémarrer</span> | `fbx-warning` | Redémarrer (Freebox, VM) |

> Le rouge du bouton "Arrêter" est celui du thème Jeedom : un peu différent en thème sombre (`rgb(185, 58, 62)`).

## Le widget dédié

Le widget est construit à partir de la classe **`fbx-widget`** (et **`fbx-mobile`** en plus sur la version mobile).

| Élément | Classe | Description |
| --- | --- | --- |
| Corps | `fbx-body` | En-tête puis parties empilées |
| En-tête | `fbx-head` | Icône ou image, titre, sous-titre et badge d'état |
| Texte secondaire | `fbx-muted` | Sous-titre, titre de partie |
| Partie | `fbx-section` | Groupe de lignes ; `fbx-sep` ajoute le trait de séparation |
| Titre de partie | `fbx-title` | Titre à gauche, boutons d'outil (`fbx-tool`) à droite, ex. le calendrier |
| Bouton d'outil planning | `fbx-planning` | Icône bleue du bouton qui ouvre un planning (Wifi, pauses du contrôle parental) |
| Ligne d'info | `fbx-info` | Libellé à gauche, valeur à droite |
| Valeur en alerte | `fbx-alert` | Valeur affichée en rouge |
| Barre | `fbx-bar` | Barre sous une ligne (débits, disques) ; `fbx-up` = bleu, `fbx-warn` = orange, `fbx-full` = rouge |
| Interrupteur | `fbx-switch` | Libellé à gauche, bascule à droite : icône `fa-toggle-on` (verte, `icon_green`) si activé, `fa-toggle-off` (grise) si désactivé |
| Ligne avec contrôle | `fbx-line` | Liste de choix ou curseur à droite |
| Drapeau de la langue | `fbx-langflag` | Drapeau de la langue choisie devant la liste "Langue" (Système) : image `img` |
| Curseur | `fbx-slider` | Piste fine, partie remplie en vert, valeur à droite |
| Boutons | `fbx-buttons` | Boutons côte à côte (`fbx-vertical` : l'un sous l'autre) |
| Bouton vert | `fbx-start`, `fbx-apply` | Démarrer, appliquer |
| Bouton Arrêter | `fbx-danger` | Fond rouge Jeedom, texte blanc : arrêter (VM, téléchargements, session WPS), vider le journal d'appels, effacer tous les messages vocaux |
| Bouton Bloquer | `fbx-block` | Mêmes couleurs que Arrêter : bloquer (contrôle parental) |
| Bouton orange | `fbx-warning` | Fond orange Jeedom, texte blanc : redémarrer (Freebox, VM) |
| Liste dépliable | `fbx-group`, `fbx-list` | Ligne de titre cliquable puis éléments ; `fbx-new` = élément nouveau (en gras) |
| Icône d'élément | `fbx-flag` | Coche verte (`fbx-ok`) ou croix rouge devant un élément (pauses planifiées) |
| Écran de la télécommande | `fbx-screen` | Player : numéro et nom de la chaîne au-dessus des touches ; `fbx-typing` = chiffres en cours de saisie (en vert, plus grands) |
| Touches | `fbx-keys` | Player : grille de touches de la télécommande (chaînes, chiffres, volume, lecture), nombre de colonnes donné par la variable `--fbx-cols` ; `fbx-key-empty` = case vide |
| Touche active | `fbx-on` | Touche à deux états activée (mute) : icône en rouge |
| En attente | `fbx-wait` | Commande envoyée, en attente de la réponse de la Freebox |

## La tuile d'un appareil réseau

| Élément | Classe | Description |
| --- | --- | --- |
| Tuile | `fbxNet-tile` | Un appareil ; `fbxNet-on` = connecté (bordure verte), `fbxNet-off` = déconnecté (icône estompée) |
| Carte | `fbxNet-card` | Carré arrondi contenant l'icône, le nom et l'adresse IP |
| Icône | `fbxNet-iconBox` | Image de la Freebox, ou `fbxNet-fallback` si la box n'en a pas pour ce type |
| Nom | `fbxNet-name` | Deux lignes au plus |
| Adresse IP | `fbxNet-ip` | En italique, sous le nom |
| Clic | `fbxNet-click` | Dashboard : ouvre la fenêtre Outil réseau |
| Catégorie | `fbxNet-cat-…` | Catégorie de l'appareil donnée par la Freebox, voir le tableau ci-dessous |

Chaque tuile porte une classe avec la catégorie de l'appareil :

| Classe | Catégorie | Types d'appareils |
| --- | --- | --- |
| `fbxNet-cat-personal_device` | Ordinateurs et appareils mobiles | Ordinateur, Laptop, Smartphone, Tablette, Montre connectée |
| `fbxNet-cat-multimedia` | Multimédia | Console, Télévision, Périphérique multimédia |
| `fbxNet-cat-network` | Réseau | Imprimante, NAS, Périphérique réseau, Téléphone IP |
| `fbxNet-cat-home` | Maison | Caméra, Éclairage, Prise connectée, Électroménager, Système thermique, Volet |
| `fbxNet-cat-other` | Autres | Autre, Véhicule connecté |

| `fbxNet-cat-none` | Sans catégorie | Freebox Player, Freebox HD, Freebox Mini, Freebox Delta |

### Le widget dédié des appareils connectés

Avec le widget dédié, les équipements "Appareils connectés" et "Appareils connectés Wifi Invité" regroupent les tuiles par catégorie. Les tuiles gardent les classes ci-dessus.

| Élément | Classe | Description |
| --- | --- | --- |
| Liste | `fbxNet-list` | Corps du widget, porte les variables `--fbxNet-…` |
| Recherche | `fbxNet-search` | Bouton "Rechercher les nouveaux appareils" : toute la largeur, même style que les boutons "Démarrer" (fond vert, variable `--fbxNet-search`) |
| Catégorie | `fbxNet-group` | Une partie par catégorie, avec la classe `fbxNet-group-<catégorie>` (ex. `fbxNet-group-home`, `fbxNet-group-none` sans catégorie) |
| Titre de catégorie | `fbxNet-groupHead` | Icône et nom de la catégorie à gauche ; fond rempli en vert selon la part des appareils connectés (variables `--fbxNet-fill` et `--fbxNet-pct`) |
| Nombre | `fbxNet-count` | Appareils connectés / appareils de la catégorie, à droite du titre |
| Grille | `fbxNet-grid` | Grille des tuiles de la catégorie (tuiles de 64 px, comme le widget de commande) |

## Les variables CSS

| Variable | Origine | Rôle |
| --- | --- | --- |
| `--contrast-color` | Jeedom | Gris du thème clair / sombre |
| `--logo-primary-color` | Jeedom | Couleur principale du thème (bordure d'un appareil connecté, état choisi dans le planning) |
| `--fbx-pct` | Plugin | Partie remplie d'un curseur, calculée par le widget : ne pas la modifier |
| `--fbx-cols` | Plugin | Nombre de colonnes d'une grille de touches (télécommande du player), donné par le widget : ne pas la modifier |
| `--fbxNet-line` | Plugin | Bordure d'une tuile réseau |
| `--fbxNet-soft` | Plugin | Fond d'une tuile réseau |
| `--fbxNet-hover` | Plugin | Fond d'une tuile réseau au survol |
| `--fbxNet-accent` | Plugin | Bordure d'un appareil connecté |
| `--fbxNet-fill` | Plugin | Widget Appareils connectés : vert de remplissage du titre de catégorie |
| `--fbxNet-pct` | Plugin | Widget Appareils connectés : part des appareils connectés de la catégorie (calculée par le widget) |
| `--fbxNet-accent-<catégorie>` | Plugin | Bordure d'un appareil connecté de cette catégorie (par défaut `--fbxNet-accent`) |
| `--fbxNet-fill-<catégorie>` | Plugin | Remplissage du titre de cette catégorie (par défaut `--fbxNet-fill`) |
| `--fbxNet-search` | Plugin | Widget Appareils connectés : fond du bouton "Rechercher les nouveaux appareils" (vert des boutons "Démarrer" par défaut) |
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
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(190, 0, 0)"></span> | `--fbxPlanning-wifi-off` | rouge Jeedom `var(--al-danger-color)` | Wifi en veille (même rouge que le bouton "Arrêter") |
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

- **Tuiles réseau : bordure bleue pour les appareils de la maison connectés**

```css
.fbxNet-cat-home.fbxNet-on .fbxNet-card { border-color: rgb(80, 140, 220); }
```

- **Appareils connectés : remplissage du titre en bleu et nom en minuscules**

```css
.fbx-widget .fbxNet-list { --fbxNet-fill: rgba(80, 140, 220, .35); }
.fbx-widget .fbxNet-groupHead { text-transform: none; }
```

- **Appareils connectés : une couleur par catégorie**

Chaque catégorie a ses propres variables, non définies par défaut (même couleur pour toutes) : `--fbxNet-accent-<catégorie>` (bordure d'un appareil connecté) et `--fbxNet-fill-<catégorie>` (remplissage du titre), avec `<catégorie>` = `personal_device`, `network`, `multimedia`, `home`, `other` ou `none`. Exemple pour la catégorie Maison en orange :

```css
body { --fbxNet-accent-home: rgb(240, 160, 60); --fbxNet-fill-home: rgba(240, 160, 60, .35); }
```

- **Planning Wifi : veille en gris au lieu du rouge**

```css
body { --fbxPlanning-wifi-off: rgb(140, 140, 140); }
```

- **Interrupteurs : bascule activée en bleu, bascule désactivée en rouge**

```css
.fbx-widget .fbx-switch .fa-toggle-on { color: rgb(80, 140, 220) !important; }
.fbx-widget .fbx-switch .fa-toggle-off { color: rgb(220, 70, 60) !important; }
```

- **Télécommande du player : touches plus hautes et écran en bleu**

```css
.fbx-widget .fbx-keys > .btn { padding: 10px 0; }
.fbx-widget .fbx-screen.fbx-typing { color: rgb(80, 140, 220); }
```

- **Interrupteurs plus grands**

```css
.fbx-widget .fbx-switch > i { font-size: 24px; }
```

- **Bordure orange pour les appareils connectés**

```css
.eqLogic-widget .cmds:has(.fbxNet-tile) { --fbxNet-accent: rgb(240, 160, 60); }
```

- **Texte des boutons en gras (comme les autres widgets de Jeedom)**

Le plugin affiche le texte des boutons sans gras (`.fbx-widget .btn { font-weight: normal !important; }`). Pour revenir au gras du core :

```css
.fbx-widget .btn { font-weight: bold !important; }
```

- **Couleur du texte d'un bouton sur le Dashboard**

Sur le Dashboard, le thème de Jeedom impose la couleur des liens au texte de tous les boutons des widgets, avec une règle qui commence par un identifiant (`#div_displayObject .btn`). Une règle qui ne commence que par des classes ne passe pas avant, même avec `!important`. Ajoutez donc `#div_displayObject` devant, en gardant aussi la version sans identifiant pour les vues, le design et le mobile :

```css
.fbx-widget .btn.fbx-start,
#div_displayObject .fbx-widget .btn.fbx-start,
#div_displayObject .fbx-widget .btn.fbx-start:hover { color: rgb(255, 255, 255) !important; }
```

## Règles du core Jeedom qui passent avant celles du plugin

Le core de Jeedom applique ses propres styles aux widgets. Le plugin en remplace certains : à connaître si une de vos règles n'est pas prise en compte.

| Règle du core | Effet | Ce que fait le plugin |
| --- | --- | --- |
| `.eqLogic-widget .btn:not(.btn-circle)` | Texte des boutons en gras | Remis en normal : `.fbx-widget .btn { font-weight: normal !important; }` |
| `#div_displayObject .btn` (thème) | Texte des boutons à la couleur des liens, sur le Dashboard | Tous les boutons du plugin (`fbx-start`, `fbx-apply`, `fbx-danger`, `fbx-block`, `fbx-warning`, `fbxNet-search`) : règles doublées avec `#div_displayObject` pour garder leur fond et la couleur de leur texte, en thème clair comme en thème sombre |
| `.eqLogic.eqLogic-widget .btn` (thème) | Texte des boutons à la couleur des liens, dans les autres pages | Couleurs des boutons du plugin avec `!important` |
| `.eqLogic-widget .btn` (thème) | Fond gris des boutons | Fonds des boutons du plugin (`fbx-start`, `fbx-apply`, `fbx-danger`, `fbx-block`, `fbx-warning`) avec `!important` |

> Règle générale : quand deux règles ont `!important`, celle qui contient un identifiant (`#…`) passe avant celle qui n'a que des classes (`.…`). Inspectez l'élément dans le navigateur (clic droit → Inspecter) pour voir quelle règle l'emporte.
