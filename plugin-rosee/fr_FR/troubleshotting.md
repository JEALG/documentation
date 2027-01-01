# Plugin Rosée - Givre - Tendance

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_icon.png" class="pluginLogo" width="100" />

## Troubleshooting

- Je n'ai pas d'informations qui remontent

> Il faut renseigner les équipements nécessaires aux différents calculs (température, humidité, pression...).<br/>
> Pour chaque champ, le bouton "Rechercher une commande" permet de sélectionner la commande source.

- Le point de givrage est égal à 5 °C

> Quand la température dépasse 5 °C, le point de givrage n'est plus calculé : sa valeur est fixée à 5 °C.

- Le calcul de la tendance ne se fait pas

> Après la création de l'équipement, il faut attendre 4 h pour disposer d'un historique suffisant et obtenir des résultats corrects.<br/>
> L'historique de la commande de pression doit être activé, de préférence avec "Répéter les valeurs identiques" sur Oui.

- Une pression exprimée en Pascals (Pa)

> Le calcul attend des hectopascals (hPa). Une pression renvoyée en Pa (valeur supérieure à 2000) est automatiquement convertie en hPa (division par 100). Une valeur inférieure à 2000 est considérée comme déjà en hPa et conservée telle quelle.

## Messages

### Le champ TYPE DE CALCUL ne peut être vide

```
Le champ TYPE DE CALCUL ne peut être vide pour l'équipement : <nom de l'équipement>
```

> Il faut choisir un type de calcul dans le champ "Type de Calcul" : il ne peut pas rester vide ou sur "Aucun".

![Type de Calcul Vide](../{{site.img}}/type_calcul.png)

### Le champ ... ne peut être vide

```
Configuration : Le champ <Température / Humidité Relative / Pression Atmosphérique ...> ne peut être vide [<nom de l'équipement>]
```

> Une commande source obligatoire n'est pas renseignée. Il faut sélectionner une commande à l'aide du bouton "Rechercher une commande" dans le champ concerné : Température (flèche bleue), Humidité Relative (flèche rouge) ou Pression Atmosphérique (flèche orange), voir image ci-dessous.

![Champ Vide](../{{site.img}}/erreur_champ_vide.png)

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

> Message du centre de messages affiché pour le calcul "Tendance Météo" : l'historique de la commande de pression doit obligatoirement être activé (voir images ci-dessous).

![Historique](../{{site.img}}/pression1.png)
<br/>
![Historique](../{{site.img}}/pression2.png)

Dans certains cas, il est aussi conseillé d'activer "Répéter les valeurs identiques" pour éviter l'erreur pendant les calculs.

![Historique](../{{site.img}}/pression3.png)

> Quand l'historique est bien activé, le log de l'équipement le confirme en vert : "L'historique de la commande ... est bien activé".

### Pression atmosphérique trop faible pour le calcul

```
Pression atmosphérique trop faible pour le calcul : <valeur> hPa
```

> La pression utilisée est trop basse pour être exploitable (valeur aberrante ou unité incorrecte). Il faut vérifier la commande de pression et son unité.
