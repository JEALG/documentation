# Plugin Horoscope

<img src="{{site.baseurl}}/plugin-horoscope/{{site.img}}/horoscope_icon.png" class="pluginLogo" width="100" />

## Important

> **_Pour rappel_**, s'il n'y a pas d'information sur la mise à jour, c'est que celle-ci concerne uniquement de la mise à jour de documentation, de traduction ou de corrections de bugs mineurs.
> La version minimale du core Jeedom requise passe à la 4.5.
> La version minimale de Debian requise passe à la 12.

> **_Autres info_**, Ce changelog est hébergé provisoirement en attendant la remise en service du site officiel

## Documentation BETA

## Description

Ce plugin récupère l'horoscope de votre signe tous les jours, toutes les semaines ou tous les mois, de façon automatique ou manuelle.

Ceci peut être très pratique pour donner l'horoscope du jour à une personne (via une caméra Netatmo par exemple), par TTS ou par SMS.

## Configuration

Le plugin ne comporte pas de configuration générale. Pour chaque équipement :

| Paramètre | Infos |
| :-------- | :---- |
| Signe du zodiaque | Obligatoire. L'image du signe est affichée à droite de la configuration |
| Source et type de l'horoscope | Obligatoire : site et période de l'horoscope (voir ci-dessous) |
| Langue de l'horoscope | Langue du texte (Astroway) ou de la traduction (Freehoroscope). Sélectionnée automatiquement pour un nouvel équipement (et pour les équipements existants à la mise à jour du plugin) : langue de Jeedom, ou français si elle n'est pas dans la liste |
| Auto-actualisation | Expression cron de la mise à jour (bouton ? : assistant cron). 5 h du matin tous les jours par défaut pour un nouvel équipement |

<img src="{{site.baseurl}}/plugin-horoscope/{{site.img}}/horoscope_actualisation.png" alt="Auto actualisation" width="900" />

### Sources et types d'horoscope

| Source | Types | Langue |
| :----- | :---- | :----- |
| astroway.info | Jour, Hebdomadaire, Mensuel | Au choix : français, anglais, allemand, espagnol, italien, portugais, néerlandais, polonais, russe, ukrainien |
| freehoroscopeapi.com | Jour, Hebdomadaire, Mensuel | Anglais, avec une traduction dans la langue choisie (mêmes langues qu'Astroway ; anglais : pas de traduction) |

> Freehoroscope : la traduction utilise le service gratuit MyMemory, limité en nombre de traductions par jour. Chaque morceau traduit (450 caractères au plus) est gardé 31 jours en mémoire, pour tous les équipements : un texte déjà traduit dans la même langue (même équipement, autre équipement du même signe, horoscope du mois) ne fait aucune demande. Nouvelle langue ou nouveau texte : nouvelle traduction. Une traduction ratée n'est jamais gardée et sera refaite à la mise à jour suivante. Quota atteint : plus aucune demande de traduction avant l'heure de reprise indiquée par MyMemory. Quota atteint : le texte anglais est conservé et le délai avant la prochaine traduction est indiqué dans le log.

> Les sites Astroo et Sigastra ne sont plus disponibles (Sigastra demande une clé partenaire depuis le 15/10/2026) : à la mise à jour du plugin, leurs équipements passent sur astroway.info avec la même période (Jour, Hebdomadaire ou Mensuel), et les anciennes commandes de ces sites sont supprimées.

## Commandes créées

Une commande existante n'est jamais modifiée par le plugin : vos réglages (nom, affichage, historique) sont conservés.

| Commande | LogicalId | Affichée | Source |
| :------- | :-------- | :------: | :----- |
| Signe du zodiaque | signe | Oui | Toutes |
| Date Horoscope | date | Non | Toutes |
| Horoscope | horoscope | Oui | Toutes (texte en anglais pour Freehoroscope) |
| Horoscope traduit | horoscope_FR | Oui | Freehoroscope : texte traduit dans la langue choisie (nommée "Horoscope FR" sur les équipements créés avant le 26/12/2026) |
| Nombres de chance | lucky_numbers | Oui | Toutes : 3 nombres de 1 à 99 (ex. 5, 18, 42) |
| Couleur de chance | lucky_color | Oui | Toutes : nom de la couleur, dans la langue de l'horoscope |
| Code couleur de chance | lucky_color_hex | Non | Toutes : code de la couleur (ex. #385CC4) |
| Phase de la lune | moon_phase | Oui | Toutes : nom de la phase (ex. Lune Gibbeuse Décroissante) |
| Lune éclairée | moon_illumination | Oui | Toutes : partie éclairée de la Lune (%) |
| Phase de la lune (numérique) | moon_phase_value | Non | Toutes : 0 nouvelle lune, 0,5 pleine lune, 1 nouvelle lune suivante |
| Signe de la lune | moon_sign | Oui | Toutes : signe dans lequel se trouve la Lune |
| Signification de la lune | moon_meaning | Oui | Toutes : signification de la phase |
| Prochaine pleine lune | moon_next_full | Oui | Toutes : date et heure (jj/mm/aaaa hh:mm) |
| Prochaine nouvelle lune | moon_next_new | Oui | Toutes : date et heure (jj/mm/aaaa hh:mm) |
| Planète du jour | planet_day | Oui | Toutes : planète qui gouverne le jour de la semaine (ex. samedi : Saturne) |
| URL du site Horoscope | url | Non | Toutes : adresse de la demande au site |
| Rafraichir | refresh | Oui | Toutes : mise à jour immédiate |

## Widget de l'équipement

Chaque équipement est affiché avec le widget du plugin (Dashboard et mobile), aux couleurs de l'élément du signe :

- en-tête : image du signe (version claire ou sombre selon le thème de Jeedom), nom du signe et ses dates, élément, période (jour, semaine ou mois) et date de l'horoscope ;
- texte de l'horoscope, limité à quelques lignes : **Lire la suite** affiche le texte entier ;
- Freehoroscope : texte traduit dans la langue choisie ; **Texte original** affiche le texte anglais du site ;
- chance du jour : nombres en pastilles, pastille et nom de la couleur (commandes visibles seulement) ;
- Lune : dessin de la partie éclairée, phase, signe de la Lune, prochaines pleine et nouvelle lunes, signification ; planète du jour avec son symbole (commandes visibles seulement) ;
- sources : site de l'horoscope et mentions des sites des autres données ;
- bouton Rafraichir dans le titre.

Le widget est utilisé quand la case "Template de widget" est cochée dans la configuration avancée de l'équipement (onglet Affichage). Elle est cochée par défaut. Case décochée : affichage standard de Jeedom, commande par commande.

> <img src="{{site.baseurl}}/plugin-horoscope/{{site.img}}/horoscope_widget.png" alt="Widget" width="700" />

### Fichier CSS du widget

L'apparence du widget est définie dans le fichier `plugins/horoscope/desktop/css/horoscope_widget.css`.

Classes du widget et exemples de personnalisation : [Documentation CSS]({{site.baseurl}}/plugin-horoscope/fr_FR/css)

## Chance du jour

Pour tous les équipements (Astroway et Freehoroscope), le plugin récupère aussi la chance du jour du signe sur freehoroscopeapi.com : 3 nombres de 1 à 99 et une couleur. Ils changent chaque jour à minuit (heure UTC), et sont mis à jour en même temps que l'horoscope.

- Le nom de la couleur est traduit dans la langue de l'horoscope (service MyMemory), une seule fois par couleur et par langue (même mémoire que la traduction de l'horoscope).
- Si le site ne répond pas, un avertissement est ajouté au log et l'horoscope est quand même mis à jour.
- Supprimer la commande "Nombres de chance" désactive la chance du jour pour l'équipement.

## Lune et planète du jour

Pour tous les équipements, le plugin récupère aussi la Lune du jour (phase, partie éclairée, signe de la Lune, prochaines pleine et nouvelle lunes, signification) et la planète du jour sur astroway.info, dans la langue de l'horoscope.

- Astroway limite ses adresses publiques à 30 requêtes par heure : ces valeurs, les mêmes pour tous les signes, sont gardées en mémoire pour la journée. Une seule demande par jour et par langue, pour tous les équipements.
- Si le site ne répond pas, un avertissement est ajouté au log et l'horoscope est quand même mis à jour.
- Supprimer la commande "Phase de la lune" (ou "Planète du jour") désactive la Lune (ou la planète du jour) pour l'équipement.

## Crédits

Données horoscope, chance du jour, Lune et planète du jour : <a href="https://freehoroscopeapi.com">Powered by FreeHoroscopeAPI</a> et <a href="https://api.astroway.info">Powered by astroway.api</a> ([Astroway](https://astroway.info)). Traductions : [MyMemory](https://mymemory.translated.net).
