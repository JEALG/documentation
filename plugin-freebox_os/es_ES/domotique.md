# Complemento Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Freebox Delta "Domótica"

La Freebox Delta ofrece un pack de seguridad (alarma, detectores, mando a distancia, cámaras) y permite controlar algunos equipos domóticos conectados a la box (enchufes, persianas, iluminación...). La Freebox llama a estos equipos **Tiles**.

> Esta parte **solo está disponible en la Freebox Delta**. En las demás box, la tarjeta **Escaneo de los Tiles** del asistente de emparejamiento aparece en gris y el escaneo se detiene con un mensaje en el log.

## Ajustes

Los ajustes se hacen en el paso **Freebox Delta** del asistente de emparejamiento (ver la página [Emparejamiento]({{site.baseurl}}/plugin-freebox_os/es_ES/appairage)) y después hay que hacer clic en **Guardar**.

| Ajuste | Descripción |
| --- | --- |
| Actualización global de los Tiles | Casilla marcada: todos los equipos domóticos se actualizan juntos con un único cron. Casilla sin marcar: cada equipo se actualiza con su propio cron (ver **Tiempo de actualización** más abajo) |
| Habitaciones Freebox | Para cada habitación de la Freebox, elección del objeto Jeedom en el que se colocan sus equipos. **Objeto predeterminado del plugin**: se usa el objeto elegido en los ajustes del asistente |

> Se recomienda desactivar la opción **Actualización global de los Tiles** si tiene persianas con protocolo IO.
>
> La elección de las habitaciones se aplica a los equipos creados en los próximos escaneos de los Tiles: los equipos ya creados no se mueven.

## Creación de los equipos

Haga clic en el botón **_Scan - Tiles_** de la página del complemento (o en la tarjeta **Escaneo de los Tiles** del asistente de emparejamiento): se crearán los equipos y los comandos de los distintos equipos conectados.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-home" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Escaneo - Tiles</span></span></p>

Los equipos creados aparecen en la parte **Mis equipos Home - Tiles** de la página del complemento. Sus comandos dependen de lo que la Freebox devuelve para cada equipo.

| Equipo Freebox | Categoría Jeedom | Actualización por defecto |
| --- | --- | --- |
| Central de alarma, detectores de movimiento, detectores de apertura, teclado | Seguridad | Cada minuto |
| Mando a distancia de la alarma | Seguridad | Cada 5 minutos |
| Cámara | Seguridad | Cada 15 minutos |
| Iluminación | Luz | Cada 5 minutos |
| Otros equipos (enchufes, persianas, portales...) | Por defecto | Cada 5 minutos |

> La actualización por defecto solo se aplica si la opción **Actualización global de los Tiles** está sin marcar. Se puede cambiar en cada equipo.

### Home Adapters

El equipo **Home Adapters** (adaptadores domóticos de la Freebox) se crea vacío durante el escaneo.

Abra el equipo y haga clic en el botón **Búsqueda de comandos**: el complemento crea un comando info binario por adaptador.

> Los nuevos comandos también se añaden automáticamente cada noche.

## La alarma

### Estado de la alarma

El complemento indica el estado de la alarma mediante el comando **État de l'alarme**.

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

### Integración con el complemento Alarma

El sistema de alarma es compatible con Homebridge y la aplicación móvil: no hay que configurar nada.

Para permitir la integración con el complemento Alarma, se añaden dos comandos info:

| Comando | Tipo | Valor |
| --- | --- | --- |
| Actif | Info (binario) | 1 = alarma activada |
| Statut | Info (binario) | 1 = sirena activa |

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/alarme_dashboard.png" alt="Estado de la alarma" width="250" /></p>

### Estado del mando a distancia

El complemento indica el historial del mando a distancia: muestra la última acción hecha con el mando.

| Valor | Descripción |
| --- | --- |
| null o 0 | Sin estado |
| 1 | Alarma principal |
| 2 | Desactivación |
| 3 | Alarma secundaria |

## Las cámaras

Las cámaras de la Freebox se crean automáticamente en el **complemento Cámara**, si está instalado. Se muestra un mensaje al crear cada cámara.

## Tiempo de actualización

Desde la versión 20210507 del complemento, un cron de actualización global está activado por defecto para la parte de domótica (opción **Actualización global de los Tiles**).

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/cron_tiles.png" alt="Tiempo de actualización" width="800" /></p>

Si esta opción está desactivada, cada equipo se actualiza con su propio cron (ver la tabla de la parte **Creación de los equipos**).

> Cuanto más corto sea el tiempo, mayor será la carga de la CPU de la Freebox.

## Equipo no reconocido (Debug Tiles)

No todos los equipos están necesariamente integrados en el complemento, dada la evolución de la Freebox.

Para poder integrar los nuevos equipos, hay que:

1. Poner el complemento en modo debug
2. Reiniciar el demonio
3. Hacer clic en el botón **_Debug Tiles_** de la página del complemento

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-question-circle" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(115, 115, 115) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(115, 115, 115)">Debug Tiles</span></span></p>

Abra un tema en el community (si ningún tema trata ya esta petición) y proporcione la siguiente información:

- una captura de pantalla del equipo

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/tiles1.png" alt="Equipo tiles 1" width="800" /></p>

- una captura de pantalla de los comandos del equipo

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/tiles2.png" alt="Equipo tiles 2" width="800" /></p>

- los logs en forma de texto y no como captura de pantalla ([ver el párrafo **11** Formatez correctement](https://community.jeedom.com/t/comment-nous-aider-a-vous-aider-ou-comment-poser-une-bonne-question/34932)), por ejemplo:

```
    [2020-08-24 07:37:41][DEBUG] : ┌───────── Commande trouvée pour l'équipement FREEBOX : FREEBOX - Eclairage Canapé -- Pièce : Salon (Node ID 9)
[2020-08-24 07:37:41][DEBUG] : │ Label : Enclenché -- Name : switch_state
[2020-08-24 07:37:41][DEBUG] : │ Type (eq) : light -- Action (eq): intensity_picker
[2020-08-24 07:37:41][DEBUG] : │ Index : 0 -- Value Type : bool -- Access : rw
[2020-08-24 07:37:41][DEBUG] : │ Valeur actuelle :
[2020-08-24 07:37:41][DEBUG] : │ Range : ----- -- Range color : -
[2020-08-24 07:37:41][DEBUG] : │ Name: Etat -- Type : info -- LogicalID : 0 -- Template Widget / Ligne : core::light/0-- Type de générique : LIGHT_STATE -- Inverser : 0 -- Icône :  -- Min/Max : default/default
[2020-08-24 07:37:41][DEBUG] : │ No Repeat pour l'info avec le nom : Etat
[2020-08-24 07:37:41][DEBUG] : │ Name: On -- Type : action -- LogicalID : PB_On -- Template Widget / Ligne : core::light/1-- Type de générique : LIGHT_ON -- Inverser : 0 -- Icône :  -- Min/Max : default/default
[2020-08-24 07:37:41][DEBUG] : │ Name: Off -- Type : action -- LogicalID : PB_Off -- Template Widget / Ligne : core::light/0-- Type de générique : LIGHT_OFF -- Inverser : 0 -- Icône :  -- Min/Max : default/default
[2020-08-24 07:37:41][DEBUG] : └─────────
[2020-08-24 07:37:41][DEBUG] : ┌───────── Commande trouvée pour l'équipement FREEBOX : FREEBOX - Eclairage Canapé -- Pièce : Salon (Node ID 9)
[2020-08-24 07:37:41][DEBUG] : │ Label : Luminosité -- Name : luminosity
[2020-08-24 07:37:41][DEBUG] : │ Type (eq) : light -- Action (eq): intensity_picker
[2020-08-24 07:37:41][DEBUG] : │ Index : 2 -- Value Type : int -- Access : rw
[2020-08-24 07:37:41][DEBUG] : │ Valeur actuelle : 254
[2020-08-24 07:37:41][DEBUG] : │ Range : ----- -- Range color : -
[2020-08-24 07:37:41][DEBUG] : │ Name: Etat Luminosité -- Type : info -- LogicalID : 2 -- Template Widget / Ligne : /0-- Type de générique : LIGHT_COLOR -- Inverser : 0 -- Icône :  -- Min/Max : 0/255
[2020-08-24 07:37:41][DEBUG] : │ No Repeat pour l'info avec le nom : Etat Luminosité
[2020-08-24 07:37:41][DEBUG] : │ Name: Luminosité -- Type : action -- LogicalID : 2 -- Template Widget / Ligne : default/0-- Type de générique : LIGHT_SET_COLOR -- Inverser : 0 -- Icône :  -- Min/Max : 0/255
[2020-08-24 07:37:41][DEBUG] : └─────────
```
