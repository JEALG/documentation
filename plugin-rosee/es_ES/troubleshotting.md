# Complemento «Rosée» - «Givre» - «Tendance»

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_icon.png" class="pluginLogo" width="100" />

## Resolución de problemas

- No tengo información al respecto

> Hay que indicar los dispositivos necesarios para los distintos cálculos (temperatura, humedad, presión...).<br/>
> Para cada campo, el botón «Buscar un comando» permite seleccionar el comando fuente.

- El punto de escarcha es igual a 5 °C

> Cuando la temperatura supera los 5 °C, ya no se calcula el punto de escarcha: su valor se fija en 5 °C.

- El cálculo de la tendencia no se realiza

> Tras crear el dispositivo, hay que esperar 4 h para disponer de un historial suficiente y obtener resultados correctos.<br/>
> El historial del comando de presión debe estar activado, preferiblemente con «Repetir valores idénticos» en «Sí».

- Una presión expresada en pascales (Pa)

> El cálculo espera hectopascales (hPa). Una presión devuelta en Pa (valor superior a 2000) se convierte automáticamente a hPa (división por 100). Un valor inferior a 2000 se considera ya en hPa y se conserva tal cual.

## Mensajes

### El campo TIPO DE CÁLCULO no puede estar vacío

```
Le champ TYPE DE CALCUL ne peut être vide pour l'équipement : <nom de l'équipement>
```

> Hay que elegir un tipo de cálculo en el campo «Tipo de cálculo»: no puede quedar vacío ni en «Ninguno».

![Tipo de cálculo vacío](../{{site.img}}/type_calcul.png)

### El campo ... no puede estar vacío

```
Configuration : Le champ <Température / Humidité Relative / Pression Atmosphérique ...> ne peut être vide [<nom de l'équipement>]
```

> Un comando fuente obligatorio no está indicado. Hay que seleccionar un comando con el botón «Buscar un comando» en el campo correspondiente: Temperatura (flecha azul), Humedad relativa (flecha roja) o Presión atmosférica (flecha naranja), véase la imagen siguiente.

![Campo vacío](../{{site.img}}/erreur_champ_vide.png)

### El valor ... no puede estar vacío

```
La valeur : <libellé> (<nom de la commande>) pour l'équipement [<nom de l'équipement>] ne peut être vide
```

> El comando está bien seleccionado, pero no devuelve ningún valor. Hay que comprobar que el dispositivo fuente funciona y devuelve efectivamente un valor.

### El valor ... debe ser un número

```
La valeur : <libellé> (<nom de la commande>) pour l'équipement [<nom de l'équipement>] doit être un nombre : <valeur>
```

> El comando devuelve un valor que no es numérico (texto, unidad pegada al valor...). Hay que comprobar el comando fuente para que devuelva un valor numérico.

### El valor ... no se ha actualizado desde hace más de 24 h

```
La valeur : <libellé> (<nom de la commande>) n'a pas été mise à jour depuis plus de 24 h (<date>). Vérifier l'équipement source
```

> Este mensaje del centro de mensajes señala un comando fuente que ya no se actualiza. El valor utilizado para el cálculo puede estar obsoleto: hay que comprobar el dispositivo fuente. El mensaje desaparece en cuanto el valor vuelve a estar actualizado.

### El historial del comando Presión debe estar activado

```
L'historique de la commande <nom de la commande> doit être activé
```

> Mensaje del centro de mensajes mostrado para el cálculo «Tendencia meteorológica»: el historial del comando de presión debe estar obligatoriamente activado (véanse las imágenes a continuación).

![Historial](../{{site.img}}/pression1.png)
<br/>
![Historial](../{{site.img}}/pression2.png)

En algunos casos, también es recomendable activar «Repetir valores idénticos» para evitar el error durante los cálculos.

![Historial](../{{site.img}}/pression3.png)

> Cuando el historial está bien activado, el registro del dispositivo lo confirma en verde: «El historial del comando ... está bien activado».

### Presión atmosférica demasiado baja para el cálculo

```
Pression atmosphérique trop faible pour le calcul : <valeur> hPa
```

> La presión utilizada es demasiado baja para ser aprovechable (valor aberrante o unidad incorrecta). Hay que comprobar el comando de presión y su unidad.
