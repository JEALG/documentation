# Plugin Metar Infos

<img src="{{site.baseurl}}/plugin-metar_infos/{{site.img}}/metar_infos_icon.png" class="pluginLogo" width="100" />

## Documentación CSS

### Widget del equipo

Cada equipo se muestra con el widget del plugin (Dashboard y móvil):

- encabezado: imagen animada del tiempo (versión clara u oscura según el tema de Jeedom, cambiada de inmediato cuando cambia el tema), nombre del aeropuerto y código OACI, estado del cielo, hora de la observación (su antigüedad en la información emergente), distintivo CAVOK, temperatura y temperatura de sensación (si es diferente); "METAR no válido" si la última observación no es válida;
- medidas: humedad, punto de rocío, presión, visibilidad (y visibilidad mínima con su dirección), viento (brújula con la flecha en el sentido hacia el que va el viento, dirección y grados, velocidad, rango de dirección si el viento es variable), rachas (solo si las hay);
- nubes: hasta 3 capas con su altitud;
- puntuación meteorológica: barra de 0 (cielo azul) a 14 (diluvio);
- **Otra información**: bloque plegado (un clic en su título lo abre o lo cierra, la elección la guarda el navegador), con el número de informaciones presentes en el METAR: tiempo reciente, estado de las pistas, alcance visual en pista, cizalladura del viento, observaciones ("Ninguna" si la información no está en el METAR);
- boletín meteorológico, limitado a unas pocas líneas (**Leer más** muestra el texto completo);
- previsiones (TAF) con su periodo de validez y las temperaturas máxima / mínima previstas, para el tipo "Observaciones (METAR) + Previsiones (TAF)";
- **Datos sin procesar**: muestra el METAR (y el TAF) recibidos; fuente de los datos (NOAA).

El widget respeta la casilla "Mostrar" de los comandos: un comando sin marcar no se muestra en el widget (su casilla, su línea o su bloque se oculta). Los comandos de cálculo (validez del METAR y del TAF, dirección del viento en texto, hora UTC, fecha del TAF, rango del viento variable, dirección de la visibilidad mínima) se siguen utilizando aunque estén sin marcar. El comando "Observaciones" (parte RMK del METAR, utilizada sobre todo en Estados Unidos) está sin marcar por defecto. Se utiliza cuando la casilla "Plantilla de widget" está marcada en la configuración avanzada del equipo (pestaña Visualización). Está marcada por defecto. Casilla sin marcar: visualización estándar de Jeedom, comando a comando.

El tamaño de la imagen y de la temperatura sigue el ancho de la tarjeta.

> <img src="{{site.baseurl}}/plugin-metar_infos/{{site.img}}/metar_widget.png" alt="Widget, tema claro" width="700" />

> <img src="{{site.baseurl}}/plugin-metar_infos/{{site.img}}/metar_widget_dark.png" alt="Widget, tema oscuro" width="700" />

### Imágenes animadas

Las imágenes del tiempo están en la carpeta `plugins/Metar_infos/core/template/images/animate`: `<nombre>.svg` para el tema claro (nubes grises con un contorno) y `<nombre>_dark.svg` para el tema oscuro (nubes blancas). También las utiliza el widget del comando "Icono del tiempo" (visualización estándar).

| Imagen | Tiempo |
| :---- | :---- |
| `sunny`, `sunny-n` | Cielo despejado (día, noche) |
| `few`, `few-n` | Pocas nubes |
| `scattered`, `scattered-n` | Nubes dispersas |
| `broken`, `broken-n` | Nubes fragmentadas |
| `overcast` | Cielo cubierto |
| `haze`, `haze-n` | Calima |
| `fog` | Niebla |
| `drizzle` | Llovizna |
| `rain` | Lluvia |
| `snow` | Nieve |

### Archivo CSS del widget

La apariencia del widget se define en el archivo `plugins/Metar_infos/desktop/css/Metar_infos_widget.css`.

> Este archivo se reemplaza en cada actualización del plugin: no lo modifique. Ponga sus propias reglas en la personalización avanzada de Jeedom (**Ajustes → Sistema → Personalización avanzada**, parte CSS), reutilizando las clases de abajo.

Todas las clases del widget empiezan por `mtr-`.

| Clase | Elemento del widget |
| :----- | :---------------- |
| `mtr-widget` | Raíz del widget (todas las reglas empiezan por `.mtr-widget`) |
| `mtr-mobile` | Raíz del widget en la versión móvil |
| `mtr-invalid` | Raíz del widget cuando el METAR no es válido (encabezado y medidas atenuados) |
| `mtr-body` | Contenido del widget, bajo el título |
| `mtr-hero`, `mtr-art`, `mtr-img` | Encabezado, círculo e imagen animada del tiempo |
| `mtr-main` | Parte de texto del encabezado |
| `mtr-name`, `mtr-code` | Nombre del aeropuerto y código OACI |
| `mtr-sky` | Estado del cielo |
| `mtr-badges`, `mtr-badge`, `mtr-badge-time`, `mtr-badge-cavok`, `mtr-badge-valid`, `mtr-badge-invalid` | Distintivos: hora de la observación, CAVOK, METAR válido (verde), METAR no válido (rojo) |
| `mtr-taf-state` | Previsiones: distintivo de validez del TAF junto al título (verde: válido, rojo: no válido) |
| `mtr-tempbox`, `mtr-temp`, `mtr-feels` | Bloque de temperatura, temperatura, temperatura de sensación |
| `mtr-grid`, `mtr-chip`, `mtr-chip-icon`, `mtr-chip-value`, `mtr-chip-label`, `mtr-chip-sub` | Medidas: cuadrícula, casilla, icono coloreado, valor, nombre, información complementaria (visibilidad mínima, viento variable) |
| `mtr-wind`, `mtr-wind-text` | Casilla del viento, velocidad |
| `mtr-dirbox`, `mtr-compass`, `mtr-compass-n`, `mtr-compass-ring`, `mtr-compass-needle`, `mtr-dirtext` | Brújula del viento: bloque, brújula, letra N, círculo, flecha en el sentido hacia el que va el viento, dirección y grados |
| `mtr-clouds`, `mtr-clouds-head`, `mtr-layers`, `mtr-layer`, `mtr-layer-text`, `mtr-layer-alt` | Nubes: bloque, título, capas, descripción y altitud |
| `mtr-clouds-body`, `mtr-cloud-scale`, `mtr-cloud-ground`, `mtr-cloud-mark`, `mtr-cloud-mark-alt` | Nubes: esquema de la altura de las capas (suelo abajo, cada capa a su altura con su altitud) |
| `mtr-none` | Texto ausente (mensaje en cursiva) |
| `mtr-score-head`, `mtr-score-hint` | Puntuación meteorológica: título y escala (0: cielo azul, 14: diluvio) |
| `mtr-score`, `mtr-score-bar`, `mtr-score-fill`, `mtr-score-value` | Puntuación meteorológica: barra, parte rellena, valor |
| `mtr-details-head`, `mtr-details-chevron`, `mtr-details-title`, `mtr-details-count`, `mtr-details-some`, `mtr-details-list` | Otra información: título en el que se puede hacer clic, flecha, texto del título, número de informaciones presentes (`mtr-details-some`: al menos una), lista; `mtr-open` en `mtr-details`: bloque abierto |
| `mtr-details`, `mtr-detail`, `mtr-detail-last`, `mtr-detail-label`, `mtr-detail-value` | Otra información: bloque, línea (`mtr-detail-date` para las fechas: `mtr-detail-metar-date`, `mtr-detail-taf-date`; `mtr-detail-temps_recent`, `mtr-detail-pistes`, `mtr-detail-rvr`, `mtr-detail-cisaillement`, `mtr-detail-remarques`), última línea, nombre, valor (`mtr-none`: "Ninguna") |
| `mtr-card`, `mtr-card-head`, `mtr-card-title` | Marco de un texto, encabezado y título |
| `mtr-bulletin`, `mtr-taf`, `mtr-taf-temps` | Boletín meteorológico, previsiones (TAF), temperaturas máxima / mínima previstas |
| `mtr-text`, `mtr-clamp`, `mtr-open` | Texto; limitado a unas pocas líneas; `mtr-open`: texto completo |
| `mtr-link` | Enlaces Leer más / Reducir, Datos sin procesar |
| `mtr-foot`, `mtr-raw`, `mtr-source` | Pie del widget, datos sin procesar, fuente |

El color de acento es la variable `--mtr-c1`. El tamaño de la imagen (`mtr-art`), de la temperatura y de los valores sigue el ancho de la tarjeta (unidades `cqw`: `mtr-body` es un contenedor CSS).

Tarjeta estrecha (contenido de menos de 320 px): la temperatura pasa debajo del aeropuerto si falta espacio y el esquema de las nubes pasa por encima de las capas. El tamaño de los textos sigue también el ancho de la tarjeta: texto base de 10 a 16 px (12 px para un contenido de 340 px), y cada texto se define con la variable `--mtr-u` (1 px para un contenido de 340 px), por ejemplo `font-size: calc(11 * var(--mtr-u))`. Para ampliar o reducir todos los textos de una vez, redefinir la variable en `.mtr-widget .mtr-body`, por ejemplo `.mtr-widget .mtr-body { --mtr-u: calc(clamp(12px, 4cqw, 18px) / 12); }`.

Ejemplos de reglas para la personalización avanzada:

```css
/* Temperatura en naranja */
.mtr-widget .mtr-temp { color: rgb(240, 140, 50); }
/* Imagen del tiempo de tamaño fijo */
.mtr-widget .mtr-art { width: 70px; height: 70px; }
/* Sin la puntuación meteorológica */
.mtr-widget .mtr-score, .mtr-widget .mtr-score-head { display: none; }
/* Sin el esquema de la altura de las nubes */
.mtr-widget .mtr-cloud-scale { display: none !important; }
```
