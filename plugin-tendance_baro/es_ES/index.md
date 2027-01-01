# Complemento Tendance Baro

<img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/baro_icon.png" class="pluginLogo" width="100" />

## Importante

> **_Recordatorio_**: si no hay información sobre la actualización, es porque esta se refiere únicamente a la documentación, a las traducciones o a correcciones de errores menores.
> La versión mínima del core de Jeedom requerida pasa a ser la {{ site.data.versions.core_min }}.
> La versión mínima de Debian requerida pasa a ser la {{ site.data.versions.debian_min }}.

## Descripción

Este complemento permite calcular la tendencia meteorológica futura basándose en la evolución de la presión atmosférica de las últimas horas.

## Configuración

El complemento no tiene configuración general. La página de cada dispositivo se organiza en dos partes:

- **Parámetros específicos** (parte izquierda): el parámetro utilizado por el cálculo;
- **Recuperar la información meteorológica** (parte derecha, bajo el icono): ayuda para rellenar los campos con los comandos de otros complementos meteorológicos.

### Parámetros específicos

Parte izquierda de la página: el parámetro utilizado por el cálculo de la tendencia.

- **Copia de la medición** (casilla «Copiar el dato del parámetro en el comando»):

  - Marcada: copia la presión atmosférica elegida en un comando de información del dispositivo.
  - Sin marcar (por defecto para un dispositivo nuevo): este comando no se crea, y el ya creado deja de actualizarse (puede eliminarse). El valor sigue estando disponible en el comando elegido.
  - Al actualizar el complemento, la casilla se marca para los dispositivos que ya tenían este comando.

- El valor actual de cada comando elegido se muestra a la derecha del campo.
- Para la presión atmosférica, una marca verde indica que el historial del comando está activado, y una cruz roja que no lo está: la tendencia necesita el historial.

| Parámetro | Unidad | Información |
| :-------- | :---: | :---- |
| Presión atmosférica | hPa | Obligatorio: comando con historial activado, con «Repetir valores idénticos» en «Sí» |

### Recuperar la información meteorológica

En la parte derecha, bajo el icono, esta sección ayuda a rellenar los campos de la configuración con los comandos de los complementos Metar, Météo, weatherForecast o Netatmo:

1. Elige la **Fuente**: un dispositivo Metar, Météo, weatherForecast, o «Netatmo: elegir las sondas».
2. Aparece una lista para la presión atmosférica, con el comando de la fuente elegida ya seleccionado. Puede sustituirse por el de otra fuente.
3. Haz clic en **Validar**: el campo Presión atmosférica se rellena.
4. Comprueba el campo, que sigue siendo modificable, y luego guarda el dispositivo.

<img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/baro_config_recuperer.png" alt="Recuperar la información meteorológica" width="700" />

Observaciones:

- Netatmo: la estación (módulo interior) se ofrece en primer lugar.
- Una presión en Pa se convierte automáticamente a hPa (el cálculo espera hPa): todo valor superior a 2000 se divide por 100, tanto en la visualización como en el cálculo. Los complementos Netatmo y Météo muestran la unidad Pa pero ya devuelven hPa (valor inferior a 2000): su valor se conserva tal cual.
- Los dispositivos de los complementos no instalados no se ofrecen. Para Netatmo, solo se ofrecen los módulos meteorológicos (no las cámaras, los detectores ni los termostatos).

### Control de los comandos fuente

En cada cálculo, se comprueba la fecha de actualización de cada comando fuente utilizado por el cálculo. Si un valor no se ha actualizado desde hace más de 24 h:

- el cálculo se realiza con el último valor conocido;
- se añade una advertencia al registro;
- se envía un mensaje al centro de mensajes de Jeedom (un solo mensaje por dispositivo y por campo, actualizado si se repite).

El mensaje se retira automáticamente en cuanto el valor vuelve a estar actualizado.

## Comandos creados

El complemento nunca modifica un comando existente: se conservan tus ajustes (nombre, visualización, historial).

| Comando | LogicalId | Unidad | Mostrado | Historizado |
| :------- | :-------- | :---: | :------: | :--------: |
| dPdT | dPdT | hPa/h | No | No |
| Presión atmosférica (1) | pressure | hPa | No | No |
| Tendencia | td |  | Sí | No |
| Tendencia numérica | td_num |  | Sí | Sí |
| Actualizar | refresh |  | Sí | |

(1) Comando creado y actualizado solo si la casilla de copia está marcada.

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
| <b>0</b> | Fuerte deterioro, inestable | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_0_light.svg" alt="Tendencia 0" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_0_dark.svg" alt="Tendencia 0" width="40" /></span> |
| <b>1</b> | Deterioro, mal tiempo prolongado | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_1_light.svg" alt="Tendencia 1" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_1_dark.svg" alt="Tendencia 1" width="40" /></span> |
| <b>2</b> | Deterioro lento, tiempo estable | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_2_light.svg" alt="Tendencia 2" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_2_dark.svg" alt="Tendencia 2" width="40" /></span> |
| <b>3</b> | Mejora gradual, tiempo estable | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_3_light.svg" alt="Tendencia 3" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_3_dark.svg" alt="Tendencia 3" width="40" /></span> |
| <b>4</b> | Mejora, buen tiempo duradero | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_4_light.svg" alt="Tendencia 4" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_4_dark.svg" alt="Tendencia 4" width="40" /></span> |
| <b>5</b> | Fuerte repunte, inestable | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_5_light.svg" alt="Tendencia 5" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_5_dark.svg" alt="Tendencia 5" width="40" /></span> |

El complemento ofrece dos widgets de comando para la tendencia numérica:

> - Baro/Tendance: icono 40x40 (widget predeterminado)
> - Baro/Tendance 80x80: icono 80x80

## Widget del dispositivo

Cada dispositivo se muestra con el widget del complemento (Panel de control y móvil). Este widget es el mismo en los complementos Rosée, Tendance Baro y Température: icono grande del tipo de cálculo, valores principales y mensaje, mediciones elegidas en la configuración (excepto los umbrales y la compensación), alertas y resultados.

- El widget se utiliza cuando la casilla «Plantilla de widget» está marcada en la configuración avanzada del dispositivo (pestaña Visualización). Está marcada por defecto. Casilla sin marcar: visualización estándar de Jeedom.
- Comando con historial: al hacer clic en su valor se abre el historial, y una pequeña flecha indica la tendencia (subida, bajada o estable).
- Las estadísticas (mínimo | media | máximo) se muestran si la opción «Mostrar estadísticas en los widgets» de Jeedom está activa y si la casilla «Mostrar las estadísticas» del comando está marcada.
- Un signo de interrogación gris sustituye al icono mientras no haya ningún dato.

### Archivo CSS del widget

La apariencia del widget se define en el archivo `plugins/baro/desktop/css/meteo_widget.css` (archivo idéntico en los 3 complementos).

Clases del widget y ejemplos de personalización: [Documentación CSS]({{site.baseurl}}/plugin-tendance_baro/es_ES/css)

## Frecuencia de los cálculos

La frecuencia de los cálculos se ajusta en la página de configuración del complemento (parte Funcionalidades): cada 5, 10, 15 o 30 minutos, o cada hora. Por defecto: cada 30 minutos.

- Solo se calculan los dispositivos activos; el error de un dispositivo (un ajuste vacío, por ejemplo) no impide el cálculo de los siguientes.
- La tarea horaria se desactiva automáticamente si la tarea cada 30 minutos está activa.
- El comando Actualizar del dispositivo inicia el cálculo de inmediato.
