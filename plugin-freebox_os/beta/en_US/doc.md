# Freebox_OS Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Documentation BETA

## Description

This plugin allows you to retrieve information from your FreeboxOS (Freebox Revolution, 4K, DELTA, POP, or Ultra server) and interact with it via widgets or scenarios that use the commands you’ve created.

>
> **You must have Freebox Server version {{ site.data.freebox_os.firmware_min }} for the plugin to work**

The information and commands available from your Freebox Server in Jeedom are (the commands of each device are detailed in the **Standard Equipment** part):

- **System**: box information (model, firmware, IP, on since...), temperatures and fans, language, restart, standby mode and 4G _(if the box supports them)_
- **Freebox speeds**: upload and download speeds, data received and sent, connection status and type, IPv4 / IPv6, fibre and xDSL 4G information
- **Wifi**: turn the Wifi on, off or restart it, MAC filtering (white and black lists), WPS sessions, Eco-WiFi and steering _(if the box supports them)_
- **LCD display**: brightness, orientation, hiding the Wifi key, LED and LED strip _(if the box supports them)_
- **Phone** (last 24 hours): missed, received and outgoing calls (number and list), voice messages, clear the log or mark everything as read
- **Hard disk**: partition usage, temperature, RAID status
- **Downloads**: number of tasks per status, speeds, download mode, start / stop
- **Network sharing**: Windows and Mac file sharing, FTP, printer, TFTP server
- **Connected devices** and **Guest Wifi connected devices**: presence of each device, Wake on LAN
- **Network management**: static IP, MAC filtering, parental control profile, device name and type, DHCP options
- **Player**: status, channel, volume, applications, remote control keys
- **Freeplug**, **VM** and **Air Media**: status and commands of each device
- **Parental control**: status of each profile, allow, block or block temporarily
- **Home automation** _(Freebox Delta only)_: alarm, sensors, cameras, shutters, plugs... see the [Home automation]({{site.baseurl}}/plugin-freebox_os/en_US/domotique) page

## Installation and Pairing

Once the plugin is installed and active, the pairing must be done, which links Jeedom to the Freebox: on the main page of the plugin, click **Pairing**, then follow the wizard (settings, authorization on the Freebox, access rights, device scan).

<span style="color:red"><b>The daemon can only start (OK status) once the pairing is done.</b></span>

All the steps, the access rights to give in Freebox OS and troubleshooting are described in the dedicated page: [Pairing]({{site.baseurl}}/plugin-freebox_os/en_US/appairage).

## Standard Equipment

Click the **_Scan Standard Devices_** button; the plugin will create the various standard Freebox devices.

> A dedicated widget is available for each device (**"Widget Template"** box in the device's advanced settings). To change the colors or layout of the widgets, device tiles and plugin windows: [CSS Documentation]({{site.baseurl}}/plugin-freebox_os/en_US/css)

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-bullseye" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan - standard equipment</span></span></p>

The following devices will be created. For each device, the table lists its commands:

- **Visible**: command shown on the widget when it is created (can be changed afterwards in the Commands tab of the device)
- **Creation**: condition for creating the command. Commands that depend on the box are only created if the box supports the feature
- texts in _italics_ are replaced by the Freebox information (name, serial number...)

### LCD display

Always created.

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| Status: LCD Screen Brightness<br>LCD screen brightness | Info (numeric)<br>Action (slider) | No<br>Yes | Always |
| Hide Wifi Key<br>Hide Wifi Key On / Off | Info (binary)<br>Action (button) | No<br>Yes | Always |
| Status Orientation<br>Orientation | Info (text)<br>Action (list) | No<br>Yes | If the box supports text orientation |
| Force Orientation<br>Force Orientation On / Off | Info (binary)<br>Action (button) | No<br>Yes | If the box supports text orientation |
| LED banner Off<br>Switch off LED On / on LED Off | Info (binary)<br>Action (button) | No<br>Yes | If the box can turn off the LED |
| Screen Saver Status<br>Screen saver | Info (text)<br>Action (list) | No<br>Yes | If the box has a screen saver |
| Animation of the light strip<br>Choice of lighting animation | Info (text)<br>Action (list) | No<br>Yes | If the box has an LED strip |
| Status: LED strip brightness<br>LED strip brightness | Info (numeric)<br>Action (slider) | No<br>Yes | If the box has an LED strip |
| LED strip status<br>LED banner On / Off | Info (binary)<br>Action (button) | No<br>Yes | If the box has an LED strip |
| LED Schedule Enabled<br>LED On Schedule / Off Schedule | Info (binary)<br>Action (button) | No<br>Yes | If the box has an LED strip |
| Upcoming change to the LED schedule | Info (text) | Yes | If the box has an LED strip |

### Air Media

Box in router mode, and only if the **Create the Air Media device** option is ticked in the settings.

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| Choosing the AirMedia Player | Action (list) | Yes | Always |
| Media selection | Action (list) | Yes | Always |
| Send URL | Action (message) | Yes | Always |
| Send password | Action (message) | Yes | Always |
| Start | Action (button) | Yes | Always |
| Stop | Action (button) | Yes | Always |
| AirMedia Server<br>Enable / Disable AirMedia Server | Info (binary)<br>Action (button) | No<br>Yes | Always |
| AirMedia Server Password | Action (message) | Yes | Always |

### Connected devices and Connected devices Guest Wifi

Box in router mode. One command per device: see the **Connected devices widget** section below.

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| Search for new devices | Action (button) | Yes | Always |
| _Device name_ | Info (binary) | Depends on the option | One per device (presence on the network) |

### Hard disk

Only if a disk is present and active.

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| Disque [_serial number_] Temperature | Info (numeric) | Yes | If the box gives the disk temperature |
| Disque [_serial number_] Tourne | Info (binary) | Yes | If the disk has a serial number |
| _Partition name_ - _type_ - _file system_ | Info (numeric) | Yes | One per partition (usage) |
| Raid _name_ state | Info (text) | Yes | One per RAID |
| Raid _name_ sync_action | Info (text) | Yes | One per RAID |
| Raid _name_ degraded | Info (binary) | Yes | One per RAID |
| Etat Role Disque _serial number_ | Info (text) | Yes | One per RAID disk |

### Freebox speeds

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
| Connection type Fiber | Info (text) | Yes | Fibre connection, if the box gives the link type |
| Fiber module present | Info (binary) | Yes | Fibre connection |
| Fiber signal present | Info (binary) | Yes | Fibre connection |
| Power supply status | Info (binary) | Yes | Fibre connection |
| Transmitted power | Info (numeric) | Yes | Fibre connection |
| Received power | Info (numeric) | Yes | Fibre connection |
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
| Role | Info (text) | Yes | Always |
| Model | Info (text) | Yes | Always |
| Ethernet status | Info (text) | Yes | Always |
| Freeplug connected | Info (text) | Yes | Always |
| Receive rate | Info (numeric) | Yes | Always |
| Transmission rate | Info (numeric) | Yes | Always |
| Ethernet speed | Info (numeric) | Yes | Always |
| Full-duplex Ethernet | Info (binary) | No | Always |
| Connected to the Freebox | Info (binary) | Yes | Always |
| Inactive since | Info (numeric) | Yes | Always |
| Powerline Communication (PLC) Network | Info (text) | No | Always |

### Network management

Box in router mode. See the **Network management** section below.

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| Device type selection | Action (list) | No | Always |
| Select device modification | Action (list) | No | Always |
| IP choice | Action (message) | No | Always |
| Device name | Action (message) | No | Always |
| Comment | Action (message) | No | Always |
| Edit Device | Action (button) | No | Always |
| Static leases | Info (text) | No | Always |
| Start IP address range | Info (text) | No | Always |
| End IP address range | Info (text) | No | Always |
| IP gateway | Info (text) | No | Always |
| Selecting Parental Controls | Action (list) | No | Always |
| MAC Filtering Selection | Action (list) | No | Always |
| DHCP Status: Static IP Assignment per Device<br>DHCP: Assigning a Static IP Address to Each Device On / Off | Info (binary)<br>Action (button) | No<br>Yes | Always |
| Status: Force broadcast response<br>DHCP: Force a broadcast response On / Off | Info (binary)<br>Action (button) | No<br>Yes | Always |
| Status: Ignore requests outside the range<br>DHCP: Ignore Requests Outside the Range On / Off | Info (binary)<br>Action (button) | No<br>Yes | Always |
| Connected device selection | Action (list) | No | Always |

### Network sharing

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
| TFTP server<br>Enable / Disable TFTP server | Info (binary)<br>Action (button) | No<br>Yes | Always |
| Workgroup | Info (text) | No | Always |
| User name | Info (text) | No | Always |
| Finder icon<br>Icon Finder Selection | Info (text)<br>Action (list) | No<br>Yes | Always |
| Mac User | Info (text) | No | Always |

### Player

One device per Player.

> **The Player must be switched on and not in deep standby (Révolution) during the search**, otherwise only the **Always** commands are created.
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
| Player status<br>Player control | Info (text)<br>Action (list) | Yes<br>Yes | If the Player returns its status during the search |
| Subtitles | Info (binary) | No | If the Player returns its status during the search |
| Volume<br>Volume selection | Info (numeric)<br>Action (slider) | No<br>Yes | If the Player returns its status during the search |
| Mute<br>Mute On / Off | Info (binary)<br>Action (button) | No<br>Yes | If the Player returns its status during the search |
| Restart | Action (button) | Yes | If the Player returns its status during the search |
| Remote control button | Action (list) | Yes | If the Player returns its status during the search |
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
| Freebox firmware version | Info (text) | Yes | Always |
| Mac | Info (text) | No | Always |
| Freebox model | Info (text) | Yes | Always |
| On since | Info (text) | Yes | Always |
| Board name | Info (text) | No | Always |
| Serial number | Info (text) | No | Always |
| Disk status | Info (text) | Yes | Always |
| Freebox Server update info | Info (text) | No | Always |
| Freebox type | Info (text) | Yes | Always |
| Wifi type | Info (text) | No | Always |
| box language<br>Language Selection | Info (text)<br>Action (list) | Yes<br>Yes | Always |
| Standby mode available | Info (binary) | No | If the box supports standby mode |
| Standby mode status<br>Standby mode Planning On / Off | Info (binary)<br>Action (button) | No<br>Yes | If the box supports standby mode |
| Standby type status<br>Standby type choice | Info (text)<br>Action (list) | Yes<br>Yes | If the box supports standby mode |
| Wifi standby mode | Info (binary) | No | If the box supports Eco-WiFi |
| USB3 support | Info (text) | Yes | If the box gives the USB3 status |
| Restart | Action (button) | Yes | Always |
| _name_ | Info (numeric) | Yes | One per temperature sensor |
| _name_ | Info (numeric) | Yes | One per fan |
| _name_ | Info (numeric) | Yes | One per sensor |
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
| Download Mode<br>Download mode selection | Info (text)<br>Action (list) | Yes<br>Yes | Always |
| Start Download | Action (button) | Yes | Always |
| Stop Download | Action (button) | Yes | Always |

### Phone

Always created. Calls are those of the last 24 hours.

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
| Clean Shutdown (ACPI) | Action (button) | Yes | Always |
| Forced shutdown | Action (button) | Yes | Always |
| Restart | Action (button) | Yes | Always |
| CPU(s) | Info (numeric) | Yes | Always |
| Mac | Info (text) | No | Always |
| Memory | Info (numeric) | Yes | Always |
| USB | Info (text) | Yes | Always |
| Virtual screen | Info (binary) | Yes | Always |
| Name | Info (text) | No | Always |
| Disc type | Info (text) | No | Always |
| OS | Info (text) | No | Always |
| cloudinit_hostname | Info (text) | No | Always |
| cloud-init_user-data | Info (text) | No | Always |
| IP address | Info (text) | Yes | Always |
| cloud-init | Info (binary) | No | Always |
| Disk path | Info (text) | No | Always |
| CD-ROM path | Info (text) | No | Always |
| Memory used (VM) | Info (numeric) | Yes | Always |
| Total memory (VM) | Info (numeric) | Yes | Always |
| vCPUs in use (VM) | Info (numeric) | Yes | Always |
| Total vCPUs (VM) | Info (numeric) | Yes | Always |
| USB used by a VM | Info (binary) | No | Always |

### Wifi

Box in router mode.

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| Wifi status<br>Wifi On / Off | Info (binary)<br>Action (button) | No<br>Yes | Always |
| Restart Wifi | Action (button) | Yes | Always |
| Planning status<br>Wifi Planning On / Off | Info (binary)<br>Action (button) | No<br>Yes | If the box does not support standby mode (old Wifi schedule) |
| WPS status<br>Wifi Session WPS (all sessions) Off | Info (binary)<br>Action (button) | No<br>Yes | Always |
| Mac Blanche list | Info (text) | Yes | Always |
| MAC Black List | Info (text) | Yes | Always |
| MAC filtering mode status<br>MAC filtering mode choice | Info (text)<br>Action (list) | Yes<br>Yes | Always |
| Eco-WiFi mode support | Info (binary) | No | If the box supports Eco-WiFi |
| Eco-WiFi mode status<br>Eco-WiFi mode On / Off | Info (binary)<br>Action (button) | No<br>Yes | If the box supports Eco-WiFi |
| Etat Mode Steering Wifi<br>Steering Mode Selection (Wi-Fi) | Info (numeric)<br>Action (list) | No<br>Yes | Freebox API v16 and later |
| Wifi status _name_ | Info (text) | No | One per Wifi card |
| List of devices connected to Wi-Fi _name_ | Info (text) | No | One per Wifi card |
| Wifi Session WPS (_network name_) On | Action (button) | Yes | One per Wifi network |

### Searching for new commands

To add the new commands of a device (new connected device, new disk...), open the device and click the **Search for commands** button.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_commandes.png" alt="Search for commands" width="800" /></p>

> For the **Connected devices**, **Connected devices Guest Wifi** and **Hard drive** devices, this search is also done automatically every night (1:02 am).

## Parental Controls

Click the **_Parental Control Scan_** button; the plugin will create the various Freebox system devices.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-user-shield" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan - Parental control</span></span></p>

One device is created per profile, with the following commands:

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| State<br>Authorize / Block<br>Allow-Block Temporarily | Info (text)<br>Action (button)<br>Action (list) | Yes<br>Yes<br>Yes | Always |
| Profile vacations | Info (text) | Yes | Always |
| Devices associated with the profile | Info (text) | Yes | Always |
| Scheduled breaks | Info (text) | Yes | Always |
| End of temporary mode | Info (numeric) | Yes | Always |
| Profile icon | Action (list) | Yes | Always |

### The Connected Devices Widget

The "Connected Devices" and "Guest Wi-Fi Connected Devices" devices have a dedicated widget on the Dashboard and on the mobile app. It is enabled by default and can be disabled using the **"Widget Template"** checkbox in the device's advanced settings.

> - Devices are grouped by category (Computers and Mobile Devices, Network, Multimedia, Home, Others), along with the number of connected devices
> - Only devices whose commands are displayed appear. With the **"Show only connected devices"** option, disconnected devices are hidden but are still counted in their category's total.
> - On the Dashboard, clicking on a device opens the "Network Tools" window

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

The home automation part of the Freebox Delta (Tiles, alarm, remote control, cameras, Home Adapters) is described on its own page: [Home automation]({{site.baseurl}}/plugin-freebox_os/en_US/domotique).

## Refresh time (Cron) for devices

- You can modify the refresh cron job for each device; by default:

  > Home Adapter, FREEBOX - Remote Control (Alarm), Parental Controls, and My Devices (excluding hard drives) = **Cron will be set to 5 minutes**
  >
  > Hard Drive = **Cron will be set for 1 hour**

- This Cron job refreshes various information-type commands; the equipment is automatically updated when a command is executed.
  > Action commands are not affected by this Cron job.
  >
  > The shorter the time, the greater the load on the Freebox's CPU.

- For the **home automation part** of the Freebox Delta: see the [Home automation]({{site.baseurl}}/plugin-freebox_os/en_US/domotique) page.

## Task engines

- **FreeboxPUT**: sends the actions to the Freebox. Started with the daemon.
- **Freebox_WebSocket**: receives the Freebox events live (connected devices, VM). Started with the daemon, only if the box is compatible.
- **FreeboxGET**: updates the info commands of the home automation part (Freebox Delta). Started with the daemon, only if the **Global Tile Update** option is ticked.
- **FreeboxUpdate**: applies the device changes 2 minutes after a plugin update, then deletes itself.

> The Freebox API version is checked every day by the Jeedom daily task: the beta version no longer has a **FreeboxAPI** or **RefreshToken** task engine.
