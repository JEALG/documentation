# Plugin Temperature

<img src="{{site.baseurl}}/plugin-temperature/{{site.img}}/temperature_icon.png" class="pluginLogo" width="100" />

## Troubleshooting

- Je n'ai pas d'informations qui remontent

> Il faut renseigner les commandes de température, d'humidité relative et de vitesse du vent nécessaires au calcul de la température ressentie.<br/>
> Le bouton "Rechercher une commande" permet de sélectionner la commande source.

- La vitesse du vent semble incorrecte

> Le calcul attend des km/h. Si la commande est en m/s, le plugin convertit automatiquement en km/h. Si aucune unité n'est renseignée sur la commande, le calcul est fait en supposant des km/h : il faut alors préciser l'unité de la commande source.

## Messages

### Le champ ... ne peut être vide

```
Configuration : Le champ <Température / Humidité Relative / Vitesse du Vent> ne peut être vide [<nom de l'équipement>]
```

> Une commande source obligatoire n'est pas renseignée. Il faut sélectionner une commande à l'aide du bouton "Rechercher une commande" dans le champ concerné.

![Champ Vide](../{{site.img}}/temperature_vide.png)

### La valeur ... ne peut être vide

```
La valeur : <libellé> (<nom de la commande>) pour l'équipement [<nom de l'équipement>] ne peut être vide
```

> La commande est bien sélectionnée, mais elle ne renvoie aucune valeur. Il faut vérifier que l'équipement source fonctionne et remonte bien une valeur.

### La valeur ... doit être un nombre

```
La valeur : <libellé> (<nom de la commande>) pour l'équipement [<nom de l'équipement>] doit être un nombre : <valeur>
```

> La commande renvoie une valeur qui n'est pas numérique (texte, unité collée à la valeur...). Il faut vérifier la commande source pour qu'elle renvoie une valeur numérique.

### La valeur ... n'a pas été mise à jour depuis plus de 24 h

```
La valeur : <libellé> (<nom de la commande>) n'a pas été mise à jour depuis plus de 24 h (<date>). Vérifier l'équipement source
```

> Ce message du centre de messages signale une commande source qui ne se met plus à jour. La valeur utilisée pour le calcul risque d'être obsolète : il faut vérifier l'équipement source. Le message disparaît dès que la valeur est de nouveau à jour.
