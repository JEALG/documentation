# Freebox_OS Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Important

> **_Please note_**: If there is no information about the update, it means that the update consists solely of documentation updates, translations, or minor bug fixes.
> The minimum required Jeedom core version is now {{ site.data.versions.core_min }}.
> The minimum required Debian version is now {{ site.data.versions.debian_min }}.
> The minimum required Freebox Server version is now {{ site.data.versions.freebox_firmware_min }}.
>
> **Note: You must have Freebox Server version {{ site.data.versions.freebox_firmware_min }} for the plugin to work.**

## Documentation

## Description

This plugin retrieves information from your FreeboxOS (Freebox Server Révolution, 4K, DELTA, POP or Ultra) and lets you interact with it through widgets or scenarios using the created commands.

>
> **The Freebox Server must be on version {{ site.data.versions.freebox_firmware_min }} for the plugin to work**

The information and commands available from your Freebox Server in Jeedom are (the commands of each device are detailed in the **Standard equipment** part):

- **System**: box information (model, firmware, IP, uptime...), temperatures and fans, language, reboot and 4G _(if the box supports it)_
- **Freebox rates**: upload and download rates, data received and sent, connection status and type, IPv4 / IPv6, fiber and xDSL 4G information
- **Wifi**: switch the Wifi on or off, schedule, MAC filtering (white and black lists), WPS sessions, Eco-WiFi and steering _(if the box supports them)_
- **LCD display**: brightness, orientation, hiding the Wifi key, LED and light strip _(if the box supports them)_
- **Phone** (last 24 hours): missed, received and outgoing calls (number and list), voice messages, clear the log or mark everything as read
- **Hard drive**: partition usage, temperature, RAID status
- **Downloads**: number of tasks per status, speeds, download mode, start / stop
- **Network shares**: Windows and Mac file sharing, FTP, printer
- **Connected devices** and **Guest Wifi connected devices**: presence of each device, Wake on LAN
- **Network management**: fixed IP, MAC filtering, device type, Wake on LAN, DHCP options
- **Player**: status, channel, volume, applications, playback control
- **Freeplug**, **VM** and **Air Media**: status and commands of each device
- **Parental control**: status of each profile, allow, block or block temporarily
- **Home automation** _(Freebox Delta only)_: alarm, detectors, cameras, shutters, plugs... see the **Freebox Delta "Home automation"** part

## Installation and Pairing

Once the plugin is installed and enabled, you have to do the pairing, which links Jeedom to the Freebox: on the main page of the plugin, click **Pairing**, then follow the wizard described below.

<span style="color:red"><b>The daemon can only start (status OK) once the pairing is done.</b></span>

## Pairing (Authentication) {#appairage-authentification}

The pairing only has to be done once, after installing the plugin (or after changing the Freebox).

> **Prerequisites**
>
> - The Freebox Server must be on version **{{ site.data.versions.freebox_firmware_min }}** or later.
> - Jeedom must have a name (**Settings → System → Configuration**, **General** tab): without a name, the pairing cannot continue.
> - You must be able to reach the Freebox during the pairing: the authorization request has to be confirmed on the Freebox screen within a short time.

On the main page of the plugin, click **Pairing**.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-rss" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(115, 115, 115) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(115, 115, 115)">Pairing</span></span></p>

The wizard has the following steps: **Home**, **Settings**, **Authentication**, **Rights**, **Freebox Delta**, **Equipment scanning** and **End**. The **Previous** and **Next** buttons move from one step to another, the **Documentation** button opens this page.

### Settings

- **IP Freebox**: connection address of the Freebox _(default: mafreebox.freebox.fr)_.
- **Name of connected equipment**: the name of Jeedom, cannot be changed here.
- **Freebox API version**: version of the API used, cannot be changed.
- **Automatically add detected devices to**: default object (room) of the created devices.

When the plugin log is in **Debug** mode, two more fields are shown (cannot be changed):

- **Freebox server application name** _(default: Plugin Freebox OS)_.
- **Id of Freebox server application** _(default: plugin.freebox.jeedom)_.

Buttons:

- **Save**: saves the settings. To be done after each change.
- **Reset configuration**: restores the default settings:
  - **IP Freebox**: mafreebox.freebox.fr;
  - **Name of connected equipment**: current name of Jeedom (useful if Jeedom was renamed since the last pairing);
  - **Freebox API version**: default version of the plugin;
  - **Freebox server application name**: Plugin Freebox OS;
  - **Id of Freebox server application**: plugin.freebox.jeedom;
  - the detected box type is cleared, it will be read again during the device search.

  The pairing is kept: there is no need to redo the authentication. The default object, the Freebox Delta settings and the devices are not changed.

### Authentication

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_03.png" alt="Authentication" width="600" /></p>

If the Freebox is not yet linked to Jeedom:

1. Stand in front of the Freebox (or ask someone to): you only have a few seconds to confirm.
2. Click **Start authentication**.
3. Confirm the authorization request on the Freebox screen.

The wizard follows the request and shows its status:

| Message | Meaning | What to do |
|---|---|---|
| You have not yet validated the application on the Freebox | Request pending | Confirm on the Freebox screen |
| Congratulations, your Freebox is now connected to Jeedom | Authorization granted | Click **Next** |
| You did not validate in time | Time limit exceeded | Start the authentication again |
| You refused | Request refused on the Freebox | Start the authentication again |
| The application has an invalid token or has been revoked | Authorization removed in Freebox OS | Start the authentication again |

If the Freebox is already linked, click **Next** directly.

### Rights

The plugin application needs access rights, to be set directly in Freebox OS:

1. Click **Open Freebox Interface**, log in, then open the **Freebox Settings**.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_para.png" alt="Freebox settings" width="100" /></p>

{:start="2"}
2. Open **Access management** _(this setting is in advanced mode)_.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_gestion_acces_1.png" alt="Freebox access management" width="600" /></p>

{:start="3"}
3. Click the **Applications** tab and choose the application declared when the plugin was installed _(default: Plugin Freebox OS)_.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_gestion_acces_2.png" alt="Freebox applications" width="500" /></p>

{:start="4"}
4. Check the rights boxes and click the **OK** buttons.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modification_droit.png" alt="Changing the access rights" width="500" /></p>

{:start="5"}
5. Go back to the wizard and click **Rights check**: the table shows the status of each right. When all the mandatory rights are granted, the **Next** button appears.

> **Ignore Rights check** goes to the next step without checking (not recommended: features without the right will not work).

| Right | Mandatory | Used for |
|---|---|---|
| Access to parental control (Parental) | Yes | Parental control, network management |
| User profile management (Profile) | Yes | Parental control profiles |
| Changing the Freebox settings (Settings) | Yes | Wifi, system, network, display... |
| Alarm and smart home management (Home) | Yes | Home automation (Freebox Delta) |
| VM control (VM) | Yes | Virtual machines |
| Access to cameras (Camera) | Yes | Cameras |
| Freebox Player control (Player) | Yes | Players |
| Access to the call log (Calls) | Yes | Phone |
| Access to the download manager (Download) | Yes | Downloads |
| Access to the Freebox files (Explorer) | No | |
| Access to the TV guide (TV) | No | |
| Recording scheduling (PVR) | No | |
| Access to the Freebox contacts (Contacts) | No | |
| Device provisioning (WDO) | No | |

### Freebox Delta

> This step only appears with a Freebox Delta: for the other boxes, the wizard goes straight to the next step.

- **Global Tile Update**: if the box is checked, the home automation devices (tiles) are refreshed globally.
  > It is advisable to disable this option if you have shutters using the IO protocol.
- **Room search**: shows the rooms declared in the Freebox. For each one, choose the Jeedom object where its home automation devices go.
- Click **Save** to apply the changes.

### Equipment scanning

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_07.png" alt="Equipment scanning" width="600" /></p>

- **Scanning standard equipment**: system devices of the Freebox (system, Wifi, network, disks, phone, players...).
- **Parental Controls Scan**: one device per parental control profile.
- **Tile scanning**: home automation devices _(Freebox Delta only)_.

Once the scans are done, click **Next**.

> The scans can also be run again later from the main page of the plugin.

### End

The pairing is finished: close the window. The plugin daemon starts automatically if its automatic management is enabled.

### Pairing problem

If there is a problem, set the plugin log to **Debug** mode and post the **Freebox_OS** log on the forum. Each step of the wizard is shown in it:

```
0000|[2024-10-11 18:53:49] INFO  ──────────▶︎ Étape : setting
0001|[2024-10-11 18:53:49] INFO  ───▶︎ IP : mafreebox.freebox.fr
0002|[2024-10-11 18:53:49] INFO  ───▶︎ Nom API : Plugin Freebox OS
0003|[2024-10-11 18:53:49] INFO  ───▶︎ Id API : plugin.freebox.jeedom
0004|[2024-10-11 18:53:49] INFO  ───▶︎ Nom de votre Jeedom : JAG Jeedom-VM2
0005|[2024-10-11 18:53:49] INFO  ───▶︎ Objet par défaut : 13
0006|[2024-10-11 18:53:49] INFO  ───▶︎ Version API Freebox : v12
0007|[2024-10-11 18:53:51] INFO  ──────────▶︎ Étape : authentification
0008|[2024-10-11 18:53:53] INFO  ──────────▶︎ Étape : rights
0013|[2024-10-11 18:53:57] INFO  ───▶︎ Les droits sont OK
0014|[2024-10-11 18:53:58] INFO  ──────────▶︎ Étape : room
0015|[2024-10-11 18:53:58] INFO  ───▶︎ Cron Global Titles ACTIVATION : NOK
0016|[2024-10-11 18:53:58] INFO  ───▶︎ Compatibilité avec la partie domotique : NOK
0017|[2024-10-11 18:53:58] INFO  ──────────▶︎ Étape : scan
0018|[2024-10-11 18:53:59] INFO  ──────────▶︎ Étape : end
```

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/debug_log.png" alt="Enabling the debug log" width="600" /></p>

## Standard equipment

Click the **Scan - standard equipment** button; the plugin will create the various standard Freebox devices.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-bullseye" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan - standard equipment</span></span></p>

The following devices will be created. For each device, the table lists its commands:

- **Visible**: command shown on the widget when it is created (can be changed afterwards in the Commands tab of the device)
- **Creation**: condition for creating the command. Commands that depend on the box are only created if the box supports the feature
- texts in _italics_ are replaced by the Freebox information (name, serial number...)

### LCD display

Always created.

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| LCD brightness status<br>LCD brightness | Info (numeric)<br>Action (slider) | No<br>Yes | Always |
| Hide Wifi Key<br>Hide Wifi Key On / Off | Info (binary)<br>Action (button) | No<br>Yes | Always |
| Status Orientation<br>Orientation | Info (text)<br>Action (list) | No<br>Yes | If the box supports text orientation |
| Force Orientation<br>Force Orientation On / Off | Info (binary)<br>Action (button) | No<br>Yes | If the box supports text orientation |
| LED banner Off<br>Switch off LED On / Switch on LED Off | Info (binary)<br>Action (button) | No<br>Yes | If the box can switch off the LED |
| Animation of the light strip<br>Choice of lighting animation | Info (text)<br>Action (list) | No<br>Yes | If the box has an LED strip |
| LED strip brightness status<br>LED strip brightness | Info (numeric)<br>Action (slider) | No<br>Yes | If the box has an LED strip |
| LED strip status<br>LED banner On / Off | Info (binary)<br>Action (button) | No<br>Yes | If the box has an LED strip |

### Air Media

Box in router mode.

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| AirMedia player selected<br>Choosing the AirMedia Player | Info (text)<br>Action (list) | No<br>Yes | Always |
| Selected media<br>Media selection | Info (text)<br>Action (list) | No<br>Yes | Always |
| Selected URL<br>Send URL | Info (text)<br>Action (message) | Yes<br>Yes | Always |
| Current password<br>Send password | Info (text)<br>Action (message) | No<br>Yes | Always |
| Start | Action (button) | Yes | Always |
| Stop | Action (button) | Yes | Always |

### Connected devices and Guest Wifi connected devices

Box in router mode. One command is created per device, with a widget that shows its presence on the network. On the Dashboard, clicking a device opens the "Network tools" window.

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| Search for new devices | Action (button) | Yes | Always |
| _Device name_ | Info (binary) | Yes (No for devices added by the automatic nightly search) | One per device (presence on the network) |

### Hard drive

Only if a disk is present and active.

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| Disque [_serial number_] Temperature | Info (numeric) | Yes | If the box gives the disk temperature |
| Disque [_serial number_] Tourne | Info (binary) | Yes | If the disk has a serial number |
| _Partition name_ - _type_ - _file system_ | Info (numeric) | Yes | One per partition (usage) |
| Raid _name_ state | Info (text) | Yes | One per RAID (except Freebox Révolution and Mini 4K) |
| Raid _name_ sync_action | Info (text) | Yes | One per RAID (except Freebox Révolution and Mini 4K) |
| Raid _name_ degraded | Info (binary) | Yes | One per RAID (except Freebox Révolution and Mini 4K) |
| Etat Role Disque _serial number_ | Info (text) | Yes | One per RAID disk |

### Freebox rates

Always created.

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| Downstream data rate | Info (numeric) | Yes | Always |
| Upflow | Info (numeric) | Yes | Always |
| Downlink rate (max) | Info (numeric) | Yes | Always |
| Upflow (max) | Info (numeric) | Yes | Always |
| Received | Info (numeric) | Yes | Always |
| Issued | Info (numeric) | Yes | Always |
| Connection type | Info (text) | Yes | Always |
| Connection status | Info (text) | Yes | Always |
| IPv4 | Info (text) | Yes | Always |
| IPv6 | Info (text) | Yes | Always |
| Ping answer | Info (binary) | Yes | Always |
| Proxy Wake on Lan | Info (binary) | Yes | Always |
| Connection type Fiber | Info (text) | Yes | Fiber connection, if the box gives the link type |
| Fiber module present | Info (binary) | Yes | Fiber connection |
| Fiber signal present | Info (binary) | Yes | Fiber connection |
| Power supply status | Info (binary) | Yes | Fiber connection |
| Transmitted power | Info (numeric) | Yes | Fiber connection |
| Received power | Info (numeric) | Yes | Fiber connection |
| XDSL Downlink | Info (numeric) | Yes | If the box has 4G |
| XDSL data rate Amount | Info (numeric) | Yes | If the box has 4G |
| XDSL downlink data rate (max) | Info (numeric) | No | If the box has 4G |
| XDSL data rate Amount (max) | Info (numeric) | No | If the box has 4G |
| XDSL 4G connection status | Info (text) | Yes | If the box has 4G |

### Freeplug

One device per Freeplug.

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| Restart | Action (button) | Yes | Always |
| Role | Info (text) | No | Always |
| Model | Info (text) | No | Always |
| Ethernet status | Info (text) | No | Always |
| Freeplug connected | Info (text) | No | Always |

### Network management

Box in router mode. See the **Network management** part below.

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| Selected connected device<br>Connected device selection | Info (text)<br>Action (list) | No<br>No | Always |
| Selected device type<br>Device type selection | Info (text)<br>Action (list) | No<br>No | Always |
| Select device modification<br>Select device modification | Info (text)<br>Action (list) | No<br>No | Always |
| IP chosen<br>IP choice | Info (text)<br>Action (message) | No<br>No | Always |
| Nom choisi<br>Device name | Info (text)<br>Action (message) | No<br>No | Always |
| Selected comment<br>Comment | Info (text)<br>Action (message) | No<br>No | Always |
| Modifier Appareil | Action (button) | No | Always |
| Static leases | Info (text) | No | Always |
| Start IP address range | Info (text) | No | Always |
| End IP address range | Info (text) | No | Always |
| IP gateway | Info (text) | No | Always |
| DHCP Status: Static IP Assignment per Device<br>DHCP: Assign a static IP address per device (On) / DHCP Fixed IP Assignment per Machine Off | Info (binary)<br>Action (button) | No<br>Yes | Always |
| Status Force broadcast response<br>DHCP Force Broadcast Response On / Off | Info (binary)<br>Action (button) | No<br>Yes | Always |
| Status: Ignore requests outside the range<br>DHCP Ignore requests outside the range On / Off | Info (binary)<br>Action (button) | No<br>Yes | Always |

### Network shares

Always created.

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| Printer sharing<br>Enable / Disable Printer sharing | Info (binary)<br>Action (button) | No<br>Yes | Always |
| Windows file sharing<br>Enable / Disable Windows file sharing | Info (binary)<br>Action (button) | No<br>Yes | Always |
| Mac file sharing<br>Enable / Disable Mac file sharing | Info (binary)<br>Action (button) | No<br>Yes | Always |
| FTP sharing<br>Enable / Disable FTP sharing | Info (binary)<br>Action (button) | No<br>Yes | Always |
| Enable SMB2 - SMB3<br>Enable / Disable Enable SMB2 - SMB3 | Info (binary)<br>Action (button) | No<br>Yes | Always |
| Password<br>Enable / Disable Password | Info (binary)<br>Action (button) | No<br>Yes | Always |
| Authorize guest access<br>Enable / Disable Authorize guest access | Info (binary)<br>Action (button) | No<br>Yes | Always |
| Workgroup | Info (text) | No | Always |
| User name | Info (text) | No | Always |
| Icône finder | Info (text) | No | Always |

> Printer sharing is only available if SMBv2 is not active.

### Player

One device per Player.

> **The Player must be powered on and not in deep standby (Révolution) during the search**, otherwise only the **Always** commands are created.
>
> The mini4K/POP Players are available but they do not report their status.

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| Mac | Info (text) | No | Always |
| Type | Info (text) | No | Always |
| Model | Info (text) | No | Always |
| Version | Info (text) | No | If the Player API version is known |
| State | Info (text) | Yes | If the Player returns its status during the search |
| Channel name | Info (text) | Yes | If the Player returns its status during the search |
| Channel number<br>Channel selection | Info (numeric)<br>Action (slider) | No<br>Yes | If the Player returns its status during the search |
| Name Application<br>Launch Application | Info (text)<br>Action (list) | No<br>Yes | If the Player returns its status during the search |
| Player status<br>Control player | Info (text)<br>Action (list) | Yes<br>Yes | If the Player returns its status during the search |
| Volume<br>Volume selection | Info (numeric)<br>Action (slider) | No<br>Yes | If the Player returns its status during the search |
| Mute<br>Mute On / Off | Info (binary)<br>Action (button) | No<br>Yes | If the Player returns its status during the search |
| Restart | Action (button) | Yes | If the Player returns its status during the search |
| Player IPV4 address | Info (text) | No | Box in router mode only |
| Available on the network | Info (binary) | Yes | Always |
| Available since | Info (text) | Yes | Always |
| API Available | Info (binary) | Yes | Always |

### System

Always created.

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| Freebox name | Info (text) | Yes | Always |
| Freebox mode | Info (text) | Yes | Always |
| Ip | Info (text) | Yes | Always |
| Freebox model | Info (text) | Yes | Always |
| Freebox firmware version | Info (text) | Yes | Always |
| Mac | Info (text) | No | Always |
| On since | Info (text) | Yes | Always |
| Board name | Info (text) | No | Always |
| Serial number | Info (text) | No | Always |
| Disk status | Info (text) | Yes | Always |
| Freebox Server update info | Info (text) | No | Always |
| Freebox type | Info (text) | Yes | Always |
| Wifi type | Info (text) | No | Always |
| Restart | Action (button) | Yes | Always |
| box language | Info (text) | Yes | Always |
| Standby mode available | Info (binary) | No | If the box supports standby mode |
| Wifi standby mode | Info (binary) | No | If the box supports Eco-WiFi |
| USB3 support | Info (text) | Yes | If the box gives the USB3 status |
| _name_ | Info (numeric) | Yes | One per temperature sensor |
| _name_ | Info (numeric) | Yes | One per fan |
| Slot _no._ - _type_ | Info (binary) | No | One per expansion card slot |
| 4G status<br>4G On / Off | Info (binary)<br>Action (button) | No<br>Yes | If a 4G card is present |
| 4G network status | Info (text) | Yes | If a 4G card is present |
| 4G radio status | Info (binary) | Yes | If a 4G card is present |

### Downloads

Box in router mode, and only if a disk is present and active.

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| No. of task(s) | Info (numeric) | Yes | Always |
| No. of active task(s) | Info (numeric) | Yes | Always |
| No. of extraction task(s) | Info (numeric) | Yes | Always |
| No. of repair jobs | Info (numeric) | Yes | Always |
| Nb of task(s) in verification | Info (numeric) | Yes | Always |
| No. of pending tasks | Info (numeric) | Yes | Always |
| No. of tasks in error | Info (numeric) | Yes | Always |
| No. of tasks stopped | Info (numeric) | Yes | Always |
| No. of completed tasks | Info (numeric) | Yes | Always |
| No. of RSS feeds | Info (numeric) | Yes | Always |
| No. of RSS feeds Not read | Info (numeric) | Yes | Always |
| Connection status | Info (binary) | Yes | Always |
| Planning status | Info (binary) | Yes | Always |
| Download in progress | Info (numeric) | Yes | Always |
| Reception speed | Info (numeric) | Yes | Always |
| Transmission speed | Info (numeric) | Yes | Always |
| Mode Téléchargement<br>Download mode selection | Info (text)<br>Action (list) | Yes<br>Yes | Always |
| Start Download | Action (button) | Yes | Always |
| Stop Download | Action (button) | Yes | Always |

### Phone

Always created. The calls are those of the last 24 hours.

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| Nb Missed | Info (numeric) | Yes | Always |
| Missed list | Info (text) | Yes | Always |
| Nb Received | Info (numeric) | Yes | Always |
| Receipt list | Info (text) | Yes | Always |
| Nb Missed (new) | Info (numeric) | No | Always |
| Missed list (new) | Info (text) | No | Always |
| Nb Received (new) | Info (numeric) | No | Always |
| Receipts list (new) | Info (text) | No | Always |
| Nb Issued | Info (numeric) | Yes | Always |
| List issued | Info (text) | Yes | Always |
| Empty call log | Action (button) | Yes | Always |
| Mark all as read | Action (button) | Yes | Always |
| Number of voicemails | Info (numeric) | Yes | Always |
| List of voicemails | Info (text) | No | Always |
| List of voicemails (new) | Info (text) | No | Always |
| Delete all voicemails | Action (button) | Yes | Always |
| Mark all voicemails as read | Action (button) | Yes | Always |

### VM

One device per VM, only if the box is compatible.

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| Status | Info (text) | Yes | Always |
| Start | Action (button) | Yes | Always |
| Stop | Action (button) | Yes | Always |
| Restart | Action (button) | Yes | Always |
| CPU(s) | Info (numeric) | No | Always |
| Mac | Info (text) | No | Always |
| Memory | Info (numeric) | No | Always |
| USB | Info (text) | Yes | Always |
| Virtual screen | Info (binary) | No | Always |
| Name | Info (text) | No | Always |
| Disc type | Info (text) | No | Always |
| OS | Info (text) | No | Always |
| cloudinit_hostname | Info (text) | No | Always |
| cloud-init_user-data | Info (text) | No | Always |

### Wifi

Box in router mode.

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| Wifi status<br>Wifi On / Off | Info (binary)<br>Action (button) | No<br>Yes | Always |
| Planning status<br>Wifi Planning On / Off | Info (binary)<br>Action (button) | No<br>Yes | Always |
| Status Standby mode planning<br>Choice of standby mode planning | Info (text)<br>Action (list) | Yes<br>Yes | Always |
| WPS status<br>Wifi Session WPS (all sessions) Off | Info (binary)<br>Action (button) | No<br>Yes | Always |
| Wifi Session WPS (_network name_) On | Action (button) | Yes | One per Wifi network with WPS enabled |
| Mac Blanche list | Info (text) | Yes | Always |
| MAC Black List | Info (text) | Yes | Always |
| Eco-WiFi mode support | Info (binary) | No | If the box supports Eco-WiFi |
| Eco-WiFi mode status<br>Eco-WiFi mode On / Off | Info (binary)<br>Action (button) | No<br>Yes | If the box supports Eco-WiFi |
| Etat Mode Steering Wifi<br>Steering Mode Selection (Wi-Fi) | Info (numeric)<br>Action (list) | No<br>Yes | Freebox API v16 and later |
| Wifi status _name_ | Info (text) | No | One per Wifi card |
| List of devices connected to Wi-Fi _name_ | Info (text) | No | One per Wifi card |

### Search for new commands

To add the new commands of a device (new connected device, new disk...), open the device and click the **Search for commands** button.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_commandes.png" alt="Search for commands" width="800" /></p>

> For the **Connected devices**, **Guest Wifi connected devices**, **Hard drive** and **Home Adapters** devices, this search is also done automatically every night (1:02 am).

## Parental control

Click the **Scan - Parental control** button; the plugin will create the various parental control devices of the Freebox.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-user-shield" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan - Parental control</span></span></p>

One device is created per profile, with the following commands:

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| State<br>Authorize / Block<br>Allow-Block Temporarily | Info (text)<br>Action (button)<br>Action (list) | Yes<br>Yes<br>Yes | Always |
| Profile vacations | Info (text) | Yes | Always |
| Devices associated with the profile | Info (text) | Yes | Always |

## Network management

For each device on the network, this device lets you:

> - Assign, change or delete a fixed IP address
> - Manage MAC address filtering (Wifi)
> - Change the device type
> - Wake the device up (Wake on LAN)
> - Enable or disable the DHCP options

This is done from a scenario or through the "Network tools" window, opened from the connected devices widget.

### The actions

All the actions are done in the same way:

1. **Connected device selection**: choose the device
2. **Select device modification**: choose the action
3. Fill in the commands needed by the action (see below)
4. **Modifier Appareil**: sends the change to the Freebox

| Action | Commands to fill in |
| --- | --- |
| **Add fixed IP** | **IP choice**: IP address of the device<br>**Device name** and **Device type selection** (optional): if empty, the plugin takes the ones set in the Freebox<br>**Comment** (optional) |
| **Delete Fixed IP** / **Modify IP Equipment** | **IP choice**: IP address of the device<br>**Comment** (optional) |
| **Modify Device type** | **Device type selection**<br>**Device name** (optional: if empty, the plugin takes the name set in the Freebox) |
| **Change Device Type / IP** | **Device type selection**<br>**IP choice**<br>**Device name** (optional) |
| **Add / Edit Blacklist** / **Add / Edit White List** / **Delete Blacklist/Whitelist** | **Comment**: comment (optional) |
| **Wake on LAN** | **Comment**: password (optional) |

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_ip_fixe.png" alt="Changing the IP" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_type.png" alt="Changing the devices" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_filtrage.png" alt="Changing the devices" width="800" /></p>

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_wol.png" alt="Changing the devices" width="800" /></p>

### The DHCP options

Each DHCP option has an info command (status) and two action commands **… On** and **… Off**, to enable or disable it:

> - DHCP Fixed IP Assignment per Machine
> - DHCP Force Broadcast Response
> - DHCP Ignore requests outside the range

The device also shows the DHCP address range (start and end of the IP address range), the gateway and the fixed IPs (static leases).

## Freebox Delta "Home automation"

The Freebox Delta can have a security pack (alarm, detectors, remote control, cameras) and can control some home automation devices connected to the box (plugs, shutters, lights...). The Freebox calls these devices **Tiles**.

> This part is **only available on the Freebox Delta**.

### Creating the devices

Click the **Scan - Tiles** button on the plugin page: the devices and the commands of the various connected devices will be created.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-home" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan - Tiles</span></span></p>

The created devices appear in the **My Home - Tiles devices** part of the plugin page. Their commands depend on what the Freebox returns for each device.

| Freebox device | Jeedom category | Default refresh |
| --- | --- | --- |
| Alarm control unit, motion sensors, opening sensors, keypad | Security | Every minute |
| Alarm remote control | Security | Every 5 minutes |
| Camera | Security | Every 15 minutes |
| Lighting | Light | Every 5 minutes |
| Other devices (plugs, shutters, gates...) | Default | Every 5 minutes |

> The default refresh only applies if the **Global Tile Update** option is unchecked. It can be changed in each device.

The **Home Adapters** device (home automation adapters of the Freebox) is created empty: open the device and click the **Search for commands** button, the plugin creates one command per adapter.

### Alarm status

The plugin reports the status of the alarm with the **Alarm status** command.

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

The alarm system is compatible with Homebridge and the mobile app: no configuration is needed.

To allow the integration with the Alarm plugin, two info commands are added:

| Command | Type | Value |
| --- | --- | --- |
| Actif | Info (binary) | 1 = alarm armed |
| Statut | Info (binary) | 1 = siren active |

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/alarme_dashboard.png" alt="Alarm status" width="250" /></p>

### Remote control status

The plugin reports the history of the remote control: it shows the last action done with the remote control.

| Value | Description |
| --- | --- |
| null or 0 | No status |
| 1 | Main alarm |
| 2 | Disarming |
| 3 | Secondary alarm |

### Cameras

The Freebox cameras are created automatically in the **Camera plugin**, if it is installed.

### Unrecognised device (Debug Tiles)

Not every device is necessarily integrated in the plugin, given how the Freebox evolves.

To integrate the new devices, you have to:

1. Set the plugin to debug mode (the **Debug Tiles** button is only visible in debug mode)
2. Restart the daemon
3. Click the **Debug Tiles** button on the plugin page

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-question-circle" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(115, 115, 115) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(115, 115, 115)">Debug Tiles</span></span></p>

Open a topic on the community (if no topic already covers this request) and provide the following information:

- a screenshot of the device

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/tiles1.png" alt="Tiles device 1" width="800" /></p>

- a screenshot of the device commands

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/tiles2.png" alt="Tiles device 2" width="800" /></p>

- the logs as text and not as a screenshot ([see paragraph **11** Format correctly](https://community.jeedom.com/t/comment-nous-aider-a-vous-aider-ou-comment-poser-une-bonne-question/34932))

## Refresh time (Cron) for devices

- The refresh Cron of each device can be changed, by default:

  > Home Adapter, FREEBOX - Remote control (Alarm), Parental control and My devices except Hard drive = **Cron set to 5 minutes**
  >
  > Hard drive = **Cron set to 1 hour**

- This Cron refreshes the info commands; the device is refreshed automatically when a command is executed.
  > Action commands are not affected by this Cron job.
  >
  > The shorter the time, the greater the load on the Freebox's CPU.

- For the **home automation part** of the Freebox Delta, a global refresh cron is enabled by default (**Global Tile Update** option of the **Freebox Delta** step of the pairing wizard). If this option is disabled, each device is refreshed by its own cron (see the table of the **Creating the devices** part).

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/cron_tiles.png" alt="Refresh time" width="800" /></p>
