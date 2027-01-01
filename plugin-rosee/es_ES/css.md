# Complemento «Rosée» - «Givre» - «Tendance»

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_icon.png" class="pluginLogo" width="100" />

## Documentación CSS

La apariencia del widget se define en el archivo `plugins/rosee/desktop/css/meteo_widget.css` (archivo idéntico en los 3 complementos).

> Este archivo se reemplaza en cada actualización del complemento: no lo modifiques. Pon tus propias reglas en la personalización avanzada de Jeedom (**Ajustes → Sistema → Personalización avanzada**, parte CSS), reutilizando las clases siguientes.

### Vista previa

Ejemplos del widget con el tema claro y luego el tema oscuro de Jeedom:

> <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_widget.png" alt="Widget, tema claro" width="700" />

> <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_widget_dark.png" alt="Widget, tema oscuro" width="700" />

### Imágenes animadas

Imagen grande del encabezado según el tipo de cálculo (animada en el widget):

| Tipo de cálculo | Tema claro | Tema oscuro |
| :------------- | :---------: | :----------: |
| Punto de rocío | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_rosee.svg" alt="Punto de rocío" width="60" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_rosee_dark.svg" alt="Punto de rocío" width="60" /></span> |
| Rocío - Escarcha | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_rosee_givre.svg" alt="Rocío - Escarcha" width="60" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_rosee_givre_dark.svg" alt="Rocío - Escarcha" width="60" /></span> |
| Punto de escarcha | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_givre.svg" alt="Punto de escarcha" width="60" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_givre_dark.svg" alt="Punto de escarcha" width="60" /></span> |
| Humedad absoluta | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_humidityabs.svg" alt="Humedad absoluta" width="60" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_humidityabs_dark.svg" alt="Humedad absoluta" width="60" /></span> |
| Temperatura percibida | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_temperature.svg" alt="Temperatura percibida" width="60" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_temperature_dark.svg" alt="Temperatura percibida" width="60" /></span> |

Imagen de la tendencia (cálculo Tendencia): la flecha avanza suavemente en su dirección.

| Tendencia | Tema claro | Tema oscuro |
| :------- | :---------: | :----------: |
| <b>0</b> Fuerte deterioro, inestable | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_0_light.svg" alt="Tendencia 0" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_0_dark.svg" alt="Tendencia 0" width="40" /></span> |
| <b>1</b> Deterioro, mal tiempo prolongado | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_1_light.svg" alt="Tendencia 1" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_1_dark.svg" alt="Tendencia 1" width="40" /></span> |
| <b>2</b> Deterioro lento, tiempo estable | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_2_light.svg" alt="Tendencia 2" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_2_dark.svg" alt="Tendencia 2" width="40" /></span> |
| <b>3</b> Mejora gradual, tiempo estable | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_3_light.svg" alt="Tendencia 3" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_3_dark.svg" alt="Tendencia 3" width="40" /></span> |
| <b>4</b> Mejora, buen tiempo duradero | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_4_light.svg" alt="Tendencia 4" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_4_dark.svg" alt="Tendencia 4" width="40" /></span> |
| <b>5</b> Fuerte repunte, inestable | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_5_light.svg" alt="Tendencia 5" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_5_dark.svg" alt="Tendencia 5" width="40" /></span> |

### Clases
Todas las clases del widget empiezan por `mtw-`.

| Clase | Elemento del widget |
| :----- | :---------------- |
| `mtw-widget` | Raíz del widget (todas las reglas empiezan por `.mtw-widget`) |
| `mtw-mobile` | Raíz del widget en versión móvil |
| `mtw-hero` | Encabezado: icono grande, tipo de cálculo, valores principales, mensaje |
| `mtw-art` | Ubicación de la imagen o el icono grande del encabezado |
| `mtw-img` | Imagen animada del tipo de cálculo, con la clase del tipo de cálculo: `mtw-img-rosee`, `mtw-img-rosee_givre`, `mtw-img-givre`, `mtw-img-humidityabs`, `mtw-img-temperature` |
| `mtw-tendance` | Imagen animada de la tendencia (cálculo Tendencia) |
| `mtw-ico` | Icono del encabezado cuando no hay imagen, con la clase del tipo de cálculo: `mtw-ico-rosee`, `mtw-ico-rosee_givre`, `mtw-ico-givre`, `mtw-ico-humidityabs`, `mtw-ico-temperature`, `mtw-ico-tendance`; `mtw-ico-unknown`: signo de interrogación (sin datos) |
| `mtw-type` | Nombre del tipo de cálculo |
| `mtw-big`, `mtw-biglabel` | Valor principal y su nombre |
| `mtw-msg` | Mensaje (tendencia, escarcha, confort) |
| `mtw-scale`, `mtw-scale-bar`, `mtw-scale-cursor` | Escala de confort de la temperatura percibida (del frío al calor) |
| `mtw-measures`, `mtw-chip`, `mtw-chip-value`, `mtw-chip-label` | Mediciones elegidas en la configuración (temperatura, humedad, presión, viento), bajo el encabezado, en todo el ancho |
| `mtw-compass`, `mtw-dirtext` | Brújula y texto de la dirección del viento |
| `mtw-alerts`, `mtw-alert`, `mtw-on` | Alertas; `mtw-on`: alerta en curso |
| `mtw-level-info`, `mtw-level-frost`, `mtw-level-warning`, `mtw-level-danger` | Nivel de la alerta: rocío, escarcha, prealerta de Humidex, alerta de Humidex |
| `mtw-tiles`, `mtw-tile`, `mtw-tile-value`, `mtw-tile-label` | Mosaicos de los otros resultados |

Las imágenes animadas están en la carpeta `plugins/rosee/core/template/img/animate`: `<cálculo>.svg` para el tema claro y `<cálculo>_dark.svg` para el tema oscuro (se cambian de inmediato cuando cambia el tema de Jeedom). Las imágenes de la tendencia son `plugins/rosee/core/template/img/tendance_<0 a 5>_light.svg` y `_dark.svg`.

El tamaño de la imagen grande, del icono y del valor principal sigue el ancho del mosaico (unidades `cqw`: el contenido del widget, clase `mtw-body`, es un contenedor CSS). Mosaico estrecho (contenido de menos de 380 px): imagen, espacios y etiquetas reducidos; menos de 280 px: imagen por encima de los valores. Ejemplo para fijar el tamaño:

El tamaño de los textos también sigue el ancho del mosaico: texto base de 10 a 16 px (12 px para un contenido de 340 px), y cada texto se define con la variable `--mtw-u` (1 px para un contenido de 340 px), por ejemplo `font-size: calc(11 * var(--mtw-u))`. Para ampliar o reducir todos los textos de una vez, redefine la variable en `.mtw-widget .mtw-body`, por ejemplo `.mtw-widget .mtw-body { --mtw-u: calc(clamp(12px, 4cqw, 18px) / 12); }`.

```css
.mtw-widget .mtw-img { width: 64px; height: 64px; }
.mtw-widget .mtw-ico { font-size: 52px; }
```

El color de una alerta en curso es la variable `--mtw-alert` de su nivel.

Ejemplos de reglas para la personalización avanzada:

```css
/* Valor principal más grande */
.mtw-widget .mtw-big { font-size: 36px; }
/* Alerta de rocío en curso en azul */
.mtw-widget .mtw-level-info { --mtw-alert: rgb(60, 140, 220); }
/* Mosaicos sin fondo */
.mtw-widget .mtw-tile { background: none; }
/* Regla solo para los dispositivos de este complemento */
.mtw-widget[data-eqType="rosee"] .mtw-msg { font-style: italic; }
```
