# Plugin Tendance Baro

<img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/baro_icon.png" class="pluginLogo" width="100" />

## Troubleshooting

- Je n'ai pas d'informations qui remontent

> Il faut renseigner la commande de pression nécessaire au calcul. La commande doit aussi être historisée pour que la tendance fonctionne.<br/>
> Le bouton "Rechercher une commande" permet de sélectionner la commande source.

- Le calcul de la tendance ne se fait pas

> Après la création de l'équipement, il faut attendre 4 h pour disposer d'un historique suffisant et obtenir des résultats corrects.<br/>
> L'historique de la commande de pression doit être activé, de préférence avec "Répéter les valeurs identiques" sur Oui.

- Une pression exprimée en Pascals (Pa)

> Le calcul attend des hectopascals (hPa). Une pression renvoyée en Pa (valeur supérieure à 2000) est automatiquement convertie en hPa (division par 100). Une valeur inférieure à 2000 est considérée comme déjà en hPa et conservée telle quelle.

## Messages

### Le champ Pression Atmosphérique ne peut être vide

```
Configuration : Le champ Pression Atmosphérique ne peut être vide [<nom de l'équipement>]
```

> La commande de pression n'est pas renseignée. Il faut la sélectionner à l'aide du bouton "Rechercher une commande".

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

### L'historique de la commande Pression doit être activé

```
L'historique de la commande <nom de la commande> doit être activé
```

> Message du centre de messages : l'historique de la commande de pression doit obligatoirement être activé (voir images ci-dessous).

![Historique](../{{site.img}}/pression1.png)
<br/>
![Historique](../{{site.img}}/pression2.png)

Dans certains cas, il est aussi conseillé d'activer "Répéter les valeurs identiques" pour éviter l'erreur pendant les calculs.

![Historique](../{{site.img}}/pression3.png)

> Quand l'historique est bien activé, le log de l'équipement le confirme en vert : "L'historique de la commande ... est bien activé".
