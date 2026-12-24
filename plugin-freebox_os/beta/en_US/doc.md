# Freebox_OS Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />


## Description

This plugin allows you to retrieve information from your FreeboxOS (Freebox Revolution, 4K, DELTA, POP, or Ultra server) and interact with it via widgets or scenarios that use the commands you’ve created.

>
> **You must have Freebox Server version {{ site.data.freebox_os.firmware_min }} for the plugin to work**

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

Pairing links Jeedom to the Freebox: on the main page of the plugin, click **Pairing**, then follow the wizard (settings, authorization on the Freebox, access rights, device scan).

All the steps, the access rights to give in Freebox OS and troubleshooting are described in the dedicated page: [Pairing]({{site.baseurl}}/plugin-freebox_os/en_US/appairage).

# Standard Equipment

Click the **_Scan Standard Devices_** button; the plugin will create the various standard Freebox devices.

> A dedicated widget is available for each device (see the **"Widget Template"** field in the device's advanced settings). To change its colors or layout: [CSS Documentation]({{site.baseurl}}/plugin-freebox_os/fr_FR/css)

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_systeme.png" alt="Search for system devices" width="60" /></p>

The following devices will be created. For each device, the table lists its commands:

- **Visible**: command shown on the widget when it is created (can be changed afterwards in the Commands tab of the device)
- **Creation**: condition for creating the command. Commands that depend on the box are only created if the box supports the feature
- texts in _italics_ are replaced by the Freebox information (name, serial number...)

### LCD display

Always created.

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| Status: LCD Screen Brightness | Info (numeric) | No | Always |
| LCD screen brightness | Action (slider) | Yes | Always |
| Hide Wifi Key | Info (binary) | No | Always |
| Hide Wifi Key On | Action (button) | Yes | Always |
| Hide Wifi Key Off | Action (button) | Yes | Always |
| Status Orientation | Info (text) | No | If the box supports text orientation |
| Orientation | Action (list) | Yes | If the box supports text orientation |
| Force Orientation | Info (binary) | No | If the box supports text orientation |
| Force Orientation On | Action (button) | Yes | If the box supports text orientation |
| Force Orientation Off | Action (button) | Yes | If the box supports text orientation |
| LED banner Off | Info (binary) | No | If the box can turn off the LED |
| Switch off LED On | Action (button) | Yes | If the box can turn off the LED |
| Switch on LED Off | Action (button) | Yes | If the box can turn off the LED |
| Screen Saver Status | Info (text) | No | If the box has a screen saver |
| Screen saver | Action (list) | Yes | If the box has a screen saver |
| Animation of the light strip | Info (text) | No | If the box has an LED strip |
| Choice of lighting animation | Action (list) | Yes | If the box has an LED strip |
| Status: LED strip brightness | Info (numeric) | No | If the box has an LED strip |
| LED strip brightness | Action (slider) | Yes | If the box has an LED strip |
| LED strip status | Info (binary) | No | If the box has an LED strip |
| LED banner On | Action (button) | Yes | If the box has an LED strip |
| LED banner Off | Action (button) | Yes | If the box has an LED strip |
| LED Schedule Enabled | Info (binary) | No | If the box has an LED strip |
| LED On Schedule | Action (button) | Yes | If the box has an LED strip |
| LED Off Schedule | Action (button) | Yes | If the box has an LED strip |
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
| AirMedia Server | Info (binary) | No | Always |
| Enable AirMedia Server | Action (button) | Yes | Always |
| Disable AirMedia Server | Action (button) | Yes | Always |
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
| DHCP Status: Static IP Assignment per Device | Info (binary) | No | Always |
| DHCP: Assigning a Static IP Address to Each Device On | Action (button) | Yes | Always |
| DHCP: Assigning a Static IP Address to Each Device Off | Action (button) | Yes | Always |
| Status: Force broadcast response | Info (binary) | No | Always |
| DHCP: Force a broadcast response On | Action (button) | Yes | Always |
| DHCP: Force a broadcast response Off | Action (button) | Yes | Always |
| Status: Ignore requests outside the range | Info (binary) | No | Always |
| DHCP: Ignore Requests Outside the Range On | Action (button) | Yes | Always |
| DHCP: Ignore Requests Outside the Range Off | Action (button) | Yes | Always |
| Connected device selection | Action (list) | No | Always |

### Network sharing

Always created.

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| Printer sharing | Info (binary) | No | Always |
| Enable Printer sharing | Action (button) | Yes | Always |
| Disable Printer sharing | Action (button) | Yes | Always |
| Windows file sharing | Info (binary) | No | Always |
| Enable Windows file sharing | Action (button) | Yes | Always |
| Disable Windows file sharing | Action (button) | Yes | Always |
| Mac file sharing | Info (binary) | No | Always |
| Enable Mac file sharing | Action (button) | Yes | Always |
| Disable Mac file sharing | Action (button) | Yes | Always |
| FTP sharing | Info (binary) | No | Always |
| Enable FTP sharing | Action (button) | Yes | Always |
| Disable FTP sharing | Action (button) | Yes | Always |
| Enable SMB2 - SMB3 | Info (binary) | No | Always |
| Enable Enable SMB2 - SMB3 | Action (button) | Yes | Always |
| Disable Enable SMB2 - SMB3 | Action (button) | Yes | Always |
| Password | Info (binary) | No | Always |
| Enable Password | Action (button) | Yes | Always |
| Disable Password | Action (button) | Yes | Always |
| Authorize guest access | Info (binary) | No | Always |
| Enable Authorize guest access | Action (button) | Yes | Always |
| Disable Authorize guest access | Action (button) | Yes | Always |
| TFTP server | Info (binary) | No | Always |
| Enable TFTP server | Action (button) | Yes | Always |
| Disable TFTP server | Action (button) | Yes | Always |
| Workgroup | Info (text) | No | Always |
| User name | Info (text) | No | Always |
| Finder icon | Info (text) | No | Always |
| Icon Finder Selection | Action (list) | Yes | Always |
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
| Channel number | Info (numeric) | No | If the Player returns its status during the search |
| Channel selection | Action (slider) | Yes | If the Player returns its status during the search |
| Name Application | Info (text) | No | If the Player returns its status during the search |
| Launch Application | Action (list) | Yes | If the Player returns its status during the search |
| Player status | Info (text) | Yes | If the Player returns its status during the search |
| Subtitles | Info (binary) | No | If the Player returns its status during the search |
| Player control | Action (list) | Yes | If the Player returns its status during the search |
| Volume | Info (numeric) | No | If the Player returns its status during the search |
| Volume selection | Action (slider) | Yes | If the Player returns its status during the search |
| Mute | Info (binary) | No | If the Player returns its status during the search |
| Mute On | Action (button) | Yes | If the Player returns its status during the search |
| Mute Off | Action (button) | Yes | If the Player returns its status during the search |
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
| box language | Info (text) | Yes | Always |
| Language Selection | Action (list) | Yes | Always |
| Standby mode available | Info (binary) | No | If the box supports standby mode |
| Standby mode status | Info (binary) | No | If the box supports standby mode |
| Standby mode Planning On | Action (button) | Yes | If the box supports standby mode |
| Standby mode Planning Off | Action (button) | Yes | If the box supports standby mode |
| Standby type status | Info (text) | Yes | If the box supports standby mode |
| Standby type choice | Action (list) | Yes | If the box supports standby mode |
| Wifi standby mode | Info (binary) | No | If the box supports Eco-WiFi |
| USB3 support | Info (text) | Yes | If the box gives the USB3 status |
| Restart | Action (button) | Yes | Always |
| _name_ | Info (numeric) | Yes | One per temperature sensor |
| _name_ | Info (numeric) | Yes | One per fan |
| _name_ | Info (numeric) | Yes | One per sensor |
| Slot _no._ - _type_ | Info (binary) | No | One per expansion card slot |
| 4G status | Info (binary) | No | If a 4G card is present |
| 4G On | Action (button) | Yes | If a 4G card is present |
| 4G Off | Action (button) | Yes | If a 4G card is present |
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
| Download Mode | Info (text) | Yes | Always |
| Download mode selection | Action (list) | Yes | Always |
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
| Wifi status | Info (binary) | No | Always |
| Wifi On | Action (button) | Yes | Always |
| Wifi Off | Action (button) | Yes | Always |
| Restart Wifi | Action (button) | Yes | Always |
| Planning status | Info (binary) | No | If the box does not support standby mode (old Wifi schedule) |
| Wifi Planning On | Action (button) | Yes | If the box does not support standby mode (old Wifi schedule) |
| Wifi Planning Off | Action (button) | Yes | If the box does not support standby mode (old Wifi schedule) |
| WPS status | Info (binary) | No | Always |
| Wifi Session WPS (all sessions) Off | Action (button) | Yes | Always |
| Mac Blanche list | Info (text) | Yes | Always |
| MAC Black List | Info (text) | Yes | Always |
| MAC filtering mode status | Info (text) | Yes | Always |
| MAC filtering mode choice | Action (list) | Yes | Always |
| Eco-WiFi mode support | Info (binary) | No | If the box supports Eco-WiFi |
| Eco-WiFi mode status | Info (binary) | No | If the box supports Eco-WiFi |
| Eco-WiFi mode On | Action (button) | Yes | If the box supports Eco-WiFi |
| Eco-WiFi mode Off | Action (button) | Yes | If the box supports Eco-WiFi |
| Etat Mode Steering Wifi | Info (numeric) | No | Freebox API v16 and later |
| Steering Mode Selection (Wi-Fi) | Action (list) | Yes | Freebox API v16 and later |
| Wifi status _name_ | Info (text) | No | One per Wifi card |
| List of devices connected to Wi-Fi _name_ | Info (text) | No | One per Wifi card |
| Wifi Session WPS (_network name_) On | Action (button) | Yes | One per Wifi network |

## Parental Controls

Click the **_Parental Control Scan_** button; the plugin will create the various Freebox system devices.

> These controls were introduced with version 4.2 of the Freebox.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/parental-controls.png" alt="Search for parental controls" width="60" /></p>

One device is created per profile, with the following commands:

| Command | Type | Visible | Creation |
| --- | --- | --- | --- |
| State | Info (text) | Yes | Always |
| Authorize | Action (button) | Yes | Always |
| Block | Action (button) | Yes | Always |
| Allow-Block Temporarily | Action (list) | Yes | Always |
| Profile vacations | Info (text) | Yes | Always |
| Devices associated with the profile | Info (text) | Yes | Always |
| Scheduled breaks | Info (text) | Yes | Always |
| End of temporary mode | Info (numeric) | Yes | Always |
| Profile icon | Action (list) | Yes | Always |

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
