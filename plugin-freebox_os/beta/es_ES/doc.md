# Plugin Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Importante

> **_Recordatorio_**: si no hay información sobre la actualización, es que solo afecta a la documentación, a las traducciones o a correcciones de errores menores.
> La versión mínima del core de Jeedom requerida pasa a la {{ site.data.versions.core_min }}.
> La versión mínima de Debian requerida pasa a la {{ site.data.versions.debian_min }}.
> La versión mínima del Freebox Server requerida pasa a la {{ site.data.versions.freebox_firmware_min }}.

## Documentación BETA

## Descripción

Este plugin permite recuperar la información de tu Freebox OS (Freebox Server Revolution, 4K, Delta, Pop o Ultra) e interactuar con ella mediante widgets o escenarios que utilizan los comandos creados.

>
> **Es necesario tener el Freebox Server en la versión {{ site.data.versions.freebox_firmware_min }} para que el plugin funcione**

La información y los comandos disponibles de tu Freebox Server en Jeedom son (el detalle de los comandos de cada equipo está en la parte **Los equipos estándar**):

- **Sistema**: información de la box (modelo, firmware, IP, encendida desde...), temperaturas y ventiladores, idioma, reinicio, modo de reposo y 4G _(si la box los gestiona)_
- **Caudales Freebox**: caudales de subida y bajada, datos recibidos y enviados, estado y tipo de conexión, IPv4 / IPv6, información de fibra, xDSL y 4G
- **Wifi**: activar, cortar o reiniciar el Wifi, filtrado MAC (listas blanca y negra), sesiones WPS, Eco-WiFi y steering _(si la box los gestiona)_
- **Pantalla LCD**: brillo, orientación, ocultar la clave Wifi, LED y tira luminosa _(si la box los gestiona)_
- **Teléfono** (últimas 24 h): llamadas perdidas, recibidas y realizadas (número y lista), mensajes de voz, vaciar el registro o marcar todo como leído
- **Disco duro**: ocupación de las particiones, temperatura, estado de los RAID
- **Descargas**: número de tareas por estado, velocidades, modo de descarga, iniciar / detener
- **Recursos compartidos de red**: uso compartido de archivos Windows y Mac, FTP, impresora, servidor TFTP
- **Dispositivos conectados** y **Dispositivos conectados Wifi de invitados**: presencia de cada dispositivo, Wake on LAN
- **Gestión de red**: IP fija, filtrado MAC, perfil del control parental, nombre y tipo de los dispositivos, opciones DHCP
- **Player**: estado, canal, volumen, aplicaciones, teclas del mando a distancia
- **Servidor VPN** y **Cliente VPN**: estado de los servidores VPN de la box y de los usuarios conectados, estado de la conexión de la box a un VPN externo _(solo lectura)_
- **Freeplug**, **VM** y **Air Média**: estado y comandos de cada equipo
- **Control parental**: estado de cada perfil, autorizar, bloquear o bloquear temporalmente
- **Domótica** _(solo Freebox Delta)_: alarma, detectores, cámaras, persianas, enchufes... ver la página [Domótica]({{site.baseurl}}/plugin-freebox_os/es_ES/domotique)

## Instalación y Emparejamiento

Una vez instalado y activo el plugin, hay que hacer el emparejamiento, que conecta Jeedom con la Freebox: en la página principal del plugin, haz clic en **Emparejamiento** y sigue el asistente (ajustes, conexión segura, autorización en la Freebox, derechos de acceso, escaneo de los equipos).

<span style="color:red"><b>El demonio solo podrá arrancar (estado OK) una vez hecho el emparejamiento.</b></span>

Todos los pasos, los derechos de acceso que dar en Freebox OS y la resolución de problemas se describen en la página dedicada: [Emparejamiento]({{site.baseurl}}/plugin-freebox_os/es_ES/appairage).

## Los equipos estándar

Haz clic en el botón **Escaneo - equipos estándar**; el plugin creará los distintos equipos estándar de la Freebox.

> Hay un widget dedicado disponible para cada equipo (casilla **«Plantilla de widget»** de la configuración avanzada del equipo). Para cambiar los colores o la presentación de los widgets, de las tarjetas de los dispositivos y de las ventanas del plugin: [Documentación CSS]({{site.baseurl}}/plugin-freebox_os/es_ES/css)

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-bullseye" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Escaneo - equipos estándar</span></span></p>

Se crearán los siguientes equipos. Para cada equipo, la tabla indica sus comandos:

- **Visible**: visualización del comando en el widget al crearlo (se puede cambiar después en la pestaña Comandos del equipo)
- **Creación**: condición de creación del comando. Los comandos que dependen de la box solo se crean si la box gestiona la función
- los textos en _cursiva_ se sustituyen por la información de la Freebox (nombre, número de serie...)

### Pantalla LCD

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_lcd.png" alt="LCD" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_LCD.png" alt="Widget Pantalla LCD" width="200" /></p>

Siempre creado.

| Comando | Tipo | Visible | Creación |
| --- | :---: | :---: | --- |
| État Luminosité écran LCD<br>Luminosité écran LCD | Info (numérico)<br>Acción (deslizador) | `No`<br>`Sí` | Siempre |
| Cacher Clef Wifi<br>Cacher Clef Wifi On / Off | Info (binario)<br>Acción (botón) | `No`<br>`Sí` | Siempre |
| État Orientation<br>Orientation | Info (texto)<br>Acción (lista) | `No`<br>`Sí` | Si la box gestiona la orientación del texto |
| Forcer Orientation<br>Forcer Orientation On / Off | Info (binario)<br>Acción (botón) | `No`<br>`Sí` | Si la box gestiona la orientación del texto |
| Bandeau LED Éteint<br>Éteindre LED On / Allumer LED Off | Info (binario)<br>Acción (botón) | `No`<br>`Sí` | Si la box permite apagar el LED |
| État Économiseur écran<br>Économiseur écran | Info (texto)<br>Acción (lista) | `No`<br>`Sí` | Si la box tiene salvapantallas |
| Animation du bandeau lumineux<br>Choix animation du bandeau lumineux | Info (texto)<br>Acción (lista) | `No`<br>`Sí` | Si la box tiene una tira LED |
| État Luminosité du bandeau LED<br>Luminosité du bandeau LED | Info (numérico)<br>Acción (deslizador) | `No`<br>`Sí` | Si la box tiene una tira LED |
| État du bandeau de LED<br>Bandeau LED On / Off | Info (binario)<br>Acción (botón) | `No`<br>`Sí` | Si la box tiene una tira LED |
| Planning LED activé<br>Planning LED On / Off | Info (binario)<br>Acción (botón) | `No`<br>`Sí` | Si la box tiene una tira LED |
| Prochain changement du planning LED | Info (texto) | `Sí` | Si la box tiene una tira LED |

### Air Média

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_airmedia.png" alt="airmedia" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_airmedia.png" alt="Widget Air Média" width="200" /></p>

Box en modo router, y solo si la opción **Crear el equipo Air Média** está marcada en los ajustes.

| Comando | Tipo | Visible | Creación |
| --- | :---: | :---: | --- |
| Choix du Player AirMedia | Acción (lista) | `Sí` | Siempre |
| Choix du Média | Acción (lista) | `Sí` | Siempre |
| Envoyer URL | Acción (mensaje) | `Sí` | Siempre |
| Envoyer Mot de passe | Acción (mensaje) | `Sí` | Siempre |
| Start | Acción (botón) | `Sí` | Siempre |
| Stop | Acción (botón) | `Sí` | Siempre |
| Serveur AirMedia<br>Activer / Désactiver Serveur AirMedia | Info (binario)<br>Acción (botón) | `No`<br>`Sí` | Siempre |
| Mot de passe Serveur AirMedia | Acción (mensaje) | `Sí` | Siempre |

#### La ventana de envío Air Média

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_airmedia.png" alt="Ventana Air Média" width="800" /></p>

Para reproducir un medio en un Player, una ventana permite elegir el archivo:

- **Disco de la Freebox**: recorrer las carpetas y archivos del disco de la box (botón **Carpeta superior** para subir), luego **Elegir un archivo**.
- **Desde este dispositivo**: enviar un archivo desde el dispositivo actual, dentro del límite del **tamaño máximo** indicado.
- Botón **Enviar** para iniciar la reproducción.

> Un archivo demasiado grande o de un tipo no compatible se rechaza (mensaje «Archivo demasiado grande» o «Envío imposible»).

### Dispositivos conectados y Dispositivos conectados Wifi de invitados

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_network.png" alt="network" width="40" /> <img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_networkwifiguest.png" alt="networkwifiguest" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_network.png" alt="Widget Dispositivos conectados" width="200" /></p>

Box en modo router. Un comando por dispositivo: ver la parte **El widget de los dispositivos conectados** más abajo.

| Comando | Tipo | Visible | Creación |
| --- | :---: | :---: | --- |
| Rechercher les nouveaux appareils | Acción (botón) | `Sí` | Siempre |
| _Nombre del dispositivo_ | Info (binario) | `Según la opción` | Uno por dispositivo (presencia en la red) |

### Disco duro

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_disk.png" alt="disk" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_disk.png" alt="Widget Disco duro" width="200" /></p>

Solo si hay un disco presente y activo.

| Comando | Tipo | Visible | Creación |
| --- | :---: | :---: | --- |
| Disque [_número de serie_] Temperature | Info (numérico) | `Sí` | Si la box da la temperatura del disco |
| Disque [_número de serie_] Tourne | Info (binario) | `Sí` | Si el disco tiene número de serie |
| _Nombre de la partición_ - _tipo_ - _sistema de archivos_ | Info (numérico) | `Sí` | Una por partición (ocupación) |
| Raid _nom_ state | Info (texto) | `Sí` | Uno por RAID |
| Raid _nom_ sync_action | Info (texto) | `Sí` | Uno por RAID |
| Raid _nom_ degraded | Info (binario) | `Sí` | Uno por RAID |
| État Rôle Disque _número de serie_ | Info (texto) | `Sí` | Uno por disco del RAID |

### Caudales Freebox

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_connexion.png" alt="connexion" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_connexion.png" alt="Widget Caudales Freebox" width="200" /></p>

Siempre creado.

| Comando | Tipo | Visible | Creación |
| --- | :---: | :---: | --- |
| Débit descendant | Info (numérico) | `Sí` | Siempre |
| Débit montant | Info (numérico) | `Sí` | Siempre |
| Débit descendant (max) | Info (numérico) | `Sí` | Siempre |
| Débit montant (max) | Info (numérico) | `Sí` | Siempre |
| Reçu | Info (numérico) | `Sí` | Siempre |
| Émis | Info (numérico) | `Sí` | Siempre |
| Type de connexion | Info (texto) | `Sí` | Siempre |
| État de la connexion | Info (texto) | `Sí` | Siempre |
| IPv4 | Info (texto) | `Sí` | Siempre |
| IPv6 | Info (texto) | `Sí` | Siempre |
| Réponse Ping | Info (binario) | `Sí` | Siempre |
| Proxy Wake on Lan | Info (binario) | `Sí` | Siempre |
| Type de connexion Fibre | Info (texto) | `Sí` | Conexión de fibra, si la box da el tipo de enlace |
| Module Fibre présent | Info (binario) | `Sí` | Conexión de fibra |
| Signal Fibre présent | Info (binario) | `Sí` | Conexión de fibra |
| État Alimentation | Info (binario) | `Sí` | Conexión de fibra |
| Puissance transmise | Info (numérico) | `Sí` | Conexión de fibra |
| Puissance reçue | Info (numérico) | `Sí` | Conexión de fibra |
| Débit xDSL Descendant | Info (numérico) | `Sí` | Si la box tiene 4G |
| Débit xDSL Montant | Info (numérico) | `Sí` | Si la box tiene 4G |
| Débit xDSL Descendant (max) | Info (numérico) | `No` | Si la box tiene 4G |
| Débit xDSL Montant (max) | Info (numérico) | `No` | Si la box tiene 4G |
| État de la connexion xDSL 4G | Info (texto) | `Sí` | Si la box tiene 4G |

### Freeplug

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_freeplug.png" alt="freeplug" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_freeplug.png" alt="Widget Freeplug" width="200" /></p>

Un equipo por Freeplug.

| Comando | Tipo | Visible | Creación |
| --- | :---: | :---: | --- |
| Redémarrer | Acción (botón) | `Sí` | Siempre |
| Rôle | Info (texto) | `Sí` | Siempre |
| Modèle | Info (texto) | `Sí` | Siempre |
| Statut Ethernet | Info (texto) | `Sí` | Siempre |
| Freeplug connecté | Info (texto) | `Sí` | Siempre |
| Débit réception | Info (numérico) | `Sí` | Siempre |
| Débit émission | Info (numérico) | `Sí` | Siempre |
| Vitesse Ethernet | Info (numérico) | `Sí` | Siempre |
| Ethernet full duplex | Info (binario) | `No` | Siempre |
| Branché sur la Freebox | Info (binario) | `Sí` | Siempre |
| Inactif depuis | Info (numérico) | `Sí` | Siempre |
| Réseau CPL | Info (texto) | `No` | Siempre |

### Gestión de red

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_management.png" alt="management" width="40" />

Box en modo router. Ver la parte **Gestión de red** más abajo.

| Comando | Tipo | Visible | Creación |
| --- | :---: | :---: | --- |
| Sélection Type de périphérique | Acción (lista) | `No` | Siempre |
| Sélection modification Appareil | Acción (lista) | `No` | Siempre |
| Choix IP | Acción (mensaje) | `No` | Siempre |
| Nom Appareil | Acción (mensaje) | `No` | Siempre |
| Commentaire | Acción (mensaje) | `No` | Siempre |
| Modifier Appareil | Acción (botón) | `No` | Siempre |
| Baux statiques | Info (texto) | `Sí` | Siempre |
| Début plage adresse IP | Info (texto) | `Sí` | Siempre |
| Fin plage adresse IP | Info (texto) | `Sí` | Siempre |
| Gateway IP | Info (texto) | `Sí` | Siempre |
| État Firewall IPv6 | Info (binario) | `Sí` | Siempre |
| Sélection du contrôle parental | Acción (lista) | `No` | Siempre |
| Sélection du filtrage MAC | Acción (lista) | `No` | Siempre |
| Redirections de ports actives | Info (texto) | `Sí` | Siempre |
| Activer redirection de port<br>Désactiver redirection de port | Acción (lista)<br>Acción (lista) | `Sí`<br>`Sí` | Siempre |
| Connexions entrantes actives | Info (texto) | `Sí` | Siempre |
| Activer connexion entrante<br>Désactiver connexion entrante | Acción (lista)<br>Acción (lista) | `Sí`<br>`Sí` | Siempre |
| État DHCP Assignation IP fixe par machine<br>DHCP Assignation IP fixe par machine On / Off | Info (binario)<br>Acción (botón) | `No`<br>`Sí` | Siempre |
| État Forcer la réponse en broadcast<br>DHCP Forcer la réponse en broadcast On / Off | Info (binario)<br>Acción (botón) | `No`<br>`Sí` | Siempre |
| État Ignorer les requêtes hors de la plage<br>DHCP Ignorer les requêtes hors de la plage On / Off | Info (binario)<br>Acción (botón) | `No`<br>`Sí` | Siempre |
| Sélection appareil connecté | Acción (lista) | `No` | Siempre |

### Recursos compartidos de red

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_netshare.png" alt="netshare" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_netshare.png" alt="Widget Recursos compartidos de red" width="200" /></p>

Siempre creado.

| Comando | Tipo | Visible | Creación |
| --- | :---: | :---: | --- |
| Partage Imprimante<br>Activer / Désactiver Partage Imprimante | Info (binario)<br>Acción (botón) | `No`<br>`Sí` | Siempre |
| Partage de fichiers Windows<br>Activer / Désactiver Partage de fichiers Windows | Info (binario)<br>Acción (botón) | `No`<br>`Sí` | Siempre |
| Partage de fichiers Mac<br>Activer / Désactiver Partage de fichiers Mac | Info (binario)<br>Acción (botón) | `No`<br>`Sí` | Siempre |
| Partage FTP<br>Activer / Désactiver Partage FTP | Info (binario)<br>Acción (botón) | `No`<br>`Sí` | Siempre |
| Activer SMB2 - SMB3<br>Activer / Désactiver Activer SMB2 - SMB3 | Info (binario)<br>Acción (botón) | `No`<br>`Sí` | Siempre |
| Mot de passe<br>Activer / Désactiver Mot de passe | Info (binario)<br>Acción (botón) | `No`<br>`Sí` | Siempre |
| Autoriser les accès invité<br>Activer / Désactiver Autoriser les accès invité | Info (binario)<br>Acción (botón) | `No`<br>`Sí` | Siempre |
| Serveur TFTP<br>Activer / Désactiver Serveur TFTP | Info (binario)<br>Acción (botón) | `No`<br>`Sí` | Siempre |
| Workgroup | Info (texto) | `No` | Siempre |
| Nom Utilisateur | Info (texto) | `No` | Siempre |
| Icône finder<br>Choix Icône finder | Info (texto)<br>Acción (lista) | `No`<br>`Sí` | Siempre |
| Utilisateur Mac | Info (texto) | `No` | Siempre |

### Player

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_player.png" alt="player" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_player.png" alt="Widget Player" width="200" /></p>

Un equipo por Player.

> **Es imprescindible que el Player esté encendido y no en reposo prolongado (Revolution) durante la búsqueda**, de lo contrario solo se crean los comandos **Siempre**.
>
> Los Player mini4K/POP están disponibles pero no informan de su estado.

| Comando | Tipo | Visible | Creación |
| --- | :---: | :---: | --- |
| MAC | Info (texto) | `No` | Siempre |
| Type | Info (texto) | `No` | Siempre |
| Modèle | Info (texto) | `No` | Siempre |
| Version | Info (texto) | `No` | Si se conoce la versión de la API del Player |
| État | Info (texto) | `Sí` | Si el Player devuelve su estado durante la búsqueda |
| Nom de la chaîne | Info (texto) | `Sí` | Si el Player devuelve su estado durante la búsqueda |
| Numéro de chaîne<br>Choix de la chaîne | Info (numérico)<br>Acción (deslizador) | `No`<br>`Sí` | Si el Player devuelve su estado durante la búsqueda |
| Nom Application<br>Lancer Application | Info (texto)<br>Acción (lista) | `No`<br>`Sí` | Si el Player devuelve su estado durante la búsqueda |
| État du player<br>Contrôle player | Info (texto)<br>Acción (lista) | `Sí`<br>`Sí` | Si el Player devuelve su estado durante la búsqueda |
| Sous-titres | Info (binario) | `No` | Si el Player devuelve su estado durante la búsqueda |
| Volume<br>Choix du Volume | Info (numérico)<br>Acción (deslizador) | `No`<br>`Sí` | Si el Player devuelve su estado durante la búsqueda |
| Mute<br>Mute On / Off | Info (binario)<br>Acción (botón) | `No`<br>`Sí` | Si el Player devuelve su estado durante la búsqueda |
| Redémarrage | Acción (botón) | `Sí` | Si el Player devuelve su estado durante la búsqueda |
| Touche télécommande | Acción (lista) | `Sí` | Si el Player devuelve su estado durante la búsqueda |
| Adresse IPV4 du player | Info (texto) | `No` | Solo con la box en modo router |
| Disponible sur le réseau | Info (binario) | `Sí` | Siempre |
| Disponible depuis le | Info (texto) | `Sí` | Siempre |
| API Disponible | Info (binario) | `Sí` | Siempre |

#### El mando a distancia del Player

Las teclas del mando a distancia del widget (y el comando **Touche télécommande**) se envían al Player de dos maneras:

| Método | Cuándo | Ajuste |
| --- | --- | --- |
| HID | Campo **Código del mando a distancia de red** vacío (por defecto) | Ninguno: la dirección del mando la encuentra automáticamente el plugin (box en modo router) |
| HTTP | Campo **Código del mando a distancia de red** rellenado | Código de 8 cifras del Player |

Para utilizar el método HTTP:

1. En el Player, ir a **Ajustes > Sistema > Información** y anotar el **Código del mando a distancia de red** (8 cifras)
2. En Jeedom, abrir **Plugins > Comunicación > Freebox OS**, luego el equipo del Player
3. En la pestaña **Equipo**, parte **Parámetros específicos**, introducir el código en el campo **Código del mando a distancia de red**
4. Hacer clic en **Guardar**

Para volver al método HID, vaciar el campo y guardar.

> El método HTTP funciona como el verdadero mando a distancia del Player: conviene probarlo si una aplicación no reacciona a las teclas enviadas por el método HID.
>
> Algunas teclas solo están disponibles con uno de los dos métodos: en ese caso, un mensaje lo indica en el log.

El método utilizado se ve en el log del plugin (nivel Debug), en cada tecla enviada: `[Télécommande HID] Touche ...` o `[Télécommande HTTP] Touche ...`.

### Sistema

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_system.png" alt="system" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_system.png" alt="Widget Sistema" width="200" /></p>

Siempre creado.

| Comando | Tipo | Visible | Creación |
| --- | :---: | :---: | --- |
| Nom Freebox | Info (texto) | `Sí` | Siempre |
| Mode Freebox | Info (texto) | `Sí` | Siempre |
| IP | Info (texto) | `Sí` | Siempre |
| Freebox firmware version | Info (texto) | `Sí` | Siempre |
| MAC | Info (texto) | `No` | Siempre |
| Modèle de Freebox | Info (texto) | `Sí` | Siempre |
| Allumée depuis | Info (texto) | `Sí` | Siempre |
| Board name | Info (texto) | `No` | Siempre |
| Numéro de série | Info (texto) | `No` | Siempre |
| Statut du disque | Info (texto) | `Sí` | Siempre |
| Info mise à jour Freebox Server | Info (texto) | `No` | Siempre |
| Type de Freebox | Info (texto) | `Sí` | Siempre |
| Type de Wifi | Info (texto) | `No` | Siempre |
| Langue de la Box<br>Choix Langue | Info (texto)<br>Acción (lista) | `Sí`<br>`Sí` | Siempre |
| Mode Standby disponible | Info (binario) | `No` | Si la box gestiona el modo de reposo |
| État Mode de veille<br>Mode de veille Planning On / Off | Info (binario)<br>Acción (botón) | `No`<br>`Sí` | Si la box gestiona el modo de reposo |
| État Type de mise en veille<br>Choix Type de mise en veille | Info (texto)<br>Acción (lista) | `Sí`<br>`Sí` | Si la box gestiona el modo de reposo |
| Mode Veille Wifi | Info (binario) | `No` | Si la box gestiona el Eco-WiFi |
| Support USB3 | Info (texto) | `Sí` | Si la box da el estado del USB3 |
| Redémarrage | Acción (botón) | `Sí` | Siempre |
| _nom_ | Info (numérico) | `Sí` | Una por sonda de temperatura |
| _nom_ | Info (numérico) | `Sí` | Uno por ventilador |
| _nom_ | Info (numérico) | `Sí` | Uno por sensor |
| Slot _n°_ - _type_ | Info (binario) | `No` | Una por ranura de tarjeta de extensión |
| État 4G<br>4G On / Off | Info (binario)<br>Acción (botón) | `No`<br>`Sí` | Si hay una tarjeta 4G presente |
| État du réseau 4G | Info (texto) | `Sí` | Si hay una tarjeta 4G presente |
| État de la radio 4G | Info (binario) | `Sí` | Si hay una tarjeta 4G presente |

### Descargas

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_downloads.png" alt="downloads" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_downloads.png" alt="Widget Descargas" width="200" /></p>

Box en modo router, y solo si hay un disco presente y activo.

| Comando | Tipo | Visible | Creación |
| --- | :---: | :---: | --- |
| Nb de tâche(s) | Info (numérico) | `Sí` | Siempre |
| Nb de tâche(s) active(s) | Info (numérico) | `Sí` | Siempre |
| Nb de tâche(s) en extraction | Info (numérico) | `Sí` | Siempre |
| Nb de tâche(s) en réparation | Info (numérico) | `Sí` | Siempre |
| Nb de tâche(s) en vérification | Info (numérico) | `Sí` | Siempre |
| Nb de tâche(s) en attente | Info (numérico) | `Sí` | Siempre |
| Nb de tâche(s) en erreur | Info (numérico) | `Sí` | Siempre |
| Nb de tâche(s) stoppée(s) | Info (numérico) | `Sí` | Siempre |
| Nb de tâche(s) terminée(s) | Info (numérico) | `Sí` | Siempre |
| Nb de flux RSS | Info (numérico) | `Sí` | Siempre |
| Nb de flux RSS non lus | Info (numérico) | `Sí` | Siempre |
| État connexion | Info (binario) | `Sí` | Siempre |
| État Planning | Info (binario) | `Sí` | Siempre |
| Téléchargement en cours | Info (numérico) | `Sí` | Siempre |
| Vitesse réception | Info (numérico) | `Sí` | Siempre |
| Vitesse émission | Info (numérico) | `Sí` | Siempre |
| Mode Téléchargement<br>Choix Mode Téléchargement | Info (texto)<br>Acción (lista) | `Sí`<br>`Sí` | Siempre |
| Start Téléchargement | Acción (botón) | `Sí` | Siempre |
| Stop Téléchargement | Acción (botón) | `Sí` | Siempre |

### Teléfono

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_phone.png" alt="phone" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_phone.png" alt="Widget Teléfono" width="200" /></p>

Siempre creado. Las llamadas son las de las últimas 24 h.

| Comando | Tipo | Visible | Creación |
| --- | :---: | :---: | --- |
| Nb Manqués | Info (numérico) | `Sí` | Siempre |
| Liste Manqués | Info (texto) | `Sí` | Siempre |
| Nb Reçus | Info (numérico) | `Sí` | Siempre |
| Liste Reçus | Info (texto) | `Sí` | Siempre |
| Nb Manqués (nouveau) | Info (numérico) | `No` | Siempre |
| Liste Manqués (nouveau) | Info (texto) | `No` | Siempre |
| Nb Reçus (nouveau) | Info (numérico) | `No` | Siempre |
| Liste Reçus (nouveau) | Info (texto) | `No` | Siempre |
| Nb Émis | Info (numérico) | `Sí` | Siempre |
| Liste Émis | Info (texto) | `Sí` | Siempre |
| Vider le journal des appels | Acción (botón) | `Sí` | Siempre |
| Tout marquer comme lu | Acción (botón) | `Sí` | Siempre |
| Nb de messages vocaux | Info (numérico) | `Sí` | Siempre |
| Liste des messages vocaux | Info (texto) | `No` | Siempre |
| Liste des messages vocaux (nouveau) | Info (texto) | `No` | Siempre |
| Effacer tous les messages vocaux | Acción (botón) | `Sí` | Siempre |
| Marquer tous les messages vocaux comme lus | Acción (botón) | `Sí` | Siempre |
| Nb Contacts | Info (numérico) | `Sí` | Si se concede el derecho «Acceso a los contactos» |
| Liste des contacts | Info (texto) | `Sí` | Si se concede el derecho «Acceso a los contactos» |

#### Los contactos

Los contactos son los del directorio de la Freebox (el de los teléfonos de la box). Requieren el derecho **«Acceso a los contactos»** de la aplicación en Freebox OS: este derecho es opcional, se comprueba durante el emparejamiento (paso «Derechos»). Los comandos **Nb Contacts** y **Liste des contacts** los crea el escaneo de los equipos estándar solo si este derecho está concedido; si se retira después, se eliminan en el siguiente escaneo.

- **Widget**: la parte **Contactos** muestra el número de contactos y su lista (nombre y números); un clic en la línea la despliega
- **Ventana «Contactos de la Freebox»** (Dashboard): el botón <i class="fas fa-address-book"></i> de la parte **Contactos** abre la lista completa, con una búsqueda por nombre o por número, la adición de un contacto (nombre, apellidos, empresa, número y tipo) y la eliminación de un contacto, previa confirmación

> La adición y la eliminación están reservadas a los administradores. Los demás usuarios solo ven la lista.

### VM

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_vm.png" alt="VM" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_VM.png" alt="Widget VM" width="200" /></p>

Un equipo por VM, solo si la box es compatible.

| Comando | Tipo | Visible | Creación |
| --- | :---: | :---: | --- |
| Statut | Info (texto) | `Sí` | Siempre |
| Start | Acción (botón) | `Sí` | Siempre |
| Arrêt propre (ACPI) | Acción (botón) | `Sí` | Siempre |
| Arrêt forcé | Acción (botón) | `Sí` | Siempre |
| Redémarrer | Acción (botón) | `Sí` | Siempre |
| CPU(s) | Info (numérico) | `Sí` | Siempre |
| MAC | Info (texto) | `No` | Siempre |
| Mémoire | Info (numérico) | `Sí` | Siempre |
| USB | Info (texto) | `Sí` | Siempre |
| Écran virtuel | Info (binario) | `Sí` | Siempre |
| Nom | Info (texto) | `No` | Siempre |
| Type de disque | Info (texto) | `No` | Siempre |
| OS | Info (texto) | `No` | Siempre |
| cloudinit_hostname | Info (texto) | `No` | Siempre |
| cloud-init_user-data | Info (texto) | `No` | Siempre |
| Adresse IP | Info (texto) | `Sí` | Siempre |
| cloud-init | Info (binario) | `No` | Siempre |
| Chemin du disque | Info (texto) | `No` | Siempre |
| Chemin du CD-ROM | Info (texto) | `No` | Siempre |
| Mémoire utilisée (VM) | Info (numérico) | `Sí` | Siempre |
| Mémoire totale (VM) | Info (numérico) | `Sí` | Siempre |
| vCPU utilisés (VM) | Info (numérico) | `Sí` | Siempre |
| vCPU au total (VM) | Info (numérico) | `Sí` | Siempre |
| USB utilisé par une VM | Info (binario) | `No` | Siempre |

### Cliente VPN

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_vpn_client.png" alt="vpn_client" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_vpn_client.png" alt="Widget Cliente VPN" width="200" /></p>

Creado en modo router, solo si la box responde a la API del cliente VPN. Conexión de la box a un VPN externo (ajuste **Cliente VPN** de Freebox OS).

| Comando | Tipo | Visible | Creación |
| --- | :---: | :---: | --- |
| Client VPN activé | Info (binario) | `Sí` | Siempre |
| État de la connexion | Info (texto) | `Sí` | Siempre |
| Configuration active | Info (texto) | `Sí` | Siempre |
| Type de VPN | Info (texto) | `Sí` | Siempre |
| Adresse IP VPN | Info (texto) | `Sí` | Siempre |
| Débit descendant<br>Débit montant | Info (numérico, kB/s)<br>Info (numérico, kB/s) | `Sí`<br>`Sí` | Siempre |
| Dernière connexion | Info (texto) | `Sí` | Siempre |
| Dernière erreur | Info (texto) | `Sí` | Siempre |

**État de la connexion** y **Dernière erreur** contienen el código de la box (por ejemplo `up`, `down`, `authentication_failed`), utilizable en los escenarios; el widget los muestra traducidos.

> Solo lectura: ningún comando para activar o cambiar de configuración. La API VPN está marcada como inestable por Free, las acciones se añadirán cuando el plugin utilice el acceso HTTPS a la API. Las configuraciones del cliente (claves, contraseñas) nunca las lee el plugin.

### Servidor VPN

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_vpn_server.png" alt="vpn_server" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_vpn_server.png" alt="Widget Servidor VPN" width="200" /></p>

Creado en modo router, solo si la box responde a la API del servidor VPN (ajuste **Servidor VPN** de Freebox OS).

| Comando | Tipo | Visible | Creación |
| --- | :---: | :---: | --- |
| Connexions VPN | Info (numérico) | `Sí` | Siempre |
| Utilisateurs connectés | Info (texto) | `Sí` | Siempre |
| État _serveur_<br>Connexions _serveur_ | Info (texto)<br>Info (numérico) | `Sí`<br>`Sí` | Para cada servidor de la box: OpenVPN (enrutado), OpenVPN (bridge), WireGuard, PPTP, IPsec |

- **Connexions VPN**: número de conexiones autenticadas, en todos los servidores
- **Utilisateurs connectés**: una línea por conexión, por ejemplo `jean - WireGuard (203.0.113.5 → 192.168.27.65)` (usuario, servidor, IP de origen, IP asignada)
- **État _serveur_**: código de la box (`stopped`, `starting`, `started`, `stopping`, `error`), utilizable en los escenarios; el widget lo muestra traducido (Detenido, Iniciado...)

> Solo lectura: ningún comando para iniciar o detener un servidor, ni para desconectar a un usuario. La API VPN está marcada como inestable por Free, las acciones se añadirán cuando el plugin utilice el acceso HTTPS a la API.

### Wifi

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_wifi.png" alt="wifi" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_wifi.png" alt="Widget Wifi" width="200" /></p>

Box en modo router.

| Comando | Tipo | Visible | Creación |
| --- | :---: | :---: | --- |
| État Wifi<br>Wifi On / Off | Info (binario)<br>Acción (botón) | `No`<br>`Sí` | Siempre |
| Redémarrer le Wifi | Acción (botón) | `Sí` | Siempre |
| État Planning<br>Wifi Planning On / Off | Info (binario)<br>Acción (botón) | `No`<br>`Sí` | Si la box no gestiona el modo de reposo (antigua planificación Wifi) |
| État WPS<br>Wifi Session WPS (toutes les sessions) Off | Info (binario)<br>Acción (botón) | `No`<br>`Sí` | Siempre |
| Liste MAC Blanche | Info (texto) | `Sí` | Siempre |
| Liste MAC Noire | Info (texto) | `Sí` | Siempre |
| État Mode filtrage MAC<br>Choix Mode filtrage MAC | Info (texto)<br>Acción (lista) | `Sí`<br>`Sí` | Siempre |
| Support Mode Éco-WiFi | Info (binario) | `No` | Si la box gestiona el Eco-WiFi |
| État Mode Éco-WiFi<br>Mode Éco-WiFi On / Off | Info (binario)<br>Acción (botón) | `No`<br>`Sí` | Si la box gestiona el Eco-WiFi |
| État Mode Steering Wifi<br>Choix Mode Steering Wifi | Info (numérico)<br>Acción (lista) | `No`<br>`Sí` | API Freebox v16 y posterior |
| État Wifi _nom_ | Info (texto) | `No` | Una por tarjeta Wifi |
| Liste appareils connectés sur le Wifi _nom_ | Info (texto) | `No` | Una por tarjeta Wifi |
| Wifi Session WPS (_nom du réseau_) On | Acción (botón) | `Sí` | Una por red Wifi |

### Búsqueda de nuevos comandos

Para añadir los nuevos comandos de un equipo (nuevo dispositivo conectado, nuevo disco...), abrir el equipo y hacer clic en el botón **Búsqueda de comandos**.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_commandes.png" alt="Búsqueda de comandos" width="800" /></p>

> Para los equipos **Dispositivos conectados**, **Dispositivos conectados Wifi de invitados** y **Disco duro**, esta búsqueda también se hace automáticamente cada noche (1:02 h).

### La ventana «Planificación»

<!-- <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_planning.png" alt="Ventana Planificación" width="600" /></p> -->

Varios equipos disponen de una planificación semanal, que se abre con un botón dedicado en su widget: **Sistema** (modo de reposo), **Wifi**, **Descargas** y **Pantalla LCD** (tira LED). La ventana **Planificación** presenta una cuadrícula de 7 días (de lunes a domingo) donde se activan las franjas horarias:

- Casilla **Planificación activada**: una planificación desactivada solo se tiene en cuenta una vez activada.
- Botones **Cancelar** y **Aplicar** para guardar la cuadrícula.

> Solo lectura: las modificaciones están reservadas a los administradores.

## El control parental

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/eq_parental.png" alt="parental" width="40" />

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_parental.png" alt="Widget Control parental" width="200" /></p>

Haz clic en el botón **Escaneo - Control parental**; el plugin creará los equipos de los perfiles del control parental de la Freebox.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-user-shield" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Escaneo - Control parental</span></span></p>

Se crea un equipo por perfil, con los siguientes comandos:

| Comando | Tipo | Visible | Creación |
| --- | :---: | :---: | --- |
| État<br>Autoriser / Bloquer<br>Autoriser-Bloquer Temporairement | Info (texto)<br>Acción (botón)<br>Acción (lista) | `Sí`<br>`Sí`<br>`Sí` | Siempre |
| Vacances associées au profil | Info (texto) | `Sí` | Siempre |
| Appareils associés au profil | Info (texto) | `Sí` | Siempre |
| Pauses planifiées | Info (texto) | `Sí` | Siempre |
| Fin du mode temporaire | Info (numérico) | `Sí` | Siempre |
| Icône du profil | Acción (lista) | `Sí` | Siempre |

### La ventana «Planificación del control parental»

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_parental_planning.png" alt="Ventana Planificación del control parental" width="600" /></p>

Desde el equipo de un perfil, una ventana permite gestionar su planificación:

- **Vacances associées au profil**: planificación aplicada durante las vacaciones escolares, en una cuadrícula de 7 días.
- **Pauses planifiées**: lista de las pausas (nombre, horarios, días, activada). El botón **Añadir una pausa** crea una pausa (nombre, horarios, días), con los atajos **Todos los días**, **De lunes a viernes** y **El fin de semana**.

### El widget de los dispositivos conectados

Los equipos «Dispositivos conectados» y «Dispositivos conectados Wifi de invitados» tienen un widget dedicado en el Dashboard y en el móvil. Está activado por defecto y se puede desactivar con la casilla **«Plantilla de widget»** de la configuración avanzada del equipo.

> - Los dispositivos se agrupan por categoría (Ordenadores y dispositivos móviles, Red, Multimedia, Hogar, Otros), con el número de dispositivos conectados
> - Solo aparecen los dispositivos cuyo comando está visible. Con la opción **«Mostrar solo los conectados»**, los dispositivos desconectados se ocultan pero siguen contando en el total de su categoría
> - En el Dashboard, un clic en un dispositivo abre la ventana «Herramienta de red»

## Gestión de red

Este equipo permite, para cada dispositivo de la red:

> - Asignar, modificar o eliminar una dirección IP fija
> - Añadir, quitar o cambiar de lista del filtrado MAC (Wifi)
> - Añadir, quitar o cambiar de perfil del control parental
> - Modificar el nombre y el tipo de dispositivo
> - Despertar el dispositivo (Wake on LAN)
> - Activar o desactivar las opciones DHCP
> - Activar o desactivar una redirección de puerto existente desde un escenario (o en la ventana «Herramienta de red» de un dispositivo)
> - Activar o desactivar las conexiones entrantes de la box: acceso remoto a Freebox OS, FTP, BitTorrent... (también desde un escenario)

### El widget

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/widget_eq_management.png" alt="Widget Gestión de red" width="280" /></p>

Hay un widget dedicado disponible en el Dashboard y en el móvil. Está activado por defecto y se puede desactivar con la casilla **«Plantilla de widget»** de la configuración avanzada del equipo.

- **Dispositivo**: buscar el dispositivo por su nombre, su dirección MAC o su dirección IP, luego elegirlo en la lista
  > La información del dispositivo se lee en directo: conexión, dirección MAC, IP, IP fija, perfil del control parental y lista del filtrado MAC
- **Acción**: elegir la acción, aparecen los campos útiles, rellenados previamente con los valores actuales del dispositivo
- **Aplicar**: envía la modificación a la Freebox
  > Se pide una confirmación antes de cambiar de perfil parental, de lista del filtrado MAC o de reemplazar una IP fija
- **Opciones DHCP**: un interruptor por opción
- **Conexiones entrantes**: en el Dashboard, un botón muestra el número de servicios activos y abre la ventana «Conexiones entrantes»; en la aplicación móvil, un interruptor por servicio de la box (nombre, protocolo y puerto)
- **Tráfico de los dispositivos** (Dashboard): un botón abre la ventana «Tráfico de los dispositivos» (ver más abajo)
- **Modo de red** (Dashboard): un botón **modo de red** abre la ventana «Modo de red» (ver más abajo)

Los interruptores cambian en cuanto se ejecuta el comando, luego siguen el estado releído en la box.

El tipo de dispositivo se puede modificar al mismo tiempo que cualquier acción.

### Las acciones

Todas las acciones se hacen de la misma manera (escenario o comandos del equipo):

1. **Sélection appareil connecté**: elegir el dispositivo
2. **Sélection modification Appareil**: elegir la acción
3. Rellenar los comandos útiles para la acción (ver más abajo)
4. **Modifier Appareil**: envía la modificación a la Freebox

> Las elecciones se borran después de **Modifier Appareil**: cada ejecución debe reenviar todas las elecciones útiles.

| Acción | Comandos a rellenar |
| --- | --- |
| **IP fija: Añadir / Eliminar / Modificar** | **Choix IP**: dirección IP del dispositivo, o `none` para eliminar la IP fija<br>**Commentaire** (opcional) |
| **Filtrado MAC: Añadir / Eliminar / Cambiar de lista** | **Sélection du filtrage MAC**: Lista blanca, Lista negra o Ninguna lista<br>**Commentaire** (opcional) |
| **Perfil Parental: Añadir / Eliminar / Cambiar de perfil** | **Sélection du contrôle parental**: el perfil, o Ningún perfil |
| **Modificar el nombre / tipo del dispositivo** | **Nom Appareil**: vacío para mantener el nombre actual<br>**Sélection Type de périphérique** |
| **Wake on LAN** | **Commentaire**: contraseña (opcional) |

- **Sélection Type de périphérique** se puede añadir a todas las acciones: el tipo se modifica al mismo tiempo.
- Con la acción **IP fija**, dejar **Choix IP** vacío y elegir un tipo modifica solo el tipo.
- Un dispositivo pertenece a una sola **lista** del filtrado MAC y a un solo **perfil** del control parental: añadirlo a otra lista o a otro perfil lo retira automáticamente del anterior.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_ip_fixe.png" alt="Modificación IP" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_type.png" alt="Modificación de los equipos" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_filtrage.png" alt="Modificación de los equipos" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_wol.png" alt="Modificación de los equipos" width="800" /></p>

### Las opciones DHCP

Cada opción DHCP tiene un comando info (**État …**) y dos comandos acción **… On** y **… Off**, para activarla o desactivarla:

> - DHCP Assignation IP fixe par machine
> - DHCP Forcer la réponse en broadcast
> - DHCP Ignorer les requêtes hors de la plage

El equipo también muestra el rango de direcciones del DHCP (**Début plage adresse IP**, **Fin plage adresse IP**), la puerta de enlace (**Gateway IP**), el estado del firewall IPv6 (**État Firewall IPv6**: Activo o Inactivo, en el Dashboard encima del botón **Ver y modificar la configuración IPv6**, en el móvil en la cabecera) y el número de IP fijas (**Baux statiques**).

El comando **Rafraîchir** actualiza el equipo: listas, IP fijas, perfiles, opciones DHCP y redirecciones de puertos.

### El tráfico de los dispositivos

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_management_trafic.png" alt="Ventana Tráfico de los dispositivos" width="800" /></p>

En el Dashboard, el botón **Ver el tráfico de los dispositivos** del widget **Gestión de red** abre una ventana con todos los dispositivos de la red local y del Wifi de invitados:

| Columna | Contenido |
| --- | --- |
| **Dispositivo** | Nombre del dispositivo, seguido de su dirección IPv4 |
| **Conexión** | Wifi o Ethernet («invitado» para el Wifi de invitados) |
| **Recibido** | Datos recibidos por el dispositivo |
| **Enviado** | Datos enviados por el dispositivo |

La lista se ordena por datos recibidos (de mayor a menor). Un clic en un título de columna cambia el orden. La zona de búsqueda filtra por nombre o dirección IP, la casilla **Solo dispositivos conectados** oculta los dispositivos desconectados (mostrados atenuados), y el botón de actualización relee los contadores.

> Son los contadores de la box: se reinician a cero cuando un dispositivo se reconecta o cambia de punto de acceso. La ventana no registra nada (ni comando ni historial).

### La configuración IPv6

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_management_IPV6.png" alt="Ventana Configuración IPv6" width="800" /></p>

En el Dashboard, el botón **Ver y modificar la configuración IPv6** del widget **Gestión de red** abre la ventana **Conexión a Internet / Configuración IPv6**, con las mismas pestañas que Freebox OS:

| Pestaña | Contenido |
| --- | --- |
| **General** | Dirección IPv6 de enlace local (oculta, haz clic en el ojo para mostrarla), **Activar el firewall IPv6**, **Firewall sobre los prefijos secundarios** (solo si el firewall IPv6 está activado), y la delegación de prefijo: cada prefijo (oculto, haz clic en el ojo para mostrarlo) con su **Next Hop** |
| **DHCPv6** | **Activar el servidor DHCPv6** |
| **DNS IPv6** | **Forzar el uso de servidores DNS IPv6 personalizados**, con los servidores DNS IPv6 primario y secundario |

Las modificaciones están reservadas a los administradores. Un interruptor se envía a la Freebox en cuanto se hace clic, como en las demás ventanas del plugin. Los **Next Hop** y los servidores DNS IPv6 se envían con el botón **Aplicar** (para forzar servidores DNS IPv6 personalizados: activar el interruptor, introducir los servidores, luego **Aplicar**). La ventana muestra después los valores releídos en la box. Los demás usuarios ven la configuración sin poder modificarla.

> - Un **Next Hop** en el primer prefijo: deja de ser anunciado por la Freebox en tu red, los dispositivos en IPv6 dejan de funcionar sin un router que gestione este prefijo.
> - El servidor **DHCPv6**: algunos dispositivos Android pueden perder su conexión IPv6.
> - Las direcciones introducidas (Next Hop, servidores DNS) deben ser direcciones IPv6 válidas, o quedar vacías.

El comando **État Firewall IPv6** se actualiza con el comando **Rafraîchir** y después de cada modificación en la ventana.

### La ventana «Modo de red»

<!-- <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_management_lan.png" alt="Ventana Modo de red" width="600" /></p> -->

En el Dashboard, el botón **modo de red** del widget **Gestión de red** abre una ventana que resume la configuración de red de la box, agrupada como en Freebox OS:

| Parte | Contenido |
| --- | --- |
| **Modo de red** | Modo (router o bridge), dirección IP del Freebox Server, dominio local |
| **Nombre de host** | Nombre del Freebox Server, nombre DNS, nombre mDNS, nombre Netbios |
| **Servidor DHCP** | Activar el servidor DHCP, asignación fija por máquina, forzar la respuesta en broadcast, ignorar las peticiones fuera del rango, inicio y fin del rango de direcciones |
| **DNS** | Servidor(es) DNS |
| **Arranque por TFTP** | Servidor TFTP, archivo de arranque |
| **Lista de opciones DHCP** | Tabla Opción / Valor (o «Ninguna opción») |

> Los ajustes modificables están reservados a los administradores.

### Las redirecciones de puertos

Una redirección de puerto existente se puede activar o desactivar en la ventana «Herramienta de red» de un dispositivo conectado (pestaña **Gestión de puertos**, columna **Activar**) o desde un escenario, con los comandos del equipo **Gestión de red**:

| Comando | Función |
| --- | --- |
| **Activer redirection de port** | Activa la redirección elegida en la lista |
| **Désactiver redirection de port** | Desactiva la redirección elegida en la lista |
| **Redirections de ports actives** | Nombres de las redirecciones activadas, separados por comas (vacío si no hay ninguna) |

Cada redirección se nombra con su comentario, seguido del protocolo, del puerto del lado de Internet y del dispositivo de destino: `Serveur web (TCP 8080 → 192.168.1.10:80)`. Sin comentario, solo se muestra la parte entre paréntesis: `TCP 8080 → 192.168.1.10:80`. Este nombre también se muestra en la ventana «Herramienta de red», columna **Nombre en los escenarios**.

En un escenario:

1. Añadir una acción y elegir el comando **Activer redirection de port** (o **Désactiver redirection de port**) del equipo **Gestión de red**
2. Elegir la redirección en la lista
3. Para probar el estado de una redirección, utilizar la info **Redirections de ports actives** en una condición, por ejemplo: `#[Objet][Gestion réseau][Redirections de ports actives]# matches "/Serveur web/"` (sustituir Objet por el objeto del equipo)

> Las redirecciones deben crearse primero en la Freebox o desde la ventana «Herramienta de red»: estos comandos activan o desactivan una redirección existente, no la crean.
>
> Los comandos no están en la ventana «Herramienta de red»: se encuentran en la pestaña **Comandos** del equipo **Gestión de red**, después de **Sélection du filtrage MAC**. No se muestran en el widget.
>
> La lista de redirecciones se actualiza en cada actualización del equipo **Gestión de red** y después de cada modificación hecha desde la ventana «Herramienta de red». Modificar el comentario de una redirección cambia su nombre: volver a seleccionarla en el escenario.
>
> El plugin debe tener el derecho **«Modificación de los ajustes de la Freebox»** (ver la parte Emparejamiento).
>
> Después de actualizar el plugin, volver a lanzar la búsqueda de los equipos estándar para crear estos comandos.

### Las conexiones entrantes

Las conexiones entrantes son los servicios de la box accesibles desde Internet (pestaña **Conexiones entrantes** de la gestión de puertos en Freebox OS): acceso remoto a Freebox OS, FTP, BitTorrent...

| Comando | Función |
| --- | --- |
| **Activer connexion entrante** | Activa el servicio elegido en la lista |
| **Désactiver connexion entrante** | Desactiva el servicio elegido en la lista |
| **Connexions entrantes actives** | Nombres de los servicios activados, separados por comas (vacío si no hay ninguno) |

Cada servicio se nombra con su nombre, seguido del protocolo y del puerto: `FTP (TCP 51318)`. Servicios conocidos del plugin: FTP, FTP pasivo, BitTorrent, BitTorrent DHT, Acceso remoto a Freebox OS (HTTP y HTTPS), VPN OpenVPN (enrutado y bridge), VPN WireGuard, VPN PPTP, VPN IPsec. Un servicio desconocido conserva el nombre dado por la box.

Los servicios no modificables en la box (por ejemplo PPTP e IPsec) no se ofrecen en los comandos.

En el Dashboard, el botón **Conexiones entrantes** del widget **Gestión de red** abre una ventana con la lista de servicios:

| Columna | Contenido |
| --- | --- |
| **Servicio** | Nombre del servicio (con el nombre técnico de la box debajo cuando el plugin lo conoce) |
| **Protocolo** | TCP, UDP... |
| **Puerto** | Puerto abierto en Internet |
| **En servicio** | Marca verde si el servicio se usa en este momento en la box (información, no modificable) |
| **Activo** | Interruptor: activa o desactiva el servicio de inmediato |

> Los servicios no modificables en la box tienen un interruptor atenuado. Para un usuario no administrador, la ventana es de solo lectura.

En un escenario, como para las redirecciones: elegir el comando **Activer connexion entrante** (o **Désactiver connexion entrante**) del equipo **Gestión de red**, luego el servicio en la lista. Para probar el estado: `#[Objet][Gestion réseau][Connexions entrantes actives]# matches "/FTP/"`.

> Los puertos de los servicios no los modifica el plugin: se cambian en Freebox OS.
>
> La lista se actualiza en cada actualización del equipo **Gestión de red**. El plugin debe tener el derecho **«Modificación de los ajustes de la Freebox»**. Después de actualizar el plugin, volver a lanzar la búsqueda de los equipos estándar para crear estos comandos.

### La ventana «Herramienta de red»

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modal_network_outil.png" alt="Ventana Herramienta de red" width="800" /></p>

Desde el widget de un dispositivo conectado, la ventana «Herramienta de red» permite también modificar el tipo, la IP fija, las listas blanca y negra, el perfil del control parental y despertar el dispositivo. Estas modificaciones pasan por el equipo «Gestión de red»: mismas reglas y mismas confirmaciones que el widget.

La tabla «Información del dispositivo» también muestra:

- **Conexión**: Wifi (red, banda, señal) o Ethernet con la velocidad del enlace, por ejemplo `Ethernet (2,5 Gb/s)`
- **Tráfico desde la conexión**: datos recibidos y enviados por el dispositivo, por ejemplo `Recibido 245,9 GB - Enviado 70,1 GB`
  > Estos contadores son los de la box: se reinician a cero cuando el dispositivo se reconecta o cambia de punto de acceso. El valor se lee al abrir la ventana (ni comando ni historial).

La pestaña **Gestión de puertos** (modo experto) lista las redirecciones de puertos del dispositivo:

| Columna | Contenido |
| --- | --- |
| ID | Identificador de la redirección en la Freebox |
| Activar | Interruptor: la redirección se activa o desactiva de inmediato |
| IP origen | IP autorizada a usar la redirección (vacío = todas) |
| Puerto de inicio / Puerto de fin | Puerto o rango de puertos del lado de Internet |
| Tipo | TCP o UDP |
| IP destino / Puerto de destino | Dispositivo y puerto que reciben la conexión |
| Comentarios | Comentario libre, usado en el nombre de la redirección |
| Nombre en los escenarios | Nombre de la redirección en las listas **Activer / Désactiver redirection de port** (solo lectura) |
| Botones | Icono de marca verde (**Aplicar**): envía los campos modificados de la fila; icono de papelera roja (**Eliminar**): elimina la redirección (previa confirmación). El nombre del botón aparece al pasar el ratón |

La última fila de la tabla permite añadir una redirección (icono **+**, botón **Añadir**): el puerto de inicio es obligatorio, la IP de destino es por defecto la del dispositivo.
> Si la IP de destino introducida no es la del dispositivo, se pide una confirmación: la redirección no se mostrará en la ventana de este dispositivo (se muestra en la ventana del dispositivo que tiene esa IP, y sigue disponible en los comandos de escenario).

La fila **DMZ** de la tabla «Información del dispositivo» activa o desactiva la DMZ de la box hacia este dispositivo:

- **Interruptor**: activado si la DMZ apunta a este dispositivo; un clic la activa hacia la dirección IPv4 del dispositivo o la desactiva, previa confirmación
- **Estado**: **Inactiva**, o **Activa hacia** la dirección de la DMZ (con «este dispositivo» si es el dispositivo de la ventana)

> La DMZ envía hacia una sola dirección todas las conexiones entrantes que no están ya redirigidas: el dispositivo queda directamente expuesto a Internet. Se pide una confirmación antes de la activación y antes de la desactivación, con la dirección anterior si la DMZ ya estaba activa hacia otro dispositivo.
>
> La DMZ es un ajuste de la box (una sola dirección para toda la red): se muestra en la ventana de cada dispositivo. La modificación está reservada a los administradores y requiere el derecho **«Modificación de los ajustes de la Freebox»**.

## Freebox Delta "Domótica"

La parte domótica de la Freebox Delta (Tiles, alarma, mando a distancia, cámaras, Home Adapters) se describe en la página dedicada: [Domótica]({{site.baseurl}}/plugin-freebox_os/es_ES/domotique).

## Tiempo de actualización (Cron) de los equipos

- Se puede modificar el Cron de actualización de cada equipo, por defecto:

  > Home Adapter, FREEBOX - Mando a distancia (Alarma), Control parental y Mis equipos salvo Disco duro = **cron ajustado a 5 minutos**
  >
  > Disco duro = **cron ajustado a 1 hora**
  >
  > Servidor VPN y Cliente VPN = **cron ajustado a 1 vez al día** (3:15 h)

- Este Cron permite actualizar los distintos comandos de tipo info; el equipo se actualiza automáticamente en caso de acción de un comando.
  > Los comandos de acción no se ven afectados por este Cron.
  >
  > Cuanto más corto es el tiempo, más carga habrá en el procesador de la Freebox.

- Para la **parte domótica** de la Freebox Delta: ver la página [Domótica]({{site.baseurl}}/plugin-freebox_os/es_ES/domotique).

## Motores de tareas

- **FreeboxPUT**: envía las acciones a la Freebox. Se inicia con el demonio.
- **Freebox_WebSocket**: recibe en directo los eventos de la Freebox (dispositivos conectados, VM). Se inicia con el demonio, solo si la box es compatible.
- **FreeboxGET**: actualiza los comandos info de la parte domótica (Freebox Delta). Se inicia con el demonio, solo si la opción **Actualización global de los Tiles** está marcada.
- **FreeboxUpdate**: aplica las modificaciones de los equipos 2 minutos después de una actualización del plugin, luego se elimina.

> La versión de la API de la Freebox la comprueba cada día la tarea diaria de Jeedom: la versión beta ya no tiene motor de tareas **FreeboxAPI**, ni **RefreshToken**.
