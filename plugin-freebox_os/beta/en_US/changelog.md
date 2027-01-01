# Freebox_OS Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Important

> **_Please note_**: If there is no information about the update, it means that the update consists solely of documentation updates, translations, or minor bug fixes.
> The minimum required Jeedom core version is now {{ site.data.versions.core_min }}.
> The minimum required Debian version is now {{ site.data.versions.debian_min }}.
> The minimum required Freebox Server version is now {{ site.data.versions.freebox_firmware_min }}.
>
> **Note: You must have Freebox Server version {{ site.data.versions.freebox_firmware_min }} for the plugin to work.**

## BETA Changelog Info

### News Feed

> [View the plugin's news feed on Community](https://community.jeedom.com/t/info-plugin-freebox-mise-a-jour-des-composants-de-la-delta-tiles-systeme/30673)

## 2026

### xx/12/2026

IN PROGRESS
> **NOTE: YOU MUST RUN A NEW SEARCH FOR STANDARD DEVICES AND PARENTAL CONTROLS**

- **Important Information**
  - Minimum core: 4.6
  - Minimum Debian: 12 (PHP 8.2)
  - Switch to Freebox API v16

- **General**
  - Faster plugin update: the devices are updated 2 minutes later, so as not to block the Jeedom update
  - New separate logs for the device searches and for the WebSocket
  - Request error: request address and device name added to the message
  - New dedicated widget (Dashboard and mobile) for all standard devices and parental control, enabled by default during this update
  - Widgets: actions reserved for administrators, hidden commands not displayed, click on a historized value to open the history, statistics and trend like the core widgets
  - WebSocket (compatible boxes): network devices and VMs updated in real time
  - Device searches and changes reserved for administrators
  - New pairing wizard: faster, no more needless daemon restart, [dedicated documentation page]({{site.baseurl}}/plugin-freebox_os/en_US/appairage)
  - Pairing wizard (Freebox Delta): link between Freebox rooms and Jeedom objects back in service, applied to the devices created during the next Tiles scans
  - Authentication and Health windows migrated to jeeDialog (core 4.6)
  - Fix:
    - Rights check and wizard messages
    - RefreshToken task removed
    - Health: slow page, "N/A" battery in green, download commands
    - Daemon: "kill: No such process" errors when stopping
    - Spelling mistakes in command names
  - Code cleanup for Jeedom 4.6

- **LCD display**
  - LED strip planning and screen saver (depending on the box)
  - Fix: 180 degrees orientation displayed as "280 degrees"

- **Air Media**
  - This device is no longer created automatically for new installations
  - This feature is no longer maintained by Free
  - Some improvements were made, but they only work on a few devices given the obsolescence of the feature

- **Network devices**
  - Category saved, commands sorted (category, connected, name), replacement name for a device without a name
  - WebSocket (router mode): connection, IP, type and name updated in real time, full refresh of the device reduced to twice an hour
  - "Network tools" window: page completely redone
  - Fix: the "Keep Jeedom names" box is respected
  - Port forwarding fix: protocol, duplicates, Freebox refusal displayed
  - Wake on LAN fix: "undefined" message
  - Images of the devices retrieved from the Freebox

- **Parental control**
  - Profile picture retrieved from the Freebox, new "Profile icon" command
  - Profile of each device displayed in the "Network tools" window
  - Fix: several holiday zones, duplicate refreshes

- **Freeplug**
  - New commands: rates, Ethernet speed, plugged into the Freebox, inactive since, "Proxy Coordinator" role
  - Fix: the search did not create the Freeplugs

- **Network management**
  - <span style="color:red"><b>Scenarios to adapt</b>: the choices (device, type, method, IP, name, comment, profile) are no longer info commands, and they are cleared after "Edit Device"</span>
  - <span style="color:red"><b>Grouped actions</b>: "MAC filtering" (white and black lists, new "MAC Filtering Selection" command), "Fixed IP: Add / Delete / Edit" ("none" to delete), "Edit the device name / type"</span>
  - <span style="color:red"><b>Parental control</b>: a device belongs to only one profile, adding it to a profile removes it from the previous one</span>
  - Device types read from the Freebox, lists sorted and updated at each refresh

- **Network shares**
  - New commands: TFTP server, Finder icon, Mac user

- **Player**
  - Remote control widget: only for compatible devices
  - The remote control keys are disabled when the Player is off
  - After an action, only the useful information is read again

- **System**
  - Standby mode: commands moved from Wifi to the System device, with its planning window (scenarios and histories kept)
  - Fix:
    - Language displayed as a code ("ita")
    - Expansion cards (4G) not created, box without temperature sensor

- **Downloads**
  - Fix: frozen statistics, only the chosen mode is sent to the box

- **VM**
  - New commands:
    - "Clean Shutdown (ACPI)", "IP address", box resources (memory, vCPU, USB), cloud-init and disk paths (hidden)
    - "Stop" becomes "Forced shutdown"
  - Widget: Start, Stop, Restart, Force shutdown (with confirmation), "Allow non-administrators" option
  - WebSocket: status and end of disk tasks in real time
  - Fix: "OS" command never updated

- **Wifi**
  - New "Restart Wifi" command
  - New "MAC filtering mode status" and "MAC filtering mode choice" commands, in the MAC filtering part of the widget. Filtering is never enabled if the Jeedom MAC address is not found, if Jeedom is not in the white list or if it is in the black list
  - One WPS command per Wifi network (as in Freebox OS), old WPS commands removed
  - Fix: stopping WPS only closed the first session

### 01/11/2026

- Log and Daemon Improvements

### 19/10/2026

- "Network Mode" variable correction: Router or bridge

### 29/08/2026

- Beta documentation move
- PHP 8.4 error fix
