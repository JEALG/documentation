# Complemento Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Emparejamiento (autenticación)

El emparejamiento conecta Jeedom con la Freebox: la Freebox autoriza la aplicación del plugin y, a continuación, los derechos de acceso de esta aplicación se configuran en Freebox OS. Solo hay que hacerlo una vez, después de instalar el plugin (o después de cambiar de Freebox).

> **Requisitos previos**
>
> - El Freebox Server debe tener como mínimo la versión **{{ site.data.freebox_os.firmware_min }}**.
> - Jeedom debe tener un nombre (**Ajustes → Sistema → Configuración**, pestaña **General**): sin nombre, el emparejamiento no puede continuar.
> - Hay que poder acceder a la Freebox durante el emparejamiento: la solicitud de autorización se valida en la pantalla de la Freebox, en un plazo corto.

### Abrir el asistente

En la página principal del plugin, hacer clic en **Emparejamiento**.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-rss" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(115, 115, 115) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(115, 115, 115)">Emparejamiento</span></span></p>

### Presentación del asistente

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_01_accueil.png" alt="Asistente de emparejamiento" width="600" /></p>

- **Arriba del todo**: la barra de progreso del emparejamiento (verde al final, roja en caso de error).
- **Debajo de la barra de progreso**: el logotipo de la Freebox a la izquierda y el de Jeedom a la derecha, unidos por flechas animadas en ambos sentidos (en rojo de la Freebox hacia Jeedom, en verde de Jeedom hacia la Freebox).
- **Debajo de los logotipos**: los pasos del asistente. El paso actual aparece en rojo y los pasos ya realizados en verde.
- **Debajo de los pasos**: todos los botones, siempre en la misma posición: **Anterior** a la izquierda, en el centro el botón **Documentación** (que abre esta página) con los botones propios del paso actual (Guardar, Iniciar autenticación, Verificación de derechos...), **Siguiente** a la derecha.

### Paso 1: Inicio

Hacer clic en **Siguiente** para empezar.

### Paso 2: Ajustes

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_02_reglage.png" alt="Ajustes" width="600" /></p>

- **Freebox IP**: dirección de conexión de la Freebox _(por defecto: mafreebox.freebox.fr)_.
- **Nombre del equipo conectado**: el nombre de Jeedom, no se puede modificar aquí.
- **Versión API de Freebox**: versión de la API utilizada, no modificable.
- **Añada automáticamente los equipos detectados en**: objeto (habitación) por defecto de los equipos creados.
- **Crear el equipo Air Média**: si la casilla está marcada, el equipo Air Média se crea durante la búsqueda de equipos _(por defecto: sin marcar)_.
  > El funcionamiento de AirMedia es muy aleatorio: depende del reproductor, y muchos rechazan el envío de la Freebox (en particular los dispositivos Apple). Ver las [FAQ]({{site.baseurl}}/plugin-freebox_os/es_ES/faq).

Cuando el log del plugin está en modo **Debug**, se muestran dos campos más:

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_02_reglage_debug.png" alt="Ajustes en modo debug" width="600" /></p>

- **Nombre de la aplicación del servidor Freebox**: nombre de la aplicación declarada en la Freebox _(por defecto: Plugin Freebox OS)_.
- **Id de la aplicación del servidor Freebox**: identificador de esta aplicación _(por defecto: plugin.freebox.jeedom)_.

Botones:

- **Guardar**: guarda los ajustes. Hay que hacerlo después de cada cambio.
- **Restablecer configuración**: vuelve a los ajustes por defecto:
  - **Freebox IP**: mafreebox.freebox.fr;
  - **Nombre del equipo conectado**: nombre actual de Jeedom (útil si Jeedom se ha renombrado desde el último emparejamiento);
  - **Versión API de Freebox**: versión por defecto del plugin;
  - **Nombre de la aplicación del servidor Freebox**: Plugin Freebox OS;
  - **Id de la aplicación del servidor Freebox**: plugin.freebox.jeedom;
  - el tipo de box detectado se borra, se volverá a leer durante la búsqueda de equipos.

  Los valores se guardan inmediatamente (no hace falta hacer clic en **Guardar**). El emparejamiento se conserva: no es necesario volver a hacer la autenticación. El objeto por defecto, la opción Air Media, los ajustes de la Freebox Delta y los equipos no se modifican.

### Paso 3: Autenticación

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_04_authentification.png" alt="Autenticación" width="600" /></p>

Si la Freebox todavía no está conectada a Jeedom:

1. Colocarse delante de la Freebox (o pedir a otra persona que lo haga): solo hay unos segundos para validar.
2. Hacer clic en **Iniciar autenticación** (botón naranja, debajo de los pasos).
3. Validar la solicitud de autorización en la pantalla de la Freebox.

El asistente sigue la solicitud y muestra su estado:

| Mensaje | Significado | Qué hacer |
|---|---|---|
| Todavía no ha validado la aplicación en la Freebox | Solicitud pendiente | Validar en la pantalla de la Freebox |
| Enhorabuena, tu Freebox ya está conectado a Jeedom | Autorización concedida | Hacer clic en **Siguiente** |
| No ha validado a tiempo | Plazo superado | Volver a iniciar la autenticación |
| Ha rechazado la solicitud | Solicitud rechazada en la Freebox | Volver a iniciar la autenticación |
| La aplicación tiene un token no válido o ha sido revocada | Autorización eliminada en Freebox OS | Volver a iniciar la autenticación |
| La asociación de nuevas aplicaciones está desactivada | Ajuste de Freebox OS | Permitir nuevas aplicaciones en Freebox OS (gestión de accesos) y volver a iniciar la autenticación |

Si la Freebox ya está conectada, hacer clic directamente en **Siguiente**.

### Paso 4: Permisos

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_05_droits.png" alt="Permisos" width="600" /></p>

La aplicación del plugin necesita derechos de acceso, que se configuran directamente en Freebox OS:

1. Hacer clic en **Abrir la interfaz Freebox**, conectarse y abrir los **Parámetros de la Freebox**.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_para.png" alt="Parámetros de la Freebox" width="100" /></p>

{:start="2"}
2. Abrir la **Gestión de accesos** _(este ajuste se encuentra en el modo avanzado)_.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_gestion_acces_1.png" alt="Gestión de accesos de la Freebox" width="600" /></p>

{:start="3"}
3. Hacer clic en la pestaña **Aplicaciones** y elegir la aplicación declarada al instalar el plugin _(por defecto: Plugin Freebox OS)_.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_gestion_acces_2.png" alt="Aplicaciones de la Freebox" width="500" /></p>

{:start="4"}
4. Marcar las casillas de los derechos y hacer clic en los botones **OK**.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modification_droit.png" alt="Modificación de los derechos de acceso" width="500" /></p>

Verificación:

- Después de hacer clic en **Abrir la interfaz Freebox**, el asistente comprueba los derechos automáticamente cada 5 segundos, durante 5 minutos como máximo.
- El botón **Verificación de derechos** lanza la comprobación cuando se desee.
- La tabla indica el estado de cada derecho (**OK** / **NOK**) y un resumen enumera los derechos obligatorios que faltan.
- Cuando se conceden todos los derechos obligatorios, el botón **Siguiente** se hace visible.
- **Ignorar comprobación de derechos** pasa al paso siguiente sin comprobar (no recomendado: las funciones sin derecho no funcionarán).

| Derecho | Obligatorio | Se utiliza para |
|---|---|---|
| Acceso al control parental (Parental) | Sí | Control parental, gestión de red |
| Gestión de los perfiles de usuario (Profile) | Sí | Perfiles del control parental |
| Modificación de los ajustes de la Freebox (Settings) | Sí | Wifi, sistema, red, pantalla... |
| Gestión de la alarma y de la casa conectada (Home) | Sí | Domótica (Freebox Delta) |
| Control de la VM (VM) | Sí | Máquinas virtuales |
| Acceso a las cámaras (Camera) | Sí | Cámaras |
| Control del Freebox Player (Player) | Sí | Players |
| Acceso al registro de llamadas (Calls) | Sí | Teléfono |
| Acceso al gestor de descargas (Download) | Sí | Descargas |
| Acceso a los archivos de la Freebox (Explorer) | No | Envío de archivos Air Média |
| Acceso a la guía de TV (TV) | No | |
| Programación de las grabaciones (PVR) | No | |
| Acceso a los contactos de la Freebox (Contacts) | No | |
| Aprovisionamiento de los equipos (WDO) | No | |

### Paso 5: Freebox Delta

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_06_delta.png" alt="Freebox Delta" width="600" /></p>

> Este paso solo aparece con una Freebox Delta: con las demás box, el asistente pasa directamente al paso siguiente.

- **Actualización global de los Tiles**: si la casilla está marcada, la actualización de los equipos domóticos (tiles) se hace de forma global.
  > Se recomienda desactivar esta opción si tiene persianas con protocolo IO.
- **Habitaciones**: la tabla enumera las habitaciones declaradas en la Freebox. Para cada una, elegir el objeto de Jeedom donde colocar sus equipos domóticos. Con **Objeto predeterminado del plugin**, van al objeto elegido en el paso Ajustes.
  > La elección se aplica a los equipos creados en los próximos escaneos de los Tiles: los equipos ya creados no se mueven.
- Hacer clic en **Guardar** para aplicar los cambios.

### Paso 6: Escaneo de equipos

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_07_scan.png" alt="Escaneo de equipos" width="600" /></p>

Cada tarjeta lanza una búsqueda: hacer clic en cualquier parte de la tarjeta o en su botón.

- **Escaneo de equipos estándar**: equipos del sistema de la Freebox (sistema, Wifi, red, discos, teléfono, players...).
- **Escaneo de control parental**: un equipo por perfil del control parental.
- **Escaneo de los Tiles**: equipos domóticos _(solo en la Freebox Delta: la tarjeta aparece en gris en las demás box)_.

Cuando termina la búsqueda, la tarjeta se vuelve gris y la barra de progreso avanza. Los escaneos se pueden hacer en cualquier orden; después, hacer clic en **Siguiente**.

> Los escaneos también se pueden volver a lanzar más tarde desde la página principal del plugin.

### Paso 7: Fin

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_08_fin.png" alt="Emparejamiento terminado" width="600" /></p>

El emparejamiento ha terminado: hacer clic en **Cerrar** para cerrar la ventana. El demonio del plugin se inicia automáticamente si su gestión automática está activada.

### Problema de emparejamiento

En caso de problema, poner el log del plugin en modo **Debug** y facilitar el log **Freebox_OS** en el foro. Cada paso del asistente aparece en él:

```
0000|[2024-10-11 18:53:49] INFO  ──────────▶︎ Étape : setting
0001|[2024-10-11 18:53:49] INFO  ───▶︎ IP : mafreebox.freebox.fr
0002|[2024-10-11 18:53:49] INFO  ───▶︎ Nom API : Plugin Freebox OS
0003|[2024-10-11 18:53:49] INFO  ───▶︎ Id API : plugin.freebox.jeedom
0004|[2024-10-11 18:53:49] INFO  ───▶︎ Nom de votre Jeedom : JAG Jeedom-VM2
0005|[2024-10-11 18:53:49] INFO  ───▶︎ Objet par défaut : 13
0006|[2024-10-11 18:53:49] INFO  ───▶︎ Version API Freebox : v12
0007|[2024-10-11 18:53:51] INFO  ──────────▶︎ Étape : authentification
0008|[2024-10-11 18:53:53] INFO  ──────────▶︎ Étape : rights
0013|[2024-10-11 18:53:57] INFO  ───▶︎ Les droits sont OK
0014|[2024-10-11 18:53:58] INFO  ──────────▶︎ Étape : room
0016|[2024-10-11 18:53:58] INFO  ───▶︎ Compatibilité avec la partie domotique : NOK
0017|[2024-10-11 18:53:58] INFO  ──────────▶︎ Étape : scan
0018|[2024-10-11 18:53:59] INFO  ──────────▶︎ Étape : end
```

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/debug_log.png" alt="Activación del log en debug" width="600" /></p>
