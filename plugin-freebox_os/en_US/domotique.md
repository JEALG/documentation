# Freebox_OS Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Freebox Delta "Home automation"

The Freebox Delta provides a security pack (alarm, sensors, remote control, cameras) and can control some home automation devices connected to the box (plugs, shutters, lights...). The Freebox calls these devices **Tiles**.

> This part is **only available on the Freebox Delta**. On the other boxes, the **Tile scanning** card of the pairing wizard is greyed out and the scan stops with a message in the log.

## Settings

The settings are made in the **Freebox Delta** step of the pairing wizard (see the [Pairing]({{site.baseurl}}/plugin-freebox_os/en_US/appairage) page), then click **Save**.

| Setting | Description |
| --- | --- |
| Global Tile Update | Box ticked: all the home automation devices are updated together by a single cron. Box unticked: each device is updated by its own cron (see **Refresh time** below) |
| Freebox rooms | For each room of the Freebox, choice of the Jeedom object in which its devices are placed. **Plugin default object**: the object chosen in the wizard settings is used |

> It is advisable to disable the **Global Tile Update** option if you have shutters using the IO protocol.
>
> The choice of rooms applies to the devices created during the next Tile scans: devices already created are not moved.

## Creating the devices

Click the **_Scan - Tiles_** button on the plugin page (or the **Tile scanning** card of the pairing wizard): the devices and the commands of the various connected devices will be created.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-home" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan - Tiles</span></span></p>

The devices created appear in the **My Home devices - Tiles** part of the plugin page. Their commands depend on what the Freebox returns for each device.

| Freebox device | Jeedom category | Default refresh |
| --- | --- | --- |
| Alarm control unit, motion sensors, opening sensors, keypad | Security | Every minute |
| Alarm remote control | Security | Every 5 minutes |
| Camera | Security | Every 15 minutes |
| Lighting | Light | Every 5 minutes |
| Other devices (plugs, shutters, gates...) | Default | Every 5 minutes |

> The default refresh only applies if the **Global Tile Update** option is unticked. It can be changed in each device.

### Home Adapters

The **Home Adapters** device (home automation adapters of the Freebox) is created empty during the scan.

Open the device and click the **Search for commands** button: the plugin creates one binary info command per adapter.

> New commands are also added automatically every night.

## The alarm

### Alarm status

The plugin reports the alarm status through the **État de l'alarme** command.

![Alarm status]({{site.baseurl}}/plugin-freebox_os/{{site.img}}/alarme_statut.png)

| Value | Description |
| --- | --- |
| idle | Alarm disabled |
| alarm_1_arming | The main alarm is being armed: countdown during which only the sensors outside the zone can trigger the alert |
| alarm_2_arming | The partial alarm is being armed: countdown during which only the sensors outside the zone can trigger the alert |
| alarm_1_armed | Full alarm armed |
| alarm_2_armed | Partial alarm armed |
| alarm1_alert_timer | The main alarm has been triggered by a sensor and the siren will sound after a countdown |
| alarm2_alert_timer | The night alarm has been triggered by a sensor and the siren will sound after a countdown |
| alert | The siren is sounding |

### Integration with the Alarm plugin

The alarm system is compatible with Homebridge and the mobile app: no configuration is needed.

To allow integration with the Alarm plugin, two info commands are added:

| Command | Type | Value |
| --- | --- | --- |
| Actif | Info (binary) | 1 = alarm armed |
| Statut | Info (binary) | 1 = siren active |

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/alarme_dashboard.png" alt="Alarm status" width="250" /></p>

### Remote control status

The plugin reports the history of the remote control: it shows the last action made with the remote control.

| Value | Description |
| --- | --- |
| null or 0 | No status |
| 1 | Main alarm |
| 2 | Disarming |
| 3 | Secondary alarm |

## Cameras

The Freebox cameras are created automatically in the **Camera plugin**, if it is installed. A message is shown when each camera is created.

## Refresh time

Since plugin version 20210507, a global update cron is enabled by default for the home automation part (**Global Tile Update** option).

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/cron_tiles.png" alt="Refresh time" width="800" /></p>

If this option is disabled, each device is updated by its own cron (see the table in the **Creating the devices** part).

> The shorter the time, the higher the load on the Freebox CPU.

## Unrecognised device (Debug Tiles)

Not every device is necessarily supported by the plugin, given how the Freebox evolves.

To be able to add new devices, you must:

1. Set the plugin to debug mode
2. Restart the daemon
3. Click the **_Debug Tiles_** button on the plugin page

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-question-circle" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(115, 115, 115) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(115, 115, 115)">Debug Tiles</span></span></p>

Open a topic on the community (if no topic already covers this request) and provide the following information:

- a screenshot of the device

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/tiles1.png" alt="Tiles device 1" width="800" /></p>

- a screenshot of the device commands

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/tiles2.png" alt="Tiles device 2" width="800" /></p>

- the logs as text, not as a screenshot ([see paragraph **11** Format correctly](https://community.jeedom.com/t/comment-nous-aider-a-vous-aider-ou-comment-poser-une-bonne-question/34932)), for example:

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
