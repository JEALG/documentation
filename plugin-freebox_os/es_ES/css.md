# Complemento Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Documentación CSS

Los estilos del complemento se agrupan en dos archivos:

- **`plugins/Freebox_OS/desktop/css/Freebox_OS.css`**: estilos comunes, utilizados por:
  - el **widget dedicado** de los equipos (Panel de control y móvil), cuando la casilla **Plantilla de widget** está marcada en la configuración avanzada del equipo;
  - la **tarjeta de un dispositivo de red** (equipos Dispositivos conectados / Dispositivos conectados Wifi de invitados);
  - las ventanas **Herramienta de red**, **Planificación** (Wifi, descargas, LED, modo de reposo), **Pausas planificadas** (control parental) y **AirMedia**;
- **`plugins/Freebox_OS/desktop/css/Freebox_OS_remote.css`**: mando a distancia del player, cargado solo cuando el widget muestra uno.

> **Importante**
>
> Estos archivos se reemplazan en cada actualización del complemento: no los modifiques directamente, tus cambios se perderían.
>
> Pon tus propias reglas en la personalización avanzada de Jeedom: **Ajustes → Sistema → Personalización avanzada**, pestaña CSS (ver la [documentación de Jeedom sobre la personalización avanzada](https://doc.jeedom.com/core/4.6/es_ES/custom)). Se conservan durante las actualizaciones. Si una regla no se tiene en cuenta, añade `!important` al final del valor.

## Los colores del complemento

| Ejemplo | Color | Valor | Uso |
| :---: | --- | --- | --- |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(150, 201, 39)"></span> | Verde | `rgb(150, 201, 39)` | Botones «Aplicar» / «Iniciar», estado activo, marca verde, velocidad de bajada, deslizadores |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(80, 140, 220)"></span> | Azul | `rgb(80, 140, 220)` | Velocidad de subida, distintivos de información, icono de los botones de planificación |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | Naranja | `rgb(240, 160, 60)` | Atención (disco casi lleno, nombre de pausa ya utilizado) |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | Rojo | `rgb(220, 70, 60)` | Error, parada, disco lleno, valor en alerta |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(205, 30, 37)"></span> | Rojo Free | `rgb(205, 30, 37)` | Icono del encabezado del widget |

### Vista previa de los botones

| Ejemplo | Clase | Uso |
| --- | --- | --- |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(150, 201, 39);border:1px solid rgb(150, 201, 39);color:rgb(22, 26, 31)"><i style="color:rgb(22, 26, 31) !important" class="fas fa-check"></i> Aplicar</span> | `fbx-apply`, `fbx-start` | Aplicar, iniciar |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(190, 0, 0);border:1px solid rgb(190, 0, 0);color:rgb(255, 255, 255)"><i style="color:rgb(255, 255, 255) !important" class="fas fa-stop"></i> Detener</span> | `fbx-danger` | Detener (VM, descargas, sesión WPS), vaciar el registro de llamadas, borrar todos los mensajes de voz |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(190, 0, 0);border:1px solid rgb(190, 0, 0);color:rgb(255, 255, 255)"><i style="color:rgb(255, 255, 255) !important" class="fas fa-user-lock"></i> Bloquear</span> | `fbx-block` | Bloquear (control parental) |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(240, 173, 78);border:1px solid rgb(240, 173, 78);color:rgb(255, 255, 255)"><i style="color:rgb(255, 255, 255) !important" class="fas fa-sync"></i> Reiniciar</span> | `fbx-warning` | Reiniciar (Freebox, VM) |

## El widget dedicado

El widget se construye a partir de la clase **`fbx-widget`** (y **`fbx-mobile`** además en la versión móvil).

El tamaño de los textos también sigue el ancho de la tarjeta: texto de base de 10 a 16 px (12 px para un contenido de 340 px), y cada texto se define con la variable `--fbx-u` (1 px para un contenido de 340 px), por ejemplo `font-size: calc(11 * var(--fbx-u))`. Para ampliar o reducir todos los textos de una vez, redefine la variable en `.fbx-widget .fbx-body`, por ejemplo `.fbx-widget .fbx-body { --fbx-u: calc(clamp(12px, 4cqw, 18px) / 12); }`. Las ventanas, los campos de entrada, los botones y el mando a distancia mantienen tamaños fijos. Tarjeta estrecha (contenido de menos de 300 px): etiqueta y control (lista, entrada) uno debajo del otro, estadísticas bajo el valor, 4 imágenes por fila en el selector de imagen.

| Elemento | Clase | Descripción |
| --- | --- | --- |
| Cuerpo | `fbx-body` | Encabezado y luego partes apiladas |
| Encabezado | `fbx-head` | Icono o imagen, título, subtítulo y distintivo de estado |
| Selector de imagen | `fbx-pick` | Cuadrícula de imágenes bajo el encabezado (p. ej. imagen del perfil del control parental); `fbx-on` = imagen en curso (rodeada de verde) |
| Texto secundario | `fbx-muted` | Subtítulo, título de parte |
| Parte | `fbx-section` | Grupo de filas; `fbx-sep` añade la línea de separación |
| Título de parte | `fbx-title` | Título a la izquierda, botones de herramienta (`fbx-tool`) a la derecha, p. ej. el calendario |
| Botón de herramienta de planificación | `fbx-planning` | Icono azul del botón que abre una planificación (Wifi, pausas del control parental) |
| Fila de información | `fbx-info` | Etiqueta a la izquierda, valor a la derecha |
| Valor en alerta | `fbx-alert` | Valor mostrado en rojo |
| Dato oculto | `fbx-secret` | Dato sensible (nombre de la red Wifi, direcciones IP): 3 primeros caracteres y luego `*`, ojo del título de la parte para mostrarlo |
| Barra | `fbx-bar` | Barra bajo una fila (velocidades, discos); `fbx-up` = azul, `fbx-warn` = naranja, `fbx-full` = rojo |
| Interruptor | `fbx-switch` | Etiqueta a la izquierda, conmutador a la derecha: icono `fa-toggle-on` (verde, `icon_green`) si está activado, `fa-toggle-off` (gris) si está desactivado |
| Fila con control | `fbx-line` | Lista de opciones o deslizador a la derecha |
| Bandera del idioma | `fbx-langflag` | Bandera del idioma elegido antes de la lista «Idioma» (Sistema): imagen `img` |
| Lista bloqueada | `fbx-locked` | Lista de opciones desactivada por otro ajuste: etiqueta atenuada |
| Deslizador | `fbx-slider` | Pista fina, parte rellena en verde, valor a la derecha |
| Botones | `fbx-buttons` | Botones uno al lado del otro (`fbx-vertical`: uno debajo del otro) |
| Botón verde | `fbx-start`, `fbx-apply` | Iniciar, aplicar |
| Botón Detener | `fbx-danger` | Fondo rojo de Jeedom, texto blanco: detener (VM, descargas, sesión WPS), vaciar el registro de llamadas, borrar todos los mensajes de voz |
| Botón Bloquear | `fbx-block` | Mismos colores que Detener: bloquear (control parental) |
| Botón naranja | `fbx-warning` | Fondo naranja de Jeedom, texto blanco: reiniciar (Freebox, VM) |
| Lista desplegable | `fbx-group`, `fbx-list` | Fila de título en la que se puede hacer clic y luego elementos; `fbx-open` = lista desplegada, `fbx-empty` = lista vacía (nada que desplegar), `fbx-new` = elemento nuevo (en negrita) |
| Flecha | `fbx-arrow` | Pequeña flecha tras la etiqueta de una lista desplegable o de una parte plegada |
| Icono de elemento | `fbx-flag` | Marca verde (`fbx-ok`) o cruz roja delante de un elemento (pausas planificadas) |
| Pantalla del mando a distancia | `fbx-screen` | Player: número y nombre del canal encima de las teclas; `fbx-typing` = cifras en curso de introducción (en verde, más grandes) |
| Teclas | `fbx-keys` | Player: cuadrícula de teclas del mando a distancia (canales, cifras, volumen, reproducción), número de columnas dado por la variable `--fbx-cols`; `fbx-key-empty` = casilla vacía |
| Tecla activa | `fbx-on` | Tecla de dos estados activada (silencio): icono en rojo |
| En espera | `fbx-wait` | Comando enviado, en espera de la respuesta de la Freebox |
| Botón atenuado | `fbx-off` | Botón desactivado según el estado (p. ej. VM): sin cambio de color al pasar por encima |

### El mando a distancia del player

El mando a distancia del player (parte `fbx-remote`) tiene su propia hoja de estilo, `Freebox_OS_remote.css`, cargada solo cuando el widget muestra uno. Las teclas y la pantalla reutilizan las clases `fbx-keys` y `fbx-screen` anteriores.

| Elemento | Clase | Descripción |
| --- | --- | --- |
| Carcasa | `fbx-remote` | Carcasa oscura del mando a distancia; el piloto de arriba se enciende durante el envío de una tecla (tecla `fbx-wait`); `fbx-off` = player apagado (teclas atenuadas excepto Power, pantalla atenuada, animaciones detenidas) |
| Columnas | `fbx-cols`, `fbx-col` | Panel de control: mando a distancia en dos columnas centradas |
| Cruz de navegación | `fbx-keys-dpad` | Disco de las flechas, OK en el centro |
| Tecla Free | `fbx-keys-free` | Fila de la tecla Free (cápsula grande) |
| Aplicaciones | `fbx-keys-apps` | Fila de las aplicaciones: teclas más pequeñas; `fbx-netflix` = tecla Netflix (N roja) |
| Tecla ancha | `fbx-key-wide` | Tecla con varios iconos (p. ej. Reproducir - Pausa) |
| Volumen y canales | `fbx-cap-top`, `fbx-cap-bottom`, `fbx-key-caption` | Cápsulas verticales: tecla de arriba, tecla de abajo, nombre en el medio (Vol, Ch) |
| Tecla Power | `fbx-danger` | Fondo rojo del tema e icono blanco (como el botón Detener); player encendido (`fbx-lit`): fondo blanco e icono rojo animado |
| Tecla en curso | `fbx-current` | Aplicación mostrada: anillo verde que respira, icono que palpita |
| Tecla encendida | `fbx-lit` | P. ej. subtítulos activos: icono verde que palpita, halo verde |
| Tecla activa | `fbx-on` | Silencio activo: icono rojo que palpita, halo rojo |

Las animaciones se detienen si el sistema solicita reducir las animaciones.

```css
/* Mando a distancia en gris claro */
.fbx-widget .fbx-remote { background: rgb(90, 90, 95) !important; }
/* Sin animación en la tecla en curso */
.fbx-widget .fbx-remote .fbx-keys > .btn.fbx-current::after, .fbx-widget .fbx-remote .fbx-keys > .btn.fbx-current i { animation: none; }
```

### Los dispositivos conectados

Tarjetas de los dispositivos (widget de comando) y widget del equipo Dispositivos conectados (tarjetas agrupadas por categoría).

| Elemento | Clase | Descripción |
| --- | --- | --- |
| Tarjeta | `fbxNet-tile`, `fbxNet-card` | Tarjeta de un dispositivo y su marco; `fbxNet-on` = conectado (borde de color), `fbxNet-off` = desconectado (icono atenuado) |
| Icono | `fbxNet-iconBox`, `fbxNet-fallback` | Zona del icono; icono Font Awesome si la box no tiene imagen para este tipo de dispositivo |
| Textos | `fbxNet-name`, `fbxNet-ip` | Nombre y dirección IP del dispositivo |
| Clic | `fbxNet-click` | Tarjeta en la que se puede hacer clic (fondo `--fbxNet-hover` al pasar por encima) |
| Lista | `fbxNet-list`, `fbxNet-grid` | Widget Dispositivos conectados: lista de las categorías, cuadrícula de las tarjetas |
| Categoría | `fbxNet-groupHead`, `fbxNet-count` | Título de categoría (rellenado según la proporción de dispositivos conectados), número conectados / total |
| | `fbxNet-group-<categoría>`, `fbxNet-cat-<categoría>` | Parte y tarjeta de una categoría: `personal_device` (ordenadores y móviles), `network`, `multimedia`, `home`, `other`, `none` |

## Las ventanas

| Ventana | Clase | Descripción |
| --- | --- | --- |
| AirMedia | `fbxAir-path` | Carpeta en curso |
| | `fbxAir-list`, `fbxAir-item`, `fbxAir-size` | Lista de los archivos del disco de la Freebox, una fila por archivo, tamaño a la derecha |
| Planificación (Wifi, descargas, LED, modo de reposo) | `fbxPlanning_control` | Ajustes encima de la cuadrícula (p. ej. interruptor Planificación, tipo de reposo) |
| | `fbxPlanning_state` | Estado de la leyenda; `fbxPlanning_active` = estado elegido (enmarcado en verde) |
| | `fbxPlanning_day`, `fbxPlanning_hour` | Nombre del día, horas en el encabezado de la cuadrícula |
| | `fbxPlanning_cell` | Casilla de la cuadrícula (color = estado); `fbxPlanning_hourStart` = inicio de una hora (línea más marcada) |
| | `fbxPlanning_changed`, `fbxPlanning_readOnly` | Cuadrícula modificada (botón «Aplicar» resaltado), solo lectura (usuario no administrador) |
| Pausas planificadas (control parental) | `fbxPauses_day`, `fbxPauses_zone` | Pastillas de los días de una pausa y de las zonas de vacaciones; `fbxPauses_on` = elegida (en verde), `fbxPauses_off` = no disponible, `fbxPauses_holidays` = «Vacaciones escolares» |
| | `fbxPauses_holidaysRow` | Fila de las vacaciones del perfil: zonas a la izquierda, botón «Aplicar» a la derecha |
| | `fbxPauses_row` | Fila de la lista de pausas; `fbxPauses_selected` = pausa abierta en el formulario, `fbxPauses_disabled` = pausa desactivada (atenuada) |
| | `fbxPauses_state`, `fbxPauses_ok` | Columna Activa: marca verde o cruz roja |
| | `fbxPauses_grid`, `fbxPauses_hours` | Formulario de una pausa: etiquetas a la izquierda, campos a la derecha; horas de inicio y de fin en una fila |
| | `fbxPauses_readOnly` | Formulario en solo lectura |

## Las variables CSS

| Variable | Función |
| --- | --- |
| `--fbx-pct` | Parte rellena de un deslizador, calculada por el widget: no la modifiques |
| `--fbx-cols` | Número de columnas de una cuadrícula de teclas (mando a distancia del player), dado por el widget: no la modifiques |
| `--fbxNet-line` | Borde de una tarjeta de red |
| `--fbxNet-soft` | Fondo de una tarjeta de red |
| `--fbxNet-hover` | Fondo de una tarjeta de red al pasar por encima |
| `--fbxNet-accent` | Borde de un dispositivo conectado |
| `--fbxNet-fill` | Widget Dispositivos conectados: verde de relleno del título de categoría |
| `--fbxNet-pct` | Widget Dispositivos conectados: proporción de dispositivos conectados de la categoría (calculada por el widget) |
| `--fbxNet-accent-<categoría>` | Borde de un dispositivo conectado de esta categoría (por defecto `--fbxNet-accent`) |
| `--fbxNet-fill-<categoría>` | Relleno del título de esta categoría (por defecto `--fbxNet-fill`) |
| `--fbxNet-search` | Widget Dispositivos conectados: fondo del botón «Buscar los nuevos dispositivos» (verde de los botones «Iniciar» por defecto) |
| `--fbxPlanning-…` | Colores de las casillas de la planificación (ver «Colores de la planificación») |

### Colores de la planificación

Los colores de las casillas de la planificación (y de la leyenda) son variables CSS, modificables como el resto:

| Ejemplo | Variable | Valor por defecto | Estado |
| :---: | --- | --- | --- |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(76, 168, 52)"></span> | `--fbxPlanning-wifi-on` | `rgb(76, 168, 52)` | Wifi activo |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(190, 0, 0)"></span> | `--fbxPlanning-wifi-off` | `var(--al-danger-color)` | Wifi en reposo |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(150, 201, 39)"></span> | `--fbxPlanning-dl-normal` | `rgb(150, 201, 39)` | Descargas: normal |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | `--fbxPlanning-dl-slow` | `rgb(240, 160, 60)` | Descargas: lento |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | `--fbxPlanning-dl-hibernate` | `rgb(220, 70, 60)` | Descargas: parada |

> Redefine estas variables en `body` (y no en `:root`) para que tengan prioridad sobre las del complemento.

## Personalizar el CSS

Para escribir y aplicar tus propias reglas, ver la [documentación de Jeedom sobre la personalización avanzada](https://doc.jeedom.com/core/4.6/es_ES/custom).

## Reglas del core de Jeedom que tienen prioridad sobre las del complemento

El core de Jeedom aplica sus propios estilos a los widgets. El complemento reemplaza algunos: conviene saberlo si una de tus reglas no se tiene en cuenta.

| Regla del core | Efecto | Lo que hace el complemento |
| --- | --- | --- |
| `.eqLogic-widget .btn:not(.btn-circle)` | Texto de los botones en negrita | Restablecido a normal: `.fbx-widget .btn { font-weight: normal !important; }` |
| `#div_displayObject .btn` (tema) | Texto de los botones con el color de los enlaces, en el Panel de control | Todos los botones del complemento (`fbx-start`, `fbx-apply`, `fbx-danger`, `fbx-block`, `fbx-warning`, `fbxNet-search`): reglas duplicadas con `#div_displayObject` para mantener su fondo y el color de su texto, tanto en tema claro como en tema oscuro |
| `.eqLogic.eqLogic-widget .btn` (tema) | Texto de los botones con el color de los enlaces, en las demás páginas | Colores de los botones del complemento con `!important` |
| `.eqLogic-widget .btn` (tema) | Fondo gris de los botones | Fondos de los botones del complemento (`fbx-start`, `fbx-apply`, `fbx-danger`, `fbx-block`, `fbx-warning`) con `!important` |

> Regla general: cuando dos reglas tienen `!important`, la que contiene un identificador (`#…`) tiene prioridad sobre la que solo tiene clases (`.…`). Inspecciona el elemento en el navegador (clic derecho → Inspeccionar) para ver qué regla prevalece.
