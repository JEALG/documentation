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
> **ATENCIÓN: HAY QUE VOLVER A REALIZAR UNA BÚSQUEDA DE LOS EQUIPOS ESTÁNDAR Y DEL CONTROL PARENTAL**

- **Información importante**
  - Core mini: 4,6
  - Debian Mini: 12

- **Novedades**
  - **Actualización del complemento:** más rápida. Los cambios en los dispositivos se aplican aproximadamente 2 minutos después de que finalice la actualización, mediante la tarea programada FreeboxUpdate, que se elimina una vez finalizada.
  - **Widgets específicos (panel de control y móvil):**
    - Nuevo widget para los equipos de gestión de red, recursos compartidos de red, sistema, velocidades de Freebox, wifi, teléfono, descargas, pantalla LCD, discos, control parental, VM y Air Media
    - Widget específico activado por defecto. Para volver al widget estándar de Jeedom: desmarca «Plantilla de widget» en la configuración avanzada del dispositivo.
    - Acciones reservadas a los administradores; widget de solo lectura para el resto de usuarios
    - Un comando oculto no se muestra en el widget
    - Panel de control: al hacer clic en el valor de un comando registrado, se abre la ventana «Historial» de Jeedom
  - **Gestión de redes:**
    - <span style="color:red"><b>Comandos de información eliminados</b>: las opciones (dispositivo, tipo, método, IP, nombre, comentario, perfil) ya no se guardan en los comandos de información. Hay que adaptar los escenarios que leían estos comandos.</span>
    - <span style="color:red"><b>Acciones agrupadas</b>: «Añadir/Modificar lista blanca», «Añadir/Modificar lista negra» y «Eliminar lista negra/blanca» se sustituyen por «Filtrado MAC: Añadir/Eliminar/Cambiar de lista», con el nuevo comando «Selección del filtrado MAC». Los escenarios que las utilizaban deben adaptarse.</span>
    - <span style="color:red"><b>IP fija</b>: «Añadir IP fija», «Modificar IP del equipo» y «Eliminar IP fija» se sustituyen por «IP fija: Añadir / Eliminar / Modificar». Los valores anteriores siguen siendo válidos en los escenarios. Para eliminar la IP fija, envía «none» en «Selección de IP».</span>
    - <span style="color:red"><b>Tipo de dispositivo</b>: «Modificar el tipo de dispositivo» pasa a ser «Modificar el nombre/tipo del dispositivo» y se elimina «Modificar el tipo de dispositivo/IP»: el tipo se selecciona en cada acción. Los valores anteriores siguen siendo válidos en los escenarios.</span>
    - <span style="color:red"><b>Control parental</b>: un dispositivo solo puede pertenecer a un único perfil. Al añadirlo a un perfil, se retira automáticamente de su perfil actual (sin necesidad de confirmación desde un escenario).</span>
    - <span style="color:red"><b>Escenarios</b>: las opciones se borran tras hacer clic en «Modificar dispositivo». Cada ejecución debe devolver todas las opciones pertinentes antes de hacer clic en «Modificar dispositivo».</span>
    - Acciones agrupadas «Perfil parental», «Filtrado MAC» e «IP fija»: añadir / eliminar / modificar
    - El tipo de dispositivo se puede modificar al mismo tiempo que se realiza otra acción
    - Listas ordenadas alfabéticamente y actualizadas con cada actualización
    - Ventana «Herramientas de red»: modificaciones realizadas por Gestión de red (las mismas reglas y confirmaciones que el widget) y selección del perfil de control parental
  - **Recursos compartidos en red:**
    - Nuevos comandos: servidor TFTP, icono del Finder, usuario de Mac
  - **Gestión de puertos (ventana «Herramientas de red» de un dispositivo):**
    - Nueva presentación
    - Añadir un redireccionamiento de puertos directamente desde Jeedom: IP de origen, puertos inicial y final, protocolo TCP/UDP, IP de destino, puerto de destino y comentario. Si se deja un campo en blanco, se utiliza un valor por defecto: todas las IP de origen, el puerto inicial o la IP del dispositivo.
    - Modificación de todos los campos de una redirección existente, excepto el ID.
    - Aparece el mensaje «No hay redireccionamiento de puertos configurado» cuando el dispositivo no tiene ninguno.
    - Las redirecciones de un dispositivo se identifican mediante su dirección MAC (sin distinguir entre mayúsculas y minúsculas) o mediante su dirección IP.
    - IP fija (asignación estática): añadir, modificar la IP y el comentario, eliminar
    - Comentario sobre las listas blancas y negras, registrado en el pedido
    - Solo lectura (desactivada) para los usuarios que no sean administradores
  - **Tipos de dispositivos:**
    - La lista de tipos de equipos de «Gestión de red» ahora se obtiene directamente desde la Freebox; la traducción la gestiona la Freebox.
    - Actualización del widget de dispositivos conectados
  - **Dispositivos de la red:**
    - La categoría de cada dispositivo, proporcionada por la Freebox, se registra en su comando
    - Resultados ordenados desde la búsqueda de dispositivos (por categoría, primero los conectados y luego por nombre)
  - Actualización a la API de Freebox v16.
  - **Incorporación de WebSocket:**
    - Una nueva tarea programada «Freebox_WebSocket», ejecutada junto con el demonio para la parte de red y la máquina virtual
    - Dispositivos de la red (modo router): conectado/desconectado, IPv4 y tipo actualizados al instante
    - **VM:** estado actualizado inmediatamente, y finalización de las tareas de disco indicada en los registros
    - Un mensaje en los registros si hay que añadir un nuevo dispositivo o una nueva máquina virtual mediante una búsqueda
    - WebSocket solo está activado en un router compatible, lo cual se comprueba al actualizar y al escanear los dispositivos estándar.
    - Si el WebSocket está disponible, la actualización periódica de los equipos «Dispositivos conectados» y «Wifi para invitados» pasa a realizarse dos veces por hora (los cambios de estado ya se reciben en tiempo real). Se realiza una actualización completa cada vez que se conecta el WebSocket.
    - Estado del WebSocket que se muestra en los equipos «Dispositivos conectados», «Wi-Fi de invitado» y «VM»
    - Actualización de IPv6, MAC, banda de Wi-Fi, categoría y nombre, y posterior reordenación de los pedidos
  - **Autenticación:**
    - El asistente se abre mucho más rápido.
    - Al pasar a la etapa «Derechos», el demonio ya no se reinicia innecesariamente.
    - El logotipo de Jeedom se ve bien en el tema oscuro y la barra de progreso ya no tiene animación continua.
    - Las ventanas «Autenticación» y «Salud» se han trasladado a la nueva ventana del núcleo (jeeDialog).
  - **Control parental:**
    - La imagen del perfil obtenida de la Freebox, tanto al crearla como cada vez que se actualiza
    - Nuevo fondo de la imagen de perfil
    - El perfil de cada dispositivo se guarda en su control de red y se muestra en la ventana «Herramientas de red».

  - **VM:**
    - Nuevo comando «Apagado limpio (ACPI)»: simula una pulsación del botón de encendido; el sistema de la máquina virtual se apaga por sí mismo (los servicios, las bases de datos y los discos se cierran correctamente). Se puede utilizar, por ejemplo, en un escenario en el que se apagan las máquinas virtuales antes de reiniciar el Freebox.
    - El comando «Stop» pasa a ser «Parada forzada»: corte inmediato, que debe utilizarse para una máquina virtual bloqueada
    - Widget: botones «Iniciar» y «Apagar» (apagado ordenado) en la primera línea, «Reiniciar» y «Forzar apagado» en la segunda. Estas dos acciones son inmediatas, sin que se produzca un apagado ordenado del sistema de la máquina virtual: un mensaje de confirmación lo recuerda. La opción «Forzar apagado» sigue estando disponible cuando la máquina virtual se bloquea durante el apagado.
    - Nuevo comando «Dirección IP»: se localiza gracias a la dirección MAC de la máquina virtual entre los dispositivos de los equipos de red y de la red invitada, y se muestra en el widget
    - Nuevos controles de los recursos del dispositivo para las máquinas virtuales: memoria utilizada/total, vCPU utilizadas/totales, USB utilizado por una máquina virtual. El widget los muestra con una barra de llenado, en la sección «Recursos del dispositivo (todas las máquinas virtuales)».
    - Nuevos comandos ocultos por defecto: «cloud-init» (activado o no), «Ruta del disco» y «Ruta del CD-ROM»
    - Los botones del widget específico están reservados para los administradores. Nueva opción del equipo «Control de la máquina virtual»: «Permitir a los usuarios que no son administradores»
    - Corrección: el comando «OS» nunca se actualizaba
  - **Pantalla LCD:**
    - Programación de la banda LED (cajas con banda LED): activación, próximo cambio y botón «Programación LED» en el widget para modificar la parrilla semanal
    - Salvapantallas (siempre encendido, activado, activado por la noche) en los decodificadores que lo ofrecen
  - **Air Média:**
    - Nueva opción **Crear el dispositivo Air Media** en la configuración del asistente (el funcionamiento de AirMedia puede variar según los reproductores): desmarcada para una nueva instalación, marcada durante la actualización si el dispositivo Air Media ya existe. Si está desmarcada, la búsqueda de dispositivos ya no crea el dispositivo Air Media.
    - <span style="color:red"><b>Comandos de información eliminados</b>: las opciones (reproductor, medio, URL, contraseña) ya no se guardan en los comandos de información. Hay que adaptar los escenarios que leían estos comandos.</span>
    - Widget: selección del reproductor y del tipo de archivo (tipos compatibles con el reproductor elegido), URL del vídeo o ruta de la foto, contraseña (solo para reproductores protegidos), botones de reproducción y parada. Las opciones se envían al decodificador al hacer clic en «Reproducir» o «Parar».
    - «Selección de formato» solo ofrece los tipos de archivo que admite la Freebox para el envío (fotos, vídeos) y que son compatibles con el reproductor elegido
    - Reproductor que no reproduce ni fotos ni vídeos (altavoces: el audio no es compatible con la Freebox): «No se admite ningún tipo de archivo multimedia» en el widget
    - Widget (panel de control): botón «Seleccionar un archivo» junto a la URL, para elegir una foto o un vídeo del disco de la Freebox, o enviar un archivo desde el ordenador o el teléfono. Jeedom transmite un vídeo del disco al reproductor.
    - Archivo enviado: se guarda en la carpeta «Jeedom AirMedia» del disco de la Freebox y, a continuación, se elimina al hacer clic en «Detener», al enviar otro archivo o transcurridas 3 horas. Nueva opción del dispositivo: «Tamaño máximo de un archivo enviado» (200 MB por defecto)
    - Foto: la ruta del archivo en la Freebox (p. ej., /Disco duro/Fotos/foto.jpg) se puede introducir sin cifrar
    - Servidor AirMedia de Freebox: nuevos comandos para activarlo, desactivarlo y cambiar su contraseña (vacío = sin contraseña), también en el widget

- **Correcciones**
  - **Seguridad:**
    - Búsquedas de equipos y modificaciones reservadas a los administradores
  - **Sistema:**
    - El idioma de la Freebox aparecía en código («ita») en lugar de su nombre
    - Las tarjetas de expansión (incluida la tarjeta 4G) no se creaban: la búsqueda volvía a crear en su lugar el último ventilador
    - Una centralita sin sensor de temperatura no activaba ni ventiladores ni tarjetas de expansión
  - **Air Média:**
    - No es posible enviar contenido a un reproductor cuyo nombre contenga un espacio (p. ej., «Freebox Player»)
    - La contraseña introducida se almacenaba sin cifrar en un comando «info»
  - **Wi-Fi:**
    - Al cerrar el WPS solo se cerraba la primera sesión: ahora se han cerrado todas las sesiones de WPS abiertas
  - **Pantalla LCD:**
    - La orientación de 180 grados se mostraba como «280 grados»
  - **Control parental:**
    - Aunque había varias zonas de vacaciones, solo se mostraba la última, con una denominación errónea
    - Al registrar un perfil de un dispositivo, se iniciaban varias actualizaciones consecutivas
  - **Gestión de redes:**
    - No se pudo seleccionar la primera opción de una lista: se envió otro método (por ejemplo, «Lista blanca» en lugar del control parental).
    - La búsqueda de la red Wi-Fi para invitados sustituía la lista de dispositivos por solo sus propios dispositivos
    - Los valores «falsos» de las opciones DHCP se mostraban vacíos en lugar de 0
  - **Descargas:**
    - Las estadísticas ya no se actualizaban
    - Modo de descarga: solo se envía a la caja el modo seleccionado (normal, lento, detener o programado)
  - **VM:**
    - El comando «Actualizar» no actualizaba el equipo
  - **Gestión de puertos:**
    - El protocolo (TCP/UDP) de cada redirección no se mostraba correctamente
    - Las redirecciones podían aparecer por duplicado al recargar la tabla
    - Ahora aparece un mensaje de error si la Freebox rechaza una modificación o una eliminación. Antes, el complemento siempre mostraba «éxito».
    - Controles reforzados sobre las acciones de la interfaz: verificación de los comandos, los puertos, las direcciones IP, el protocolo y la dirección de la Freebox (que ya no puede estar vacía).
  - **Wake on LAN:**
    - El mensaje de respuesta mostraba «undefined» en lugar de la respuesta de la Freebox.
  - **Autenticación:**
    - La comprobación de los derechos podía fallar
    - Varios mensajes de error o de éxito no se mostraban, o se mostraban de forma incorrecta.
    - Se ha eliminado la antigua tarea programada «RefreshToken», que ya no se utiliza. Ya no se crea durante la instalación y se elimina al actualizar el sistema.
  - **Salud:**
    - Aparecía «N/A» en verde en el indicador de batería
    - La página iba lenta con muchos dispositivos
    - Los comandos «Iniciar/Detener descargas» y «Modo de descarga» no funcionaban.
  - **Demonio:**
    - Los errores «kill: No such process» ya no aparecen al detener las tareas programadas.
  - **Dispositivos de la red:**
    - La casilla «Conservar los nombres de Jeedom» (antes «Actualización de nombres: Desactivar») ahora se respeta tanto en la actualización como en el WebSocket. Si no está marcada, los nombres de los comandos siguen los de la Freebox. Márcala para conservar tus nombres personalizados.
  - **Limpieza:**
    - Limpieza del código de la interfaz para Jeedom 4.6 y versiones posteriores.
    - Limpieza del código de las solicitudes enviadas a la Freebox.

### 01/11/2026

- Mejoras en el registro y el demonio

### 19/10/2026

- Corrección de la variable «Modo de red»: router o puente

### 29/08/2026

- Traslado de la documentación beta
- Corrección de un error en PHP 8.4
