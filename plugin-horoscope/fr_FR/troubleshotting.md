# Plugin Horoscope

<img src="{{site.baseurl}}/plugin-horoscope/{{site.img}}/horoscope_icon.png" class="pluginLogo" width="100" />

## Troubleshotting

- Je n'ai pas d'informations qui remontent

> Les commandes sont créées automatiquement après l'enregistrement de l'équipement.

- Je n'ai pas d'actualisation automatique

> Il faut vérifier que la valeur d'Auto-actualisation ne soit pas vide
>
> <img src="../{{site.img}}/horoscope_actualisation.png" alt="Auto actualisation" width="900" />

- Je n'ai pas d'informations qui s'affiche sur le dashboard

> Il faut cocher les cases des informations voulues dans l'équipement
>
> ![Commande](../{{site.img}}/horoscope_commande.png)

- Le site ne répond pas, ou l'horoscope n'est pas mis à jour

> Si le site ne répond pas (site indisponible, quota atteint...), l'erreur est ajoutée au log du plugin, et affichée à la sauvegarde de l'équipement ou au clic sur Rafraichir. Les commandes gardent leur dernière valeur.
>
> - Nombre de requêtes limité : la réponse d'un site est gardée 15 minutes (plusieurs équipements du même signe et du même type, sauvegardes rapprochées), la chance du jour jusqu'à minuit (heure UTC), la Lune et la planète du jour pour la journée. Une erreur n'est jamais gardée : la mise à jour suivante interroge de nouveau le site.
> - Seuls les équipements actifs sont mis à jour, à l'heure de leur auto-actualisation ; l'erreur d'un équipement n'empêche pas la mise à jour des suivants.

- Que faut-il joindre à une demande d'aide sur le forum (Community) ?

> Rien de plus : pour une demande d'aide sur le forum (Community), le plugin ajoute lui-même le détail des équipements (signe, source et type, langue, auto-actualisation), le compteur des requêtes et son niveau de log.
