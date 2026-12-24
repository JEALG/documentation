# Complemento Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Documentación CSS

Todos los estilos del plugin están agrupados en un único archivo: **`plugins/Freebox_OS/desktop/css/Freebox_OS.css`**.

Este archivo lo utilizan:

- el **widget dedicado** de los equipos (Dashboard y móvil), cuando la casilla **Plantilla de widget** está marcada en la configuración avanzada del equipo;
- la **tarjeta de un dispositivo de red** (equipos Gestión de red / Wifi de invitados);
- las ventanas **Herramienta de red**, **Planificación** (Wifi, descargas) y **Pausas programadas** (control parental).

> **Importante**
>
> Este archivo se sustituye en cada actualización del plugin: no lo modifique directamente, sus cambios se perderían.
>
> Ponga sus propias reglas en la personalización avanzada de Jeedom: **Ajustes → Sistema → Personalización avanzada**, pestaña CSS (ver la [documentación de Jeedom sobre la personalización avanzada](https://doc.jeedom.com/core/4.6/es_ES/custom)). Se conservan durante las actualizaciones. Si una regla no se tiene en cuenta, añada `!important` al final del valor.

## Los colores del plugin

| Ejemplo | Color | Valor | Uso |
| :---: | --- | --- | --- |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(150, 201, 39)"></span> | Verde | `rgb(150, 201, 39)` | Botones "Aplicar" / "Iniciar", estado activo, marca verde, velocidad de bajada, controles deslizantes |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(80, 140, 220)"></span> | Azul | `rgb(80, 140, 220)` | Velocidad de subida, etiquetas de información, icono de los botones de planificación |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | Naranja | `rgb(240, 160, 60)` | Atención (disco casi lleno, nombre de pausa ya utilizado) |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | Rojo | `rgb(220, 70, 60)` | Error, parada, disco lleno, valor en alerta |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(205, 30, 37)"></span> | Rojo Free | `rgb(205, 30, 37)` | Icono de la cabecera del widget |

### Vista previa de los botones

| Ejemplo | Clase | Uso |
| --- | --- | --- |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(150, 201, 39);border:1px solid rgb(150, 201, 39);color:rgb(22, 26, 31)"><i style="color:rgb(22, 26, 31) !important" class="fas fa-check"></i> Aplicar</span> | `fbx-apply`, `fbx-start` | Aplicar, iniciar |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(190, 0, 0);border:1px solid rgb(190, 0, 0);color:rgb(255, 255, 255)"><i style="color:rgb(255, 255, 255) !important" class="fas fa-stop"></i> Detener</span> | `fbx-danger` | Detener (VM, descargas, sesión WPS), vaciar el registro de llamadas, borrar todos los mensajes de voz |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(190, 0, 0);border:1px solid rgb(190, 0, 0);color:rgb(255, 255, 255)"><i style="color:rgb(255, 255, 255) !important" class="fas fa-user-lock"></i> Bloquear</span> | `fbx-block` | Bloquear (control parental) |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(240, 173, 78);border:1px solid rgb(240, 173, 78);color:rgb(255, 255, 255)"><i style="color:rgb(255, 255, 255) !important" class="fas fa-sync"></i> Reiniciar</span> | `fbx-warning` | Reiniciar (Freebox, VM) |

## El widget dedicado

El widget se construye a partir de la clase **`fbx-widget`** (y además **`fbx-mobile`** en la versión móvil).

| Elemento | Clase | Descripción |
| --- | --- | --- |
| Cuerpo | `fbx-body` | Cabecera y luego partes apiladas |
| Cabecera | `fbx-head` | Icono o imagen, título, subtítulo y etiqueta de estado |
| Texto secundario | `fbx-muted` | Subtítulo, título de parte |
| Parte | `fbx-section` | Grupo de líneas; `fbx-sep` añade la línea de separación |
| Título de parte | `fbx-title` | Título a la izquierda, botones de herramienta (`fbx-tool`) a la derecha, p. ej. el calendario |
| Botón de herramienta de planificación | `fbx-planning` | Icono azul del botón que abre una planificación (Wifi, pausas del control parental) |
| Línea de información | `fbx-info` | Etiqueta a la izquierda, valor a la derecha |
| Valor en alerta | `fbx-alert` | Valor mostrado en rojo |
| Barra | `fbx-bar` | Barra bajo una línea (velocidades, discos); `fbx-up` = azul, `fbx-warn` = naranja, `fbx-full` = rojo |
| Interruptor | `fbx-switch` | Etiqueta a la izquierda, interruptor a la derecha: icono `fa-toggle-on` (verde, `icon_green`) si está activado, `fa-toggle-off` (gris) si está desactivado |
| Línea con control | `fbx-line` | Lista desplegable o control deslizante a la derecha |
| Bandera del idioma | `fbx-langflag` | Bandera del idioma elegido delante de la lista "Idioma" (Sistema): imagen `img` |
| Control deslizante | `fbx-slider` | Pista fina, parte rellena en verde, valor a la derecha |
| Botones | `fbx-buttons` | Botones uno al lado del otro (`fbx-vertical`: uno debajo del otro) |
| Botón verde | `fbx-start`, `fbx-apply` | Iniciar, aplicar |
| Botón Detener | `fbx-danger` | Fondo rojo Jeedom, texto blanco: detener (VM, descargas, sesión WPS), vaciar el registro de llamadas, borrar todos los mensajes de voz |
| Botón Bloquear | `fbx-block` | Mismos colores que Detener: bloquear (control parental) |
| Botón naranja | `fbx-warning` | Fondo naranja Jeedom, texto blanco: reiniciar (Freebox, VM) |
| Lista desplegable | `fbx-group`, `fbx-list` | Línea de título en la que se puede hacer clic y luego elementos; `fbx-new` = elemento nuevo (en negrita) |
| Icono de elemento | `fbx-flag` | Marca verde (`fbx-ok`) o cruz roja delante de un elemento (pausas programadas) |
| Pantalla del mando | `fbx-screen` | Player: número y nombre del canal encima de las teclas; `fbx-typing` = cifras que se están escribiendo (en verde, más grandes) |
| Teclas | `fbx-keys` | Player: cuadrícula de teclas del mando (canales, cifras, volumen, reproducción), número de columnas dado por la variable `--fbx-cols`; `fbx-key-empty` = casilla vacía |
| Tecla activa | `fbx-on` | Tecla de dos estados activada (silencio): icono en rojo |
| En espera | `fbx-wait` | Comando enviado, a la espera de la respuesta de la Freebox |

## La tarjeta de un dispositivo de red

| Elemento | Clase | Descripción |
| --- | --- | --- |
| Tarjeta | `fbxNet-tile` | Un dispositivo; `fbxNet-on` = conectado (borde verde), `fbxNet-off` = desconectado (icono atenuado) |
| Recuadro | `fbxNet-card` | Cuadrado redondeado que contiene el icono, el nombre y la dirección IP |
| Icono | `fbxNet-iconBox` | Imagen de la Freebox, o `fbxNet-fallback` si la box no tiene ninguna para este tipo |
| Nombre | `fbxNet-name` | Dos líneas como máximo |
| Dirección IP | `fbxNet-ip` | En cursiva, debajo del nombre |
| Clic | `fbxNet-click` | Dashboard: abre la ventana Herramienta de red |
| Categoría | `fbxNet-cat-…` | Categoría del dispositivo dada por la Freebox, ver la tabla siguiente |

Cada tarjeta lleva una clase con la categoría del dispositivo:

| Clase | Categoría | Tipos de dispositivos |
| --- | --- | --- |
| `fbxNet-cat-personal_device` | Ordenadores y dispositivos móviles | Ordenador, Portátil, Smartphone, Tableta, Reloj conectado |
| `fbxNet-cat-multimedia` | Multimedia | Consola, Televisión, Dispositivo multimedia |
| `fbxNet-cat-network` | Red | Impresora, NAS, Dispositivo de red, Teléfono IP |
| `fbxNet-cat-home` | Hogar | Cámara, Iluminación, Enchufe conectado, Electrodoméstico, Sistema térmico, Persiana |
| `fbxNet-cat-other` | Otros | Otro, Vehículo conectado |
| `fbxNet-cat-none` | Sin categoría | Freebox Player, Freebox HD, Freebox Mini, Freebox Delta |

### El widget dedicado de los dispositivos conectados

Con el widget dedicado, los equipos "Dispositivos conectados" y "Dispositivos conectados Wifi de invitados" agrupan las tarjetas por categoría. Las tarjetas conservan las clases anteriores.

| Elemento | Clase | Descripción |
| --- | --- | --- |
| Lista | `fbxNet-list` | Cuerpo del widget, lleva las variables `--fbxNet-…` |
| Búsqueda | `fbxNet-search` | Botón "Buscar nuevos dispositivos": todo el ancho, mismo estilo que los botones "Iniciar" (fondo verde, variable `--fbxNet-search`) |
| Categoría | `fbxNet-group` | Una parte por categoría, con la clase `fbxNet-group-<categoría>` (p. ej. `fbxNet-group-home`, `fbxNet-group-none` sin categoría) |
| Título de categoría | `fbxNet-groupHead` | Icono y nombre de la categoría a la izquierda; fondo rellenado en verde según la proporción de dispositivos conectados (variables `--fbxNet-fill` y `--fbxNet-pct`) |
| Número | `fbxNet-count` | Dispositivos conectados / dispositivos de la categoría, a la derecha del título |
| Cuadrícula | `fbxNet-grid` | Cuadrícula de las tarjetas de la categoría (tarjetas de 64 px, como el widget de comando) |

## Las variables CSS

| Variable | Función |
| --- | --- |
| `--fbx-pct` | Parte rellena de un control deslizante, calculada por el widget: no modificarla |
| `--fbx-cols` | Número de columnas de una cuadrícula de teclas (mando del player), dado por el widget: no modificarla |
| `--fbxNet-line` | Borde de una tarjeta de red |
| `--fbxNet-soft` | Fondo de una tarjeta de red |
| `--fbxNet-hover` | Fondo de una tarjeta de red al pasar el ratón |
| `--fbxNet-accent` | Borde de un dispositivo conectado |
| `--fbxNet-fill` | Widget Dispositivos conectados: verde de relleno del título de categoría |
| `--fbxNet-pct` | Widget Dispositivos conectados: proporción de dispositivos conectados de la categoría (calculada por el widget) |
| `--fbxNet-accent-<categoría>` | Borde de un dispositivo conectado de esta categoría (por defecto `--fbxNet-accent`) |
| `--fbxNet-fill-<categoría>` | Relleno del título de esta categoría (por defecto `--fbxNet-fill`) |
| `--fbxNet-search` | Widget Dispositivos conectados: fondo del botón "Buscar nuevos dispositivos" (verde de los botones "Iniciar" por defecto) |
| `--fbxPlanning-…` | Colores de las casillas de la planificación (ver "Colores de la planificación") |

### Colores de la planificación

Los colores de las casillas de la planificación (y de la leyenda) son variables CSS, que se pueden modificar como el resto:

| Ejemplo | Variable | Valor por defecto | Estado |
| :---: | --- | --- | --- |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(76, 168, 52)"></span> | `--fbxPlanning-wifi-on` | `rgb(76, 168, 52)` | Wifi activo |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(190, 0, 0)"></span> | `--fbxPlanning-wifi-off` | `var(--al-danger-color)` | Wifi en espera |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(150, 201, 39)"></span> | `--fbxPlanning-dl-normal` | `rgb(150, 201, 39)` | Descargas: normal |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | `--fbxPlanning-dl-slow` | `rgb(240, 160, 60)` | Descargas: lento |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | `--fbxPlanning-dl-hibernate` | `rgb(220, 70, 60)` | Descargas: parada |

> Redefina estas variables en `body` (y no en `:root`) para que tengan prioridad sobre las del plugin.

## Personalizar el CSS

Para escribir y aplicar sus propias reglas, ver la [documentación de Jeedom sobre la personalización avanzada](https://doc.jeedom.com/core/4.6/es_ES/custom).

## Reglas del core de Jeedom que tienen prioridad sobre las del plugin

El core de Jeedom aplica sus propios estilos a los widgets. El plugin sustituye algunos: conviene saberlo si una de sus reglas no se tiene en cuenta.

| Regla del core | Efecto | Lo que hace el plugin |
| --- | --- | --- |
| `.eqLogic-widget .btn:not(.btn-circle)` | Texto de los botones en negrita | Vuelve a normal: `.fbx-widget .btn { font-weight: normal !important; }` |
| `#div_displayObject .btn` (tema) | Texto de los botones del color de los enlaces, en el Dashboard | Todos los botones del plugin (`fbx-start`, `fbx-apply`, `fbx-danger`, `fbx-block`, `fbx-warning`, `fbxNet-search`): reglas duplicadas con `#div_displayObject` para conservar su fondo y el color de su texto, tanto en tema claro como en tema oscuro |
| `.eqLogic.eqLogic-widget .btn` (tema) | Texto de los botones del color de los enlaces, en las demás páginas | Colores de los botones del plugin con `!important` |
| `.eqLogic-widget .btn` (tema) | Fondo gris de los botones | Fondos de los botones del plugin (`fbx-start`, `fbx-apply`, `fbx-danger`, `fbx-block`, `fbx-warning`) con `!important` |

> Regla general: cuando dos reglas tienen `!important`, la que contiene un identificador (`#…`) tiene prioridad sobre la que solo tiene clases (`.…`). Inspeccione el elemento en el navegador (clic derecho → Inspeccionar) para ver qué regla se impone.
