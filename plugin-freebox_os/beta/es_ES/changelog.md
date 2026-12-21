# Complemento Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Información sobre el historial de cambios de la versión BETA

### Importante

> **_Recordatorio_**: si no hay información sobre la actualización, es porque esta se refiere únicamente a la actualización de la documentación, a traducciones o a correcciones de errores menores.
>
> **Atención: Es necesario disponer de la Freebox Server en la versión 4.8.18 para que el complemento funcione.**

### Noticias

> [Ver el hilo de noticias del complemento en la comunidad](https://community.jeedom.com/t/info-plugin-freebox-mise-a-jour-des-composants-de-la-delta-tiles-systeme/30673)

## 2026

### xx/12/2026

EN CURSO
> **ATENCIÓN: HAY QUE VOLVER A REALIZAR UNA BÚSQUEDA DE LOS EQUIPOS ESTÁNDAR**

- **Información importante**
  - Core mini: 4,6
  - Debian Mini: 12

- **Novedades**
  - **Gestión de puertos (ventana «Herramientas de red» de un dispositivo):**
    - Añadir un redireccionamiento de puertos directamente desde Jeedom: IP de origen, puertos inicial y final, protocolo TCP/UDP, IP de destino, puerto de destino y comentario. Si se deja un campo en blanco, se utiliza un valor por defecto: todas las IP de origen, el puerto inicial o la IP del dispositivo.
    - Modificación de todos los campos de una redirección existente, excepto el ID.
    - Aparece el mensaje «No hay redireccionamiento de puertos configurado» cuando el dispositivo no tiene ninguno.
    - Las redirecciones de un dispositivo se identifican mediante su dirección MAC (sin distinguir entre mayúsculas y minúsculas) o mediante su dirección IP.
  - **Tipos de dispositivos:**
    - La lista de tipos de equipos de «Gestión de red» ahora se obtiene directamente desde la Freebox; la traducción se gestiona desde la Freebox.
    - Actualización del widget de dispositivos conectados
  - **Dispositivos de la red:**
    - La categoría de cada dispositivo, proporcionada por la Freebox, se registra en su comando.
    - El nuevo orden de los comandos solo se veía tras actualizar el widget.
  - Actualización a la API de Freebox v16.
  - **Incorporación de WebSocket:**
    - Una nueva tarea programada «Freebox_WebSocket», iniciada junto con el demonio para la parte de red y la máquina virtual;
    - Dispositivos de la red (modo router): conectado/desconectado, IPv4 y tipo actualizados al instante
    - **VM:** estado actualizado inmediatamente, y finalización de las tareas de disco indicada en los registros
    - Un mensaje en los registros si hay que añadir un nuevo dispositivo o una nueva máquina virtual mediante una búsqueda
    - WebSocket solo está activado en un router compatible, lo cual se comprueba al actualizar y al escanear los dispositivos estándar.
    - Si el WebSocket está disponible, la actualización periódica de los equipos «Dispositivos conectados» y «Wifi para invitados» pasa a realizarse dos veces por hora (los cambios de estado ya se reciben en tiempo real). Se realiza una actualización completa cada vez que se conecta el WebSocket.
  - **Autenticación:**
    - El asistente se abre mucho más rápido.
    - Al pasar a la etapa «Derechos», el demonio ya no se reinicia innecesariamente.
    - La comprobación de los derechos podía fallar
    - El logotipo de Jeedom se ve bien en el tema oscuro y la barra de progreso ya no tiene animación continua.
    - Las ventanas «Autenticación» y «Salud» se han trasladado a la nueva ventana del núcleo (jeeDialog).
  - **Salud:**
    - Aparecía una batería «N/A» en verde.
    - La página iba lenta cuando había muchos dispositivos conectados.

- **Correcciones**
  - **Gestión de puertos:**
    - El protocolo (TCP/UDP) de cada redirección no se mostraba correctamente;
    - El botón «Actualizar» dejó de funcionar tras recargar la tabla
    - Las redirecciones podían aparecer por duplicado al recargar la tabla
    - Ahora aparece un mensaje de error si la Freebox rechaza una modificación o una eliminación. Antes, el complemento siempre mostraba «éxito».
    - Controles reforzados sobre las acciones de la interfaz: verificación de los comandos, los puertos, las direcciones IP, el protocolo y la dirección de la Freebox (que ya no puede estar vacía).
  - **Wake on LAN:**
    - El mensaje de respuesta mostraba «undefined» en lugar de la respuesta de la Freebox.
  - **Autenticación:**
    - Varios mensajes de error o de éxito no se mostraban, o se mostraban de forma incorrecta.
    - La clave API del complemento ya no se regenera con cada actualización.
    - Se ha eliminado la antigua tarea programada «RefreshToken», que ya no se utiliza. Ya no se crea durante la instalación y se elimina al actualizar el sistema.
    - Varios textos de la interfaz y de los mensajes no estaban traducidos.
    - La búsqueda de los comandos de un equipo ya no bloquea la página durante el procesamiento.
    - El mensaje de actualización de la API de Freebox ya está traducido.
  - **Salud:**
    - Los comandos «Iniciar/Detener descargas» y «Modo de descarga» no funcionaban.
  - **Demonio:**
    - Solución de los errores «kill: No such process» al detener las tareas programadas.
  - **Dispositivos de la red:**
    - La casilla «Conservar los nombres de Jeedom» (antes «Actualización de nombres: Desactivar») ahora se respeta tanto en la actualización como en el WebSocket. Si no está marcada, los nombres de los comandos siguen los de la Freebox. Márcala para conservar tus nombres personalizados.
  - **Limpieza:**
    - Limpieza del código de la interfaz para Jeedom 4.6 y versiones posteriores.
    - Limpieza del código de las solicitudes enviadas a la Freebox.

### 01/11/2026

- Mejoras en el registro y en Demon

### 19/10/2026

- Corrección de la variable «Modo de red»: router o puente

### 29/08/2026

- Traslado de la documentación beta
- Corrección de un error en PHP 8.4
