# Complemento Tendance Baro

<img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/baro_icon.png" class="pluginLogo" width="100" />

## Solución de problemas

- No recibo ninguna información

> Hay que indicar el comando de presión necesario para el cálculo. El comando también debe estar historizado para que la tendencia funcione.<br/>
> El botón «Buscar un comando» permite seleccionar el comando de origen.

- El cálculo de la tendencia no se realiza

> Tras la creación del dispositivo, hay que esperar 4 h para disponer de un historial suficiente y obtener resultados correctos.<br/>
> El historial del comando de presión debe estar activado, preferiblemente con «Repetir los valores idénticos» en Sí.

- Una presión expresada en pascales (Pa)

> El cálculo espera hectopascales (hPa). Una presión devuelta en Pa (valor superior a 2000) se convierte automáticamente a hPa (división por 100). Un valor inferior a 2000 se considera que ya está en hPa y se conserva tal cual.

## Mensajes

### El campo Presión atmosférica no puede estar vacío

```
Configuration : Le champ Pression Atmosphérique ne peut être vide [<nom de l'équipement>]
```

> El comando de presión no está indicado. Hay que seleccionarlo con el botón «Buscar un comando».

### El valor ... no puede estar vacío

```
La valeur : <libellé> (<nom de la commande>) pour l'équipement [<nom de l'équipement>] ne peut être vide
```

> El comando está bien seleccionado, pero no devuelve ningún valor. Hay que comprobar que el dispositivo de origen funciona y devuelve correctamente un valor.

### El valor ... debe ser un número

```
La valeur : <libellé> (<nom de la commande>) pour l'équipement [<nom de l'équipement>] doit être un nombre : <valeur>
```

> El comando devuelve un valor que no es numérico (texto, unidad pegada al valor...). Hay que comprobar el comando de origen para que devuelva un valor numérico.

### El valor ... no se ha actualizado desde hace más de 24 h

```
La valeur : <libellé> (<nom de la commande>) n'a pas été mise à jour depuis plus de 24 h (<date>). Vérifier l'équipement source
```

> Este mensaje del centro de mensajes señala un comando de origen que ya no se actualiza. El valor utilizado para el cálculo puede estar obsoleto: hay que comprobar el dispositivo de origen. El mensaje desaparece en cuanto el valor vuelve a estar actualizado.

### El historial del comando Presión debe estar activado

```
L'historique de la commande <nom de la commande> doit être activé
```

> Mensaje del centro de mensajes: el historial del comando de presión debe estar obligatoriamente activado (ver imágenes a continuación).

![Historial](../{{site.img}}/pression1.png)
<br/>
![Historial](../{{site.img}}/pression2.png)

En algunos casos, también se recomienda activar «Repetir los valores idénticos» para evitar el error durante los cálculos.

![Historial](../{{site.img}}/pression3.png)

> Cuando el historial está bien activado, el registro del dispositivo lo confirma en verde: «El historial del comando ... está bien activado».
