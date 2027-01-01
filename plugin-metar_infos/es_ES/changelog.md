# Plugin Metar Infos

<img src="{{site.baseurl}}/plugin-metar_infos/{{site.img}}/metar_infos_icon.png" class="pluginLogo" width="100" />

## Importante

> **_Recordatorio_**: si no hay información sobre la actualización, es porque esta se refiere únicamente a la actualización de la documentación, a traducciones o a correcciones de errores menores.
> La versión mínima requerida del core de Jeedom pasa a la {{ site.data.versions.core_min }}.
> La versión mínima requerida de Debian pasa a la {{ site.data.versions.debian_min }}.

> **_Otra información_**: este registro de cambios se aloja de forma provisional a la espera de que vuelva a estar operativo el sitio web oficial.

## Información sobre el historial de cambios

## 2026

### 30/12/2026

- Widget: tamaño de los textos adaptado al ancho de la tarjeta (texto base de 10 a 16 px); tarjeta estrecha: temperatura debajo del aeropuerto si falta espacio, esquema de las nubes por encima de las capas
- Comando «Etat du ciel» renombrado «État du ciel»; cambio de nombre del comando existente en la actualización del plugin, salvo si su nombre se ha modificado
- Corrección: dirección del viento bloqueada a 360° (y otros comandos de valor fijo) en los equipos creados con versiones antiguas: la fórmula de cálculo reducida a un número (p. ej. 360) se elimina en la actualización del plugin, las fórmulas del usuario se conservan
- Corrección: widget congelado tras un redibujado (valores antiguos mostrados de nuevo, actualizaciones en directo ignoradas hasta recargar la página)
- Previsiones TAF: condiciones principales del TAF añadidas (viento, visibilidad, nubes durante todo el periodo), hora de fin de cada periodo, probabilidad (PROB30, PROB40), viento y rachas de las evoluciones; texto duplicado eliminado (p. ej. «Niebla, Niebla»)
- TAF: temperaturas máxima y mínima previstas = la más alta y la más baja de todos los valores del TAF (en lugar de la primera); «TAF» duplicado al principio del TAF sin procesar eliminado
- Widget: «Otra información» en un bloque plegado (clic en el título para abrirlo) con el número de informaciones presentes; «Ninguna» si la información no está en el METAR
- Widget: viento de dirección variable (VRB) mostrado «Variable» (en lugar de 0°); visibilidad mínima oculta cuando no está en el METAR
- Comandos renombrados sin apóstrofo (eliminado por Jeedom): Viento variable mín, Viento variable máx, Antigüedad observación; cambio de nombre de los comandos existentes en la actualización del plugin
- Registros: un solo valor por parámetro en la línea de un elemento del METAR; puntuación meteorológica final mostrada
- Boletín meteorológico: viento de dirección variable (VRB) indicado, rango de variación del viento en el orden correcto (de ... y ...), doble espacio antes de km/h eliminado
- Widget: enlace Leer más mostrado cuando el texto está cortado, periodo del TAF con la forma «26 a 15h - 27 a 21h», números sin separador de miles (1029 hPa)
- Widget: se respeta la casilla «Mostrar» de los comandos (dato sin marcar oculto). Los comandos mostrados por el widget se marcan en la creación y, una sola vez, en la actualización del plugin (salvo Observaciones, oculta por defecto)
- Tiempo presente: intensidad después del fenómeno («Llovizna (débil)» en lugar de «Hay llovizna débil», «en las proximidades» para VC, «Lluvia y llovizna» para varios fenómenos)
- Lista de aeropuertos actualizada desde la NOAA (5645 estaciones METAR activas en 226 países): elección del país y luego del aeropuerto, aeropuertos con previsiones marcados TAF, países mostrados en el idioma de Jeedom. Tipo «METAR + TAF» imposible para un aeropuerto sin previsiones TAF (METAR elegido automáticamente)
- Widget: esquema de la altura de las nubes (capas dibujadas a su altura sobre el suelo) y título «Puntuación meteorológica» con su escala
- Widget: validez del METAR y del TAF mostrada (distintivos verdes o rojos); comandos METAR válido y TAF válido marcados «Mostrar» (una sola vez en la actualización)
- Descarga en https y control del contenido recibido (estación y tipo METAR/TAF solicitados, nuevo intento en caso contrario): no más datos de otra estación o de otro tipo
- Configuración: la lista País / Aeropuerto sigue el código OACI introducido a mano (su país y su aeropuerto, o «fuera de lista»); datos actualizados en cada guardado
- Widget: fechas del METAR y del TAF (con su antigüedad) en «Otra información», fecha del TAF en el idioma de Jeedom
- Nubes: altura exacta en los textos (152 metros en lugar de 150), idéntica al comando Altitud de las nubes
- TAF: encabezado «TAF AMD» (o COR) repetido eliminado, fenómenos y capas de nubes en minúsculas en las previsiones
- Nuevos comandos: temperatura de sensación, CAVOK, visibilidad mínima y su dirección, viento variable (rango de dirección), alcance visual en pista, estado de las pistas, cizalladura del viento, tiempo reciente, observaciones, antigüedad de la observación; TAF: inicio y fin de validez, temperaturas máxima / mínima previstas. Se añaden a los equipos existentes en la actualización del plugin (o al guardar el equipo) y se muestran en el widget
- Imágenes del tema claro: nubes grises más oscuras con un contorno, para que se vean bien sobre fondo claro
- Widget: medidas presentadas como los plugins Rosée, Température y Tendance Baro (icono coloreado, valor, nombre); viento mostrado con una brújula (dirección y grados)
- Nuevo widget del equipo (Dashboard y móvil): imagen animada del tiempo, aeropuerto, estado del cielo, temperatura, medidas, viento con flecha, nubes, puntuación meteorológica, boletín, previsiones TAF, datos sin procesar; tamaño adaptado al ancho de la tarjeta; clases CSS descritas en la Documentación CSS
- Imágenes animadas para el tema oscuro: nubes grises con el tema claro (antes invisibles sobre fondo claro), nubes blancas con el tema oscuro, también para el widget del comando «Icono del tiempo»
- Página del equipo: JavaScript sin jQuery (core 4.5)
- Traducciones de la descodificación: espesor y extensión de los depósitos en pista, menos, de / hasta (previsiones), cúmulo / cumulonimbo y contaminación traducidos; no más una segunda traducción de textos ya traducidos
- PHP 8: TAF sin previsiones o sin estación leído sin aviso
- Creación de los comandos a partir de un archivo de descripción (core/config/json/cmd/Metar_infos.json), como los plugins Rosée, Tendance Baro, Température y Horoscope; los comandos TAF se crean solo para el tipo «Observaciones (METAR) + Previsiones (TAF)»
- Actualización del plugin: el nombre, el icono, el widget y los valores mín/máx de los comandos ya no se reemplazan en cada actualización (ajustes del usuario conservados); solo se aplican las correcciones antiguas si es necesario (TAF válido, conversión del viento a km/h)
- TAF: el periodo de validez (p. ej. 2609/2715 = del 26 a las 09:00 al 27 a las 15:00 UTC) se descodifica en lugar de señalarse como un elemento desconocido en el registro
- Nuevo equipo: tipo de información «Observaciones (METAR)» seleccionado por defecto
- Registros armonizados con los otros plugins (bloques Actualización y Creación de los comandos, descodificación del METAR a nivel debug, una sola línea por elemento del METAR con los métodos probados y los valores encontrados); un error de un equipo se añade al registro sin bloquear la actualización de los siguientes
- Información para Community: equipos desactivados y código OACI indicados
- Descarga de los METAR y TAF con la función HTTP del core de Jeedom (com_http); una estación desconocida (error HTTP) se señala ahora como un error de descarga

### 19/12/2026

- Configuración de la clave API: desactivación y acceso restringido
- Core mini: 4.5
- Debian Mini: 12
- Eliminación de código para Core 3.x

### 30/08/2026

- Traslado de la documentación beta y la traducción

### 06/03/2026

- Mejoras y actualización del complemento

## 2025

### 26/01/2025

- Actualización del enlace a la documentación
- Mejora del registro para los problemas de descarga de datos
- Comprobación de TAF válida antes de actualizar los datos TAF

## 2024

### 28/12/2024

- Mejoras en el registro
- Actualización del icono del complemento
- Actualización de la pantalla para el Market

### 25/11/2024

- Conversión de las ráfagas de viento en km/h
- Se han añadido ráfagas de viento para los nuevos dispositivos (para los dispositivos antiguos, basta con registrarlo).
- Se ha añadido un widget móvil al comando «Icono del tiempo»
- Se ha añadido un icono para el control del punto de rocío

### 22/11/2024

- Añadir imagen de nieve al widget

### 13/11/2024

- Sustitución del widget «Badge» por el widget «Line» (esto solo se aplica a los nuevos dispositivos) [https://community.jeedom.com/t/affichage-nouveau-plugin-metar-infos-sur-mobile/133685](https://community.jeedom.com/t/affichage-nouveau-plugin-metar-infos-sur-mobile/133685)

### 12/11/2024

- Corrección máxima del comando «Dirección del viento (grados)»

### 04/11/2024

- Mejoras en los mensajes de voz [https://community.jeedom.com/t/bug-humidite/133056](https://community.jeedom.com/t/bug-humidite/133056)

### 03/11/2024

- Mejoras en los mensajes de voz [https://community.jeedom.com/t/bug-humidite/133056](https://community.jeedom.com/t/bug-humidite/133056)
- Corrección de un error en la actualización de los dispositivos. Gracias, @jpty.

### 01/11/2024

- Ajuste de humedad mínima/máxima [https://community.jeedom.com/t/bug-humidite/133056](https://community.jeedom.com/t/bug-humidite/133056)
- Corrección de la conversión de la velocidad del viento
- Eliminación de los paréntesis en los mensajes de voz[https://community.jeedom.com/t/bug-humidite/133056/4](https://community.jeedom.com/t/bug-humidite/133056/4)
- Traducción al francés de la fecha para los comandos «Boletín meteorológico» y «Hora local del telegrama»

### 27/10/2024

- Mejora del boletín meteorológico de voz [https://community.jeedom.com/t/demande-damelioration-de-ce-super-plugin/132881](https://community.jeedom.com/t/demande-damelioration-de-ce-super-plugin/132881)

### 05/10/2024

- Es necesario añadir una imagen de FOG para el widget

### 24/09/2024

- Corrección de los avisos de PHP 8
- Repetición de los textos de las previsiones
- Incorporación de los valores mínimo, máximo y unidad en los controles numéricos
- Corrección de un error, gracias @jpty [https://community.jeedom.com/t/error-debian-12-php8/127613](https://community.jeedom.com/t/error-debian-12-php8/127613)
- Limpieza del código
- Añadir traducciones
- Corrección de las tareas programadas
- Actualización de los nombres de los comandos (Actualización + Nuevo) => Incorporación de la traducción
- Se ha añadido el comando «icono del tiempo» => Gracias, @Phpvarious + se ha añadido un widget
- Eliminación de la orden de tendencia
- Actualización del código de la OACI (error tipográfico)
- Se han recuperado todas las actualizaciones de los pedidos => Gracias, @Phpvarious
- Mejora de los registros
- Cambio del logicalId para el comando «TAF válido» de «TAFvalide» a «tafvalide»

> **Atención: Es necesario registrar los dispositivos para disponer de las últimas correcciones o nuevas funciones de control.**
>
> **Versión mini del Core V4.3**

### 05/02/2024

- Eliminación del enlace a la comunidad tras el cambio al núcleo 4.4
- Mejora de la visualización debajo de la tabla

### 14/01/2024

- Mejoras para Core V4.4

### 08/01/2024

- Corrección de un error en el menú desplegable: selección del aeropuerto

### 01/01/2024

- Mejora de la información para la comunidad en Core 4.4
- Errores tipográficos
- Aviso de corrección de PHP 8

## 2023

### 02/06/2024

- Añadir enlace a la comunidad

### 02/04/2024

- Compatibilidad con Core 4.4
