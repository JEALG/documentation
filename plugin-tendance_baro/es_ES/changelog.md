# Complemento Tendance Baro

<img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/baro_icon.png" class="pluginLogo" width="100" />

## Importante

> **_Recordatorio_**: si no hay información sobre la actualización, es porque esta se refiere únicamente a la actualización de la documentación, a traducciones o a correcciones de errores menores.
> La versión mínima del core de Jeedom requerida pasa a la {{ site.data.versions.core_min }}.
> La versión mínima de Debian requerida pasa a la {{ site.data.versions.debian_min }}.

## Información sobre el historial de cambios

## 2026

### 30/12/2026

- Widget: tamaño de los textos adaptado al ancho del mosaico (texto de base de 10 a 16 px); presión en Pa de una fuente en hPa (Netatmo, Météo) mostrada en hPa
- Widget: presentación adaptada al ancho del mosaico (mosaico estrecho: imagen y espacios reducidos, imagen por encima de los valores si es muy estrecho); mediciones bajo el encabezado, en todo el ancho (imagen grande alineada con los valores principales)
- Cálculos: control de los comandos de origen, un valor no actualizado desde hace más de 24 h se señala en el registro y mediante un mensaje en el centro de mensajes (retirado automáticamente cuando el valor vuelve a estar actualizado)
- Configuración: nueva sección «Recuperar la info meteorológica», rellena los campos con los comandos de los complementos Metar, Météo, weatherForecast o de las sondas Netatmo, una fuente por medición (modificable)
- Widget: dirección del viento del complemento Metar en viento variable (VRB) mostrada «Variable» sin flecha, como el widget Metar (en lugar de N 0°)
- Corrección: comandos bloqueados en un valor fijo en los dispositivos creados con versiones antiguas: fórmula de cálculo reducida a un número (p. ej. 360) eliminada al actualizar el complemento, se conservan las fórmulas del usuario
- Corrección: widget congelado tras un redibujado (valores antiguos mostrados de nuevo, actualizaciones en directo ignoradas hasta la recarga de la página)
- Seguridad: visualización del valor de los comandos de la configuración limitada a los comandos de información (un comando de acción nunca se ejecuta)
- Widget: tamaño del icono (o de la imagen) y del valor principal adaptado al ancho del mosaico
- Widget: imágenes animadas en el encabezado (rocío, escarcha, rocío + escarcha, humedad absoluta, temperatura percibida) y flechas de tendencia animadas, en versión clara y oscura según el tema de Jeedom
- Nuevo icono del complemento
- Nuevos iconos del widget Tendencia, adaptados a los temas claro y oscuro
- Tendencia numérica: historizada en la creación, con la casilla «Mostrar las estadísticas» marcada
- Nuevo widget universal del dispositivo (Dashboard y móvil): mediciones elegidas en la configuración, resultados de los cálculos, icono de la tendencia e historial de los comandos historizados (opción «Plantilla de widget» de la configuración avanzada del dispositivo)
- Visualización del valor actual del comando elegido en la configuración
- Nueva opción «Copiar el dato del parámetro en el comando» (Presión atmosférica): desactivada por defecto para los nuevos dispositivos, activada al actualizar para los dispositivos que ya tienen el comando
- Corrección: error si el campo Presión atmosférica está vacío
- Optimización del código: cálculos, registros, tareas programadas y creación de los comandos (archivo de descripción de los comandos) idénticos en los complementos Rosée, Tendance Baro y Température
- Tareas programadas: la tarea horaria se desactiva si la tarea cada 30 minutos está activa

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

### 19/04/2025

- Migración del complemento de GitHub

### 06/02/2025

- Actualización del enlace a la documentación

### 15/01/2025

- Errores tipográficos

## 2024

### 30/12/2024

- Mejora del registro + traducción

### 28/12/2024

- Errores tipográficos
- Mejoras en el registro

### 27/09/2024

- Corrección de un error en la instalación desde Market

#### 25/09/2024

- Corrección de un error en setConfiguration al crear comandos

### 22/09/2024

- Tendencia: si no hay datos en el historial, los datos de tendencia y la tendencia numérica no se actualizan
- Traducción

### 13/09/2024

- Mejora del plugin de registro
- Reanudación de la creación de pedidos
- Corrección de un error en la actualización (dos tareas cron activas al mismo tiempo)
- Traducción cortesía de @Mips
- Tendencia: no se realiza el cálculo si el historial es nulo
- Corrección de la advertencia de PHP8

### 04/02/2024

- Eliminación del enlace a la comunidad tras el cambio al núcleo 4.4
- Mejora de la barra de búsqueda

## 2023 

### 08/10/2023

- Mejora de la información para la comunidad en Core 4.4
- Errores tipográficos

### 02/04/2023

- Corrección para Core 4.4
- La versión mini Core del complemento es la 4.2

### Versión 20230327

- Errores tipográficos

## 2022 

### Versión 20220909

- Incorporación de la funcionalidad Core V4.3

### Versión 20220205

- Pantalla Core v4.2

## 2021

### Versión 20210728

- Visualización de la tabla Core v4.2 (beta)
- Corrección del objeto principal
- Mejora general de la visualización

## 2020

### Versión 20201129

- Mejora de la visualización, incorporación de información emergente en los controles
- Mejoras y actualizaciones en los controles

### Versión 20201027

- Mejora visual en el panel de control
- Mejora en la creación de pedidos
- Mejoras y actualizaciones en los controles
- Modificación de la visualización de los controles
- Se ha añadido el reinicio de la búsqueda de BP
- Clean Log + código
- Corrección de un error que provocaba la eliminación del comando «Refresh»
- Aviso de corrección de PHP
- Corrección de variables no definidas
- Corrección de un error en la creación de comandos
- Mejora de la lista de objetos principales

### Versión 20200525

- Corrección de un error en la recreación de los comandos
- Limpieza final tras el traslado de la documentación
- Mejora del código (gestión de la visualización de parámetros según el modo de cálculo)

### Versión 20200523

- Actualización de la documentación

### Versión 20200512

- Corrección de un error en el registro individual de cada dispositivo
- Registro de los dispositivos tras cada actualización
- Modificación del widget para la tendencia

### Versión 20200418

- Se ha añadido un widget principal para los controles, excepto para «Tendencia»
- Añadir widget para la tendencia (solo para Core V4)
- Actualización de la documentación
- Modificación de las variables internas de los cálculos

### Versión 20200414

- Solución del error de cálculo de tendencias

### Versión 20200413

- Incorporación de un registro adicional en modo DEBUG
- Limpieza del registro
- Solución del error de cálculo de tendencias
- Se ha añadido un botón para recrear los comandos
- Modificación de la creación de comandos
- Asignación de los valores mínimo y máximo en la «Tendencia numérica»
- Mejora de la pantalla V4

> \*Nota: No olvides hacer una copia de seguridad de cada dispositivo

## <2020

### Versión 2.2

- Añadir una tarea programada cada 30
- Mejora de la visualización para el Core V4
- Posibilidad de cambiar el nombre de los comandos
- Corrección de los historiales
- Comando «Actualizar» (en el mosaico, el escenario, etc.)
- Mejora de los registros
- Corrección del texto de los créditos
- Corrección de un error: los datos ya no se actualizan si el dispositivo está desactivado
- Limpieza de carpetas

> _Nota: Se recomienda desinstalar el complemento y volver a instalarlo_

### Versión 2.1

- Compatibilidad con PHP 7.3
- Migración a Font Awesome 5
- Migración de la visualización al formato Core V4

### Versión 2.0

- Actualización para compatibilidad con Jeedom V3

### Versión 1.0

- Creación del complemento
