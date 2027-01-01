# Complemento Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Emparejamiento (autenticación)

El emparejamiento conecta Jeedom con la Freebox: la Freebox autoriza la aplicación del plugin y, a continuación, los derechos de acceso de esta aplicación se configuran en Freebox OS. Solo hay que hacerlo una vez, después de instalar el plugin (o después de cambiar de Freebox).

> **Requisitos previos**
>
> - El Freebox Server debe tener como mínimo la versión **{{ site.data.versions.freebox_firmware_min }}**.
> - Jeedom debe tener un nombre (**Ajustes → Sistema → Configuración**, pestaña **General**): sin nombre, el emparejamiento no puede continuar.
> - Hay que poder acceder a la Freebox durante el emparejamiento: la solicitud de autorización se valida en la pantalla de la Freebox, en un plazo corto.

### Abrir el asistente

En la página principal del plugin, hacer clic en **Emparejamiento**.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-rss" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(115, 115, 115) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(115, 115, 115)">Emparejamiento</span></span></p>

### Presentación del asistente

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_01.png" alt="Asistente de emparejamiento" width="700" /></p>

- **Arriba del todo**: la barra de progreso del emparejamiento (verde al final, roja en caso de error).
- **Debajo de la barra de progreso**: el logotipo de la Freebox a la izquierda y el de Jeedom a la derecha, unidos por flechas animadas en ambos sentidos (en rojo de la Freebox hacia Jeedom, en verde de Jeedom hacia la Freebox). En el centro de las flechas, un candado indica el estado de la conexión:
  - **candado cerrado**, que pasa de rojo a verde: conexión segura (HTTPS) activa;
  - **candado abierto**, que parpadea en naranja y se balancea: conexión no segura (HTTP), que se activa en el paso **Seguridad**.

<div style="display:flex;flex-wrap:wrap;gap:15px;align-items:flex-start"><figure style="flex:1 1 300px;margin:0;text-align:center"><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_08_HTTP-1.png" alt="Cabecera, candado abierto" style="width:100%" /><figcaption><i>Candado abierto: conexión no segura (HTTP)</i></figcaption></figure><figure style="flex:1 1 300px;margin:0;text-align:center"><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_08_HTTPS-1.png" alt="Cabecera, candado cerrado" style="width:100%" /><figcaption><i>Candado cerrado: conexión segura (HTTPS)</i></figcaption></figure></div>

- **Debajo de los logotipos**: los pasos del asistente (Inicio, Ajustes, Autenticación, Permisos, Seguridad, Freebox Delta, Escaneo de equipos, Fin). El paso actual aparece en rojo y los pasos ya realizados en verde.
- **Debajo de los pasos**: todos los botones, siempre en la misma posición: **Anterior** a la izquierda, en el centro el botón **Documentación** (que abre esta página) con los botones propios del paso actual (Guardar, Iniciar autenticación, Verificación de derechos...), **Siguiente** a la derecha.

> Si algo bloquea, un triángulo de peligro naranja reemplaza el candado en el centro de las flechas: señala el paso que hay que corregir antes de poder continuar (Jeedom sin nombre, derechos obligatorios que faltan...).

### Paso 1: Inicio

Hacer clic en **Siguiente** para empezar.

### Paso 2: Ajustes

<div style="display:flex;flex-wrap:wrap;gap:15px;align-items:flex-start"><figure style="flex:1 1 300px;margin:0;text-align:center"><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_02.png" alt="Ajustes" style="width:100%" /><figcaption><i>&nbsp;</i></figcaption></figure><figure style="flex:1 1 300px;margin:0;text-align:center"><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_02_DEBUG.png" alt="Ajustes en modo debug" style="width:100%" /><figcaption><i>Log del plugin en modo Debug</i></figcaption></figure></div>

- **Freebox IP**: dirección de conexión de la Freebox _(por defecto: mafreebox.freebox.fr)_.
- **Nombre del equipo conectado**: el nombre de Jeedom, no se puede modificar aquí.
- **Versión API de Freebox**: versión de la API utilizada, no modificable.
- **Añada automáticamente los equipos detectados en**: objeto (habitación) por defecto de los equipos creados.
- **Crear el equipo Air Média**: si la casilla está marcada, el equipo Air Média se crea durante la búsqueda de equipos _(por defecto: sin marcar)_.
  > El funcionamiento de AirMedia es muy aleatorio: depende del reproductor, y muchos rechazan el envío de la Freebox (en particular los dispositivos Apple). Ver las [FAQ]({{site.baseurl}}/plugin-freebox_os/es_ES/faq).

Cuando el log del plugin está en modo **Debug** (imagen de la derecha), se muestran dos campos más:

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
  - **Conexión segura (HTTPS)**: activada;
  - el tipo de box detectado se borra, se volverá a leer durante la búsqueda de equipos.

  Los valores se guardan inmediatamente (no hace falta hacer clic en **Guardar**). El emparejamiento se conserva: no es necesario volver a hacer la autenticación. El objeto por defecto, la opción Air Media, los ajustes de la Freebox Delta y los equipos no se modifican.

> **Jeedom sin nombre.** Si Jeedom no tiene nombre, el campo **Nombre del equipo conectado** está vacío, aparece un triángulo de peligro en la cabecera y se muestra el mensaje _"Su Jeedom no tiene Nombre, no se puede continuar con el emparejamiento"_: el emparejamiento está bloqueado. Dar un nombre a Jeedom (**Ajustes → Sistema → Configuración**, pestaña **General**) y volver a abrir el asistente.
>
> <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_02_ERROR.png" alt="Ajustes: Jeedom sin nombre" width="600" /></p>

### Paso 3: Autenticación

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_03.png" alt="Autenticación" width="700" /></p>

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

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_04.png" alt="Permisos: todos los derechos concedidos" width="700" /></p>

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

Mientras falte un derecho obligatorio, aparece un triángulo de peligro en la cabecera, la tabla se vuelve roja (**NOK**) y el resumen enumera los derechos que faltan.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_04_NOK.png" alt="Permisos: faltan derechos obligatorios" width="700" /></p>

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
| Acceso a los contactos de la Freebox (Contacts) | No | Contactos del Teléfono |
| Aprovisionamiento de los equipos (WDO) | No | |

> Los derechos los memoriza el plugin en este paso y luego se vuelven a leer cada vez que se abre una sesión con la Freebox (arranque del demonio, renovación del token): un derecho concedido o retirado más tarde en Freebox OS se tiene en cuenta.
>
> Durante las búsquedas de equipos, lo que depende de un derecho rechazado no se crea, con un aviso en el log de las búsquedas: Teléfono (Calls), Descargas (Download), Players (Player), VM (VM), control parental (Profile y Parental rechazados los dos), domótica (Home), contactos del Teléfono (Contacts). Sin el derecho Explorer, el botón "Elegir un archivo" de Air Média no se muestra. Los equipos ya creados no se eliminan.
>
> Los derechos también se indican en la información enviada a Community (línea **Derechos**).

### Paso 5: Seguridad

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_05.png" alt="Seguridad: conexión segura activa" width="700" /></p>

Este paso activa la conexión segura (HTTPS) entre Jeedom y la Freebox: los intercambios se cifran, el token de sesión y los ajustes enviados a la box ya no circulan en claro por la red. El certificado de la box se verifica con las autoridades de certificación Freebox (e Iliadbox para Italia) incluidas con el plugin. Free pide a todas las aplicaciones que pasen a HTTPS: el acceso en HTTP se eliminará algún día.

- **Dirección de la Freebox**: dirección introducida en el paso **Ajustes**, recordada aquí.
- **Cifrar los intercambios Jeedom ↔ Freebox**: interruptor de la conexión segura (HTTPS), guardado con el botón **Guardar**.

Botones:

- **Probar**: prueba la conexión segura sin guardar nada y muestra el resultado: dirección probada, certificado de la box, autoridad que lo emitió, fecha de fin de validez, modelo de la box y tiempo de respuesta. En caso de fallo, se muestra el error con un consejo. El detalle también está disponible en **Detalles de la conexión segura**, al final de la ventana.
- **Guardar**: guarda la elección. Para activarla, la conexión se prueba primero: solo se activa si la prueba tiene éxito. Si el demonio está en marcha, se reinicia para reabrir la conexión con la Freebox.
- **Lanzar Diagnóstico**: abre el diagnóstico del plugin para ir más lejos en caso de problema.

Cuando la conexión segura está activa, la prueba se lanza automáticamente al abrir el paso: el mensaje verde _"Conexión segura OK: certificado de la Freebox verificado"_ y la información del certificado se muestran sin hacer clic en **Probar**.

#### Recomendaciones de seguridad de la box

Además del cifrado, este paso muestra el estado de los principales ajustes de seguridad de la Freebox, cada uno con un consejo y, si hace falta, un botón para aplicar la corrección directamente desde el asistente:

- **Acceso remoto y conexión segura**: acceso remoto en HTTPS únicamente _(recomendado: HTTPS únicamente, o desactivado si no se usa)_.
- **VPN**: servidores VPN abiertos. Consejo: dejar solo uno abierto (WireGuard preferentemente), cerrar los demás (OpenVPN enrutado y bridge, IPsec IKE y NAT-T, WireGuard, PPTP). El botón **Ver la lista** despliega los servidores y cada botón **Cerrar VPN...** cierra el elegido.
- **Cortafuegos IPv6** _(recomendado: activado)_.
- **FTP** _(recomendado: cerrado)_.
- **BitTorrent** _(recomendado: cerrado si no se usa)_.
- **DMZ** _(recomendado: desactivada)_.
- **UPnP IGD** _(recomendado: desactivado, salvo necesidad: consolas, juegos)_.
- **Redirecciones de puertos** _(recomendado: ninguna, salvo necesidad concreta)_.

> Estas recomendaciones son consejos: el plugin no modifica nada sin su acción. Cada botón (Desactivar el cortafuegos IPv6, Abrir/Cerrar..., Activar UPnP IGD...) actúa sobre la Freebox de inmediato.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_05_NON_SAFETY.png" alt="Seguridad: conexión no segura" width="700" /></p>

Cuando la conexión no está cifrada (HTTP), el candado de la cabecera permanece abierto (un triángulo de peligro puede reemplazarlo), el interruptor **Cifrar los intercambios** está desmarcado y el mensaje azul indica _"Conexión sin cifrar (HTTP). Active el cifrado y luego Guardar para proteger los intercambios con la Freebox"_.

> Por defecto, la conexión segura está activada para una nueva instalación y después de un **Restablecer configuración**. Después de una actualización del plugin, la conexión permanece en HTTP hasta que se active en este paso. No es necesario volver a hacer la autenticación: abrir el asistente, ir al paso **Seguridad**, activar la conexión y cerrar la ventana.
>
> El cifrado requiere un poco más de tiempo en cada intercambio con la Freebox: unos milisegundos por solicitud en la red local, lo que puede alargar ligeramente las actualizaciones y la búsqueda de equipos. El tiempo de respuesta medido se muestra después de la prueba.
>
> El certificado se emite para el nombre de la box: con una dirección IP (p. ej. 192.168.1.254) en **Freebox IP**, la verificación falla. Utilizar la dirección **mafreebox.freebox.fr**.
>
> El estado de la conexión segura también se muestra en la ventana **Salud** del plugin y en la información enviada a Community.
>
> Si la conexión segura está activa y la dirección introducida en el paso **Ajustes** no permite verificar el certificado (una dirección IP por ejemplo), el plugin vuelve a HTTP al guardar y un mensaje lo indica.

### Paso 6: Freebox Delta

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_06.png" alt="Freebox Delta" width="700" /></p>

> Este paso solo aparece con una Freebox Delta: con las demás box, el asistente pasa directamente al paso siguiente.

- **Actualización global de los Tiles**: si la casilla está marcada, la actualización de los equipos domóticos (tiles) se hace de forma global.
  > Se recomienda desactivar esta opción si tiene persianas con protocolo IO.
- **Habitaciones**: la tabla enumera las habitaciones declaradas en la Freebox. Para cada una, elegir el objeto de Jeedom donde colocar sus equipos domóticos. Con **Objeto predeterminado del plugin**, van al objeto elegido en el paso Ajustes.
  > La elección se aplica a los equipos creados en los próximos escaneos de los Tiles: los equipos ya creados no se mueven.
- Hacer clic en **Guardar** para aplicar los cambios.

### Paso 7: Escaneo de equipos

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_07.png" alt="Escaneo de equipos" width="700" /></p>

Cada tarjeta lanza una búsqueda: hacer clic en cualquier parte de la tarjeta o en su botón.

- **Escaneo de equipos estándar**: equipos del sistema de la Freebox (sistema, Wifi, red, discos, teléfono, players...).
- **Escaneo de control parental**: un equipo por perfil del control parental.
- **Escaneo de los Tiles**: equipos domóticos _(solo en la Freebox Delta: la tarjeta aparece en gris en las demás box)_.

Cuando termina la búsqueda, la tarjeta se vuelve gris y la barra de progreso avanza. Los escaneos se pueden hacer en cualquier orden; después, hacer clic en **Siguiente**.

> Los escaneos también se pueden volver a lanzar más tarde desde la página principal del plugin.

### Paso 8: Fin

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_08.png" alt="Emparejamiento terminado" width="700" /></p>

El emparejamiento ha terminado: la Freebox y Jeedom están unidos por signos =, con el candado de la conexión en el centro: cerrado en HTTPS, abierto en HTTP. Hacer clic en **Cerrar** para cerrar la ventana. El demonio del plugin se inicia automáticamente si su gestión automática está activada.

<div style="display:flex;flex-wrap:wrap;gap:15px;align-items:flex-start"><figure style="flex:1 1 300px;margin:0;text-align:center"><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_08_HTTP-2.png" alt="Fin, conexión no segura" style="width:100%" /><figcaption><i>Conexión no segura (HTTP): candado abierto</i></figcaption></figure><figure style="flex:1 1 300px;margin:0;text-align:center"><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_08_HTTPS-2.png" alt="Fin, conexión segura" style="width:100%" /><figcaption><i>Conexión segura (HTTPS): candado cerrado</i></figcaption></figure></div>

### Problema de emparejamiento

En caso de problema, poner el log del plugin en modo **Debug** y facilitar el log **Freebox_OS** en el foro. Cada paso del asistente aparece en él:

```
0001|[2027-01-01 15:37:22] INFO  ──────────▶︎ Étape : setting
0002|[2027-01-01 15:37:22] INFO  ───▶︎ Nom API : Plugin Freebox OS
0003|[2027-01-01 15:37:22] INFO  ───▶︎ IP : mafreebox.freebox.fr
0004|[2027-01-01 15:37:22] INFO  ───▶︎ Id API : plugin.freebox.jeedom
0005|[2027-01-01 15:37:22] INFO  ───▶︎ Création de l'équipement Air Média : OK
0006|[2027-01-01 15:37:22] INFO  ───▶︎ Nom de votre Jeedom : JAG Jeedom-VM2
0007|[2027-01-01 15:37:22] INFO  ───▶︎ Objet par défaut : 16
0008|[2027-01-01 15:37:22] INFO  ───▶︎ Version API Freebox : v16
0009|[2027-01-01 15:37:23] INFO  ──────────▶︎ Étape : authentification
0010|[2027-01-01 15:37:24] INFO  ──────────▶︎ Étape : rights
0011|[2027-01-01 15:37:24] DEBUG  OK  [Freebox Password]
0012|[2027-01-01 15:37:24] DEBUG  [get Freebox Open Session Data] : OK - Droits : parental OK, contacts OK, explorer OK, tv OK, wdo OK, downloader OK, profile OK, camera OK, settings OK, calls OK, home OK, pvr OK, vm OK, player OK
0013|[2027-01-01 15:37:24] INFO  ───▶︎ Les droits sont OK
0014|[2027-01-01 15:37:25] INFO  ──────────▶︎ Étape : security
0015|[2027-01-01 15:37:25] DEBUG  [Freebox Request Connexion] : GET sur l'adresse : https://mafreebox.freebox.fr/api/v16/fw/incoming/
0016|[2027-01-01 15:37:25] DEBUG  [Freebox Request Result] : 
0017|[2027-01-01 15:37:25] DEBUG  [Freebox Request Connexion] : GET sur l'adresse : https://mafreebox.freebox.fr/api/v16/connection/ipv6/config/
0018|[2027-01-01 15:37:25] INFO  ───▶︎ Connexion sécurisée : OK
0019|[2027-01-01 15:37:25] DEBUG  [HTTPS] GET https://mafreebox.freebox.fr/api_version ───▶︎ HTTP 200 (10 ms)
0020|[2027-01-01 15:37:25] DEBUG  [Freebox Request Result] :
0021|[2027-01-01 15:37:25] DEBUG  [Freebox Request Connexion] : GET sur l'adresse : https://mafreebox.freebox.fr/api/v16/ftp/config/
0022|[2027-01-01 15:37:25] INFO  ───▶︎ Test de la connexion sécurisée : OK
0023|[2027-01-01 15:37:25] DEBUG  [Freebox Request Result] :
0024|[2027-01-01 15:37:25] DEBUG  [Freebox Request Connexion] : GET sur l'adresse : https://mafreebox.freebox.fr/api/v16/downloads/
0025|[2027-01-01 15:37:25] DEBUG  [Freebox Request Connexion] : GET sur l'adresse : https://mafreebox.freebox.fr/api/v16/fw/dmz/
0026|[2027-01-01 15:37:25] DEBUG  [Freebox Request Result] : {"success":true,"result":{"enabled":false,"ip":""}}
0027|[2027-01-01 15:37:25] DEBUG  [Freebox Request Connexion] : GET sur l'adresse : https://mafreebox.freebox.fr/api/v16/upnpigd/config/
0028|[2027-01-01 15:37:25] DEBUG  [Freebox Request Result] : {"success":true,"result":{"enabled":false,"version":1}}
0029|[2027-01-01 15:37:25] DEBUG  [Freebox Request Connexion] : GET sur l'adresse : https://mafreebox.freebox.fr/api/v16/fw/redir/
0030|[2027-01-01 15:37:25] INFO  ──────────▶︎ Étape : room
0031|[2027-01-01 15:37:25] INFO  ┌── Recherche des équipements (box) : détails dans le log Freebox_OS_EQ
0032|[2027-01-01 15:37:25] INFO  ───▶︎ Cron Global Titles ACTIVATION : NOK
0033|[2027-01-01 15:37:25] INFO  └── Fin de la recherche des équipements (box)
0034|[2027-01-01 15:37:25] INFO  ──────────▶︎ Étape : scan
0035|[2027-01-01 15:37:25] INFO  ───▶︎ Compatibilité avec la partie domotique : NOK
0036|[2027-01-01 15:37:26] INFO  ──────────▶︎ Étape : end
```

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/debug_log.png" alt="Activación del log en debug" width="600" /></p>
