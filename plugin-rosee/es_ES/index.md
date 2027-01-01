# Complemento «Rosée» - «Givre» - «Tendance»

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_icon.png" class="pluginLogo" width="100" />

## Importante

> **_Recordatorio_**: si no hay información sobre la actualización, es porque esta se refiere únicamente a la documentación, a las traducciones o a correcciones de errores menores.
> La versión mínima del core de Jeedom requerida pasa a ser la {{ site.data.versions.core_min }}.
> La versión mínima de Debian requerida pasa a ser la {{ site.data.versions.debian_min }}.

## Descripción

Este complemento permite conocer el punto de rocío para saber si la hierba estará mojada por la mañana o, en invierno, si habrá que raspar el parabrisas.
Para que funcione, hay que indicar un dispositivo de temperatura y otro de humedad (exteriores, por supuesto…).
También es posible calcular la tendencia meteorológica futura basándose en la evolución de la presión atmosférica.

## Configuración

El complemento no tiene configuración general. La página de cada dispositivo se organiza en tres partes:

- **Parámetros específicos** (parte izquierda): los parámetros utilizados por los cálculos;
- **Parámetros adicionales para el widget** (parte inferior izquierda): los parámetros utilizados únicamente por el widget;
- **Recuperar la información meteorológica** (parte derecha, bajo el icono): ayuda para rellenar los campos con los comandos de otros complementos meteorológicos.

### Parámetros específicos

Parte izquierda de la página: los parámetros utilizados por los cálculos.

- **Tipo de cálculo**: Humedad absoluta, Punto de escarcha, Punto de rocío, Punto de rocío y punto de escarcha (realiza todos los cálculos), Tendencia meteorológica o Temperatura percibida. Solo se muestran los campos útiles para el cálculo elegido.
- **Copia de las mediciones** (casilla «Copiar los datos de los parámetros en los comandos»):

  - Marcada: copia las mediciones elegidas (temperatura, humedad, presión, velocidad del viento) en comandos de información del dispositivo.
  - Sin marcar (por defecto para un dispositivo nuevo): estos comandos no se crean, y los ya creados dejan de actualizarse (pueden eliminarse). El valor sigue estando disponible en el comando elegido.
  - Al actualizar el complemento, la casilla se marca para los dispositivos que ya tenían estos comandos.

- El valor actual de cada comando elegido se muestra a la derecha del campo.
- Para la presión atmosférica (cálculo Tendencia meteorológica), una marca verde indica que el historial del comando está activado, y una cruz roja que no lo está: la tendencia necesita el historial.

Parámetros utilizados según el tipo de cálculo:

| Parámetro | Unidad | Información |
| :-------- | :---: | :---- |
| Temperatura | °C | Obligatorio (excepto Tendencia meteorológica) |
| Compensación de temperatura | °C | Opcional, 0 por defecto: se debe ajustar en función de las observaciones locales y de la posición del sensor |
| Humedad relativa | % | Obligatorio (excepto Tendencia meteorológica) |
| Presión atmosférica | hPa | Obligatorio para la Tendencia meteorológica (comando con historial activado, «Repetir valores idénticos» en «Sí»); para los demás cálculos, 1013,25 hPa por defecto si no se introduce ningún dato |
| Velocidad del viento | km/h | Obligatorio (Temperatura percibida); un comando en m/s se convierte en km/h |
| Umbral de la alerta de rocío | °C | 2 °C por defecto (disminución del punto de rocío T° - Tr°), se debe ajustar en función de las observaciones locales |
| Umbral de humedad absoluta | g/m³ | 2,8 por defecto: por debajo, es poco probable que se forme escarcha |
| Umbral de prealerta de Humidex | °C | 30 °C por defecto |
| Umbral de alerta alta de Humidex | °C | 40 °C por defecto (umbral de peligro) |

### Parámetros adicionales para el widget

En la parte inferior izquierda (tipo de cálculo Temperatura percibida): los parámetros utilizados únicamente por el widget, nunca por los cálculos.

| Parámetro | Unidad | Información |
| :-------- | :---: | :---- |
| Dirección del viento | ° o N, NE, E... | Opcional: brújula del widget. Un comando del complemento Metar con viento variable (VRB) se muestra como «Variable» |

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_config_widget.png" alt="Parámetros adicionales para el widget" width="700" />

### Recuperar la información meteorológica

En la parte derecha, bajo el icono, esta sección ayuda a rellenar los campos de la configuración con los comandos de los complementos Metar, Météo, weatherForecast o de las sondas Netatmo:

1. Elige la **Fuente**: un dispositivo Metar, Météo, weatherForecast, o «Netatmo: elegir las sondas».
2. Aparece una lista para cada medición utilizada por el tipo de cálculo (temperatura, humedad, presión, velocidad del viento), con el comando de la fuente elegida ya seleccionado. Cada medición puede tomarse de otra fuente (por ejemplo, la velocidad del viento del complemento Metar con la temperatura de una sonda Netatmo) o dejarse en «No rellenar».
3. Haz clic en **Validar**: los campos de la configuración se rellenan.
4. Comprueba los campos, que siguen siendo modificables, y luego guarda el dispositivo.

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_config_recuperer.png" alt="Recuperar la información meteorológica" width="700" />

Ejemplo con el tipo de cálculo Temperatura percibida: la dirección del viento, utilizada únicamente por el widget, se ofrece aparte.

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_config_recuperer_ressentie.png" alt="Recuperar la información meteorológica - Temperatura percibida" width="700" />

Observaciones:

- Netatmo: las sondas que se ofrecen en primer lugar son el módulo exterior para la temperatura y la humedad, la estación (módulo interior) para la presión y el anemómetro para el viento. Sin anemómetro, elige otra fuente para el viento (Metar, por ejemplo).
- Una presión en Pa se convierte automáticamente a hPa (el cálculo espera hPa): todo valor superior a 2000 se divide por 100, tanto en la visualización como en el cálculo. Los complementos Netatmo y Météo muestran la unidad Pa pero ya devuelven hPa (valor inferior a 2000): su valor se conserva tal cual.
- La dirección del viento, que solo sirve para el widget, se ofrece aparte, en «Parámetros adicionales para el widget».
- Los dispositivos de los complementos no instalados no se ofrecen. Para Netatmo, solo se ofrecen los módulos meteorológicos (no las cámaras, los detectores ni los termostatos).

### Control de los comandos fuente

En cada cálculo, se comprueba la fecha de actualización de cada comando fuente utilizado por el cálculo. Si un valor no se ha actualizado desde hace más de 24 h:

- el cálculo se realiza con el último valor conocido;
- se añade una advertencia al registro;
- se envía un mensaje al centro de mensajes de Jeedom (un solo mensaje por dispositivo y por campo, actualizado si se repite).

El mensaje se retira automáticamente en cuanto el valor vuelve a estar actualizado.

## Comandos creados

Los comandos dependen del tipo de cálculo. El complemento nunca modifica un comando existente: se conservan tus ajustes (nombre, visualización, historial).

### Punto de rocío

| Comando | LogicalId | Unidad | Mostrado | Historizado |
| :------- | :-------- | :---: | :------: | :--------: |
| Alerta de rocío | alert_1 |  | Sí | No |
| Punto de rocío | rosee | °C | Sí | No |
| Temperatura (1) | temperature | °C | No | No |
| Presión atmosférica (1) | pressure | hPa | No | No |
| Actualizar | refresh |  | Sí | |

### Punto de escarcha

| Comando | LogicalId | Unidad | Mostrado | Historizado |
| :------- | :-------- | :---: | :------: | :--------: |
| Humedad absoluta | humidityabs_m3 | g/m³ | Sí | No |
| Presión de vapor real | pressure_vapor | Pa | No | No |
| Proporción de mezcla | mixing_ratio | g/kg | No | No |
| Alerta de escarcha | alert_2 |  | Sí | No |
| Punto de escarcha | frost_point | °C | Sí | No |
| Mensaje | td |  | Sí | No |
| Mensaje numérico | td_num |  | No | No |
| Temperatura (1) | temperature | °C | No | No |
| Presión atmosférica (1) | pressure | hPa | No | No |
| Humedad relativa (1) | humidityrel | % | No | No |
| Actualizar | refresh |  | Sí | |

### Punto de rocío y punto de escarcha

| Comando | LogicalId | Unidad | Mostrado | Historizado |
| :------- | :-------- | :---: | :------: | :--------: |
| Humedad absoluta | humidityabs_m3 | g/m³ | Sí | No |
| Presión de vapor real | pressure_vapor | Pa | No | No |
| Proporción de mezcla | mixing_ratio | g/kg | No | No |
| Alerta de rocío | alert_1 |  | Sí | No |
| Punto de rocío | rosee | °C | Sí | No |
| Alerta de escarcha | alert_2 |  | Sí | No |
| Punto de escarcha | frost_point | °C | Sí | No |
| Mensaje | td |  | Sí | No |
| Mensaje numérico | td_num |  | No | No |
| Temperatura (1) | temperature | °C | No | No |
| Presión atmosférica (1) | pressure | hPa | No | No |
| Humedad relativa (1) | humidityrel | % | No | No |
| Actualizar | refresh |  | Sí | |

### Humedad absoluta

| Comando | LogicalId | Unidad | Mostrado | Historizado |
| :------- | :-------- | :---: | :------: | :--------: |
| Humedad absoluta | humidityabs_m3 | g/m³ | Sí | No |
| Presión de vapor real | pressure_vapor | Pa | No | No |
| Proporción de mezcla | mixing_ratio | g/kg | No | No |
| Temperatura (1) | temperature | °C | No | No |
| Presión atmosférica (1) | pressure | hPa | No | No |
| Humedad relativa (1) | humidityrel | % | No | No |
| Actualizar | refresh |  | Sí | |

### Tendencia meteorológica

| Comando | LogicalId | Unidad | Mostrado | Historizado |
| :------- | :-------- | :---: | :------: | :--------: |
| Tendencia | td |  | Sí | No |
| Tendencia numérica | td_num |  | Sí | Sí |
| Presión atmosférica (1) | pressure | hPa | No | No |
| dPdT | dPdT | hPa/h | No | No |
| Actualizar | refresh |  | Sí | |

### Temperatura percibida

| Comando | LogicalId | Unidad | Mostrado | Historizado |
| :------- | :-------- | :---: | :------: | :--------: |
| Prealerta de Humidex | alert_1 |  | Sí | No |
| Alerta de Humidex | alert_2 |  | Sí | No |
| Temperatura percibida | windchill | °C | No | No |
| Índice de calor (Humidex) | humidex |  | No | No |
| Mensaje | td |  | Sí | No |
| Mensaje numérico | td_num |  | No | No |
| Temperatura (1) | temperature | °C | No | No |
| Humedad relativa (1) | humidityrel | % | No | No |
| Velocidad del viento (1) | wind | km/h (2) | No | No |
| Actualizar | refresh |  | Sí | |

(1) Comando creado y actualizado solo si la casilla de copia está marcada.<br/>(2) Unidad del comando de velocidad del viento elegido (km/h si está en m/s, valor convertido, o sin unidad).

## Alerta de heladas

> Fuentes:
>
> - <a href="https://pon.fr/dzvents-alerte-givre-et-calcul-humidite-absolue/">https://pon.fr/dzvents-alerte-givre-et-calcul-humidite-absolue/</a>

El complemento calcula cuatro niveles de alerta:

|  Casos  | Información                                                                                                                                                                                                                                                         |
| :---: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **0** | - Cálculo: no se da ninguno de los casos siguientes<br/>- Alerta de escarcha: 0<br/>- Alerta de rocío: Automática<br/>- Mensaje numérico de escarcha: 0<br/>- Mensaje informativo: No hay riesgo de escarcha                                                                              |
| **1** | - Cálculo: (Temperatura <=1 y Punto de escarcha <= 0) y (Humedad absoluta (g/m³) < Umbral de humedad absoluta)<br/>- Alerta de escarcha: 1<br/>- Alerta de rocío: forzada a 0<br/>- Mensaje numérico: 1<br/>- Mensaje: Es poco probable que se forme escarcha a pesar de la temperatura |
| **2** | - Cálculo: (Temperatura <=4 y Punto de escarcha <= 0,5)<br/>- Alerta de escarcha: 1<br/>- Alerta de rocío: forzada a 0<br/>- Mensaje numérico: 2<br/>- Mensaje: Riesgo de escarcha                                                                                    |
| **3** | - Cálculo: (Temperatura <=1 y Punto de escarcha <= 0) y (Humedad absoluta (g/m³) > Umbral de humedad absoluta)<br/>- Alerta de escarcha: 1<br/>- Alerta de rocío: forzada a 0<br/>- Mensaje numérico: 3<br/>- Mensaje: Escarcha, Presencia de escarcha                 |

## Tendencia meteorológica

> Fuentes:
>
> - <a href="http://www.freescale.com/files/sensors/doc/app_note/AN3914.pdf">http://www.freescale.com/files/sensors/doc/app_note/AN3914.pdf</a>
> - <a href="https://www.parallax.com/sites/default/files/downloads/29124-Altimeter-Application-Note-501.pdf">https://www.parallax.com/sites/default/files/downloads/29124-Altimeter-Application-Note-501.pdf</a>

La tendencia se calcula con el historial de la presión atmosférica: última medición, mediciones de 2 h y 4 h antes. Por tanto, el comando de presión debe tener el historial activado.

> Si el historial está incompleto (por ejemplo, justo después de activar el historial), la tendencia y la tendencia numérica no se actualizan: hay que esperar a tener 4 h de historial.

El complemento calcula seis niveles de información. El icono sigue el tema de Jeedom (claro u oscuro):

|  Nivel  | Tendencia | Tema claro | Tema oscuro |
| :------: | :------- | :---------: | :----------: |
| <b>0</b> | Fuerte deterioro, inestable | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_0_light.svg" alt="Tendencia 0" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_0_dark.svg" alt="Tendencia 0" width="40" /></span> |
| <b>1</b> | Deterioro, mal tiempo prolongado | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_1_light.svg" alt="Tendencia 1" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_1_dark.svg" alt="Tendencia 1" width="40" /></span> |
| <b>2</b> | Deterioro lento, tiempo estable | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_2_light.svg" alt="Tendencia 2" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_2_dark.svg" alt="Tendencia 2" width="40" /></span> |
| <b>3</b> | Mejora gradual, tiempo estable | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_3_light.svg" alt="Tendencia 3" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_3_dark.svg" alt="Tendencia 3" width="40" /></span> |
| <b>4</b> | Mejora, buen tiempo duradero | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_4_light.svg" alt="Tendencia 4" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_4_dark.svg" alt="Tendencia 4" width="40" /></span> |
| <b>5</b> | Fuerte repunte, inestable | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_5_light.svg" alt="Tendencia 5" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_5_dark.svg" alt="Tendencia 5" width="40" /></span> |

El complemento ofrece dos widgets de comando para la tendencia numérica:

> - Rosee/Tendance: icono 40x40 (widget predeterminado)
> - Rosee/Tendance 80x80: icono 80x80

## Temperaturas percibidas

> Fuentes:
>
> - <a href="https://fr.m.wikipedia.org/wiki/Refroidissement_éolien#Calcul">https://fr.m.wikipedia.org/wiki/Refroidissement_éolien#Calcul</a>
> - <a href="http://www.meteo-mussidan.fr/hum.php">http://www.meteo-mussidan.fr/hum.php</a>

| Mensaje numérico | Mensaje                                                                                                            |
| :---------------: | :----------------------------------------------------------------------------------------------------------------- |
|     <b>-7</b>     | ¡Peligro! Riesgo extremadamente alto de congelación en menos de 2 minutos (véase la nota) y de hipotermia. Permanece a resguardo. |
|     <b>-6</b>     | Riesgo muy elevado de congelación en un plazo de 2 a 5 minutos (véase la nota) sin protección integral ni actividad. |
|     <b>-5</b>     | Alto riesgo de congelación en 5 a 10 minutos (véase la nota) de la piel expuesta y de hipotermia. |
|     <b>-4</b>     | Riesgo moderado de congelación de la piel expuesta en un plazo de entre 10 y 30 minutos y de hipotermia. |
|     <b>-3</b>     | Bajo riesgo de congelación e hipotermia. |
|     <b>-2</b>     | Bajo riesgo de congelación. |
|     <b>-1</b>     | Sin riesgo de congelación ni hipotermia (en condiciones normales de exposición). |
|     <b>1</b>      | Sensación de frescor o frío. |
|     <b>2</b>      | Sin molestias. |
|     <b>3</b>      | Sensación de bienestar. |
|     <b>4</b>      | Sensación de malestar más o menos intensa. |
|     <b>5</b>      | Sensación de incomodidad bastante intensa. Se recomienda precaución. Reducir el ritmo de ciertas actividades al aire libre. |
|     <b>6</b>      | Sensación generalizada de malestar. Peligro. Evitar el esfuerzo. |
|     <b>7</b>      | Peligro extremo. Paro laboral en numerosos sectores. |
|     <b>8</b>      | Golpe de calor inminente (peligro de muerte). |

## Widget del dispositivo

Cada dispositivo se muestra con el widget del complemento (Panel de control y móvil). Este widget es el mismo en los complementos Rosée, Tendance Baro y Température: icono grande del tipo de cálculo, valores principales y mensaje, mediciones elegidas en la configuración (excepto los umbrales y la compensación), alertas y resultados.

- El widget se utiliza cuando la casilla «Plantilla de widget» está marcada en la configuración avanzada del dispositivo (pestaña Visualización). Está marcada por defecto. Casilla sin marcar: visualización estándar de Jeedom.
- Comando con historial: al hacer clic en su valor se abre el historial, y una pequeña flecha indica la tendencia (subida, bajada o estable).
- Las estadísticas (mínimo | media | máximo) se muestran si la opción «Mostrar estadísticas en los widgets» de Jeedom está activa y si la casilla «Mostrar las estadísticas» del comando está marcada.
- Un signo de interrogación gris sustituye al icono mientras no haya ningún dato.

### Archivo CSS del widget

La apariencia del widget se define en el archivo `plugins/rosee/desktop/css/meteo_widget.css` (archivo idéntico en los 3 complementos).

Clases del widget y ejemplos de personalización: [Documentación CSS]({{site.baseurl}}/plugin-rosee/es_ES/css)

## Frecuencia de los cálculos

La frecuencia de los cálculos se ajusta en la página de configuración del complemento (parte Funcionalidades): cada 5, 10, 15 o 30 minutos, o cada hora. Por defecto: cada 30 minutos.

- Solo se calculan los dispositivos activos; el error de un dispositivo (un ajuste vacío, por ejemplo) no impide el cálculo de los siguientes.
- La tarea horaria se desactiva automáticamente si la tarea cada 30 minutos está activa.
- El comando Actualizar del dispositivo inicia el cálculo de inmediato.

## Más información

- **¿El complemento utiliza API de terceros?**

> No, el complemento realiza el cálculo internamente en función de la temperatura, la humedad y la velocidad del viento.

- **¿Qué es el enfriamiento eólico (o índice Windchill)?**

> El enfriamiento por el viento, también conocido a veces como «factor viento» o «windchill», se refiere a la sensación de frío que produce el viento, aunque la temperatura real del aire ambiente no baje.

- **¿Y el índice de calor o «humidex»?**

> El índice de calor (nombre original en inglés: Heat Index (HI) o humiture) es un índice desarrollado en Estados Unidos.
>
> Combina la temperatura del aire ambiente y la humedad relativa, en zonas a la sombra, para intentar determinar la percepción de la temperatura que experimenta el cuerpo humano, es decir, cuánto calor sentiría si la humedad relativa tuviera otro valor a la sombra.
>
> Este resultado también se conoce como la «temperatura percibida» o «temperatura aparente».
>
> Por ejemplo, cuando la temperatura es de 32 °C (o 90 °F) con un 70 % de humedad relativa:
>
> - El índice de calor es entonces de 41 °C (o 106 °F).
> - Esta temperatura del índice de calor tiene una humedad implícita (no especificada) del 20 %.
> - Es el valor de la humedad relativa para el que la fórmula del índice de calor indica que 41 °C se perciben como 41 °C.
> - Una temperatura del índice de calor de 32 °C tiene una humedad relativa implícita del 38 %.
>
> El índice de calor se basa en la capacidad del cuerpo humano para enfriar la piel mediante la producción de sudor.
>
> Esta se evapora en el aire, lo que requiere energía que se extrae del entorno y reduce la temperatura de la capa límite en contacto con la piel, lo que proporciona una sensación de frescor.
>
> A medida que aumenta la humedad relativa del aire, la evaporación se produce con mayor dificultad y provoca una sensación subjetiva de mayor calor. Este índice no debe confundirse con el factor «humidex» canadiense, que utiliza otra fórmula para cuantificar el mismo efecto.
