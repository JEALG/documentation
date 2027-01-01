# Complemento Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## FAQ

- ¿Cómo cambiar los colores o la presentación de los widgets?

> Para cambiar los colores o la presentación del widget, de las tarjetas de los dispositivos y de las ventanas: [Documentación CSS]({{site.baseurl}}/plugin-freebox_os/es_ES/css)

- ¿Cómo desactivar el widget dedicado de un equipo?

> Abre la **Configuración avanzada** del equipo (botón en la parte superior de la página del equipo), desmarca la casilla **«Plantilla de widget»** de la pestaña **Información** y luego guarda. Se muestra entonces el widget estándar de Jeedom, con las opciones de personalización de la visualización del core. Vuelve a marcar la casilla para regresar al widget dedicado.

### Air Média

- ¿Por qué no se crea el equipo Air Média?

> El equipo Air Média solo se crea si la opción **Crear el equipo Air Média** está marcada en los ajustes del asistente de emparejamiento, y luego se relanza una búsqueda de equipos. La opción no está marcada por defecto, porque el funcionamiento de AirMedia es realmente aleatorio según los players. Al actualizar el complemento, se marca si el equipo Air Média ya existía.

- ¿Qué players se pueden utilizar con Air Média?

> Los players propuestos son los que la Freebox detecta en la red (Freebox Player, Apple TV, TV, ordenador, altavoz...). La Freebox solo acepta dos tipos de envío: **foto** y **vídeo**. Un player que no reproduce ninguno de los dos (por ejemplo, un altavoz, que solo reproduce audio) permanece en la lista, pero el widget muestra **«Ningún medio compatible»** y no se envía nada.

- ¿Qué URL hay que introducir?

> - **Vídeo**: la URL debe apuntar directamente a un archivo de vídeo (p. ej. .mp4, .mov), no a una página web. Un vídeo de YouTube, por ejemplo, no funciona.
> - **Foto**: la ruta del archivo en el disco de la Freebox (p. ej. /Disque dur/Photos/photo.jpg).
>
> Ejemplo de vídeo para una prueba: `http://anon.nasa-global.edgesuite.net/HD_downloads/GRAIL_launch_480.mov`

- ¿Se puede difundir un archivo en lugar de una URL?

> Sí, desde el Panel de control: el botón **«Elegir un archivo»** junto al campo URL abre una ventana con dos pestañas:
> - **Disco de la Freebox**: elige una foto o un vídeo en el disco de la Freebox. Jeedom retransmite el vídeo al player.
> - **Desde este dispositivo**: envía una foto o un vídeo desde el ordenador o el teléfono. El archivo se guarda en la carpeta **«Jeedom AirMedia»** del disco de la Freebox, y luego se elimina al hacer clic en **Detener**, al enviar otro archivo o transcurridas 3 horas. El tamaño máximo se ajusta en el equipo (**«Tamaño máximo de un archivo enviado»**, 200 MB por defecto). La configuración de PHP de Jeedom (upload_max_filesize, post_max_size) puede limitarlo aún más.
>
> Requisitos previos:
> - la aplicación del complemento debe tener el permiso **«Acceso al gestor de archivos»** en Freebox OS (gestión de accesos, pestaña Aplicaciones);
> - para un vídeo del disco, el player debe poder comunicarse con Jeedom en su **dirección interna** (Ajustes > Sistema > Configuración > Redes).

- ¿Cómo enviar un medio desde el widget?

> Elige el player, luego el medio (solo se ofrecen los tipos compatibles con ese player), introduce la URL y, si el player está protegido, su contraseña. Las selecciones se envían a la Freebox al hacer clic en **Reproducir** o **Detener**.

- La Freebox devuelve un error al enviar: ¿qué hacer?

> El mensaje de error se indica en el registro del complemento:
> - **Error http**: la Freebox no ha podido leer la URL. Comprueba que apunta directamente a un archivo de vídeo accesible.
> - **Tipo de medio no compatible** (código unimplemented) o **formato no compatible** (código unsupported_media): este player no sabe leer este medio o este formato de archivo.
> - **Contraseña** (código unauthorized): el player pide una contraseña, ausente o incorrecta.
> - **Player no encontrado** (código unknown_target): el player está apagado o ya no está en la red.
> - **El player rechaza el envío** (código bad_target): código no documentado por Free, frecuente con los dispositivos Apple (Apple TV, Mac).

- Air Média no funciona con mi Apple TV (u otro dispositivo AirPlay): ¿por qué?

> El envío lo realiza la propia Freebox; el complemento solo transmite la solicitud. El funcionamiento de Air Média con los dispositivos AirPlay recientes es aleatorio y depende de las versiones de la Freebox y del player: la Freebox no gestiona todos los formatos (vídeos en H.265, flujos protegidos) y algunos dispositivos rechazan su envío. Pistas para probar:
> - desactiva y vuelve a activar Air Média en Freebox OS (Parámetros de la Freebox > Red local > Air Média), luego reinicia la Freebox y el player;
> - comprueba en los ajustes AirPlay del player que el acceso está autorizado a los dispositivos de la red;
> - prueba con otro archivo de vídeo (formato H.264) u otro player, por ejemplo un Freebox Player.
