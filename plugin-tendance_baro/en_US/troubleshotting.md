# Tendance Baro Plugin

<img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/baro_icon.png" class="pluginLogo" width="100" />

## Troubleshooting

- I don't get any information

> You must fill in the pressure command required for the calculation. The command must also have history enabled for the trend to work.<br/>
> The "Search for a command" button lets you select the source command.

- The trend calculation is not performed

> After the device is created, you must wait 4 h to have a sufficient history and get correct results.<br/>
> The pressure command history must be enabled, preferably with "Repeat identical values" set to Yes.

- A pressure expressed in Pascals (Pa)

> The calculation expects hectopascals (hPa). A pressure returned in Pa (value above 2000) is automatically converted to hPa (division by 100). A value below 2000 is considered already in hPa and kept as is.

## Messages

### The Atmospheric Pressure field cannot be empty

```
Configuration : Le champ Pression Atmosphérique ne peut être vide [<nom de l'équipement>]
```

> The pressure command is not filled in. You must select it using the "Search for a command" button.

### The ... value cannot be empty

```
La valeur : <libellé> (<nom de la commande>) pour l'équipement [<nom de l'équipement>] ne peut être vide
```

> The command is indeed selected, but it returns no value. You must check that the source device works and does return a value.

### The ... value must be a number

```
La valeur : <libellé> (<nom de la commande>) pour l'équipement [<nom de l'équipement>] doit être un nombre : <valeur>
```

> The command returns a value that is not numeric (text, unit stuck to the value...). You must check the source command so that it returns a numeric value.

### The ... value has not been updated for more than 24 h

```
La valeur : <libellé> (<nom de la commande>) n'a pas été mise à jour depuis plus de 24 h (<date>). Vérifier l'équipement source
```

> This message from the message center reports a source command that is no longer updating. The value used for the calculation may be outdated: you must check the source device. The message disappears as soon as the value is up to date again.

### The Pressure command history must be enabled

```
L'historique de la commande <nom de la commande> doit être activé
```

> Message from the message center: the pressure command history must be enabled (see images below).

![History](../{{site.img}}/pression1.png)
<br/>
![History](../{{site.img}}/pression2.png)

In some cases, it is also recommended to enable "Repeat identical values" to avoid the error during the calculations.

![History](../{{site.img}}/pression3.png)

> When the history is properly enabled, the device log confirms it in green: "The command ... history is properly enabled".
