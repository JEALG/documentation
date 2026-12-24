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

Una vez instalado y activado el complemento, hay que hacer el emparejamiento con la Freebox: ver la página [Emparejamiento]({{site.baseurl}}/plugin-freebox_os/es_ES/appairage).

<span style="color:red"><b>El demonio solo podrá iniciarse (estado OK) una vez hecho el emparejamiento.</b></span>

## Emparejamiento (autenticación)

El emparejamiento conecta Jeedom con la Freebox: en la página principal del plugin, hacer clic en **Emparejamiento** y seguir el asistente (ajustes, autorización en la Freebox, derechos de acceso, escaneo de equipos).

Todos los pasos, los derechos de acceso que hay que dar en Freebox OS y la resolución de problemas se describen en la página dedicada: [Emparejamiento]({{site.baseurl}}/plugin-freebox_os/es_ES/appairage).

# Equipos estándar

Haz clic en el botón **_Escanear equipos estándar_**; el complemento creará los distintos equipos estándar de la Freebox.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-bullseye" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Escáner: equipos estándar</span></span></p>

Se van a crear los siguientes dispositivos y controles:

- **Pantalla LCD**
  - Ajuste de la luminosidad
  - Ajuste de la orientación del texto
  - Ocultar la clave de la red Wi-Fi
  - Gestión de las tiras luminosas (si el router es compatible)
  - Apagar el LED (si el router es compatible)
- **Air Média**
  - Selección del reproductor actual
  - AirMedia Start / Stop
- **Dispositivos conectados** y **Dispositivos conectados a la red Wi-Fi para invitados**
  - Conjunto de dispositivos conectados a la Freebox
  - Posibilidad de utilizar el comando **_Wake on LAN_** (solo mediante escenarios)
- **Disco duro**
  - Espacio ocupado en el disco
  - Temperatura
  - Tipo de RAID (solo para Freebox compatibles)
- **Velocidades de Freebox**
  - Freebox: velocidad de descarga, velocidad de subida, ancho de banda de subida, ancho de banda de bajada
  - Freebox Media
  - Estado de Freebox
  - Tipo de conexión
  - Estado de la conexión
  - IP
  - Respuesta al ping
- **Reproductor**
  - Mac
  - Tipo
  - Modelo
  - Versión
  - API disponible
  - Disponible en la red
  - Estado (encendido o apagado)
    > El comando solo se crea si el reproductor devuelve su estado y tiene un ID.
    > **Es imprescindible que el reproductor esté encendido y no se encuentre en modo de suspensión prolongada (Révolution) durante la búsqueda**
    > Los reproductores mini4K/POP están disponibles, pero no informan de su estado
- **Compartir archivos entre Windows y Mac**
  - Activar/desactivar el uso compartido de archivos en Mac, Windows y FTP
  - Activar/Desactivar el uso compartido de impresoras (disponible solo si SMBv2 no está activo)
- **Sistema**
  - Actualización
  - Reinicio
  - Versión del firmware de Freebox
  - Mac
  - IP v4/v6
  - Velocidad del ventilador
  - Temperaturas _(temp sw, temp cpub, temp cpum)_
  - Activa desde
  - nombre de la placa
  - en serie
  - 4G si la tarjeta está insertada en la Freebox
- **Llamadas telefónicas** en las últimas 24 horas
  - Número de llamadas perdidas / recibidas / realizadas
  - Lista de llamadas perdidas / recibidas / realizadas
  - Número de mensajes de voz
  - Lista de mensajes de voz leídos y nuevos
- **Descargas**
  - Número de tareas
  - Número de tareas activas, en extracción, en reparación, en verificación, en espera, con error, detenidas, finalizadas, de fuentes RSS y de fuentes RSS sin leer
  - Descarga en curso
  - Velocidad de recepción y transmisión
  - Inicio, Parada
  - Modo de descarga
  - Estado de la planificación
  - Estado de la sesión
- **VM** (solo para Freebox compatibles)
  - Estado
  - Acciones posibles: Detener, Reiniciar, Iniciar
  - Información: número de CPU, dirección MAC, memoria, puerto USB, pantalla virtual, tipo de disco
- **Wi-Fi**
  - Estado de la red wifi
  - Wi-Fi activado/desactivado
  - Gestión del filtrado de llamadas
  - Estado de la planificación
  - Sesión WPS activada/desactivada
  - Lista negra de Mac
  - Lista blanca de Mac
  - Estado de la tarjeta wifi

## Control parental

Haz clic en el botón **_Escanear control parental_**; el complemento creará los distintos dispositivos del sistema de la Freebox.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-user-shield" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Escaneo - Control parental</span></span></p>

- Se van a crear los siguientes dispositivos y controles:
  
  > - Estado
  > - Bloquear
  > - Autorizar
  > - Bloquear 30 min/1 h/2 h

## Características específicas de los adaptadores domésticos (solo Freebox Delta), dispositivos conectados, disco duro y sistema

Estos cuatro dispositivos están vacíos por defecto al crearlos, salvo el sistema, que incluye la información común a todas las Freebox.

Abre cada dispositivo y haz clic en el botón «Buscar»

> El complemento buscará y creará los distintos comandos asociados

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_commandes.png" alt="Búsqueda de dispositivos específicos" width="800" /></p>

> Una tarea programada diaria permite buscar automáticamente los nuevos dispositivos

## Gestión de redes

Este equipo permite:

> - Asignar una dirección IP fija
> - Gestionar el filtrado de direcciones MAC
> - Función Wake on LAN
> - Cambiar el tipo de dispositivo

### Asignar una dirección IP

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_ip_fixe.png" alt="Modificación de la IP" width="800" /></p>

Es necesario rellenar los siguientes campos

- Seleccionar el dispositivo conectado
- Seleccionar y modificar el dispositivo con el siguiente valor

  > - **Añadir una dirección IP fija**
  > - **Eliminar IP fija**
  > - **Cambiar la dirección IP del dispositivo**

También se puede hacer con el comando
   > - **Cambiar el tipo de dispositivo / IP**

- Selección de IP: Indica la dirección IP del dispositivo
- Selección del nombre del dispositivo: Indica el nombre del dispositivo

  > Si el nombre está vacío, el complemento recuperará el nombre del dispositivo indicado en la Freebox

- Comentarios: permite introducir un comentario (Opcional)

### Cambiar el tipo de dispositivo

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_type.png" alt="Modificación de los equipos" width="800" /></p>

Es necesario rellenar los siguientes campos

- Seleccionar el dispositivo conectado
- Seleccionar y modificar el dispositivo con el siguiente valor

  > - **Cambiar el tipo de dispositivo / IP**

- Selección del tipo de dispositivo: Selecciona el tipo de dispositivo

  > Si el nombre está vacío, el complemento recuperará el nombre del dispositivo indicado en la Freebox
  
- Comentarios: permite introducir un comentario
- Modificar el dispositivo: permite enviar la modificación a la Freebox

### Gestionar el filtrado de direcciones MAC (Wi-Fi)

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_filtrage.png" alt="Modificación de los equipos" width="800" /></p>

Esto se puede hacer mediante los controles de los dispositivos conectados o con wifi.
Es necesario rellenar los siguientes campos

- Seleccionar el dispositivo conectado
- Seleccionar y modificar el dispositivo con el siguiente valor

  > - **Añadir/Modificar lista negra**
  > - **Añadir/Modificar lista blanca**
  > - **Eliminar lista negra/blanca**

- Comentarios: permite introducir un comentario o una contraseña
- Modificar el dispositivo: permite enviar la modificación a la Freebox

### Función Wake on LAN

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_wol.png" alt="Modificación de los dispositivos" width="800" /></p>

- Seleccionar el dispositivo conectado
- Seleccionar y modificar el dispositivo con el siguiente valor

  > - **Wake on LAN**

- Comentarios: permite introducir una contraseña
- Modificar el dispositivo: permite enviar la modificación a la Freebox

Esta gestión se realiza a través de la interfaz desde el widget de dispositivos conectados o desde un escenario.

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
