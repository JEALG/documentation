# Plugin Horoscope

<img src="{{site.baseurl}}/plugin-horoscope/{{site.img}}/horoscope_icon.png" class="pluginLogo" width="100" />

## FAQ

- Est-ce que ce plugin s'appuie sur des API tierces ?

> Pour les données FreeHoroscope : le plugin utilise l'API : https://freehoroscopeapi.com/
>
> Pour les données Astroway : le plugin utilise l'API : https://astroway.info/fr/blog/

- Combien de requêtes le plugin envoie-t-il vers les sites ?

> Par sécurité, le plugin compte ses requêtes vers chaque site (variable `requestCount` de la configuration du plugin) : requêtes de l'heure en cours, du jour en cours, total depuis l'installation, et caractères envoyés à la traduction dans la journée. Au-delà des limites ci-dessous, inférieures à celles des sites, le plugin n'envoie plus de requête vers ce site jusqu'à l'heure ou au jour suivant.
>
> | Site | Par heure | Par jour | Limite du site |
> | :--- | :-------: | :------: | :------------- |
> | Astroway | 25 | 300 | 30 requêtes par heure (adresses publiques sans clé) |
> | Freehoroscopeapi | 100 | 500 | Pas de limite (protection contre une boucle) |
> | MyMemory (traduction) | 100 | 300, et 4 900 caractères | Environ 5 000 caractères par jour (quota gratuit) |
>
> - Chaque requête ajoute au log du plugin (niveau debug) une ligne avec le compteur, par exemple : `Requêtes Astroway : heure 3/25, jour 12/300`.
> - Limite atteinte : l'erreur "Limite de sécurité des requêtes atteinte" est ajoutée au log avec le compteur. Pour l'horoscope, l'erreur est affichée comme celle d'un site indisponible ; pour la traduction, le texte anglais est conservé ; pour la chance du jour, la Lune et la planète du jour, un avertissement est ajouté au log. Les commandes gardent leur dernière valeur.
> - Les compteurs sont ajoutés aux informations d'une demande d'aide sur le forum (Community).
> - Heure et jour : heure de Jeedom.

- Où voir les quotas des requêtes ?

> Dans la page de l'équipement, sous l'image : uniquement pour les sites du type sélectionné, avec le lien vers le site comme sur le widget, leur usage et des barres heure et jour (et caractères pour MyMemory). Barre verte, orange à partir de 75 %, rouge à 100 %. Les compteurs sont communs à tous les équipements ; les valeurs sont celles de l'ouverture de la page.
>
> | Type de l'équipement | Sites affichés |
> | :--- | :--- |
> | Astroway | Astroway (horoscope, Lune, planète du jour) |
> | Freehoroscope | Freehoroscopeapi (horoscope, chance du jour), MyMemory (traduction) |
