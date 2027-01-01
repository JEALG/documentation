# Complemento Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Importante

> **_Recordatorio_**: si no hay información sobre la actualización, es porque esta se refiere únicamente a la actualización de la documentación, a traducciones o a correcciones de errores menores.
> La versión mínima del core de Jeedom requerida pasa a ser la {{ site.data.versions.core_min }}.
> La versión mínima de Debian requerida pasa a ser la {{ site.data.versions.debian_min }}.
> La versión mínima del Freebox Server requerida pasa a ser la {{ site.data.versions.freebox_firmware_min }}.
>
> **Atención: Es necesario disponer de la Freebox Server en la versión {{ site.data.versions.freebox_firmware_min }} para que el complemento funcione.**

## Documentación

## Descripción

Este plugin permite recuperar la información de su FreeboxOS (Freebox Server Révolution, 4K, DELTA, POP o Ultra) e interactuar con ella mediante widgets o escenarios que utilizan los comandos creados.

>
> **El Freebox Server debe tener la versión {{ site.data.versions.freebox_firmware_min }} para que el plugin funcione**

La información y los comandos disponibles de su Freebox Server en Jeedom son (el detalle de los comandos de cada equipo está en la parte **Equipos estándar**):

- **Sistema**: información de la box (modelo, firmware, IP, encendida desde...), temperaturas y ventiladores, idioma, reinicio y 4G _(si la box la gestiona)_
- **Caudales Freebox**: caudales de subida y bajada, datos recibidos y enviados, estado y tipo de conexión, IPv4 / IPv6, información de fibra y xDSL 4G
- **Wifi**: activar o desactivar el Wifi, planificación, filtrado MAC (listas blanca y negra), sesiones WPS, Eco-WiFi y steering _(si la box los gestiona)_
- **Pantalla LCD**: brillo, orientación, ocultar la clave Wifi, LED y tira luminosa _(si la box los gestiona)_
- **Teléfono** (últimas 24 h): llamadas perdidas, recibidas y realizadas (número y lista), mensajes de voz, vaciar el registro o marcar todo como leído
- **Disco duro**: ocupación de las particiones, temperatura, estado de los RAID
- **Descargas**: número de tareas por estado, velocidades, modo de descarga, iniciar / detener
- **Recursos compartidos de red**: uso compartido de archivos Windows y Mac, FTP, impresora
- **Dispositivos conectados** y **Dispositivos conectados Wifi de invitados**: presencia de cada dispositivo, Wake on LAN
- **Gestión de red**: IP fija, filtrado MAC, tipo de dispositivo, Wake on LAN, opciones DHCP
- **Player**: estado, canal, volumen, aplicaciones, control de la reproducción
- **Freeplug**, **VM** y **Air Média**: estado y comandos de cada equipo
- **Control parental**: estado de cada perfil, autorizar, bloquear o bloquear temporalmente
- **Domótica** _(solo Freebox Delta)_: alarma, detectores, cámaras, persianas, enchufes... ver la parte **Freebox Delta "Domótica"**

## Instalación y emparejamiento

Una vez instalado y activado el plugin, hay que realizar el emparejamiento, que une Jeedom con la Freebox: en la página principal del plugin, hacer clic en **Emparejamiento** y seguir el asistente que se describe a continuación.

<span style="color:red"><b>El demonio solo podrá iniciarse (estado OK) una vez realizado el emparejamiento.</b></span>

## Emparejamiento (autenticación) {#appairage-authentification}

El emparejamiento solo hay que hacerlo una vez, después de instalar el plugin (o después de cambiar de Freebox).

> **Requisitos previos**
>
> - El Freebox Server debe tener la versión **{{ site.data.versions.freebox_firmware_min }}** como mínimo.
> - Jeedom debe tener un nombre (**Ajustes → Sistema → Configuración**, pestaña **General**): sin nombre, el emparejamiento no puede continuar.
> - Hay que poder acceder a la Freebox durante el emparejamiento: la solicitud de autorización se valida en la pantalla de la Freebox, en un plazo corto.

En la página principal del plugin, hacer clic en **Emparejamiento**.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-rss" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(115, 115, 115) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(115, 115, 115)">Emparejamiento</span></span></p>

El asistente tiene los siguientes pasos: **Inicio**, **Ajustes**, **Autenticación**, **Permisos**, **Freebox Delta**, **Escaneo de equipos** y **Fin**. Los botones **Anterior** y **Siguiente** permiten pasar de un paso a otro y el botón **Documentación** abre esta página.

### Ajustes

- **Freebox IP**: dirección de conexión de la Freebox _(por defecto: mafreebox.freebox.fr)_.
- **Nombre del equipo conectado**: el nombre de Jeedom, no se puede modificar aquí.
- **Versión API de Freebox**: versión de la API utilizada, no modificable.
- **Añada automáticamente los equipos detectados en**: objeto (habitación) por defecto de los equipos creados.

Cuando el log del plugin está en modo **Debug**, se muestran dos campos más (no modificables):

- **Nombre de la aplicación del servidor Freebox** _(por defecto: Plugin Freebox OS)_.
- **Id de la aplicación del servidor Freebox** _(por defecto: plugin.freebox.jeedom)_.

Botones:

- **Guardar**: guarda los ajustes. Hay que hacerlo después de cada cambio.
- **Restablecer configuración**: vuelve a los ajustes por defecto:
  - **Freebox IP**: mafreebox.freebox.fr;
  - **Nombre del equipo conectado**: nombre actual de Jeedom (útil si Jeedom ha cambiado de nombre desde el último emparejamiento);
  - **Versión API de Freebox**: versión por defecto del plugin;
  - **Nombre de la aplicación del servidor Freebox**: Plugin Freebox OS;
  - **Id de la aplicación del servidor Freebox**: plugin.freebox.jeedom;
  - el tipo de box detectado se borra, se volverá a leer durante la búsqueda de equipos.

  El emparejamiento se conserva: no es necesario volver a hacer la autenticación. El objeto por defecto, los ajustes de la Freebox Delta y los equipos no se modifican.

### Autenticación

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_03.png" alt="Autenticación" width="600" /></p>

Si la Freebox todavía no está unida a Jeedom:

1. Colocarse delante de la Freebox (o pedir a otra persona que lo haga): solo hay unos segundos para validar.
2. Hacer clic en **Iniciar autenticación**.
3. Validar la solicitud de autorización en la pantalla de la Freebox.

El asistente sigue la solicitud y muestra su estado:

| Mensaje | Significado | Qué hacer |
|---|---|---|
| Todavía no ha validado la aplicación en la Freebox | Solicitud pendiente | Validar en la pantalla de la Freebox |
| Enhorabuena, tu Freebox ya está conectado a Jeedom | Autorización concedida | Hacer clic en **Siguiente** |
| No ha validado a tiempo | Plazo superado | Volver a iniciar la autenticación |
| Ha rechazado la solicitud | Solicitud rechazada en la Freebox | Volver a iniciar la autenticación |
| La aplicación tiene un token no válido o ha sido revocada | Autorización eliminada en Freebox OS | Volver a iniciar la autenticación |

Si la Freebox ya está unida, hacer clic directamente en **Siguiente**.

### Permisos

La aplicación del plugin necesita derechos de acceso, que se ajustan directamente en Freebox OS:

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

{:start="5"}
5. Volver al asistente y hacer clic en **Comprobación de derechos**: la tabla indica el estado de cada derecho. Cuando se conceden todos los derechos obligatorios, aparece el botón **Siguiente**.

> **Ignorar comprobación de derechos** pasa al paso siguiente sin comprobar (no recomendado: las funciones sin derecho no funcionarán).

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
| Acceso a los archivos de la Freebox (Explorer) | No | |
| Acceso a la guía de TV (TV) | No | |
| Programación de las grabaciones (PVR) | No | |
| Acceso a los contactos de la Freebox (Contacts) | No | |
| Aprovisionamiento de los equipos (WDO) | No | |

### Freebox Delta

> Este paso solo aparece con una Freebox Delta: con las demás box, el asistente pasa directamente al paso siguiente.

- **Actualización global de los Tiles**: si la casilla está marcada, la actualización de los equipos domóticos (tiles) se hace de forma global.
  > Se recomienda desactivar esta opción si tiene persianas con protocolo IO.
- **Búsqueda de habitaciones**: muestra las habitaciones declaradas en la Freebox. Para cada una, elegir el objeto de Jeedom donde colocar sus equipos domóticos.
- Hacer clic en **Guardar** para aplicar los cambios.

### Escaneo de equipos

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_07.png" alt="Escaneo de equipos" width="600" /></p>

- **Escaneo de equipos estándar**: equipos del sistema de la Freebox (sistema, Wifi, red, discos, teléfono, players...).
- **Escaneo de control parental**: un equipo por perfil del control parental.
- **Escaneo de los Tiles**: equipos domóticos _(solo en la Freebox Delta)_.

Una vez realizados los escaneos, hacer clic en **Siguiente**.

> Los escaneos también se pueden volver a lanzar más tarde desde la página principal del plugin.

### Fin

El emparejamiento ha terminado: cerrar la ventana. El demonio del plugin se inicia automáticamente si su gestión automática está activada.

### Problema de emparejamiento

En caso de problema, poner el log del plugin en modo **Debug** y proporcionar el log **Freebox_OS** en el foro. Cada paso del asistente aparece en él:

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
0015|[2024-10-11 18:53:58] INFO  ───▶︎ Cron Global Titles ACTIVATION : NOK
0016|[2024-10-11 18:53:58] INFO  ───▶︎ Compatibilité avec la partie domotique : NOK
0017|[2024-10-11 18:53:58] INFO  ──────────▶︎ Étape : scan
0018|[2024-10-11 18:53:59] INFO  ──────────▶︎ Étape : end
```

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/debug_log.png" alt="Activación del log en debug" width="600" /></p>

## Equipos estándar

Hacer clic en el botón **Escáner: equipos estándar**; el plugin creará los distintos equipos estándar de la Freebox.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-bullseye" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Escáner: equipos estándar</span></span></p>

Se crearán los siguientes equipos. Para cada equipo, la tabla indica sus comandos:

- **Visible**: visualización del comando en el widget al crearlo (se puede cambiar después en la pestaña Comandos del equipo)
- **Creación**: condición de creación del comando. Los comandos que dependen de la box solo se crean si la box gestiona la función
- los textos en _cursiva_ se sustituyen por la información de la Freebox (nombre, número de serie...)

### Pantalla LCD

Siempre se crea.

| Comando | Tipo | Visible | Creación |
| --- | --- | --- | --- |
| Estado del brillo de la pantalla LCD<br>Brillo de la pantalla LCD | Info (numérico)<br>Acción (cursor) | No<br>Sí | Siempre |
| Ocultar clave Wifi<br>Ocultar Wifi Clave On / Ocultar Wifi Key Off | Info (binario)<br>Acción (botón) | No<br>Sí | Siempre |
| Orientación de estado<br>Orientación | Info (texto)<br>Acción (lista) | No<br>Sí | Si la box gestiona la orientación del texto |
| Orientación de la fuerza<br>Forzar orientación On / Forzar Orientación Off | Info (binario)<br>Acción (botón) | No<br>Sí | Si la box gestiona la orientación del texto |
| Panel LED apagado<br>Apagar LED Encendido / Encendido LED Apagado | Info (binario)<br>Acción (botón) | No<br>Sí | Si la box permite apagar el LED |
| Animación de banners luminosos<br>Elección de la animación de la tira de iluminación | Info (texto)<br>Acción (lista) | No<br>Sí | Si la box tiene una tira de LED |
| Estado de las luces LED<br>Brillo de la tira LED | Info (numérico)<br>Acción (cursor) | No<br>Sí | Si la box tiene una tira de LED |
| Estado de las tiras de LED<br>Tira de LED Encendido / Banner LED Apagado | Info (binario)<br>Acción (botón) | No<br>Sí | Si la box tiene una tira de LED |

### Air Média

Box en modo router.

| Comando | Tipo | Visible | Creación |
| --- | --- | --- | --- |
| Elección del reproductor AirMedia<br>Elección del reproductor AirMedia | Info (texto)<br>Acción (lista) | No<br>Sí | Siempre |
| Medios seleccionados<br>Elección de soportes | Info (texto)<br>Acción (lista) | No<br>Sí | Siempre |
| URL seleccionada<br>Enviar URL | Info (texto)<br>Acción (mensaje) | Sí<br>Sí | Siempre |
| Contraseña actual<br>Enviar contraseña | Info (texto)<br>Acción (mensaje) | No<br>Sí | Siempre |
| Inicio | Acción (botón) | Sí | Siempre |
| Detener | Acción (botón) | Sí | Siempre |

### Dispositivos conectados y Dispositivos conectados Wifi de invitados

Box en modo router. Se crea un comando por dispositivo, con un widget que muestra su presencia en la red. Desde el Dashboard, un clic en un dispositivo abre la ventana "Herramientas de red".

| Comando | Tipo | Visible | Creación |
| --- | --- | --- | --- |
| Búsqueda de nuevos dispositivos | Acción (botón) | Sí | Siempre |
| _Nombre del dispositivo_ | Info (binario) | Sí (No para los dispositivos añadidos por la búsqueda automática nocturna) | Uno por dispositivo (presencia en la red) |

### Disco duro

Solo si hay un disco presente y activo.

| Comando | Tipo | Visible | Creación |
| --- | --- | --- | --- |
| Disque [_n.º de serie_] Temperature | Info (numérico) | Sí | Si la box indica la temperatura del disco |
| Disque [_n.º de serie_] Tourne | Info (binario) | Sí | Si el disco tiene un número de serie |
| _Nombre de la partición_ - _tipo_ - _sistema de archivos_ | Info (numérico) | Sí | Uno por partición (ocupación) |
| Raid _nombre_ state | Info (texto) | Sí | Uno por RAID (excepto Freebox Révolution y Mini 4K) |
| Raid _nombre_ sync_action | Info (texto) | Sí | Uno por RAID (excepto Freebox Révolution y Mini 4K) |
| Raid _nombre_ degraded | Info (binario) | Sí | Uno por RAID (excepto Freebox Révolution y Mini 4K) |
| Etat Role Disque _n.º de serie_ | Info (texto) | Sí | Uno por disco del RAID |

### Caudales Freebox

Siempre se crea.

| Comando | Tipo | Visible | Creación |
| --- | --- | --- | --- |
| Velocidad de bajada de datos | Info (numérico) | Sí | Siempre |
| Flujo ascendente | Info (numérico) | Sí | Siempre |
| Velocidad de bajada (máx.) | Info (numérico) | Sí | Siempre |
| Flujo ascendente (máx.) | Info (numérico) | Sí | Siempre |
| Recibido | Info (numérico) | Sí | Siempre |
| Publicado | Info (numérico) | Sí | Siempre |
| Tipo de conexión | Info (texto) | Sí | Siempre |
| Estado de la conexión | Info (texto) | Sí | Siempre |
| IPv4 | Info (texto) | Sí | Siempre |
| IPv6 | Info (texto) | Sí | Siempre |
| Ping respuesta | Info (binario) | Sí | Siempre |
| Proxy Wake on Lan | Info (binario) | Sí | Siempre |
| Tipo de conexión Fibra | Info (texto) | Sí | Conexión de fibra, si la box indica el tipo de enlace |
| Módulo de fibra presente | Info (binario) | Sí | Conexión de fibra |
| Señal de fibra presente | Info (binario) | Sí | Conexión de fibra |
| Estado de la alimentación | Info (binario) | Sí | Conexión de fibra |
| Potencia transmitida | Info (numérico) | Sí | Conexión de fibra |
| Energía recibida | Info (numérico) | Sí | Conexión de fibra |
| Descarga xDSL | Info (numérico) | Sí | Si la box tiene 4G |
| Velocidad binaria xDSL Importe | Info (numérico) | Sí | Si la box tiene 4G |
| Velocidad de bajada xDSL (máx.) | Info (numérico) | No | Si la box tiene 4G |
| Velocidad de datos xDSL Cantidad (máx.) | Info (numérico) | No | Si la box tiene 4G |
| Estado de la conexión xDSL 4G | Info (texto) | Sí | Si la box tiene 4G |

### Freeplug

Un equipo por Freeplug.

| Comando | Tipo | Visible | Creación |
| --- | --- | --- | --- |
| Reiniciar | Acción (botón) | Sí | Siempre |
| Papel | Info (texto) | No | Siempre |
| Modelo | Info (texto) | No | Siempre |
| Estado de Ethernet | Info (texto) | No | Siempre |
| Freeplug conectado | Info (texto) | No | Siempre |

### Gestión de red

Box en modo router. Ver la parte **Gestión de red** más abajo.

| Comando | Tipo | Visible | Creación |
| --- | --- | --- | --- |
| Dispositivo conectado seleccionado<br>Selección de dispositivos conectados | Info (texto)<br>Acción (lista) | No<br>No | Siempre |
| Tipo de dispositivo seleccionado<br>Selección del tipo de dispositivo | Info (texto)<br>Acción (lista) | No<br>No | Siempre |
| Elección de la modificación del dispositivo<br>Seleccione la modificación del dispositivo | Info (texto)<br>Acción (lista) | No<br>No | Siempre |
| IP elegido<br>Elección de IP | Info (texto)<br>Acción (mensaje) | No<br>No | Siempre |
| Nom choisi<br>Nombre del dispositivo | Info (texto)<br>Acción (mensaje) | No<br>No | Siempre |
| Comentario seleccionado<br>Comentario | Info (texto)<br>Acción (mensaje) | No<br>No | Siempre |
| Modifier Appareil | Acción (botón) | No | Siempre |
| Arrendamientos estáticos | Info (texto) | No | Siempre |
| Inicio de la dirección IP | Info (texto) | No | Siempre |
| Fin de la dirección IP | Info (texto) | No | Siempre |
| Pasarela IP | Info (texto) | No | Siempre |
| Estado DHCP: asignación de IP fija por dispositivo<br>DHCP Asignación de IP fija por dispositivo Activado / Desactivado | Info (binario)<br>Acción (botón) | No<br>Sí | Siempre |
| Estado Forzar la respuesta en difusión<br>DHCP: Forzar respuesta de difusión activada / DHCP Forzar respuesta de difusión Desactivado | Info (binario)<br>Acción (botón) | No<br>Sí | Siempre |
| Estado Ignorar solicitudes fuera del rango<br>DHCP Ignorar solicitudes fuera del rango Activado / Desactivado | Info (binario)<br>Acción (botón) | No<br>Sí | Siempre |

### Recursos compartidos de red

Siempre se crea.

| Comando | Tipo | Visible | Creación |
| --- | --- | --- | --- |
| Compartir impresoras<br>Activar / Desactivar Compartir impresoras | Info (binario)<br>Acción (botón) | No<br>Sí | Siempre |
| Uso compartido de archivos de Windows<br>Activar / Desactivar Uso compartido de archivos de Windows | Info (binario)<br>Acción (botón) | No<br>Sí | Siempre |
| Compartir archivos en Mac<br>Activar / Desactivar Compartir archivos en Mac | Info (binario)<br>Acción (botón) | No<br>Sí | Siempre |
| Compartir FTP<br>Activar / Desactivar Compartir FTP | Info (binario)<br>Acción (botón) | No<br>Sí | Siempre |
| Activar SMB2 - SMB3<br>Activar / Desactivar Activar SMB2 - SMB3 | Info (binario)<br>Acción (botón) | No<br>Sí | Siempre |
| Contraseña<br>Activar / Desactivar Contraseña | Info (binario)<br>Acción (botón) | No<br>Sí | Siempre |
| Autorizar el acceso de invitados<br>Activar / Desactivar Autorizar el acceso de invitados | Info (binario)<br>Acción (botón) | No<br>Sí | Siempre |
| Workgroup | Info (texto) | No | Siempre |
| Nombre de usuario | Info (texto) | No | Siempre |
| Icône finder | Info (texto) | No | Siempre |

> El uso compartido de la impresora solo está disponible si SMBv2 no está activo.

### Player

Un equipo por Player.

> **Es imprescindible que el Player esté encendido y no en espera prolongada (Révolution) durante la búsqueda**; si no, solo se crean los comandos **Siempre**.
>
> Los Player mini4K/POP están disponibles, pero no devuelven su estado.

| Comando | Tipo | Visible | Creación |
| --- | --- | --- | --- |
| Mac | Info (texto) | No | Siempre |
| Tipo | Info (texto) | No | Siempre |
| Modelo | Info (texto) | No | Siempre |
| Versión | Info (texto) | No | Si se conoce la versión de la API del Player |
| Estado | Info (texto) | Sí | Si el Player devuelve su estado durante la búsqueda |
| Nombre del canal | Info (texto) | Sí | Si el Player devuelve su estado durante la búsqueda |
| Número de canal<br>Elección de canal | Info (numérico)<br>Acción (cursor) | No<br>Sí | Si el Player devuelve su estado durante la búsqueda |
| Nombre de la aplicación<br>Lanzar aplicación | Info (texto)<br>Acción (lista) | No<br>Sí | Si el Player devuelve su estado durante la búsqueda |
| Estado del reproductor<br>Reproductor de control | Info (texto)<br>Acción (lista) | Sí<br>Sí | Si el Player devuelve su estado durante la búsqueda |
| Volumen<br>Elección del volumen | Info (numérico)<br>Acción (cursor) | No<br>Sí | Si el Player devuelve su estado durante la búsqueda |
| Silenciar<br>Silencio activado / desactivado | Info (binario)<br>Acción (botón) | No<br>Sí | Si el Player devuelve su estado durante la búsqueda |
| Reanudar | Acción (botón) | Sí | Si el Player devuelve su estado durante la búsqueda |
| Dirección IPV4 del reproductor | Info (texto) | No | Solo box en modo router |
| Disponible en la red | Info (binario) | Sí | Siempre |
| Disponible desde | Info (texto) | Sí | Siempre |
| API disponible | Info (binario) | Sí | Siempre |

### Sistema

Siempre se crea.

| Comando | Tipo | Visible | Creación |
| --- | --- | --- | --- |
| Nombre Freebox | Info (texto) | Sí | Siempre |
| Modo Freebox | Info (texto) | Sí | Siempre |
| Ip | Info (texto) | Sí | Siempre |
| Modelo Freebox | Info (texto) | Sí | Siempre |
| Versión del firmware de Freebox | Info (texto) | Sí | Siempre |
| Mac | Info (texto) | No | Siempre |
| Desde | Info (texto) | Sí | Siempre |
| Board name | Info (texto) | No | Siempre |
| Número de serie | Info (texto) | No | Siempre |
| Estado del disco | Info (texto) | Sí | Siempre |
| Información de actualización del servidor Freebox | Info (texto) | No | Siempre |
| Tipo de Freebox | Info (texto) | Sí | Siempre |
| Tipo de Wifi | Info (texto) | No | Siempre |
| Reanudar | Acción (botón) | Sí | Siempre |
| lenguaje Box | Info (texto) | Sí | Siempre |
| Modo de espera disponible | Info (binario) | No | Si la box gestiona el modo de espera |
| Modo de reposo Wifi | Info (binario) | No | Si la box gestiona el Eco-WiFi |
| Compatibilidad con USB3 | Info (texto) | Sí | Si la box indica el estado del USB3 |
| _nombre_ | Info (numérico) | Sí | Uno por sonda de temperatura |
| _nombre_ | Info (numérico) | Sí | Uno por ventilador |
| Ranura _n.º_ - _tipo_ | Info (binario) | No | Uno por ranura de tarjeta de expansión |
| Estado 4G<br>4G Encendido / desactivado | Info (binario)<br>Acción (botón) | No<br>Sí | Si hay una tarjeta 4G |
| Estado de la red 4G | Info (texto) | Sí | Si hay una tarjeta 4G |
| Estado de la radio 4G | Info (binario) | Sí | Si hay una tarjeta 4G |

### Descargas

Box en modo router, y solo si hay un disco presente y activo.

| Comando | Tipo | Visible | Creación |
| --- | --- | --- | --- |
| Número de tareas | Info (numérico) | Sí | Siempre |
| Número de tareas activas | Info (numérico) | Sí | Siempre |
| Nº de tareas de extracción | Info (numérico) | Sí | Siempre |
| Nº de tareas en reparación | Info (numérico) | Sí | Siempre |
| Nº de tarea(s) que se comprueban | Info (numérico) | Sí | Siempre |
| Nº de tareas pendientes | Info (numérico) | Sí | Siempre |
| Número de tareas erróneas | Info (numérico) | Sí | Siempre |
| Nº de tareas paradas | Info (numérico) | Sí | Siempre |
| Nº de tareas completadas | Info (numérico) | Sí | Siempre |
| Número de canales RSS | Info (numérico) | Sí | Siempre |
| Nº de canales RSS No leídos | Info (numérico) | Sí | Siempre |
| Estado de la conexión | Info (binario) | Sí | Siempre |
| Estado de la planificación | Info (binario) | Sí | Siempre |
| Descarga en curso | Info (numérico) | Sí | Siempre |
| Velocidad de recepción | Info (numérico) | Sí | Siempre |
| Velocidad de transmisión | Info (numérico) | Sí | Siempre |
| Mode Téléchargement<br>Selección del modo de descarga | Info (texto)<br>Acción (lista) | Sí<br>Sí | Siempre |
| Iniciar descarga | Acción (botón) | Sí | Siempre |
| Detener la descarga | Acción (botón) | Sí | Siempre |

### Teléfono

Siempre se crea. Las llamadas son las de las últimas 24 horas.

| Comando | Tipo | Visible | Creación |
| --- | --- | --- | --- |
| Nb Perdido | Info (numérico) | Sí | Siempre |
| Lista perdida | Info (texto) | Sí | Siempre |
| Nb Recibido | Info (numérico) | Sí | Siempre |
| Lista de recibidos | Info (texto) | Sí | Siempre |
| Nb Perdido (nuevo) | Info (numérico) | No | Siempre |
| Lista perdida (nueva) | Info (texto) | No | Siempre |
| Nb Recibido (nuevo) | Info (numérico) | No | Siempre |
| Lista de recibos (nuevo) | Info (texto) | No | Siempre |
| Nb Emitido | Info (numérico) | Sí | Siempre |
| Lista emitida | Info (texto) | Sí | Siempre |
| Registro de llamadas vacío | Acción (botón) | Sí | Siempre |
| Marcar todo como leído | Acción (botón) | Sí | Siempre |
| Número de mensajes de voz | Info (numérico) | Sí | Siempre |
| Lista de mensajes de voz | Info (texto) | No | Siempre |
| Lista de mensajes de voz (nuevo) | Info (texto) | No | Siempre |
| Borrar todos los mensajes de voz | Acción (botón) | Sí | Siempre |
| Marcar todos los mensajes de voz como leídos | Acción (botón) | Sí | Siempre |

### VM

Un equipo por VM, solo si la box es compatible.

| Comando | Tipo | Visible | Creación |
| --- | --- | --- | --- |
| Estado | Info (texto) | Sí | Siempre |
| Inicio | Acción (botón) | Sí | Siempre |
| Detener | Acción (botón) | Sí | Siempre |
| Reiniciar | Acción (botón) | Sí | Siempre |
| CPU(s) | Info (numérico) | No | Siempre |
| Mac | Info (texto) | No | Siempre |
| Memoria | Info (numérico) | No | Siempre |
| USB | Info (texto) | Sí | Siempre |
| Pantalla virtual | Info (binario) | No | Siempre |
| Nombre | Info (texto) | No | Siempre |
| Tipo de disco | Info (texto) | No | Siempre |
| OS | Info (texto) | No | Siempre |
| cloudinit_hostname | Info (texto) | No | Siempre |
| cloud-init_user-data | Info (texto) | No | Siempre |

### Wifi

Box en modo router.

| Comando | Tipo | Visible | Creación |
| --- | --- | --- | --- |
| Estado Wifi<br>Wifi activado / apagado | Info (binario)<br>Acción (botón) | No<br>Sí | Siempre |
| Estado de la planificación<br>Planificación Wifi On / Off | Info (binario)<br>Acción (botón) | No<br>Sí | Siempre |
| Estado Planificación del modo de espera<br>Elección de la planificación del modo de espera | Info (texto)<br>Acción (lista) | Sí<br>Sí | Siempre |
| Estado de WPS<br>Sesión Wifi WPS (todas las sesiones) Apagado | Info (binario)<br>Acción (botón) | No<br>Sí | Siempre |
| Sesión Wifi WPS (_nombre de la red_) On | Acción (botón) | Sí | Uno por red Wifi con WPS activado |
| Lista Mac Blanche | Info (texto) | Sí | Siempre |
| Lista negra de MAC | Info (texto) | Sí | Siempre |
| Compatible con el modo Eco-WiFi | Info (binario) | No | Si la box gestiona el Eco-WiFi |
| Estado del modo Eco-WiFi<br>Modo Eco-WiFi Activado / Apagado | Info (binario)<br>Acción (botón) | No<br>Sí | Si la box gestiona el Eco-WiFi |
| Etat Mode Steering Wifi<br>Selección del modo de control Wi-Fi | Info (numérico)<br>Acción (lista) | No<br>Sí | API Freebox v16 y posteriores |
| Estado Wifi _nombre_ | Info (texto) | No | Uno por tarjeta Wifi |
| Lista de dispositivos conectados a la red wifi _nombre_ | Info (texto) | No | Uno por tarjeta Wifi |

### Búsqueda de nuevos comandos

Para añadir los nuevos comandos de un equipo (nuevo dispositivo conectado, nuevo disco...), abrir el equipo y hacer clic en el botón **Búsqueda de comandos**.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_commandes.png" alt="Búsqueda de comandos" width="800" /></p>

> Para los equipos **Dispositivos conectados**, **Dispositivos conectados Wifi de invitados**, **Disco duro** y **Home Adapters**, esta búsqueda también se hace automáticamente cada noche (1:02).

## Control parental

Hacer clic en el botón **Escaneo - Control parental**; el plugin creará los distintos equipos del control parental de la Freebox.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-user-shield" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Escaneo - Control parental</span></span></p>

Se crea un equipo por perfil, con los siguientes comandos:

| Comando | Tipo | Visible | Creación |
| --- | --- | --- | --- |
| Estado<br>Autorizar / Bloque<br>Permitir-Bloquear Temporalmente | Info (texto)<br>Acción (botón)<br>Acción (lista) | Sí<br>Sí<br>Sí | Siempre |
| Vacaciones asociadas al perfil | Info (texto) | Sí | Siempre |
| Dispositivos asociados al perfil | Info (texto) | Sí | Siempre |

## Gestión de red

Para cada dispositivo de la red, este equipo permite:

> - Asignar, modificar o eliminar una dirección IP fija
> - Gestionar el filtrado de direcciones MAC (Wifi)
> - Modificar el tipo de dispositivo
> - Despertar el dispositivo (Wake on LAN)
> - Activar o desactivar las opciones DHCP

Esta gestión se hace desde un escenario o con la ventana "Herramientas de red", que se abre desde el widget de los dispositivos conectados.

### Las acciones

Todas las acciones se hacen de la misma manera:

1. **Selección de dispositivos conectados**: elegir el dispositivo
2. **Seleccione la modificación del dispositivo**: elegir la acción
3. Rellenar los comandos útiles para la acción (ver más abajo)
4. **Modifier Appareil**: envía la modificación a la Freebox

| Acción | Comandos que hay que rellenar |
| --- | --- |
| **Añadir IP fija** | **Elección de IP**: dirección IP del dispositivo<br>**Nombre del dispositivo** y **Selección del tipo de dispositivo** (opcionales): si están vacíos, el plugin toma los indicados en la Freebox<br>**Comentario** (opcional) |
| **Borrar IP fija** / **Modificar equipos IP** | **Elección de IP**: dirección IP del dispositivo<br>**Comentario** (opcional) |
| **Modificar el tipo de Dispositivo** | **Selección del tipo de dispositivo**<br>**Nombre del dispositivo** (opcional: si está vacío, el plugin toma el nombre indicado en la Freebox) |
| **Cambiar el tipo de dispositivo/IP** | **Selección del tipo de dispositivo**<br>**Elección de IP**<br>**Nombre del dispositivo** (opcional) |
| **Añadir / Modificar Lista negra** / **Añadir/Modificar Lista Blanca** / **Eliminar lista negra/blanca** | **Comentario**: comentario (opcional) |
| **Despertar en LAN** | **Comentario**: contraseña (opcional) |

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_ip_fixe.png" alt="Modificación de la IP" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_type.png" alt="Modificación de los equipos" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_filtrage.png" alt="Modificación de los equipos" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_wol.png" alt="Modificación de los equipos" width="800" /></p>

### Las opciones DHCP

Cada opción DHCP tiene un comando info (estado) y dos comandos de acción **… On** y **… Off** (activado / desactivado), para activarla o desactivarla:

> - DHCP Asignación de IP fija por dispositivo
> - DHCP Forzar respuesta de difusión
> - DHCP Ignorar solicitudes fuera del rango

El equipo también muestra el rango de direcciones del DHCP (inicio y fin del rango de direcciones IP), la puerta de enlace y las IP fijas (concesiones estáticas).

## Freebox Delta "Domótica"

La Freebox Delta permite tener un pack de seguridad (alarma, detectores, mando a distancia, cámaras) y controlar algunos equipos domóticos conectados a la box (enchufes, persianas, iluminación...). La Freebox llama a estos equipos **Tiles**.

> Esta parte **solo está disponible en la Freebox Delta**.

### Creación de los equipos

Hacer clic en el botón **Escaneo - Tiles** de la página del plugin: se crearán los equipos y los comandos de los distintos equipos conectados.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-home" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Escaneo - Tiles</span></span></p>

Los equipos creados aparecen en la parte **Mis equipos Home - Tiles** de la página del plugin. Sus comandos dependen de lo que la Freebox devuelve para cada equipo.

| Equipo Freebox | Categoría Jeedom | Actualización por defecto |
| --- | --- | --- |
| Central de alarma, detectores de movimiento, detectores de apertura, teclado | Seguridad | Cada minuto |
| Mando a distancia de la alarma | Seguridad | Cada 5 minutos |
| Cámara | Seguridad | Cada 15 minutos |
| Iluminación | Luz | Cada 5 minutos |
| Otros equipos (enchufes, persianas, portales...) | Por defecto | Cada 5 minutos |

> La actualización por defecto solo se aplica si la opción **Actualización global de los Tiles** está desmarcada. Se puede modificar en cada equipo.

El equipo **Home Adapters** (adaptadores domóticos de la Freebox) se crea vacío: abrir el equipo y hacer clic en el botón **Búsqueda de comandos**; el plugin crea un comando por adaptador.

### Estado de la alarma

El plugin devuelve el estado de la alarma con el comando **Estado de la alarma**.

![Estado de la alarma]({{site.baseurl}}/plugin-freebox_os/{{site.img}}/alarme_statut.png)

| Valor | Descripción |
| --- | --- |
| idle | Alarma desactivada |
| alarm_1_arming | La alarma principal se está activando: cuenta atrás durante la cual solo los sensores que no están en la zona pueden activar la alerta |
| alarm_2_arming | La alarma parcial se está activando: cuenta atrás durante la cual solo los sensores que no están en la zona pueden activar la alerta |
| alarm_1_armed | Alarma total activada |
| alarm_2_armed | Alarma parcial activada |
| alarm1_alert_timer | La alarma principal ha sido activada por un sensor y la sirena sonará tras una cuenta atrás |
| alarm2_alert_timer | La alarma nocturna ha sido activada por un sensor y la sirena sonará tras una cuenta atrás |
| alert | La sirena está sonando |

El sistema de alarma es compatible con Homebridge y con la aplicación móvil: no hay que hacer ninguna configuración.

Para permitir la integración con el plugin Alarma, se añaden dos comandos info:

| Comando | Tipo | Valor |
| --- | --- | --- |
| Actif | Info (binario) | 1 = alarma activada |
| Statut | Info (binario) | 1 = sirena activa |

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/alarme_dashboard.png" alt="Estado de la alarma" width="250" /></p>

### Estado del mando a distancia

El plugin devuelve el historial del mando a distancia: muestra la última acción realizada con el mando.

| Valor | Descripción |
| --- | --- |
| null o 0 | Sin estado |
| 1 | Alarma principal |
| 2 | Desactivación |
| 3 | Alarma secundaria |

### Las cámaras

Las cámaras de la Freebox se crean automáticamente en el **plugin Cámara**, si está instalado.

### Equipo no reconocido (Debug Tiles)

No todos los equipos están necesariamente integrados en el plugin, dada la evolución de la Freebox.

Para poder integrar los nuevos equipos, hay que:

1. Poner el plugin en modo debug (el botón **Debug Tiles** solo es visible en modo debug)
2. Reiniciar el demonio
3. Hacer clic en el botón **Debug Tiles** de la página del plugin

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-question-circle" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(115, 115, 115) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(115, 115, 115)">Debug Tiles</span></span></p>

Abrir un tema en el community (si ningún tema trata ya esta petición) y proporcionar la siguiente información:

- una captura de pantalla del equipo

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/tiles1.png" alt="Equipo tiles 1" width="800" /></p>

- una captura de pantalla de los comandos del equipo

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/tiles2.png" alt="Equipo tiles 2" width="800" /></p>

- los logs en forma de texto y no como captura de pantalla ([ver el párrafo **11** Formatear correctamente](https://community.jeedom.com/t/comment-nous-aider-a-vous-aider-ou-comment-poser-une-bonne-question/34932))

## Tiempo de actualización (Cron) de los equipos

- Se puede modificar el Cron de actualización de cada equipo; por defecto:

  > Home Adapter, FREEBOX - Mando a distancia (Alarma), Control parental y Mis equipos excepto Disco duro = **Cron ajustado a 5 minutos**
  >
  > Disco duro = **Cron ajustado a 1 hora**

- Este Cron actualiza los comandos de tipo info; el equipo se actualiza automáticamente cuando se ejecuta un comando.
  > Las órdenes de acción no se ven afectadas por este Cron.
  >
  > Cuanto más corto sea el tiempo, mayor será la carga sobre la CPU de la Freebox.

- Para la **parte de domótica** de la Freebox Delta, un cron de actualización global está activado por defecto (opción **Actualización global de los Tiles** del paso **Freebox Delta** del asistente de emparejamiento). Si esta opción está desactivada, cada equipo se actualiza con su propio cron (ver la tabla de la parte **Creación de los equipos**).

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/cron_tiles.png" alt="Tiempo de actualización" width="800" /></p>
