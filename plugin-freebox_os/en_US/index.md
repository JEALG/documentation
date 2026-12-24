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

Once the plugin is installed and active, it must be paired with the Freebox: see the [Pairing]({{site.baseurl}}/plugin-freebox_os/en_US/appairage) page.

<span style="color:red"><b>The daemon can only start (OK status) once the pairing is done.</b></span>

## Pairing (Authentication)

Pairing links Jeedom to the Freebox: on the main page of the plugin, click **Pairing**, then follow the wizard (settings, authorization on the Freebox, access rights, device scan).

All the steps, the access rights to give in Freebox OS and troubleshooting are described in the dedicated page: [Pairing]({{site.baseurl}}/plugin-freebox_os/en_US/appairage).

# Standard Equipment

Click the **_Scan Standard Devices_** button; the plugin will create the various standard Freebox devices.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-bullseye" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan - standard equipment</span></span></p>

The following devices and commands will be created:

- **LCD Display**
  - Brightness adjustment
  - Adjusting Text Orientation
  - Hide the Wi-Fi key
  - Light strip control (if the box is compatible)
  - Turn off the LED (if the box is compatible)
- **Air Media**
  - Select Current Player
  - AirMedia Start/Stop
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

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-user-shield" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan - Parental control</span></span></p>

- The following devices and commands will be created:
  
  > - Status
  > - Block
  > - Allow
  > - Block 30 min/1 hr/2 hrs

## Features of Home Adapters (Freebox Delta only), Connected Devices, Hard Drive, and System

These four devices are empty by default when they are created, except for the system, which includes information common to all Freeboxes.

Open each device and click the "Search" button

> The plugin will search for and create the various associated commands

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/recherche_commandes.png" alt="Search for specific devices" width="800" /></p>

> A daily Cron job automatically checks for new devices

## Network management

This equipment allows you to:

> - Assign a static IP address
> - Manage MAC address filtering
> - Wake-on-LAN feature
> - Change the device type

### Assign an IP address

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_ip_fixe.png" alt="Change IP" width="800" /></p>

The following fields must be filled in

- Select the connected device
- Select and modify device with the next value

  > - **Add a static IP address**
  > - **Remove Static IP**
  > - **Change the device's IP address**

It's also possible to do this using the command
   > - **Change Device Type / IP**

- IP Selection: Enter the device's IP address
- Device Name Selection: Enter the device name

  > If the name field is empty, the plugin will retrieve the device name stored in the Freebox

- Comments: Allows you to enter a comment (Optional)

### Change the device type

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_type.png" alt="Editing devices" width="800" /></p>

The following fields must be filled in

- Select the connected device
- Select and modify device with the next value

  > - **Change Device Type / IP**

- Device Type Selection: Select the device type

  > If the name field is empty, the plugin will retrieve the device name stored in the Freebox
  
- Comments: allows you to enter a comment
- Edit device: Sends the changes to the Freebox

### Manage MAC Address Filtering (Wi-Fi)

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_filtrage.png" alt="Editing devices" width="800" /></p>

This can be done using commands from connected devices or Wi-Fi-enabled devices.
The following fields must be filled in

- Select the connected device
- Select and modify device with the next value

  > - **Add/Edit Block List**
  > - **Add/Edit Whitelist**
  > - **Delete Blacklist/Whitelist**

- Comments: Allows you to enter a comment or a password
- Edit device: Sends the changes to the Freebox

### Wake-on-LAN feature

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modif_equip_wol.png" alt="Editing devices" width="800" /></p>

- Select the connected device
- Select and modify device with the next value

  > - **Wake on LAN**

- Comments: Allows you to enter a password
- Edit device: Sends the changes to the Freebox

This is managed via the app from the connected devices widget or from a scenario.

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
