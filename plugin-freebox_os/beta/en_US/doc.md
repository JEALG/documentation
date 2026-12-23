# Freebox_OS Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />


## Description

This plugin allows you to retrieve information from your FreeboxOS (Freebox Revolution, 4K, DELTA, POP, or Ultra server) and interact with it via widgets or scenarios that use the commands you’ve created.

>
> **You must have Freebox Server version 4.12.1 for the plugin to work**

The information available from your Freebox Server on Jeedom is:

- **System Information:**
  - Turn off Wi-Fi
  - Restart your Freebox
  - Internet speeds
  - Your connection status
  - Call Filtering Management
- **Phone:** in the last 24 hours
  - Number of missed calls
  - The number of calls made
  - The number of calls received
  - Number of voicemails
- **Hard Drive:**
  - The available space on your drives connected to the Freebox Server.
- **Devices connected to the LAN and Guest Wi-Fi:**
  - The status of each DHCP device
  - The **_Wake on LAN_** command can only be used within a scenario
- **Home automation (DELTA only):**
  - Retrieves information from the smart home

## Installation and Configuration

Once the plugin is installed and active, no configuration is required.

## Pairing (Authentication)

Go to the plugin's main page and click

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage.png" alt="Pairing Modal" width="60" /></p>

Next, follow the on-screen prompts to confirm the pairing

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_os_screenshot2.png" alt="Authentication 1" width="300" /></p>

### Settings

In the window below, you can modify

- **IP Freebox**: Freebox login address _(default: maFreebox.Freebox.fr)_
- **Name of the connected device**: The name of the Jeedom (this field is locked)
- **Automatically add detected devices to:** : Specify the default room
- **Create Air Media device**: If this box is checked, the Air Media device is created during the device search _(default: unchecked; checked during an update if the Air Media device already exists)_
  > AirMedia's performance is truly hit-or-miss: it depends on the player, and many devices refuse to accept the Freebox's transmission (especially Apple devices). See the FAQ.
- You can click the **Reset configuration** button to restore the default settings
  > - Retrieves the **name of your Jeedom** if it has changed since the last pairing
  > - Restores default settings for:
  >     - **Freebox API version**: v10
  >     - **IP Freebox**: maFreebox.Freebox.fr
  >     - Clears all other plugin configurations

- Don't forget to click **Save** after making your changes

> It is essential that your Jeedom be named in order to continue pairing the plugin with your Freebox

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_os_screenshot3.png" alt="Authentication 2" width="300" /></p>

### Authentication

#### Minimum firmware version for the Freebox

 > The plugin requires a minimum firmware version to function.
 > The minimum firmware version is listed in the changelog at the beginning and at the start of this documentation

#### Authentication

In the window below, you will be prompted to authenticate on the Freebox

- Click the **Start Authentication** button
- Monitor the login information on both this screen and the Freebox

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_os_screenshot4.png" alt="Authentication 3" width="300" /></p>

### Permissions Check

In the window below, the system will check the permissions assigned to the application

- See the "Access Rights" section (in this documentation) to change the access rights on the Freebox
- Once the permissions have been set, click the **Check Permissions** button.
  > If permissions are OK, the **Next** button will become visible
  > Mandatory rights are in bold

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_os_screenshot5.png" alt="Authentication 4" width="300" /></p>

### Link Freebox rooms with Jeedom devices

> This window appears only if the Freebox is a DELTA model
>
> You can enable or disable the "Global Tile Refresh" Cron job
>
> <b>Don't forget</b> to click "Save" to apply the changes

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_os_screenshot6.png" alt="Authentication 4" width="300" /></p>

### Scan

In the window below, you can start scanning the various devices.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_os_screenshot7.png" alt="Authentication 5" width="300" /></p>

### Authentication complete

Authentication was successful.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_os_screenshot8.png" alt="Authentication 6" width="300" /></p>

### Authentication issue resolved

If you encounter an authentication issue, you must provide the plugin's debug logs in the debug mode
Here is an example
```
000|[2024-10-11 18:53:49] INFO  ──────────▶︎ Étape : setting
0001|[2024-10-11 18:53:49] INFO  ───▶︎ IP : mafreebox.freebox.fr
0002|[2024-10-11 18:53:49] INFO  ───▶︎ Nom API : Plugin Freebox OS
0003|[2024-10-11 18:53:49] INFO  ───▶︎ Id API : plugin.freebox.jeedom
0004|[2024-10-11 18:53:49] INFO  ───▶︎ Nom de votre Jeedom : JAG Jeedom-VM2
0005|[2024-10-11 18:53:49] INFO  ───▶︎ Objet par défaut : 13
0006|[2024-10-11 18:53:49] INFO  ───▶︎ Version API Freebox : v12
0007|[2024-10-11 18:53:51] INFO  ──────────▶︎ Étape : authentification
0008|[2024-10-11 18:53:53] INFO  ──────────▶︎ Étape : rights
0009|[2024-10-11 18:53:57] DEBUG  OK  Close Session
0010|[2024-10-11 18:53:57] DEBUG  [Freebox Close Session] : {"uid":"","success":false,"msg":"Vous devez vous connecter pour accéder à cette fonction","result":{"password_salt":"","challenge":"sQn1Z4f3UT0u21ms1kogF\/pK+lnmuPTr"},"error_code":"invalid_session"}
0011|[2024-10-11 18:53:57] DEBUG  [Freebox Password] : {"success":true,"result":{"logged_in":false,"challenge":"sQn1Z4f3UT0u21ms1kogF\/pK+lnmuPTr","password_salt":"","password_set":true}}
0012|[2024-10-11 18:53:57] DEBUG  [get Freebox Open Session Data] : {"result":{"session_token":"eRDFtl35L8ENEND2UGlooFzLhAgmv8CGPbMLiegdyC2n4z3DDr4UEYY+zYMOhSkS","challenge":"sQn1Z4f3UT0u21ms1kogF\/pK+lnmuPTr","password_salt":"P","permissions":{"parental":true,"contacts":true,"explorer":true,"tv":true,"wdo":true,"downloader":true,"profile":true,"camera":true,"settings":true,"calls":true,"home":true,"pvr":true,"vm":true,"player":true},"password_set":true},"success":true}
0013|[2024-10-11 18:53:57] INFO  ───▶︎ Les droits sont OK
0014|[2024-10-11 18:53:58] INFO  ──────────▶︎ Étape : room
0015|[2024-10-11 18:53:58] INFO  ───▶︎ Cron Global Titles ACTIVATION : NOK
0016|[2024-10-11 18:53:58] INFO  ───▶︎ Compatibilité avec la partie domotique : NOK
0017|[2024-10-11 18:53:58] INFO  ──────────▶︎ Étape : scan
0018|[2024-10-11 18:53:59] INFO  ──────────▶︎ Étape : end
```

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/debug_log.png" alt="Enabling debug log" width="300" /></p>


## Access Rights

Certain additional access rights are required to use the plugin; they **must be assigned and modified** directly from the Freebox operating system

- Log in to the Freebox interface (http://maFreebox.Freebox.fr)
- Open the Freebox settings

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_para.png" alt="Freebox Settings" width="100" /></p>

- Open the Freebox access management settings _(this setting is located in Advanced Mode)_

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_gestion_acces_1.png" alt="Freebox access management settings" width="600" /></p>

- Click the **Applications** tab
- From the list, select the application specified during plugin installation _(default: Freebox OS plugin)_

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_gestion_acces_2.png" alt="Freebox access management settings" width="500" /></p>

- **Grant all access rights**

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modification_droit.png" alt="Modifying specific access rights" width="500" /></p>

# Standard Equipment

Click the **_Scan Standard Devices_** button; the plugin will create the various standard Freebox devices.

> A dedicated widget is available for each device (see the **"Widget Template"** field in the device's advanced settings). To change its colors or layout: [CSS Documentation]({{site.baseurl}}/plugin-freebox_os/fr_FR/css)

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_systeme.png" alt="Search for system devices" width="60" /></p>

The following devices and commands will be created:

- **LCD Display**
  - Brightness adjustment
  - Adjusting Text Orientation
  - Hide the Wi-Fi key
  - Light strip control (if the box is compatible)
  - Turn off the LED (if the box is compatible)
- **Air Media** (only if the **Create Air Media device** option is checked in the settings)
  - Selecting the player and the type of media (photo, video) supported by that player
  - Video URL or photo path on the Freebox, player password if it is password-protected
  - AirMedia Start/Stop
  - Freebox AirMedia Server: Status, Enable/Disable, Password
- **Connected Devices** and **Guest Wi-Fi Connected Devices**
  - All devices connected to the Freebox
  - Option to use the **_Wake on LAN_** command (via scenario only)
- **Hard Drive**
  - Disk Usage
  - Temperature
  - RAID type (only for compatible Freebox models)
- **Freebox Speeds**
  - Freebox download speed, upload speed, upload bandwidth, download bandwidth
  - Freebox Media
  - Freebox status
  - Connection type
  - Connection Status
  - IP
  - Response to ping
- **Player**
  - Mac
  - Type
  - Model
  - Version
  - API available
  - Available on the network
  - Status (on or off)
    > The command is created only if the Player returns its status and has an ID.
    > **It is essential that the Player be powered on and not in hibernation mode (Révolution) during the search**
    > The mini4K/POP players are available, but they do not report their status
- **Windows-Mac Sharing**
  - Enable/Disable File Sharing on Mac, Windows, and FTP
  - Enable/Disable Printer Sharing (available only if SMBv2 is not active)
- **System**
  - Update
  - Reboot
  - Freebox firmware version
  - Mac
  - IPv4/IPv6
  - Fan speed
  - Temperatures _(temp sw, temp cpub, temp cpum)_
  - On since
  - board name
  - serial
  - 4G if the card is in the Freebox
- **Phone** over the past 24 hours
  - Number of Missed / Received / Placed Calls
  - List of Missed / Received / Dialed Calls
  - Number of voicemails
  - List of Played and New Voicemails
- **Downloads**
  - Number of tasks
  - Number of active tasks, tasks being retrieved, tasks being repaired, tasks being verified, tasks on hold, tasks with errors, stopped tasks, completed tasks, RSS feeds, and unread RSS feeds
  - Downloading...
  - Receive and transmit speeds
  - Start, Stop
  - Mode de téléchargement
  - Schedule Status
  - Login Status
- **VM** (only for compatible Freebox models)
  - Status
  - Possible actions: Stop, Restart, Start
  - Info: Number of CPUs, MAC Address, Memory, USB Port, Virtual Display, Disk Type
- **Wi-Fi**
  - Wi-Fi Status
  - Wi-Fi On/Off
  - Call Filtering Management
  - Schedule Status
  - WPS Session ON/OFF
  - Blacklist
  - Mac Whitelist
  - Wi-Fi Map Status

## Parental Controls

Click the **_Parental Control Scan_** button; the plugin will create the various Freebox system devices.

> These controls were introduced with version 4.2 of the Freebox.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/parental-controls.png" alt="Search for parental controls" width="60" /></p>

- The following devices and commands will be created:
  
  > - Status
  > - Block
  > - Allow
  > - Block 30 min/1 hr/2 hrs


<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_commandes.png" alt="Search for specific devices" width="800" /></p>

> A daily Cron job automatically checks for new devices

### The Connected Devices Widget

The "Connected Devices" and "Guest Wi-Fi Connected Devices" devices have a dedicated widget on the Dashboard and on the mobile app. It is enabled by default and can be disabled using the **"Widget Template"** checkbox in the device's advanced settings.

> - Devices are grouped by category (Computers and Mobile Devices, Network, Multimedia, Home, Others), along with the number of connected devices
> - Only devices whose commands are displayed appear. With the **"Show only connected devices"** option, disconnected devices are hidden but are still counted in their category's total.
> - On the Dashboard, clicking on a device opens the "Network Tools" window

> To change the colors or layout of the widget: [CSS Documentation]({{site.baseurl}}/plugin-freebox_os/fr_FR/css)

## Network management

This equipment allows you to do the following for each device on the network:

> - Assign, change, or delete a static IP address
> - Add, remove, or change the MAC filtering list (Wi-Fi)
> - Add, remove, or change a parental control profile
> - Change the device name and type
> - Wake up the device (Wake on LAN)
> - Enable or Disable DHCP Options

### The widget

A dedicated widget is available on the Dashboard and on mobile devices. It is enabled by default and can be disabled using the **"Widget Template"** checkbox in the device's advanced settings.

> To change the colors or layout of the widget, device tiles, and windows: [CSS Documentation]({{site.baseurl}}/plugin-freebox_os/fr_FR/css)

- **Device**: Search for the device by name, MAC address, or IP address, then select it from the list
  > Device information is displayed in real time: connection status, MAC address, IP address, static IP address, parental control profile, and MAC filtering list
- **Action**: Select the action; the relevant fields will appear, pre-filled with the device's current values
- **Apply**: Sends the change to the Freebox
  > Confirmation is required before changing a parental control profile, modifying the MAC filtering list, or replacing a static IP address
- **DHCP Options**: one switch per option

The device type can be changed at the same time as any action.

### Actions

All actions are performed in the same way (scenarios or device commands):

1. **Select a smart device**: Choose the device
2. **Device Selection/Modification**: Select the action
3. Enter the commands required for the action (see below)
4. **Edit Device**: sends the change to the Freebox

> Selections are cleared after **Edit Device**: each execution must return all applicable selections.

| Action | Required commands |
| --- | --- |
| **Static IP: Add / Remove / Edit** | **IP Selection**: the device's IP address, or `none` to remove the static IP<br>**Comment** (optional) |
| **MAC Filtering: Add / Remove / Change List** | **MAC Filtering Selection**: Whitelist, Blacklist, or No List<br>**Comment** (optional) |
| **Parental Profile: Add / Delete / Change Profile** | **Parental Control Selection**: Profile, or No Profile |
| **Change Device Name / Type** | **Device Name**: Leave blank to keep the current name<BR>**Select Device Type** |
| **Wake on LAN** | **Comment**: password (optional) |

- **Device Type Selection** can be added to all actions: the type is changed at the same time.
- With the **Fixed IP** action, leaving **IP Selection** blank and choosing a type only changes the type.
- A device can belong to only **one list** in MAC filtering and only **one profile** in parental controls: adding it to another list or profile automatically removes it from the previous one.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_ip_fixe.png" alt="Change IP" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_type.png" alt="Editing devices" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_filtrage.png" alt="Editing devices" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_wol.png" alt="Editing devices" width="800" /></p>

### DHCP Options

Each DHCP option has an info command (**Status …**) and two action commands, **… On** and **… Off**, to enable or disable it:

> - DHCP: Assigning a Static IP Address to Each Device
> - DHCP: Force a broadcast response
> - DHCP: Ignore Requests Outside the Range

The device also displays the DHCP address range (**Start of IP address range**, **End of IP address range**), the gateway (**Gateway IP**), and the number of static IP addresses (**Static leases**).

The **Refresh** command updates the device settings: lists, static IP addresses, profiles, and DHCP options.

### The "Network Tools" window

From the widget on a connected device, the "Network Tools" window also lets you change the device type, static IP address, whitelists and blacklists, and parental control profile, as well as wake up the device. These changes are made through the "Network Management" feature: the same rules and confirmations apply as with the widget.

## Freebox Delta "Home Automation"

> The Freebox Delta offers a security package and the ability to connect to certain devices.

Click the **_Scan Tiles_** button, and the devices and commands for the various connected devices will be created

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_tiles.png" alt="Search for specific Freebox Delta devices" width="60" /></p>

### Features of Home Adapters (Freebox Delta only), Connected Devices, Hard Drive, and System

These four devices are empty by default when they are created, except for the system, which includes information common to all Freeboxes.

Open each device and click the "Search" button

> The plugin will search for and create the various associated commands


### Alarm Status

> The plugin reports the alarm status via the "Alarm Status" command

![Alarm status]({{site.baseurl}}/plugin-freebox_os/{{site.img}}/alarme_statut.png)
Possible values are:

> **idle** = Alarm disabled
> **alarm_1_arming** = The main alarm is armed; this is a countdown during which only sensors located outside the zone can trigger the alert
> **alarm_2_arming** = The partial alarm is activated; this is a countdown during which only sensors outside the zone can trigger the alert
> **alarm_1_armed** = Full alarm activated
> **alarm_2_armed** = Partial alarm activated
> **alarm1_alert_timer** = The main alarm was triggered by a sensor in the time zone, and the siren will sound after a countdown
> **alarm2_alert_timer** = The night alarm was triggered by a sensor in this time zone, and the siren will sound after a countdown
> **alert** = The siren is sounding

> The alarm system is compatible with Homebridge and the mobile app: no setup is required.
> To enable integration, info commands have been added to allow interaction with the Alarm plugin.
>
> - **Active** = Binary Information (1 = Alarm Activated)
> - **Status** = Binary Info (1 = Siren active)

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/alarme_dashboard.png" alt="Alarm status" width="250" /></p>

### Remote Control Status

> The plugin tracks the remote control's history and displays the last action performed by the remote control.

- Possible values are:
  > **null** or **0** = No status
  > **1** = Main alarm
  > **2** = Disable
  > **3** = Secondary alarm

### Cameras

> Cameras are created automatically if the camera plugin is installed

## Refresh time (Cron) for devices

- You can modify the refresh cron job for each device; by default:

  > Home Adapter, FREEBOX - Remote Control (Alarm), Parental Controls, and My Devices (excluding hard drives) = **Cron will be set to 5 minutes**
  >
  > Hard Drive = **Cron will be set for 1 hour**

- This Cron job refreshes various information-type commands; the equipment is automatically updated when a command is executed.
  > Action commands are not affected by this Cron job.
  >
  > The shorter the time, the greater the load on the Freebox's CPU.

- Starting with plugin version 20210507, for the **home automation section**
  > A global update Cron job is enabled by default
  >
  > <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/cron_tiles.png" alt="Refresh rate" width="800" /></p>
  >
  > If this option is disabled, **Cron will be set to 1 minute**

## Tiles

*Not all devices are necessarily integrated into the system due to updates to the Freebox*S*

- To integrate the new systems, you must:

  > Set the plugin to debug mode
  > Restart the Daemon
  > Create **_Debug Tiles_**

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/debug.png" alt="Debug Tiles" width="60" /></p>

Start a thread (if there isn't already one covering this request) on the community and provide the following information

- Take a screenshot of the equipment

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/tiles1.png" alt="Tiles 1 Equipment" width="800" /></p>

- Take a screenshot of the device commands

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/tiles2.png" alt="Tiles 2 equipment" width="800" /></p>

- Please provide the logs as text, not as a screenshot
  > [See paragraph **11**: Format correctly](https://community.jeedom.com/t/comment-nous-aider-a-vous-aider-ou-comment-poser-une-bonne-question/34932)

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
