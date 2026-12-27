# Plugin Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Documentation CSS

Les styles du plugin sont regroupés dans deux fichiers :

- **`plugins/Freebox_OS/desktop/css/Freebox_OS.css`** : styles communs, utilisés par :
  - le **widget dédié** des équipements (Dashboard et mobile), quand la case **Template de widget** est cochée dans la configuration avancée de l'équipement ;
  - la **tuile d'un appareil réseau** (équipements Appareils connectés / Wifi invité) ;
  - les fenêtres **Outil réseau**, **Planning** (Wifi, téléchargements, LED, mode de veille), **Pauses planifiées** (contrôle parental) et **AirMedia** ;
- **`plugins/Freebox_OS/desktop/css/Freebox_OS_remote.css`** : télécommande du player, chargé seulement quand le widget en affiche une.

> **Important**
>
> Ces fichiers sont remplacés à chaque mise à jour du plugin : ne les modifiez pas directement, vos changements seraient perdus.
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

### Aperçu des boutons

| Exemple | Classe | Utilisation |
| --- | --- | --- |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(150, 201, 39);border:1px solid rgb(150, 201, 39);color:rgb(22, 26, 31)"><i style="color:rgb(22, 26, 31) !important" class="fas fa-check"></i> Appliquer</span> | `fbx-apply`, `fbx-start` | Appliquer, démarrer |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(190, 0, 0);border:1px solid rgb(190, 0, 0);color:rgb(255, 255, 255)"><i style="color:rgb(255, 255, 255) !important" class="fas fa-stop"></i> Arrêter</span> | `fbx-danger` | Arrêter (VM, téléchargements, session WPS), vider le journal d'appels, effacer tous les messages vocaux |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(190, 0, 0);border:1px solid rgb(190, 0, 0);color:rgb(255, 255, 255)"><i style="color:rgb(255, 255, 255) !important" class="fas fa-user-lock"></i> Bloquer</span> | `fbx-block` | Bloquer (contrôle parental) |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(240, 173, 78);border:1px solid rgb(240, 173, 78);color:rgb(255, 255, 255)"><i style="color:rgb(255, 255, 255) !important" class="fas fa-sync"></i> Redémarrer</span> | `fbx-warning` | Redémarrer (Freebox, VM) |

## Le widget dédié

Le widget est construit à partir de la classe **`fbx-widget`** (et **`fbx-mobile`** en plus sur la version mobile).

La taille des textes suit aussi la largeur de la tuile : texte de base de 10 à 16 px (12 px pour un contenu de 340 px), et chaque texte est défini avec la variable `--fbx-u` (1 px pour un contenu de 340 px), par exemple `font-size: calc(11 * var(--fbx-u))`. Pour agrandir ou réduire tous les textes d'un coup, redéfinir la variable sur `.fbx-widget .fbx-body`, par exemple `.fbx-widget .fbx-body { --fbx-u: calc(clamp(12px, 4cqw, 18px) / 12); }`. Les fenêtres, les champs de saisie, les boutons et la télécommande gardent des tailles fixes. Tuile étroite (contenu de moins de 300 px) : libellé et contrôle (liste, saisie) l'un sous l'autre, statistiques sous la valeur, 4 images par ligne dans le choix de l'image.

| Élément | Classe | Description |
| --- | --- | --- |
| Corps | `fbx-body` | En-tête puis parties empilées |
| En-tête | `fbx-head` | Icône ou image, titre, sous-titre et badge d'état |
| Choix de l'image | `fbx-pick` | Grille d'images sous l'en-tête (ex. image du profil du contrôle parental) ; `fbx-on` = image en cours (entourée de vert) |
| Texte secondaire | `fbx-muted` | Sous-titre, titre de partie |
| Partie | `fbx-section` | Groupe de lignes ; `fbx-sep` ajoute le trait de séparation |
| Titre de partie | `fbx-title` | Titre à gauche, boutons d'outil (`fbx-tool`) à droite, ex. le calendrier |
| Bouton d'outil planning | `fbx-planning` | Icône bleue du bouton qui ouvre un planning (Wifi, pauses du contrôle parental) |
| Ligne d'info | `fbx-info` | Libellé à gauche, valeur à droite |
| Statistiques | `fbx-stats` | Min \| moyenne \| max, en petit à gauche de la valeur (option "Afficher les statistiques" de la commande) |
| Tendance | `fbx-trend` | Flèche de tendance après les statistiques (monte, descend ou stable) |
| Valeur en alerte | `fbx-alert` | Valeur affichée en rouge |
| Donnée masquée | `fbx-secret` | Donnée sensible (nom du réseau Wifi, adresses IP) : 3 premiers caractères puis `*`, œil du titre de la partie pour l'afficher |
| Barre | `fbx-bar` | Barre sous une ligne (débits, disques) ; `fbx-up` = bleu, `fbx-warn` = orange, `fbx-full` = rouge |
| Interrupteur | `fbx-switch` | Libellé à gauche, bascule à droite : icône `fa-toggle-on` (verte, `icon_green`) si activé, `fa-toggle-off` (grise) si désactivé |
| Ligne avec contrôle | `fbx-line` | Liste de choix ou curseur à droite |
| Drapeau de la langue | `fbx-langflag` | Drapeau de la langue choisie devant la liste "Langue" (Système) : image `img` |
| Liste bloquée | `fbx-locked` | Liste de choix désactivée par un autre réglage : libellé estompé |
| Curseur | `fbx-slider` | Piste fine, partie remplie en vert, valeur à droite |
| Boutons | `fbx-buttons` | Boutons côte à côte (`fbx-vertical` : l'un sous l'autre) |
| Bouton vert | `fbx-start`, `fbx-apply` | Démarrer, appliquer |
| Bouton Arrêter | `fbx-danger` | Fond rouge Jeedom, texte blanc : arrêter (VM, téléchargements, session WPS), vider le journal d'appels, effacer tous les messages vocaux |
| Bouton Bloquer | `fbx-block` | Mêmes couleurs que Arrêter : bloquer (contrôle parental) |
| Bouton orange | `fbx-warning` | Fond orange Jeedom, texte blanc : redémarrer (Freebox, VM) |
| Liste dépliable | `fbx-group`, `fbx-list` | Ligne de titre cliquable puis éléments ; `fbx-open` = liste dépliée, `fbx-empty` = liste vide (rien à déplier), `fbx-new` = élément nouveau (en gras) |
| Flèche | `fbx-arrow` | Petite flèche après le libellé d'une liste dépliable ou d'une partie repliée |
| Icône d'élément | `fbx-flag` | Coche verte (`fbx-ok`) ou croix rouge devant un élément (pauses planifiées) |
| Écran de la télécommande | `fbx-screen` | Player : numéro et nom de la chaîne au-dessus des touches ; `fbx-typing` = chiffres en cours de saisie (en vert, plus grands) |
| Touches | `fbx-keys` | Player : grille de touches de la télécommande (chaînes, chiffres, volume, lecture), nombre de colonnes donné par la variable `--fbx-cols` ; `fbx-key-empty` = case vide |
| Touche active | `fbx-on` | Touche à deux états activée (mute) : icône en rouge |
| En attente | `fbx-wait` | Commande envoyée, en attente de la réponse de la Freebox |
| Bouton grisé | `fbx-off` | Bouton désactivé selon l'état (ex. VM) : pas de changement de couleur au survol |

### La télécommande du player

La télécommande du player (partie `fbx-remote`) a sa propre feuille de style, `Freebox_OS_remote.css`, chargée seulement quand le widget en affiche une. Les touches et l'écran reprennent les classes `fbx-keys` et `fbx-screen` ci-dessus.

| Élément | Classe | Description |
| --- | --- | --- |
| Boîtier | `fbx-remote` | Boîtier sombre de la télécommande ; le voyant en haut s'allume pendant l'envoi d'une touche (touche `fbx-wait`) ; `fbx-off` = player éteint (touches grisées sauf Power, écran estompé, animations arrêtées) |
| Colonnes | `fbx-cols`, `fbx-col` | Dashboard : télécommande sur deux colonnes centrées |
| Croix de navigation | `fbx-keys-dpad` | Disque des flèches, OK au centre |
| Touche Free | `fbx-keys-free` | Ligne de la touche Free (grande capsule) |
| Applications | `fbx-keys-apps` | Ligne des applications : touches plus petites ; `fbx-netflix` = touche Netflix (N rouge) |
| Touche large | `fbx-key-wide` | Touche à plusieurs icônes (ex. Lecture - Pause) |
| Volume et chaînes | `fbx-cap-top`, `fbx-cap-bottom`, `fbx-key-caption` | Capsules verticales : touche du haut, touche du bas, nom au milieu (Vol, Ch) |
| Touche Power | `fbx-danger` | Fond rouge du thème et icône blanche (comme le bouton Arrêter) ; player allumé (`fbx-lit`) : fond blanc et icône rouge animée |
| Touche en cours | `fbx-current` | Application affichée : anneau vert qui respire, icône qui pulse |
| Touche allumée | `fbx-lit` | Ex. sous-titres actifs : icône verte qui pulse, halo vert |
| Touche active | `fbx-on` | Mute actif : icône rouge qui pulse, halo rouge |

Les animations sont arrêtées si le système demande de réduire les animations.

```css
/* Télécommande en gris clair */
.fbx-widget .fbx-remote { background: rgb(90, 90, 95) !important; }
/* Pas d'animation sur la touche en cours */
.fbx-widget .fbx-remote .fbx-keys > .btn.fbx-current::after, .fbx-widget .fbx-remote .fbx-keys > .btn.fbx-current i { animation: none; }
```

### Les appareils connectés

Tuiles des appareils (widget de commande) et widget de l'équipement Appareils connectés (tuiles regroupées par catégorie).

| Élément | Classe | Description |
| --- | --- | --- |
| Tuile | `fbxNet-tile`, `fbxNet-card` | Tuile d'un appareil et son cadre ; `fbxNet-on` = connecté (bordure de couleur), `fbxNet-off` = déconnecté (icône estompée) |
| Icône | `fbxNet-iconBox`, `fbxNet-fallback` | Zone de l'icône ; icône Font Awesome si la box n'a pas d'image pour ce type d'appareil |
| Textes | `fbxNet-name`, `fbxNet-ip` | Nom et adresse IP de l'appareil |
| Clic | `fbxNet-click` | Tuile cliquable (fond `--fbxNet-hover` au survol) |
| Liste | `fbxNet-list`, `fbxNet-grid` | Widget Appareils connectés : liste des catégories, grille des tuiles |
| Catégorie | `fbxNet-groupHead`, `fbxNet-count` | Titre de catégorie (rempli selon la part d'appareils connectés), nombre connectés / total |
| | `fbxNet-group-<catégorie>`, `fbxNet-cat-<catégorie>` | Partie et tuile d'une catégorie : `personal_device` (ordinateurs et mobiles), `network`, `multimedia`, `home`, `other`, `none` |

## Les fenêtres

| Fenêtre | Classe | Description |
| --- | --- | --- |
| AirMedia | `fbxAir-path` | Dossier en cours |
| | `fbxAir-list`, `fbxAir-item`, `fbxAir-size` | Liste des fichiers du disque de la Freebox, une ligne par fichier, taille à droite |
| Planning (Wifi, téléchargements, LED, mode de veille) | `fbxPlanning_control` | Réglages au-dessus de la grille (ex. interrupteur Planification, type de mise en veille) |
| | `fbxPlanning_state` | État de la légende ; `fbxPlanning_active` = état choisi (encadré de vert) |
| | `fbxPlanning_day`, `fbxPlanning_hour` | Nom du jour, heures en en-tête de la grille |
| | `fbxPlanning_cell` | Case de la grille (couleur = état) ; `fbxPlanning_hourStart` = début d'une heure (trait plus marqué) |
| | `fbxPlanning_changed`, `fbxPlanning_readOnly` | Grille modifiée (bouton "Appliquer" mis en avant), lecture seule (utilisateur non administrateur) |
| Pauses planifiées (contrôle parental) | `fbxPauses_day`, `fbxPauses_zone` | Pastilles des jours d'une pause et des zones de vacances ; `fbxPauses_on` = choisie (en vert), `fbxPauses_off` = non disponible, `fbxPauses_holidays` = "Vacances scolaires" |
| | `fbxPauses_holidaysRow` | Ligne des vacances du profil : zones à gauche, bouton "Appliquer" à droite |
| | `fbxPauses_row` | Ligne de la liste des pauses ; `fbxPauses_selected` = pause ouverte dans le formulaire, `fbxPauses_disabled` = pause désactivée (estompée) |
| | `fbxPauses_state`, `fbxPauses_ok` | Colonne Active : coche verte ou croix rouge |
| | `fbxPauses_grid`, `fbxPauses_hours` | Formulaire d'une pause : libellés à gauche, champs à droite ; heures de début et de fin sur une ligne |
| | `fbxPauses_readOnly` | Formulaire en lecture seule |

## Les variables CSS

| Variable | Rôle |
| --- | --- |
| `--fbx-pct` | Partie remplie d'un curseur, calculée par le widget : ne pas la modifier |
| `--fbx-cols` | Nombre de colonnes d'une grille de touches (télécommande du player), donné par le widget : ne pas la modifier |
| `--fbxNet-line` | Bordure d'une tuile réseau |
| `--fbxNet-soft` | Fond d'une tuile réseau |
| `--fbxNet-hover` | Fond d'une tuile réseau au survol |
| `--fbxNet-accent` | Bordure d'un appareil connecté |
| `--fbxNet-fill` | Widget Appareils connectés : vert de remplissage du titre de catégorie |
| `--fbxNet-pct` | Widget Appareils connectés : part des appareils connectés de la catégorie (calculée par le widget) |
| `--fbxNet-accent-<catégorie>` | Bordure d'un appareil connecté de cette catégorie (par défaut `--fbxNet-accent`) |
| `--fbxNet-fill-<catégorie>` | Remplissage du titre de cette catégorie (par défaut `--fbxNet-fill`) |
| `--fbxNet-search` | Widget Appareils connectés : fond du bouton "Rechercher les nouveaux appareils" (vert des boutons "Démarrer" par défaut) |
| `--fbxPlanning-…` | Couleurs des cases du planning (voir "Couleurs du planning") |

### Couleurs du planning

Les couleurs des cases du planning (et de la légende) sont des variables CSS, modifiables comme le reste :

| Exemple | Variable | Valeur par défaut | État |
| :---: | --- | --- | --- |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(76, 168, 52)"></span> | `--fbxPlanning-wifi-on` | `rgb(76, 168, 52)` | Wifi actif |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(190, 0, 0)"></span> | `--fbxPlanning-wifi-off` | `var(--al-danger-color)` | Wifi en veille |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(150, 201, 39)"></span> | `--fbxPlanning-dl-normal` | `rgb(150, 201, 39)` | Téléchargements : normal |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | `--fbxPlanning-dl-slow` | `rgb(240, 160, 60)` | Téléchargements : lent |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | `--fbxPlanning-dl-hibernate` | `rgb(220, 70, 60)` | Téléchargements : arrêt |

> Redéfinissez ces variables sur `body` (et non sur `:root`) pour qu'elles passent avant celles du plugin.

## Personnaliser le CSS

Pour écrire et appliquer vos propres règles, voir la [documentation Jeedom de la personnalisation avancée](https://doc.jeedom.com/core/4.6/fr_FR/custom).

## Règles du core Jeedom qui passent avant celles du plugin

Le core de Jeedom applique ses propres styles aux widgets. Le plugin en remplace certains : à connaître si une de vos règles n'est pas prise en compte.

| Règle du core | Effet | Ce que fait le plugin |
| --- | --- | --- |
| `.eqLogic-widget .btn:not(.btn-circle)` | Texte des boutons en gras | Remis en normal : `.fbx-widget .btn { font-weight: normal !important; }` |
| `#div_displayObject .btn` (thème) | Texte des boutons à la couleur des liens, sur le Dashboard | Tous les boutons du plugin (`fbx-start`, `fbx-apply`, `fbx-danger`, `fbx-block`, `fbx-warning`, `fbxNet-search`) : règles doublées avec `#div_displayObject` pour garder leur fond et la couleur de leur texte, en thème clair comme en thème sombre |
| `.eqLogic.eqLogic-widget .btn` (thème) | Texte des boutons à la couleur des liens, dans les autres pages | Couleurs des boutons du plugin avec `!important` |
| `.eqLogic-widget .btn` (thème) | Fond gris des boutons | Fonds des boutons du plugin (`fbx-start`, `fbx-apply`, `fbx-danger`, `fbx-block`, `fbx-warning`) avec `!important` |

> Règle générale : quand deux règles ont `!important`, celle qui contient un identifiant (`#…`) passe avant celle qui n'a que des classes (`.…`). Inspectez l'élément dans le navigateur (clic droit → Inspecter) pour voir quelle règle l'emporte.
