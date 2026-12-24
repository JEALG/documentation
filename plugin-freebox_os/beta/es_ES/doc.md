# Complemento Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />


## Descripción

Este complemento permite recuperar la información de tu FreeboxOS (servidor Freebox Révolution, 4K, DELTA, POP o Ultra) e interactuar con él a través de widgets o escenarios que incorporan los comandos creados.

>
> **Para que el complemento funcione, es necesario disponer de la Freebox Serveur en la versión {{ site.data.freebox_os.firmware_min }}**

La información disponible de tu Freebox Servidor en Jeedom es la siguiente:

- **Información del sistema:**
  - Desconectar el wifi
  - Reiniciar tu Freebox
  - Velocidades de Internet
  - El estado de tu conexión
  - Gestión del filtrado de llamadas
- **Teléfono:** en las últimas 24 horas
  - Número de llamadas perdidas
  - El número de llamadas realizadas
  - El número de llamadas recibidas
  - Número de mensajes de voz
- **Disco duro:**
  - El espacio disponible en tus discos conectados al Freebox Servidor.
- **Dispositivos conectados a la LAN y a la red Wi-Fi de invitados:**
  - El estado de cada dispositivo DHCP
  - Posibilidad de utilizar el comando **_Wake on LAN_** únicamente mediante escenarios
- **Domótica (solo para el modelo DELTA):**
  - Recopila la información de la casa conectada

## Instalación y configuración

Una vez instalado y activado el complemento, no es necesario realizar ninguna configuración.

## Emparejamiento (autenticación)

El emparejamiento conecta Jeedom con la Freebox: en la página principal del plugin, hacer clic en **Emparejamiento** y seguir el asistente (ajustes, autorización en la Freebox, derechos de acceso, escaneo de equipos).

Todos los pasos, los derechos de acceso que hay que dar en Freebox OS y la resolución de problemas se describen en la página dedicada: [Emparejamiento]({{site.baseurl}}/plugin-freebox_os/es_ES/appairage).

# Equipos estándar

Haz clic en el botón **_Escanear equipos estándar_**; el complemento creará los distintos equipos estándar de la Freebox.

> Hay un widget específico disponible para cada dispositivo (casilla **«Plantilla de widget»** en la configuración avanzada del dispositivo). Para cambiar sus colores o su diseño: [Documentación CSS]({{site.baseurl}}/plugin-freebox_os/fr_FR/css)

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_systeme.png" alt="Búsqueda de equipos del sistema" width="60" /></p>

Se crearán los siguientes equipos. Para cada equipo, la tabla indica sus comandos:

- **Visible**: el comando se muestra en el widget al crearse (se puede cambiar después en la pestaña Comandos del equipo)
- **Creación**: condición de creación del comando. Los comandos que dependen de la box solo se crean si la box admite la función
- los textos en _cursiva_ se sustituyen por la información de la Freebox (nombre, número de serie...)

### Pantalla LCD

Siempre se crea.

| Comando | Tipo | Visible | Creación |
| --- | --- | --- | --- |
| Estado: Brillo de la pantalla LCD | Info (numérico) | No | Siempre |
| Brillo de la pantalla LCD | Acción (cursor) | Sí | Siempre |
| Ocultar clave Wifi | Info (binario) | No | Siempre |
| Ocultar Wifi Clave On | Acción (botón) | Sí | Siempre |
| Ocultar Wifi Key Off | Acción (botón) | Sí | Siempre |
| Orientación de estado | Info (texto) | No | Si la box admite la orientación del texto |
| Orientación | Acción (lista) | Sí | Si la box admite la orientación del texto |
| Orientación de la fuerza | Info (binario) | No | Si la box admite la orientación del texto |
| Forzar orientación On | Acción (botón) | Sí | Si la box admite la orientación del texto |
| Forzar Orientación Off | Acción (botón) | Sí | Si la box admite la orientación del texto |
| Panel LED apagado | Info (binario) | No | Si la box permite apagar el LED |
| Apagar LED Encendido | Acción (botón) | Sí | Si la box permite apagar el LED |
| Encendido LED Apagado | Acción (botón) | Sí | Si la box permite apagar el LED |
| Estado del ahorrador de pantalla | Info (texto) | No | Si la box tiene salvapantallas |
| Ahorrador de pantalla | Acción (lista) | Sí | Si la box tiene salvapantallas |
| Animación de banners luminosos | Info (texto) | No | Si la box tiene una tira LED |
| Elección de la animación de la tira de iluminación | Acción (lista) | Sí | Si la box tiene una tira LED |
| Estado de luminosidad de la banda LED | Info (numérico) | No | Si la box tiene una tira LED |
| Brillo de la tira LED | Acción (cursor) | Sí | Si la box tiene una tira LED |
| Estado de las tiras de LED | Info (binario) | No | Si la box tiene una tira LED |
| Tira de LED Encendido | Acción (botón) | Sí | Si la box tiene una tira LED |
| Banner LED Apagado | Acción (botón) | Sí | Si la box tiene una tira LED |
| Programación LED activada | Info (binario) | No | Si la box tiene una tira LED |
| Programación de encendido de LED | Acción (botón) | Sí | Si la box tiene una tira LED |
| Programación de apagado de LED | Acción (botón) | Sí | Si la box tiene una tira LED |
| Próximo cambio en la programación de las luces LED | Info (texto) | Sí | Si la box tiene una tira LED |

### Air Média

Box en modo router, y solo si la opción **Crear el equipo Air Media** está marcada en los ajustes.

| Comando | Tipo | Visible | Creación |
| --- | --- | --- | --- |
| Elección del reproductor AirMedia | Acción (lista) | Sí | Siempre |
| Elección de soportes | Acción (lista) | Sí | Siempre |
| Enviar URL | Acción (mensaje) | Sí | Siempre |
| Enviar contraseña | Acción (mensaje) | Sí | Siempre |
| Inicio | Acción (botón) | Sí | Siempre |
| Detener | Acción (botón) | Sí | Siempre |
| Servidor AirMedia | Info (binario) | No | Siempre |
| Activar Servidor AirMedia | Acción (botón) | Sí | Siempre |
| Desactivar Servidor AirMedia | Acción (botón) | Sí | Siempre |
| Contraseña del servidor AirMedia | Acción (mensaje) | Sí | Siempre |

### Dispositivos conectados y Dispositivos conectados Wifi Invitado

Box en modo router. Un comando por dispositivo: ver la sección **El widget de dispositivos conectados** más abajo.

| Comando | Tipo | Visible | Creación |
| --- | --- | --- | --- |
| Búsqueda de nuevos dispositivos | Acción (botón) | Sí | Siempre |
| _Nombre del dispositivo_ | Info (binario) | Según la opción | Uno por dispositivo (presencia en la red) |

### Disco duro

Solo si hay un disco presente y activo.

| Comando | Tipo | Visible | Creación |
| --- | --- | --- | --- |
| Disque [_n.º de serie_] Temperature | Info (numérico) | Sí | Si la box da la temperatura del disco |
| Disque [_n.º de serie_] Tourne | Info (binario) | Sí | Si el disco tiene número de serie |
| _Nombre de la partición_ - _tipo_ - _sistema de archivos_ | Info (numérico) | Sí | Uno por partición (ocupación) |
| Raid _nombre_ state | Info (texto) | Sí | Uno por RAID |
| Raid _nombre_ sync_action | Info (texto) | Sí | Uno por RAID |
| Raid _nombre_ degraded | Info (binario) | Sí | Uno por RAID |
| Etat Role Disque _n.º de serie_ | Info (texto) | Sí | Uno por disco del RAID |

### Velocidades Freebox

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
| Tipo de conexión Fibra | Info (texto) | Sí | Conexión de fibra, si la box da el tipo de enlace |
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
| Papel | Info (texto) | Sí | Siempre |
| Modelo | Info (texto) | Sí | Siempre |
| Estado de Ethernet | Info (texto) | Sí | Siempre |
| Freeplug conectado | Info (texto) | Sí | Siempre |
| Velocidad de recepción | Info (numérico) | Sí | Siempre |
| Velocidad de transmisión | Info (numérico) | Sí | Siempre |
| Velocidad de Ethernet | Info (numérico) | Sí | Siempre |
| Ethernet full dúplex | Info (binario) | No | Siempre |
| Conectado a la Freebox | Info (binario) | Sí | Siempre |
| Inactivo desde | Info (numérico) | Sí | Siempre |
| Red CPL | Info (texto) | No | Siempre |

### Gestión de redes

Box en modo router. Ver la sección **Gestión de redes** más abajo.

| Comando | Tipo | Visible | Creación |
| --- | --- | --- | --- |
| Selección del tipo de dispositivo | Acción (lista) | No | Siempre |
| Seleccione la modificación del dispositivo | Acción (lista) | No | Siempre |
| Elección de IP | Acción (mensaje) | No | Siempre |
| Nombre del dispositivo | Acción (mensaje) | No | Siempre |
| Comentario | Acción (mensaje) | No | Siempre |
| Editar dispositivo | Acción (botón) | No | Siempre |
| Arrendamientos estáticos | Info (texto) | No | Siempre |
| Inicio de la dirección IP | Info (texto) | No | Siempre |
| Fin de la dirección IP | Info (texto) | No | Siempre |
| Pasarela IP | Info (texto) | No | Siempre |
| Selección del control parental | Acción (lista) | No | Siempre |
| Selección del filtrado MAC | Acción (lista) | No | Siempre |
| Estado DHCP: asignación de IP fija por dispositivo | Info (binario) | No | Siempre |
| DHCP: asignación de una dirección IP fija por dispositivo On | Acción (botón) | Sí | Siempre |
| DHCP: asignación de una dirección IP fija por dispositivo Off | Acción (botón) | Sí | Siempre |
| Estado: Forzar la respuesta en difusión | Info (binario) | No | Siempre |
| DHCP: Forzar la respuesta mediante difusión On | Acción (botón) | Sí | Siempre |
| DHCP: Forzar la respuesta mediante difusión Off | Acción (botón) | Sí | Siempre |
| Estado Ignorar solicitudes fuera del rango | Info (binario) | No | Siempre |
| DHCP: ignorar las solicitudes fuera del rango On | Acción (botón) | Sí | Siempre |
| DHCP: ignorar las solicitudes fuera del rango Off | Acción (botón) | Sí | Siempre |
| Selección de dispositivos conectados | Acción (lista) | No | Siempre |

### Recursos compartidos en red

Siempre se crea.

| Comando | Tipo | Visible | Creación |
| --- | --- | --- | --- |
| Compartir impresoras | Info (binario) | No | Siempre |
| Activar Compartir impresoras | Acción (botón) | Sí | Siempre |
| Desactivar Compartir impresoras | Acción (botón) | Sí | Siempre |
| Uso compartido de archivos de Windows | Info (binario) | No | Siempre |
| Activar Uso compartido de archivos de Windows | Acción (botón) | Sí | Siempre |
| Desactivar Uso compartido de archivos de Windows | Acción (botón) | Sí | Siempre |
| Compartir archivos en Mac | Info (binario) | No | Siempre |
| Activar Compartir archivos en Mac | Acción (botón) | Sí | Siempre |
| Desactivar Compartir archivos en Mac | Acción (botón) | Sí | Siempre |
| Compartir FTP | Info (binario) | No | Siempre |
| Activar Compartir FTP | Acción (botón) | Sí | Siempre |
| Desactivar Compartir FTP | Acción (botón) | Sí | Siempre |
| Activar SMB2 - SMB3 | Info (binario) | No | Siempre |
| Activar Activar SMB2 - SMB3 | Acción (botón) | Sí | Siempre |
| Desactivar Activar SMB2 - SMB3 | Acción (botón) | Sí | Siempre |
| Contraseña | Info (binario) | No | Siempre |
| Activar Contraseña | Acción (botón) | Sí | Siempre |
| Desactivar Contraseña | Acción (botón) | Sí | Siempre |
| Autorizar el acceso de invitados | Info (binario) | No | Siempre |
| Activar Autorizar el acceso de invitados | Acción (botón) | Sí | Siempre |
| Desactivar Autorizar el acceso de invitados | Acción (botón) | Sí | Siempre |
| Servidor TFTP | Info (binario) | No | Siempre |
| Activar Servidor TFTP | Acción (botón) | Sí | Siempre |
| Desactivar Servidor TFTP | Acción (botón) | Sí | Siempre |
| Workgroup | Info (texto) | No | Siempre |
| Nombre de usuario | Info (texto) | No | Siempre |
| Buscador de iconos | Info (texto) | No | Siempre |
| Selección de iconos | Acción (lista) | Sí | Siempre |
| Usuario de Mac | Info (texto) | No | Siempre |

### Player

Un equipo por Player.

> **El Player debe estar encendido y no en espera prolongada (Révolution) durante la búsqueda**; si no, solo se crean los comandos **Siempre**.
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
| Número de canal | Info (numérico) | No | Si el Player devuelve su estado durante la búsqueda |
| Elección de canal | Acción (cursor) | Sí | Si el Player devuelve su estado durante la búsqueda |
| Nombre de la aplicación | Info (texto) | No | Si el Player devuelve su estado durante la búsqueda |
| Lanzar aplicación | Acción (lista) | Sí | Si el Player devuelve su estado durante la búsqueda |
| Estado del reproductor | Info (texto) | Sí | Si el Player devuelve su estado durante la búsqueda |
| Subtítulos | Info (binario) | No | Si el Player devuelve su estado durante la búsqueda |
| Control del reproductor | Acción (lista) | Sí | Si el Player devuelve su estado durante la búsqueda |
| Volumen | Info (numérico) | No | Si el Player devuelve su estado durante la búsqueda |
| Elección del volumen | Acción (cursor) | Sí | Si el Player devuelve su estado durante la búsqueda |
| Silenciar | Info (binario) | No | Si el Player devuelve su estado durante la búsqueda |
| Silencio activado | Acción (botón) | Sí | Si el Player devuelve su estado durante la búsqueda |
| Silencio desactivado | Acción (botón) | Sí | Si el Player devuelve su estado durante la búsqueda |
| Reanudar | Acción (botón) | Sí | Si el Player devuelve su estado durante la búsqueda |
| Botón del mando a distancia | Acción (lista) | Sí | Si el Player devuelve su estado durante la búsqueda |
| Dirección IPV4 del reproductor | Info (texto) | No | Solo con la box en modo router |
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
| Versión del firmware de Freebox | Info (texto) | Sí | Siempre |
| Mac | Info (texto) | No | Siempre |
| Modelo Freebox | Info (texto) | Sí | Siempre |
| Desde | Info (texto) | Sí | Siempre |
| Board name | Info (texto) | No | Siempre |
| Número de serie | Info (texto) | No | Siempre |
| Estado del disco | Info (texto) | Sí | Siempre |
| Información de actualización del servidor Freebox | Info (texto) | No | Siempre |
| Tipo de Freebox | Info (texto) | Sí | Siempre |
| Tipo de Wifi | Info (texto) | No | Siempre |
| lenguaje Box | Info (texto) | Sí | Siempre |
| Selección de idioma | Acción (lista) | Sí | Siempre |
| Modo de espera disponible | Info (binario) | No | Si la box admite el modo de espera |
| Estado del modo de espera | Info (binario) | No | Si la box admite el modo de espera |
| Modo de espera Planificación On | Acción (botón) | Sí | Si la box admite el modo de espera |
| Modo de espera Planificación Off | Acción (botón) | Sí | Si la box admite el modo de espera |
| Estado del tipo de espera | Info (texto) | Sí | Si la box admite el modo de espera |
| Elección del tipo de espera | Acción (lista) | Sí | Si la box admite el modo de espera |
| Modo de reposo Wifi | Info (binario) | No | Si la box admite Eco-WiFi |
| Compatibilidad con USB3 | Info (texto) | Sí | Si la box da el estado del USB3 |
| Reanudar | Acción (botón) | Sí | Siempre |
| _nombre_ | Info (numérico) | Sí | Uno por sonda de temperatura |
| _nombre_ | Info (numérico) | Sí | Uno por ventilador |
| _nombre_ | Info (numérico) | Sí | Uno por sensor |
| Ranura _n.º_ - _tipo_ | Info (binario) | No | Uno por ranura de tarjeta de expansión |
| Estado 4G | Info (binario) | No | Si hay una tarjeta 4G |
| 4G Encendido | Acción (botón) | Sí | Si hay una tarjeta 4G |
| 4G desactivado | Acción (botón) | Sí | Si hay una tarjeta 4G |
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
| Modo de descarga | Info (texto) | Sí | Siempre |
| Selección del modo de descarga | Acción (lista) | Sí | Siempre |
| Iniciar descarga | Acción (botón) | Sí | Siempre |
| Detener la descarga | Acción (botón) | Sí | Siempre |

### Teléfono

Siempre se crea. Las llamadas son las de las últimas 24 h.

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
| Apagado limpio (ACPI) | Acción (botón) | Sí | Siempre |
| Parada forzada | Acción (botón) | Sí | Siempre |
| Reiniciar | Acción (botón) | Sí | Siempre |
| CPU(s) | Info (numérico) | Sí | Siempre |
| Mac | Info (texto) | No | Siempre |
| Memoria | Info (numérico) | Sí | Siempre |
| USB | Info (texto) | Sí | Siempre |
| Pantalla virtual | Info (binario) | Sí | Siempre |
| Nombre | Info (texto) | No | Siempre |
| Tipo de disco | Info (texto) | No | Siempre |
| OS | Info (texto) | No | Siempre |
| cloudinit_hostname | Info (texto) | No | Siempre |
| cloud-init_user-data | Info (texto) | No | Siempre |
| Dirección IP | Info (texto) | Sí | Siempre |
| cloud-init | Info (binario) | No | Siempre |
| Ruta del disco | Info (texto) | No | Siempre |
| Ruta del CD-ROM | Info (texto) | No | Siempre |
| Memoria utilizada (VM) | Info (numérico) | Sí | Siempre |
| Memoria total (VM) | Info (numérico) | Sí | Siempre |
| vCPU utilizadas (máquinas virtuales) | Info (numérico) | Sí | Siempre |
| vCPU en total (VM) | Info (numérico) | Sí | Siempre |
| USB utilizado por una máquina virtual | Info (binario) | No | Siempre |

### Wifi

Box en modo router.

| Comando | Tipo | Visible | Creación |
| --- | --- | --- | --- |
| Estado Wifi | Info (binario) | No | Siempre |
| Wifi activado | Acción (botón) | Sí | Siempre |
| Wifi apagado | Acción (botón) | Sí | Siempre |
| Reiniciar el Wifi | Acción (botón) | Sí | Siempre |
| Estado de la planificación | Info (binario) | No | Si la box no admite el modo de espera (antigua programación Wifi) |
| Planificación Wifi On | Acción (botón) | Sí | Si la box no admite el modo de espera (antigua programación Wifi) |
| Planificación Wifi Off | Acción (botón) | Sí | Si la box no admite el modo de espera (antigua programación Wifi) |
| Estado de WPS | Info (binario) | No | Siempre |
| Sesión Wifi WPS (todas las sesiones) Apagado | Acción (botón) | Sí | Siempre |
| Lista Mac Blanche | Info (texto) | Sí | Siempre |
| Lista negra de MAC | Info (texto) | Sí | Siempre |
| Estado del modo de filtrado MAC | Info (texto) | Sí | Siempre |
| Elección del modo de filtrado MAC | Acción (lista) | Sí | Siempre |
| Compatible con el modo Eco-WiFi | Info (binario) | No | Si la box admite Eco-WiFi |
| Estado del modo Eco-WiFi | Info (binario) | No | Si la box admite Eco-WiFi |
| Modo Eco-WiFi Activado | Acción (botón) | Sí | Si la box admite Eco-WiFi |
| Modo Eco-WiFi Apagado | Acción (botón) | Sí | Si la box admite Eco-WiFi |
| Etat Mode Steering Wifi | Info (numérico) | No | API Freebox v16 y posteriores |
| Selección del modo de control Wi-Fi | Acción (lista) | Sí | API Freebox v16 y posteriores |
| Estado Wifi _nombre_ | Info (texto) | No | Uno por tarjeta Wifi |
| Lista de dispositivos conectados a la red wifi _nombre_ | Info (texto) | No | Uno por tarjeta Wifi |
| Sesión Wifi WPS (_nombre de la red_) On | Acción (botón) | Sí | Uno por red Wifi |

## Control parental

Haz clic en el botón **_Escanear control parental_**; el complemento creará los distintos dispositivos del sistema de la Freebox.

> Estos controles se han implementado con la versión 4.2 de la Freebox.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_parental.png" alt="Búsqueda de controles parentales" width="60" /></p>

Se crea un equipo por perfil, con los siguientes comandos:

| Comando | Tipo | Visible | Creación |
| --- | --- | --- | --- |
| Estado | Info (texto) | Sí | Siempre |
| Autorizar | Acción (botón) | Sí | Siempre |
| Bloque | Acción (botón) | Sí | Siempre |
| Permitir-Bloquear Temporalmente | Acción (lista) | Sí | Siempre |
| Vacaciones asociadas al perfil | Info (texto) | Sí | Siempre |
| Dispositivos asociados al perfil | Info (texto) | Sí | Siempre |
| Pausas programadas | Info (texto) | Sí | Siempre |
| Fin del modo temporal | Info (numérico) | Sí | Siempre |
| Icono de perfil | Acción (lista) | Sí | Siempre |

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_commandes.png" alt="Búsqueda de dispositivos específicos" width="800" /></p>

> Una tarea programada diaria permite buscar automáticamente los nuevos dispositivos

### El widget de dispositivos conectados

Los dispositivos «Dispositivos conectados» y «Dispositivos conectados a la red Wi-Fi de invitados» cuentan con un widget específico en el panel de control y en el móvil. Está activado por defecto y se puede desactivar mediante la casilla **«Plantilla del widget»** en la configuración avanzada del dispositivo.

> - Los dispositivos se agrupan por categorías (Ordenadores y dispositivos móviles, Red, Multimedia, Hogar, Otros), junto con el número de dispositivos conectados
> - Solo aparecen los dispositivos cuyo control se muestra. Con la opción **«Mostrar solo los conectados»**, los dispositivos desconectados se ocultan, pero se siguen contabilizando en el total de su categoría.
> - En el panel de control, al hacer clic en un dispositivo se abre la ventana «Herramientas de red».

> Para cambiar los colores o el diseño del widget: [Documentación CSS]({{site.baseurl}}/plugin-freebox_os/fr_FR/css)

## Gestión de redes

Este equipo permite, para cada dispositivo de la red:

> - Asignar, modificar o eliminar una dirección IP fija
> - Añadir, eliminar o cambiar la lista de filtrado MAC (Wi-Fi)
> - Añadir, eliminar o cambiar el perfil de control parental
> - Modificar el nombre y el tipo de dispositivo
> - Activar el dispositivo (Wake on LAN)
> - Activar o desactivar las opciones de DHCP

### El widget

Hay un widget específico disponible en el panel de control y en el móvil. Está activado por defecto y se puede desactivar mediante la casilla **«Plantilla del widget»** en la configuración avanzada del dispositivo.

> Para cambiar los colores o el diseño del widget, los mosaicos de los dispositivos y las ventanas: [Documentación CSS]({{site.baseurl}}/plugin-freebox_os/fr_FR/css)

- **Dispositivo**: busca el dispositivo por su nombre, su dirección MAC o su dirección IP y, a continuación, selecciónalo de la lista
  > La información del dispositivo se lee en tiempo real: conexión, dirección MAC, IP, IP fija, perfil de control parental y lista de filtrado MAC
- **Acción**: selecciona la acción; se mostrarán los campos pertinentes, rellenados previamente con los valores actuales del dispositivo
- **Aplicar**: envía el cambio a la Freebox
  > Se solicita una confirmación antes de cambiar el perfil parental, la lista de filtrado de MAC o sustituir una IP fija
- **Opciones DHCP**: un interruptor por opción

El tipo de dispositivo se puede modificar al mismo tiempo que cualquier acción.

### Las acciones

Todas las acciones se realizan de la misma manera (escenarios o controles de los dispositivos):

1. **Selección de dispositivo conectado**: elegir el dispositivo
2. **Selección de modificación de dispositivo**: elegir la acción
3. Introducir los comandos necesarios para la acción (véase más abajo)
4. **Modificar dispositivo**: envía la modificación a la Freebox

> Las opciones se borran tras **Modificar dispositivo**: cada ejecución debe devolver todas las opciones pertinentes.

| Acción | Datos que hay que introducir |
| --- | --- |
| **IP fija: Añadir / Eliminar / Modificar** | **Selección de IP**: dirección IP del dispositivo, o `none` para eliminar la IP fija<br>**Comentario** (opcional) |
| **Filtrado MAC: Añadir / Eliminar / Cambiar de lista** | **Selección del filtrado MAC**: Lista blanca, Lista negra o Sin lista<br>**Comentario** (opcional) |
| **Perfil parental: Añadir / Eliminar / Cambiar de perfil** | **Selección del control parental**: el perfil o Ningún perfil |
| **Modificar el nombre o el tipo del dispositivo** | **Nombre del dispositivo**: déjalo en blanco para mantener el nombre actual<br>**Seleccionar tipo de dispositivo** |
| **Wake on LAN** | **Comentario**: contraseña (opcional) |

- **La selección «Tipo de dispositivo»** se puede añadir a todas las acciones: el tipo se modifica al mismo tiempo.
- Con la acción **IP fija**, si dejas **Elección de IP** en blanco y seleccionas un tipo, solo se modifica el tipo.
- Un dispositivo solo puede pertenecer a **una única lista** del filtro MAC y a **un único perfil** de control parental: al añadirlo a otra lista o a otro perfil, se elimina automáticamente del anterior.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_ip_fixe.png" alt="Modificación de la IP" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_type.png" alt="Modificación de los equipos" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_filtrage.png" alt="Modificación de los equipos" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_wol.png" alt="Modificación de los dispositivos" width="800" /></p>

### Las opciones de DHCP

Cada opción DHCP tiene un comando de información (**Estado…**) y dos comandos de acción **… On** y **… Off**, para activarla o desactivarla:

> - DHCP: asignación de una dirección IP fija por dispositivo
> - DHCP: Forzar la respuesta mediante difusión
> - DHCP: ignorar las solicitudes fuera del rango

El equipo también muestra el rango de direcciones del DHCP (**Inicio del rango de direcciones IP**, **Fin del rango de direcciones IP**), la puerta de enlace (**IP de la puerta de enlace**) y el número de direcciones IP fijas (**Asignaciones estáticas**).

El comando **Actualizar** actualiza el equipo: listas, direcciones IP fijas, perfiles y opciones DHCP.

### La ventana «Herramientas de red»

Desde el widget de un dispositivo conectado, la ventana «Herramientas de red» también permite modificar el tipo, la IP fija, las listas blancas y negras, el perfil de control parental y activar el dispositivo. Estos cambios se realizan a través de la sección «Gestión de red»: se aplican las mismas reglas y se requieren las mismas confirmaciones que en el widget.

## Freebox Delta "Domótica"

La parte de domótica de la Freebox Delta (Tiles, alarma, mando a distancia, cámaras, Home Adapters) se describe en su propia página: [Domótica]({{site.baseurl}}/plugin-freebox_os/es_ES/domotique).

## Tiempo de actualización (Cron) de los equipos

- Es posible modificar la configuración de Cron para la actualización de cada dispositivo; por defecto:

  > Home Adapter, FREEBOX: mando a distancia (alarma), control parental y «Mis dispositivos», excepto el disco duro = **Cron se configurará a 5 minutos**
  >
  > Disco duro = **Cron se configurará a la 1**

- Este Cron permite actualizar los distintos comandos de tipo informativo; el equipo se actualiza automáticamente cuando se ejecuta un comando.
  > Las órdenes de acción no se ven afectadas por este Cron.
  >
  > Cuanto más corto sea el tiempo, mayor será la carga sobre la CPU de la Freebox.

- Para la **parte de domótica** de la Freebox Delta: ver la página [Domótica]({{site.baseurl}}/plugin-freebox_os/es_ES/domotique).
