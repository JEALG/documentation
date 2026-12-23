# Complemento Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Preguntas frecuentes

- ¿Cómo se pueden cambiar los colores o el diseño de los widgets?

> Para cambiar los colores o el diseño del widget, los mosaicos de los dispositivos y las ventanas: [Documentación CSS]({{site.baseurl}}/plugin-freebox_os/fr_FR/css)

- ¿Cómo se desactiva el widget específico de un dispositivo?

> Abre la **Configuración avanzada** del dispositivo (botón situado en la parte superior de la página del dispositivo), desmarca la casilla **«Plantilla de widget»** de la pestaña **Información** y, a continuación, guarda los cambios. A continuación, se mostrará el widget estándar de Jeedom, con las opciones de personalización de la visualización del núcleo. Vuelve a marcar la casilla para volver al widget específico.

### Air Média

- ¿Por qué no se ha creado el equipo Air Média?

> El dispositivo Air Media solo se crea si se marca la opción **Crear el dispositivo Air Media** en la configuración del asistente de autenticación y, a continuación, se vuelve a iniciar la búsqueda de dispositivos. La opción no está marcada por defecto, ya que el funcionamiento de AirMedia es muy aleatorio dependiendo de los reproductores. Al actualizar el complemento, esta opción aparece marcada si el dispositivo Air Media ya existía.

- ¿Qué reproductores se pueden utilizar con Air Média?

> Los reproductores que se ofrecen son aquellos que la Freebox detecta en la red (Freebox Player, Apple TV, televisor, ordenador, altavoz...). La Freebox solo admite dos tipos de envío: **foto** y **vídeo**. Un reproductor que no reproduzca ninguno de los dos (por ejemplo, un altavoz, que solo reproduce audio) permanece en la lista, pero el widget muestra **«Ningún formato compatible»** y no se envía nada.

- ¿Qué URL hay que introducir?

> - **Vídeo**: la URL debe apuntar directamente a un archivo de vídeo (p. ej., .mp4, .mov), no a una página web. Un vídeo de YouTube, por ejemplo, no funciona.
> - **Foto**: la ruta del archivo en el disco duro de la Freebox (p. ej., /Disco duro/Fotos/foto.jpg).
>
> Ejemplo de vídeo para una prueba: `http://anon.nasa-global.edgesuite.net/HD_downloads/GRAIL_launch_480.mov`

- ¿Se puede compartir un archivo en lugar de una URL?

> Sí, desde el panel de control: el botón **«Seleccionar archivo»** situado junto al campo URL abre una ventana con dos pestañas:
> - **Disco de la Freebox**: elige una foto o un vídeo del disco de la Freebox. Jeedom envía el vídeo al reproductor.
> - **Desde este dispositivo**: envía una foto o un vídeo desde el ordenador o el teléfono. El archivo se guarda en la carpeta **«Jeedom AirMedia»** del disco de la Freebox y se elimina al hacer clic en **Detener**, al enviar otro archivo o transcurridas 3 horas. El tamaño máximo se configura en el dispositivo (**«Tamaño máximo de un archivo enviado»**, 200 MB por defecto). La configuración de PHP de Jeedom (upload_max_filesize, post_max_size) puede imponer restricciones adicionales.
>
> Requisitos previos:
> - la aplicación del complemento debe tener el permiso **«Acceso al gestor de archivos»** en Freebox OS (gestión de accesos, pestaña «Aplicaciones»);
> - Para reproducir un vídeo del disco, el reproductor debe poder conectarse a Jeedom a través de su **dirección interna** (Ajustes > Sistema > Configuración > Redes).

- ¿Cómo se envía un archivo multimedia desde el widget?

> Selecciona el reproductor y, a continuación, el archivo multimedia (solo se muestran los tipos compatibles con ese reproductor), introduce la URL y, si el reproductor está protegido, su contraseña. Las selecciones se envían a la Freebox al hacer clic en **Reproducir** o **Detener**.

- La Freebox muestra un error al enviar: ¿qué hacer?

> El mensaje de error aparece en el registro del complemento:
> - **Error HTTP**: la Freebox no ha podido leer la URL. Comprueba que apunte directamente a un archivo de vídeo accesible.
> - **Tipo de archivo no compatible** (código unimplemented) o **formato no compatible** (código unsupported_media): este reproductor no puede reproducir este archivo o este formato.
> - **Contraseña** (código no autorizado): el reproductor solicita una contraseña, que no se ha introducido o es incorrecta.
> - **No se encuentra el reproductor** (código unknown_target): el reproductor está apagado o ya no está en la red.
> - **El reproductor rechaza el envío** (código bad_target): código no documentado por Free, frecuente en dispositivos de Apple (Apple TV, Mac).

- Air Média no funciona con mi Apple TV (u otro dispositivo AirPlay): ¿por qué?

> El envío lo realiza la propia Freebox; el complemento solo se encarga de transmitir la solicitud. El funcionamiento de Air Média con los dispositivos AirPlay recientes es irregular y depende de las versiones de la Freebox y del reproductor: la Freebox no admite todos los formatos (vídeos en H.265, transmisiones protegidas) y algunos dispositivos rechazan el envío. Posibles soluciones:
> - desactiva y vuelve a activar Air Média en Freebox OS (Configuración de la Freebox > Red local > Air Média) y, a continuación, reinicia la Freebox y el reproductor;
> - comprueba en los ajustes de AirPlay del reproductor que se permita el acceso a los dispositivos de la red;
> - Prueba con otro archivo de vídeo (formato H.264) o con otro reproductor, por ejemplo, un Freebox Player.
