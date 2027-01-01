# Complemento Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Importante

> **_Recordatorio_**: si no hay información sobre la actualización, es porque esta se refiere únicamente a la actualización de la documentación, a traducciones o a correcciones de errores menores.
> La versión mínima del core de Jeedom requerida pasa a ser la {{ site.data.versions.core_min }}.
> La versión mínima de Debian requerida pasa a ser la {{ site.data.versions.debian_min }}.
> La versión mínima del Freebox Server requerida pasa a ser la {{ site.data.versions.freebox_firmware_min }}.
>
> **Atención: Es necesario disponer de la Freebox Server en la versión {{ site.data.versions.freebox_firmware_min }} para que el complemento funcione.**

## Información sobre el historial de cambios de la versión BETA

### Noticias

> [Ver el hilo de noticias del complemento en la comunidad](https://community.jeedom.com/t/info-plugin-freebox-mise-a-jour-des-composants-de-la-delta-tiles-systeme/30673)

## 2026

### xx/12/2026

EN CURSO
> **ATENCIÓN: HAY QUE VOLVER A REALIZAR UNA BÚSQUEDA DE LOS EQUIPOS ESTÁNDAR Y DEL CONTROL PARENTAL**

- **Información importante**
  - Core mínimo: 4.5
  - Debian mínimo: 12 (PHP 8.2)
  - Paso a la API Freebox v16

- **General**
  - Actualización del plugin más rápida: los equipos se actualizan 2 minutos después, para no bloquear la actualización de Jeedom
  - Nuevos logs separados para las búsquedas de equipos y para el WebSocket
  - Error en una solicitud: dirección de la solicitud y nombre del equipo añadidos al mensaje
  - Nuevo widget dedicado (Dashboard y móvil) para todos los equipos estándar y el control parental, activado por defecto con esta actualización
  - Widgets: acciones reservadas a los administradores, comandos ocultos no mostrados, clic en un valor historizado para abrir el historial, estadísticas y tendencia como los widgets del core
  - WebSocket (box compatibles): dispositivos de la red y VM actualizados en tiempo real
  - Búsquedas de equipos y modificaciones reservadas a los administradores
  - Nuevo asistente de emparejamiento: más rápido, sin reinicios inútiles del demonio, [página de documentación dedicada]({{site.baseurl}}/plugin-freebox_os/es_ES/appairage)
  - Asistente de emparejamiento (Freebox Delta): vinculación de las habitaciones de la Freebox con los objetos de Jeedom de nuevo en servicio, aplicada a los equipos creados en los próximos escaneos de los Tiles
  - Ventanas Autenticación y Salud migradas a jeeDialog (core 4.6)
  - Corrección:
    - Verificación de los derechos y mensajes del asistente
    - Tarea RefreshToken eliminada
    - Salud: página lenta, batería "N/A" en verde, comandos de las descargas
    - Demonio: errores "kill: No such process" al detenerse
    - Faltas de ortografía en los nombres de los comandos
  - Limpieza del código para Jeedom 4.6

- **Pantalla LCD**
  - Planificación de la tira LED y salvapantallas (según la box)
  - Corrección: orientación de 180 grados mostrada como "280 grados"

- **Air Média**
  - Este equipo ya no se crea automáticamente en las nuevas instalaciones
  - Free ya no mantiene esta función
  - Se han hecho algunas mejoras, pero solo funcionan en pocos dispositivos debido a la obsolescencia de la función

- **Dispositivos de la red**
  - Categoría guardada, comandos ordenados (categoría, conectados, nombre), nombre de sustitución para un dispositivo sin nombre
  - WebSocket (modo router): conexión, IP, tipo y nombre actualizados en tiempo real, la actualización completa del equipo se reduce a 2 veces por hora
  - Ventana "Herramientas de red": página completamente rehecha
  - Corrección: se respeta la casilla "Conservar los nombres de Jeedom"
  - Corrección de las redirecciones de puertos: protocolo, duplicados, rechazo de la Freebox mostrado
  - Corrección de Wake on LAN: mensaje "undefined"
  - Recuperación de las imágenes de los dispositivos de la Freebox

- **Control parental**
  - Imagen del perfil recuperada de la Freebox, nuevo comando "Icono de perfil"
  - Perfil de cada dispositivo mostrado en la ventana "Herramientas de red"
  - Corrección: varias zonas de vacaciones, actualizaciones duplicadas

- **Freeplug**
  - Nuevos comandos: velocidades, velocidad Ethernet, conectado a la Freebox, inactivo desde, rol "Coordinador proxy"
  - Corrección: la búsqueda no creaba los Freeplug

- **Gestión de red**
  - <span style="color:red"><b>Escenarios que hay que adaptar</b>: las opciones (dispositivo, tipo, método, IP, nombre, comentario, perfil) ya no son comandos info, y se borran después de "Editar dispositivo"</span>
  - <span style="color:red"><b>Acciones agrupadas</b>: "Filtrado MAC" (listas blanca y negra, nuevo comando "Selección del filtrado MAC"), "IP fija: Añadir / Eliminar / Modificar" ("none" para eliminar), "Modificar el nombre / tipo del dispositivo"</span>
  - <span style="color:red"><b>Control parental</b>: un dispositivo solo pertenece a un perfil, añadirlo a un perfil lo retira del anterior</span>
  - Tipos de periféricos leídos en la Freebox, listas ordenadas y actualizadas en cada actualización

- **Recursos compartidos de red**
  - Nuevos comandos: servidor TFTP, icono del Finder, usuario Mac

- **Player**
  - Widget del mando a distancia: solo para los dispositivos compatibles
  - Las teclas del mando a distancia se desactivan cuando el Player está apagado
  - Después de una acción, solo se vuelve a leer la información útil

- **Sistema**
  - Modo de espera: comandos trasladados del Wifi al equipo Sistema, con su ventana de planificación (escenarios e historiales conservados)
  - Corrección:
    - Idioma mostrado como código ("ita")
    - Tarjetas de extensión (4G) no creadas, box sin sensor de temperatura

- **Descargas**
  - Corrección: estadísticas congeladas, solo se envía a la box el modo elegido

- **VM**
  - Nuevos comandos:
    - "Apagado limpio (ACPI)", "Dirección IP", recursos de la box (memoria, vCPU, USB), cloud-init y rutas de los discos (ocultos)
    - "Stop" pasa a ser "Parada forzada"
  - Widget: Iniciar, Detener, Reiniciar, Forzar la parada (con confirmación), opción "Permitir el acceso a los usuarios que no son administradores"
  - WebSocket: estado y fin de las tareas de disco en tiempo real
  - Corrección: comando "OS" nunca actualizado

- **Wifi**
  - Nuevo comando "Reiniciar el Wifi"
  - Nuevos comandos "Estado del modo de filtrado MAC" y "Elección del modo de filtrado MAC", en la parte Filtrado MAC del widget. El filtrado nunca se activa si no se encuentra la dirección MAC de Jeedom, si Jeedom no está en la lista blanca o si está en la lista negra
  - Un comando WPS por red Wifi (como en Freebox OS), antiguos comandos WPS eliminados
  - Corrección: la parada del WPS solo cerraba la primera sesión

### 01/11/2026

- Mejoras en el registro y el demonio

### 19/10/2026

- Corrección de la variable «Modo de red»: router o puente

### 29/08/2026

- Traslado de la documentación beta
- Corrección de un error en PHP 8.4
