# Plugin Horoscope

<img src="{{site.baseurl}}/plugin-horoscope/{{site.img}}/horoscope_icon.png" class="pluginLogo" width="100" />

## Important

> - **_Pour rappel_**, s'il n'y a pas d'information sur la mise à jour, c'est qu'elle concerne uniquement la documentation, les traductions ou des corrections de bugs mineurs.
> - La version minimale du core Jeedom requise passe à la {{ site.data.versions.core_min }}.
> - La version minimale de Debian requise passe à la {{ site.data.versions.debian_min }}.

## Info Changelog BETA

## 2027

### 02/01/2027

- Mise à jour de(s) widget(s)

## 2026

### 27/12/2026

- Widget : taille des textes adaptée à la largeur de la tuile (texte de base de 10,5 à 12 px), image du signe plus petite, texte limité à 5 lignes (bouton Lire la suite)
- Correction : commandes bloquées sur une valeur fixe sur les équipements créés avec d'anciennes versions : formule de calcul réduite à un nombre (ex. 360) supprimée à la mise à jour du plugin, les formules de l'utilisateur sont conservées
- Correction : widget figé après un redessin (anciennes valeurs réaffichées, mises à jour en direct ignorées jusqu'au rechargement de la page)

### 26/12/2026

- Widget : taille de l'icône (ou de l'image) et de la valeur principale adaptée à la largeur de la tuile
- Nouvelle icône du plugin
- Chance du jour pour tous les équipements (freehoroscopeapi.com) : nombres de chance et couleur de chance (nom traduit et code couleur), affichés dans le widget
- Lune et planète du jour pour tous les équipements (astroway.info) : phase, partie éclairée, signe de la Lune, prochaines pleine et nouvelle lunes, signification, planète du jour ; une seule demande par jour pour tous les équipements ; affichées dans le widget avec le dessin de la Lune
- Moins de requêtes vers les sites : réponses gardées en mémoire (horoscope 15 minutes, chance du jour jusqu'à minuit UTC), traductions gardées 31 jours et partagées entre les équipements (une seule fonction pour éviter de traduire de nouveau un texte identique), plus aucune demande de traduction avant l'heure de reprise quand le quota MyMemory est atteint
- Page de l'équipement : quotas des requêtes sous l'image, uniquement pour les sites du type sélectionné, avec le lien vers chaque site (barres heure, jour et caractères)
- Liste des types : libellés Freehoroscope simplifiés (Jour, Hebdomadaire, Mensuel), la traduction est indiquée dans les quotas
- Sécurité : compteur des requêtes par site (heure, jour, total, caractères traduits) et limites inférieures à celles des sites, au-delà desquelles le plugin n'envoie plus de requête ; compteur dans le log et dans les informations pour Community
- Widget et documentation : mentions "Powered by FreeHoroscopeAPI" et "Powered by astroway.api" demandées par les sites
- Choix de la langue de l'horoscope dans l'équipement (10 langues ; langue de Jeedom sélectionnée automatiquement) : texte du site pour Astroway, langue de la traduction pour Freehoroscope (nouvelle commande nommée "Horoscope traduit")
- Nouveau widget de l'équipement (Dashboard et mobile) aux couleurs de l'élément du signe : signe et dates, période, texte de l'horoscope (Lire la suite, texte original pour Freehoroscope), lien vers le site de l'horoscope ; fichier CSS du widget décrit dans la documentation
- Erreur d'un site : le message renvoyé par le site est ajouté à l'erreur
- Optimisation du code : logs et création des commandes (fichier de description des commandes) identiques aux plugins Rosée, Tendance Baro et Température
- Suppression du site Astroo : les équipements restants passent sur Astroway, et les anciennes commandes hebdomadaires par décan sont supprimées
- Suppression du site Sigastra (clé partenaire obligatoire depuis le 15/10/2026) : les équipements passent sur Astroway avec la même période (Jour, Hebdomadaire ou Mensuel), et les commandes Amour, Travail, Énergie, Conseil et leurs notes sont supprimées
- Requêtes vers les sites de l'horoscope et vers le service de traduction avec la fonction HTTP du core Jeedom (com_http)
- Suppression de l'option "Utiliser le http au lieu du https" (utilisée uniquement par le site Astroo)
- La commande traduite (horoscope_FR) est créée uniquement pour Freehoroscope (texte en anglais traduit)
- Traduction : découpage du texte sans couper les caractères accentués
- Si le site ne répond pas, le message d'erreur est affiché à la sauvegarde ou à l'actualisation de l'équipement
- Correction : messages de la mise à jour du plugin écrits dans le log du plugin Freebox_OS
- Page de l'équipement sans jQuery (core 4.5) ; suppression du fichier ajax inutilisé
- Nouvelle documentation beta
- Nouvelles images des signes, colorées selon leur élément (feu, terre, air, eau) : versions pour les thèmes clair et sombre (widget Signe du zodiaque), cartes des équipements et page de configuration

### 19/12/2026

- Configuration Clef API : Désactivation et accès restreint
- Core mini : 4.5
- Debian Mini : 12
- Suppression code pour Core 3.x

### 21/11/2026

- Suppression contrôle "type horoscope dans le Pré-save
- Contrôle du type d'horoscope au post save si la case "Activer" est coché.
- Contrôle du type de signe au post save si la case "Activer" est coché.

### 01/11/2026

- Amélioration données horoscope Jour pour la source "astroway.info" : Résultat en français
- Amélioration log

### 24/10/2026

- Amélioration données horoscope Jour pour la source "freehoroscopeapi" en anglais et ajout d'un traducteur
- Amélioration données horoscope Jour pour la source "astroway.info" (attention au nombre de requêtes)

### 19/09/2026

- Amélioration données horoscope Jour pour la source "SIGASTRA"

### 18/09/2026

- Ajout source "SIGASTRA"

### 17/09/2026

- Amélioration récupération des données
- changement format date

### 16/09/2026

- Ajout option http ou https pour mise à jour des données

### 29/08/2026

- Déplacement documentation beta
- Ajout image "default"
- Amélioration suite changement site astro