# Plugin Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## FAQ

- Comment changer les couleurs ou la présentation des widgets ?

> Pour changer les couleurs ou la présentation du widget, des tuiles des appareils et des fenêtres : [Documentation CSS]({{site.baseurl}}/plugin-freebox_os/fr_FR/css)

- Comment désactiver le widget dédié d'un équipement ?

> Ouvrir la **Configuration avancée** de l'équipement (bouton en haut de la page de l'équipement), décocher la case **"Template de widget"** de l'onglet **Informations**, puis sauvegarder. Le widget standard de Jeedom est alors affiché, avec les options de personnalisation de l'affichage du core. Recocher la case pour revenir au widget dédié.

### Air Média

- Pourquoi l'équipement Air Média n'est-il pas créé ?

> L'équipement Air Média n'est créé que si l'option **Créer l'équipement Air Média** est cochée dans les réglages de l'assistant d'authentification, puis une recherche des équipements relancée. L'option n'est pas cochée par défaut, car le fonctionnement d'AirMedia est vraiment aléatoire selon les players. Lors de la mise à jour du plugin, elle est cochée si l'équipement Air Média existait déjà.

- Quels players peut-on utiliser avec Air Média ?

> Les players proposés sont ceux que la Freebox détecte sur le réseau (Freebox Player, Apple TV, TV, ordinateur, enceinte...). La Freebox n'accepte que deux types d'envoi : **photo** et **vidéo**. Un player qui ne lit ni l'un ni l'autre (par exemple une enceinte, qui ne lit que l'audio) reste dans la liste, mais le widget affiche **"Aucun média pris en charge"** et rien n'est envoyé.

- Quelle URL faut-il saisir ?

> - **Vidéo** : l'URL doit pointer directement vers un fichier vidéo (ex. .mp4, .mov), pas vers une page web. Une vidéo YouTube, par exemple, ne fonctionne pas.
> - **Photo** : le chemin du fichier sur le disque de la Freebox (ex. /Disque dur/Photos/photo.jpg).
>
> Exemple de vidéo pour un essai : `http://anon.nasa-global.edgesuite.net/HD_downloads/GRAIL_launch_480.mov`

- Peut-on diffuser un fichier au lieu d'une URL ?

> Oui, depuis le Dashboard : le bouton **"Choisir un fichier"** à côté du champ URL ouvre une fenêtre avec deux onglets :
> - **Disque de la Freebox** : choisir une photo ou une vidéo sur le disque de la Freebox. Une vidéo est relayée au player par Jeedom.
> - **Depuis cet appareil** : envoyer une photo ou une vidéo depuis l'ordinateur ou le téléphone. Le fichier est rangé dans le dossier **"Jeedom AirMedia"** du disque de la Freebox, puis supprimé au clic sur **Arrêt**, à l'envoi d'un autre fichier ou après 3 heures. La taille maximale se règle dans l'équipement (**"Taille maximale d'un fichier envoyé"**, 200 Mo par défaut). La configuration de PHP de Jeedom (upload_max_filesize, post_max_size) peut limiter davantage.
>
> Prérequis :
> - l'application du plugin doit avoir le droit **"Accès au gestionnaire de fichiers"** dans Freebox OS (gestion des accès, onglet Applications) ;
> - pour une vidéo du disque, le player doit pouvoir joindre Jeedom à son **adresse interne** (Réglages > Système > Configuration > Réseaux).

- Comment envoyer un média depuis le widget ?

> Choisir le player, puis le média (seuls les types pris en charge par ce player sont proposés), saisir l'URL et, si le player est protégé, son mot de passe. Les choix sont envoyés à la Freebox au clic sur **Lecture** ou **Arrêt**.

- La Freebox renvoie une erreur lors de l'envoi : que faire ?

> Le message d'erreur est indiqué dans le log du plugin :
> - **Erreur http** : la Freebox n'a pas pu lire l'URL. Vérifier qu'elle pointe directement vers un fichier vidéo accessible.
> - **Type de média non pris en charge** (code unimplemented) ou **format non pris en charge** (code unsupported_media) : ce player ne sait pas lire ce média ou ce format de fichier.
> - **Mot de passe** (code unauthorized) : le player demande un mot de passe, absent ou incorrect.
> - **Player introuvable** (code unknown_target) : le player est éteint ou n'est plus sur le réseau.
> - **Le player refuse l'envoi** (code bad_target) : code non documenté par Free, fréquent avec les appareils Apple (Apple TV, Mac).

- Air Média ne fonctionne pas avec mon Apple TV (ou un autre appareil AirPlay) : pourquoi ?

> L'envoi est fait par la Freebox elle-même, le plugin ne fait que transmettre la demande. Le fonctionnement d'Air Média avec les appareils AirPlay récents est aléatoire et dépend des versions de la Freebox et du player : la Freebox ne gère pas tous les formats (vidéos en H.265, flux protégés) et certains appareils refusent son envoi. Pistes à essayer :
> - désactiver puis réactiver Air Média dans Freebox OS (Paramètres de la Freebox > Réseau local > Air Média), puis redémarrer la Freebox et le player ;
> - vérifier dans les réglages AirPlay du player que l'accès est autorisé aux appareils du réseau ;
> - essayer avec un autre fichier vidéo (format H.264) ou un autre player, par exemple un Freebox Player.
