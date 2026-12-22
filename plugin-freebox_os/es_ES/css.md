# Complemento Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Documentación sobre CSS

Todos los estilos del complemento están agrupados en un único archivo: **`plugins/Freebox_OS/desktop/css/Freebox_OS.css`**.

Este archivo lo utiliza:

- el **widget específico** de los dispositivos (Dashboard y móvil), cuando la opción **Widget específico** está marcada en el dispositivo;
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
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(80, 140, 220)"></span> | Azul | `rgb(80, 140, 220)` | Tráfico ascendente, insignias informativas |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | Naranja | `rgb(240, 160, 60)` | Atención (disco casi lleno, nombre de pausa ya utilizado) |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | Rojo | `rgb(220, 70, 60)` | Error, parada, disco lleno, valor de alerta |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 155)"></span> | Rojo pálido | `rgb(240, 160, 155)` | Botones «Detener» / «Reiniciar» |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(205, 30, 37)"></span> | Rouge Free | `rgb(205, 30, 37)` | Icono del encabezado del widget |

Los elementos en gris (líneas, fondos, barras vacías) se adaptan automáticamente al tema claro u oscuro de Jeedom.

## El widget específico

El widget se basa en la clase **`fbx-widget`** (y, además, en **`fbx-mobile`** en la versión móvil).

| Elemento | Clase | Descripción |
| --- | --- | --- |
| Cuerpo | `fbx-body` | Encabezado y, a continuación, partes apiladas |
| Encabezado | `fbx-head` | Icono o imagen, título, subtítulo e insignia de estado |
| Texto secundario | `fbx-muted` | Subtítulo, título de sección |
| Parte | `fbx-section` | Grupo de líneas; `fbx-sep` añade la línea separadora |
| Título de la sección | `fbx-title` | Título a la izquierda, botones de herramientas (`fbx-tool`) a la derecha, p. ej., el calendario |
| Línea de información | `fbx-info` | Texto a la izquierda, valor a la derecha |
| Valor de alerta | `fbx-alert` | Valor mostrado en rojo |
| Barra | `fbx-bar` | Barra debajo de una línea (caudales, discos); `fbx-up` = azul, `fbx-warn` = naranja, `fbx-full` = rojo |
| Interruptor | `fbx-switch` | Etiqueta a la izquierda, interruptor de palanca de encendido/apagado a la derecha |
| Línea con control | `fbx-line` | Lista desplegable o control deslizante a la derecha |
| Control deslizante | `fbx-slider` | Línea fina, parte rellena en verde, valor a la derecha |
| Botones | `fbx-buttons` | Botones uno al lado del otro (`fbx-vertical`: uno debajo del otro) |
| Botón verde | `fbx-start`, `fbx-apply` | Iniciar, aplicar |
| Botón rojo pálido | `fbx-stop` | Detener, reiniciar |
| Lista desplegable | `fbx-group`, `fbx-list` | Línea de título en la que se puede hacer clic y, a continuación, elementos; `fbx-new` = elemento nuevo (en negrita) |
| Icono del elemento | `fbx-flag` | Marca verde (`fbx-ok`) o cruz roja delante de un elemento (pausas programadas) |
| En espera | `fbx-wait` | Comando enviado, a la espera de la respuesta de la Freebox |

## La ficha de un dispositivo de red

| Elemento | Clase | Descripción |
| --- | --- | --- |
| Ficha | `fbxNet-tile` | Un dispositivo; `fbxNet-on` = conectado, `fbxNet-off` = desconectado |
| Tarjeta | `fbxNet-card` | Cuadrado redondeado que contiene el icono, el nombre y la dirección IP |
| Icono | `fbxNet-iconBox` | Imagen de la Freebox, o `fbxNet-fallback` si el dispositivo no dispone de ninguna para este tipo |
| Nombre | `fbxNet-name` | Dos líneas como máximo |
| Dirección IP | `fbxNet-ip` | En cursiva, debajo del nombre |
| Clic | `fbxNet-click` | Panel de control: abre la ventana «Herramienta de red» |

## Las variables CSS

| Variable | Origen | Función |
| --- | --- | --- |
| `--contrast-color` | Jeedom | Gris del tema claro/oscuro |
| `--logo-primary-color` | Jeedom | Color principal del tema (borde de un dispositivo conectado, estado seleccionado en la programación) |
| `--fbx-pct` | Complemento | Parte rellenada por un control deslizante, calculada por el widget: no modificarla |
| `--fbxNet-line` | Complemento | Borde de un mosaico de red |
| `--fbxNet-soft` | Complemento | Fondo de un mosaico de red |
| `--fbxNet-hover` | Complemento | Fondo de un mosaico de red al pasar el cursor por encima |
| `--fbxNet-accent` | Complemento | Marco de un dispositivo conectado |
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
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(155, 32, 23)"></span> | `--fbxPlanning-wifi-off` | `rgb(155, 32, 23)` | Wifi en modo de espera |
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

- **Programación de la red wifi: modo de espera en gris en lugar de rojo**

```css
body { --fbxPlanning-wifi-off: rgb(140, 140, 140); }
```

- **Marco naranja para los dispositivos conectados**

```css
.eqLogic-widget .cmds:has(.fbxNet-tile) { --fbxNet-accent: rgb(240, 160, 60); }
```
