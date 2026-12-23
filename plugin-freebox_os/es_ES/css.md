# Complemento Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Documentación sobre CSS

Todos los estilos del complemento están agrupados en un único archivo: **`plugins/Freebox_OS/desktop/css/Freebox_OS.css`**.

Este archivo lo utiliza:

- el **widget específico** de los dispositivos (Dashboard y móvil), cuando la casilla **Plantilla de widget** está marcada en la configuración avanzada del dispositivo;
- la **ficha de un dispositivo de red** (equipos de gestión de red / wifi para invitados);
- las ventanas **Herramienta de red**, **Programación** (wifi, descargas) y **Pausas programadas** (control parental).

> **Importante**
>
> Este archivo se sustituye cada vez que se actualiza el complemento: no lo modifiques directamente, ya que se perderían los cambios que hayas realizado.
>
> Establece tus propias reglas en la personalización avanzada de Jeedom: **Configuración → Sistema → Personalización avanzada**, pestaña CSS (consulta la [documentación de Jeedom sobre la personalización avanzada](https://doc.jeedom.com/core/4.6/fr_FR/custom)). Estas reglas se conservan tras las actualizaciones. Si una regla no se tiene en cuenta, añade `!important` al final del valor.

## Los colores del complemento

| Ejemplo | Color | Valor | Uso |
| :---: | --- | --- | --- |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(150, 201, 39)"></span> | Verde | `rgb(150, 201, 39)` | Botones «Aplicar» / «Iniciar», estado activo, marca verde, barra de desplazamiento descendente, controles deslizantes |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(80, 140, 220)"></span> | Azul | `rgb(80, 140, 220)` | Tráfico ascendente, insignias informativas, icono de los botones de planificación |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | Naranja | `rgb(240, 160, 60)` | Atención (disco casi lleno, nombre de pausa ya utilizado) |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | Rojo | `rgb(220, 70, 60)` | Error, parada, disco lleno, valor de alerta |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(205, 30, 37)"></span> | Rouge Free | `rgb(205, 30, 37)` | Icono del encabezado del widget |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(190, 0, 0)"></span> | Rojo Jeedom | `var(--al-danger-color)` | Botones «Detener», «Bloquear», «Borrar el registro de llamadas» y «Borrar todos los mensajes de voz»: fondo rojo del tema Jeedom (claro u oscuro), texto blanco |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 173, 78)"></span> | Orange Jeedom | `var(--al-warning-color)` | Botones «Reiniciar»: fondo naranja del tema Jeedom (claro u oscuro), texto blanco |

Los elementos en gris (líneas, fondos, barras vacías) se adaptan automáticamente al tema claro u oscuro de Jeedom.

### Descripción general de los botones

| Ejemplo | Clase | Uso |
| :---: | --- | --- |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(150, 201, 39);border:1px solid rgb(150, 201, 39);color:rgb(22, 26, 31)"><i class="fas fa-check"></i> Aplicar</span> | `fbx-apply`, `fbx-start` | Aplicar, iniciar |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(190, 0, 0);border:1px solid rgb(190, 0, 0);color:rgb(255, 255, 255)"><i class="fas fa-stop"></i> Detener</span> | `fbx-danger` | Detener (VM, descargas, sesión WPS), borrar el historial de llamadas, borrar todos los mensajes de voz |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(190, 0, 0);border:1px solid rgb(190, 0, 0);color:rgb(255, 255, 255)"><i class="fas fa-user-lock"></i> Bloquear</span> | `fbx-block` | Bloquear (control parental) |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(240, 173, 78);border:1px solid rgb(240, 173, 78);color:rgb(255, 255, 255)"><i class="fas fa-sync"></i> Reiniciar</span> | `fbx-warning` | Reiniciar (Freebox, VM) |

> El color rojo del botón «Detener» es el del tema de Jeedom: es ligeramente diferente en el tema oscuro (`rgb(185, 58, 62)`).

## El widget específico

El widget se basa en la clase **`fbx-widget`** (y, además, en **`fbx-mobile`** en la versión móvil).

| Elemento | Clase | Descripción |
| --- | --- | --- |
| Cuerpo | `fbx-body` | Encabezado y, a continuación, partes apiladas |
| Encabezado | `fbx-head` | Icono o imagen, título, subtítulo e insignia de estado |
| Texto secundario | `fbx-muted` | Subtítulo, título de sección |
| Parte | `fbx-section` | Grupo de líneas; `fbx-sep` añade la línea separadora |
| Título de la sección | `fbx-title` | Título a la izquierda, botones de herramientas (`fbx-tool`) a la derecha, p. ej., el calendario |
| Botón de la herramienta de planificación | `fbx-planning` | Icono azul del botón que abre un planificador (wifi, pausas del control parental) |
| Línea de información | `fbx-info` | Texto a la izquierda, valor a la derecha |
| Valor de alerta | `fbx-alert` | Valor mostrado en rojo |
| Barra | `fbx-bar` | Barra debajo de una línea (caudales, discos); `fbx-up` = azul, `fbx-warn` = naranja, `fbx-full` = rojo |
| Interruptor | `fbx-switch` | Etiqueta a la izquierda, palanca a la derecha: icono `fa-toggle-on` (verde, `icon_green`) si está activado, `fa-toggle-off` (gris) si está desactivado |
| Línea con control | `fbx-line` | Lista desplegable o control deslizante a la derecha |
| Bandera del idioma | `fbx-langflag` | Bandera del idioma seleccionado delante de la lista «Idioma» (Sistema): imagen `img` |
| Control deslizante | `fbx-slider` | Línea fina, parte rellena en verde, valor a la derecha |
| Botones | `fbx-buttons` | Botones uno al lado del otro (`fbx-vertical`: uno debajo del otro) |
| Botón verde | `fbx-start`, `fbx-apply` | Iniciar, aplicar |
| Botón «Detener» | `fbx-danger` | Fondo rojo de Jeedom, texto blanco: detener (VM, descargas, sesión WPS), borrar el historial de llamadas, borrar todos los mensajes de voz |
| Botón «Bloquear» | `fbx-block` | Mismos colores que «Detener»: bloquear (control parental) |
| Botón naranja | `fbx-warning` | Fondo naranja de Jeedom, texto blanco: reiniciar (Freebox, VM) |
| Lista desplegable | `fbx-group`, `fbx-list` | Línea de título en la que se puede hacer clic y, a continuación, elementos; `fbx-new` = elemento nuevo (en negrita) |
| Icono del elemento | `fbx-flag` | Marca verde (`fbx-ok`) o cruz roja delante de un elemento (pausas programadas) |
| Pantalla del mando a distancia | `fbx-screen` | Reproductor: número y nombre del canal encima de las teclas; `fbx-typing` = números que se están introduciendo (en verde, más grandes) |
| Teclas | `fbx-keys` | Reproductor: cuadrícula de teclas del mando a distancia (canales, números, volumen, reproducción), número de columnas determinado por la variable `--fbx-cols`; `fbx-key-empty` = casilla vacía |
| Tecla activa | `fbx-on` | Tecla de dos estados activada (silencio): icono en rojo |
| En espera | `fbx-wait` | Comando enviado, a la espera de la respuesta de la Freebox |

## La ficha de un dispositivo de red

| Elemento | Clase | Descripción |
| --- | --- | --- |
| Ficha | `fbxNet-tile` | Un dispositivo; `fbxNet-on` = conectado (borde verde), `fbxNet-off` = desconectado (icono atenuado) |
| Tarjeta | `fbxNet-card` | Cuadrado redondeado que contiene el icono, el nombre y la dirección IP |
| Icono | `fbxNet-iconBox` | Imagen de la Freebox, o `fbxNet-fallback` si el dispositivo no dispone de ninguna para este tipo |
| Nombre | `fbxNet-name` | Dos líneas como máximo |
| Dirección IP | `fbxNet-ip` | En cursiva, debajo del nombre |
| Clic | `fbxNet-click` | Panel de control: abre la ventana «Herramienta de red» |
| Categoría | `fbxNet-cat-…` | Categoría del dispositivo asignada por la Freebox; consulta la tabla siguiente |

Cada mosaico contiene una clase con la categoría del dispositivo:

| Clase | Categoría | Tipos de dispositivos |
| --- | --- | --- |
| `fbxNet-cat-personal_device` | Ordenadores y dispositivos móviles | Ordenador, portátil, smartphone, tableta, reloj inteligente |
| `fbxNet-cat-multimedia` | Multimedia | Consola, Televisión, Dispositivo multimedia |
| `fbxNet-cat-network` | Red | Impresora, NAS, dispositivo de red, teléfono IP |
| `fbxNet-cat-home` | Hogar | Cámaras, iluminación, enchufes inteligentes, electrodomésticos, sistemas de calefacción, persianas |
| `fbxNet-cat-other` | Otros | Otros, Vehículo conectado |

| `fbxNet-cat-none` | Sin categoría | Freebox Player, Freebox HD, Freebox Mini, Freebox Delta |

### El widget específico para dispositivos conectados

Con el widget específico, las secciones «Dispositivos conectados» y «Dispositivos conectados a la red Wi-Fi de invitados» agrupan los mosaicos por categorías. Los mosaicos mantienen las clases mencionadas anteriormente.

| Elemento | Clase | Descripción |
| --- | --- | --- |
| Lista | `fbxNet-list` | Cuerpo del widget, contiene las variables `--fbxNet-…` |
| Búsqueda | `fbxNet-search` | Botón «Buscar nuevos dispositivos»: a todo lo ancho, con el mismo estilo que los botones «Inicio» (fondo verde, variable `--fbxNet-search`) |
| Categoría | `fbxNet-group` | Una parte por categoría, con la clase `fbxNet-group-<categoría>` (p. ej., `fbxNet-group-home`, `fbxNet-group-none` sin categoría) |
| Título de la categoría | `fbxNet-groupHead` | Icono y nombre de la categoría a la izquierda; fondo relleno de verde según la proporción de dispositivos conectados (variables `--fbxNet-fill` y `--fbxNet-pct`) |
| Número | `fbxNet-count` | Dispositivos conectados / dispositivos de la categoría, a la derecha del título |
| Cuadrícula | `fbxNet-grid` | Cuadrícula de mosaicos de la categoría (mosaicos de 64 píxeles, como el widget de control) |

## Las variables CSS

| Variable | Origen | Función |
| --- | --- | --- |
| `--contrast-color` | Jeedom | Gris del tema claro/oscuro |
| `--logo-primary-color` | Jeedom | Color principal del tema (borde de un dispositivo conectado, estado seleccionado en la programación) |
| `--fbx-pct` | Complemento | Parte rellenada por un control deslizante, calculada por el widget: no modificarla |
| `--fbx-cols` | Complemento | Número de columnas de una cuadrícula de teclas (mando a distancia del reproductor), indicado por el widget: no lo modifiques |
| `--fbxNet-line` | Complemento | Borde de un mosaico de red |
| `--fbxNet-soft` | Complemento | Fondo de un mosaico de red |
| `--fbxNet-hover` | Complemento | Fondo de un mosaico de red al pasar el cursor por encima |
| `--fbxNet-accent` | Complemento | Marco de un dispositivo conectado |
| `--fbxNet-fill` | Complemento | Widget «Dispositivos conectados»: relleno verde del título de la categoría |
| `--fbxNet-pct` | Complemento | Widget «Dispositivos conectados»: porcentaje de dispositivos conectados de la categoría (calculado por el widget) |
| `--fbxNet-accent-<categoría>` | Complemento | Marco de un dispositivo conectado de esta categoría (por defecto `--fbxNet-accent`) |
| `--fbxNet-fill-<categoría>` | Complemento | Relleno del título de esta categoría (por defecto `--fbxNet-fill`) |
| `--fbxNet-search` | Complemento | Widget «Dispositivos conectados»: fondo del botón «Buscar nuevos dispositivos» (por defecto, el color verde de los botones «Inicio») |
| `--fbxPlanning-…` | Complemento | Colores de las casillas del calendario (véase «Colores del calendario») |

## Las ventanas

Cada ventana tiene su propio identificador, lo que permite seleccionar sus elementos sin afectar al resto de páginas de Jeedom:

| Ventana | Identificador principal |
| --- | --- |
| Herramienta de red | `#table_hostInfo`, `#table_redir`, `#hostInfo_icon` |
| Planificación (Wi-Fi, descargas) | `#fbxPlanning` (cuadrícula: `#fbxPlanning_grid`, leyenda: `#fbxPlanning_legend`) |
| Pausas programadas | `#fbxPauses` (lista: `#fbxPauses_table`, formulario: `#fbxPauses_form`) |

### Colores del calendario

Los colores de las casillas del calendario (y de la leyenda) son variables CSS, que se pueden modificar como el resto:

| Ejemplo | Variable | Valor por defecto | Estado |
| :---: | --- | --- | --- |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(76, 168, 52)"></span> | `--fbxPlanning-wifi-on` | `rgb(76, 168, 52)` | Wifi activo |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(190, 0, 0)"></span> | `--fbxPlanning-wifi-off` | rojo Jeedom `var(--al-danger-color)` | Wifi en modo de espera (el mismo rojo que el botón «Detener») |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(150, 201, 39)"></span> | `--fbxPlanning-dl-normal` | `rgb(150, 201, 39)` | Descargas: normal |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | `--fbxPlanning-dl-slow` | `rgb(240, 160, 60)` | Descargas: lento |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | `--fbxPlanning-dl-hibernate` | `rgb(220, 70, 60)` | Descargas: desactivadas |

> Redefine estas variables en `body` (y no en `:root`) para que tengan prioridad sobre las del complemento.

## Ejemplos

Las reglas que aparecen a continuación deben copiarse en **Configuración → Sistema → Personalización avanzada**, pestaña CSS (consulta la [documentación de Jeedom sobre personalización avanzada](https://doc.jeedom.com/core/4.6/fr_FR/custom)).

- **Cambiar el color de las barras de tráfico descendente**

```css
.fbx-widget .fbx-bar > span { background: rgb(0, 150, 136); }
```

- **Botones «Aplicar» y «Iniciar» en azul**

```css
.fbx-widget .btn.fbx-start, .fbx-widget .btn.fbx-apply { background: rgb(80, 140, 220) !important; border-color: rgb(80, 140, 220) !important; }
```

- **Mosaicos de red más grandes**

```css
.eqLogic-widget .cmds:has(.fbxNet-tile) { grid-template-columns: repeat(auto-fill, 100px); }
.fbxNet-card { width: 100px; height: 110px; }
```

- **Mosaicos de red: borde azul para los dispositivos domésticos conectados**

```css
.fbxNet-cat-home.fbxNet-on .fbxNet-card { border-color: rgb(80, 140, 220); }
```

- **Dispositivos conectados: el título se escribe en azul y el nombre en minúsculas**

```css
.fbx-widget .fbxNet-list { --fbxNet-fill: rgba(80, 140, 220, .35); }
.fbx-widget .fbxNet-groupHead { text-transform: none; }
```

- **Dispositivos conectados: un color por categoría**

Cada categoría tiene sus propias variables, que no están definidas por defecto (el mismo color para todas): `--fbxNet-accent-<categoría>` (borde de un dispositivo conectado) y `--fbxNet-fill-<categoría>` (relleno del título), donde `<categoría>` = `personal_device`, `network`, `multimedia`, `home`, `other` o `none`. Ejemplo para la categoría «Hogar» en naranja:

```css
body { --fbxNet-accent-home: rgb(240, 160, 60); --fbxNet-fill-home: rgba(240, 160, 60, .35); }
```

- **Programación de la red wifi: modo de espera en gris en lugar de rojo**

```css
body { --fbxPlanning-wifi-off: rgb(140, 140, 140); }
```

- **Interruptores: encendido en azul, apagado en rojo**

```css
.fbx-widget .fbx-switch .fa-toggle-on { color: rgb(80, 140, 220) !important; }
.fbx-widget .fbx-switch .fa-toggle-off { color: rgb(220, 70, 60) !important; }
```

- **Mando a distancia del reproductor: teclas más altas y pantalla en azul**

```css
.fbx-widget .fbx-keys > .btn { padding: 10px 0; }
.fbx-widget .fbx-screen.fbx-typing { color: rgb(80, 140, 220); }
```

- **Interruptores más grandes**

```css
.fbx-widget .fbx-switch > i { font-size: 24px; }
```

- **Marco naranja para los dispositivos conectados**

```css
.eqLogic-widget .cmds:has(.fbxNet-tile) { --fbxNet-accent: rgb(240, 160, 60); }
```

- **Texto de los botones en negrita (como en el resto de widgets de Jeedom)**

El plugin muestra el texto de los botones sin negrita (`.fbx-widget .btn { font-weight: normal !important; }`). Para volver a la negrita del núcleo:

```css
.fbx-widget .btn { font-weight: bold !important; }
```

- **Color del texto de un botón en el panel de control**

En el panel de control, el tema de Jeedom impone el color de los enlaces al texto de todos los botones de los widgets, mediante una regla que comienza con un identificador (`#div_displayObject .btn`). Una regla que solo comience con clases no tiene prioridad, ni siquiera con `!important`. Por lo tanto, añade `#div_displayObject` al principio, conservando también la versión sin identificador para las vistas, el diseño y el móvil:

```css
.fbx-widget .btn.fbx-start,
#div_displayObject .fbx-widget .btn.fbx-start,
#div_displayObject .fbx-widget .btn.fbx-start:hover { color: rgb(255, 255, 255) !important; }
```

## Reglas del núcleo de Jeedom que tienen prioridad sobre las del complemento

El núcleo de Jeedom aplica sus propios estilos a los widgets. El complemento sustituye algunos de ellos: tenlo en cuenta si alguna de tus reglas no se tiene en cuenta.

| Regla básica | Efecto | Qué hace el complemento |
| --- | --- | --- |
| `.eqLogic-widget .btn:not(.btn-circle)` | Texto de los botones en negrita | Volver a normal: `.fbx-widget .btn { font-weight: normal !important; }` |
| `#div_displayObject .btn` (tema) | Texto de los botones con el color de los enlaces, en el panel de control | Todos los botones del complemento (`fbx-start`, `fbx-apply`, `fbx-danger`, `fbx-block`, `fbx-warning`, `fbxNet-search`): reglas duplicadas con `#div_displayObject` para mantener su fondo y el color de su texto, tanto en el tema claro como en el oscuro |
| `.eqLogic.eqLogic-widget .btn` (tema) | Texto de los botones con el color de los enlaces, en las demás páginas | Colores de los botones del complemento con `!important` |
| `.eqLogic-widget .btn` (tema) | Fondo gris de los botones | Fondos de los botones del complemento (`fbx-start`, `fbx-apply`, `fbx-danger`, `fbx-block`, `fbx-warning`) con `!important` |

> Regla general: cuando dos reglas tienen `!important`, la que contiene un identificador (`#…`) tiene prioridad sobre la que solo tiene clases (`.…`). Inspecciona el elemento en el navegador (clic con el botón derecho → Inspeccionar) para ver qué regla prevalece.
