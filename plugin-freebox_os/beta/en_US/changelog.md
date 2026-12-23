# Freebox_OS Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## BETA Changelog Info

### Important

> **_Please note_**: If there is no information about the update, it means that the update consists solely of documentation updates, translations, or minor bug fixes.
>
> **Note: You must have Freebox Server version 4.8.18 for the plugin to work.**

### News Feed

> [View the plugin's news feed on Community](https://community.jeedom.com/t/info-plugin-freebox-mise-a-jour-des-composants-de-la-delta-tiles-systeme/30673)

## 2026

### xx/12/2026

IN PROGRESS
> **NOTE: YOU MUST RUN A NEW SEARCH FOR STANDARD DEVICES AND PARENTAL CONTROLS**

- **Important Information**
  - Core mini: 4.6
  - Debian Mini: 12

- **What's New**
  - **Plugin update:** faster. Changes to devices take effect approximately 2 minutes after the update is complete, via the FreeboxUpdate cron job, which is deleted once the update is finished
  - **Dedicated widgets (Dashboard and mobile):**
    - New widget for the following devices: Network Management, Network Sharing, System, Freebox Speeds, Wi-Fi, Phone, Downloads, LCD Display, Drives, Parental Controls, VM, and Air Media
    - Dedicated widget enabled by default. To revert to the standard Jeedom widget: uncheck "Widget Template" in the device's advanced settings
    - Actions reserved for administrators; read-only widget for others
    - A hidden command is not displayed in the widget
    - Dashboard: Clicking on the value of a logged command opens the Jeedom History window
  - **Network management:**
    - <SPAN style="color:red"><B>Info commands removed</B>: selections (device, type, method, IP, name, comment, profile) are no longer saved in info commands. Scenarios that read these commands must be updated.</SPAN>
    - <SPAN style="color:red"><B>Grouped actions</B>: "Add/Edit Whitelist," "Add/Edit Blacklist," and "Delete Blacklist/Whitelist" have been replaced by "MAC Filtering: Add/Delete/Change List," with the new command "Select MAC Filtering." Any scenarios that used these commands must be updated.</span>
    - <span style="color:red"><b>Static IP</b>: "Add Static IP," "Edit Device IP," and "Delete Static IP" have been replaced by "Static IP: Add / Delete / Edit." The old values are still accepted in scenarios. To delete the static IP, send "none" in "IP Selection."</span>
    - <SPAN style="color:red"><B>Device type</B>: "Edit Device Type" becomes "Edit Device Name/Type," and "Edit Device Type/IP" is removed: the type is selected for each action. The old values are still accepted in scenarios.</SPAN>
    - <span style="color:red"><b>Parental Controls</b>: A device can belong to only one profile. Adding it to a profile automatically removes it from its current profile (without requiring confirmation via a scenario).</span>
    - <span style="color:red"><b>Scenarios</b>: Selections are cleared after "Edit Device." Each execution must return all relevant selections before "Edit Device."</span>
    - Grouped actions "Parental Profile," "MAC Filtering," and "Static IP": add / remove / change
    - The device type can be changed at the same time as another action
    - Lists sorted alphabetically and updated with each refresh
    - "Network Tools" window: changes made by Network Management (same rules and confirmations as the widget), and selection of the parental control profile
  - **Network sharing:**
    - New commands: TFTP server, Finder icon, Mac user
  - **Port management (a device's "Network Tools" window):**
    - New layout
    - Add a port forwarding rule directly from Jeedom: source IP, start and end ports, TCP/UDP protocol, destination IP, destination port, and comment. If a field is left blank, a default value is used: all source IPs, the start port, or the device's IP.
    - Modify all fields of an existing redirect, except for the ID.
    - The message "No port forwarding configured" appears when the device has none configured.
    - A device's redirects are identified by its MAC address (case-insensitive) or by its IP address.
    - Static IP (static lease): add, edit IP and comment, delete
    - Comment on the whitelist and blacklist, saved in the command
    - Read-only access (grayed out) for non-administrators
  - **Types of devices:**
    - The list of "Network Management" device types is now retrieved directly from the Freebox; translation is handled by the Freebox
    - Update to the Connected Devices Widget
  - **Network devices:**
    - The category of each device, provided by the Freebox, is recorded in its command
    - Commands sorted as soon as you search for devices (by category, connected devices first, then name)
  - Upgrade to the Freebox v16 API.
  - **WebSocket addition:**
    - A new scheduled task, Freebox_WebSocket, launched with the daemon for the network component and VM
    - Network devices (router mode): connected/disconnected, IPv4, and type updated immediately
    - **VM:** status updated immediately, and completion of disk operations indicated in the logs
    - A log entry if a new device or VM needs to be added based on a search
    - WebSocket is enabled only on a compatible box, which is verified during the update and when scanning standard devices
    - If WebSocket is available, the periodic refresh of the "Connected Devices" and "Guest Wi-Fi" devices occurs twice per hour (status changes are already received in real time). A full refresh is performed each time the WebSocket connects.
    - WebSocket status displayed in the Connected Devices, Guest Wi-Fi, and VM sections
    - Updated IPv6, MAC address, Wi-Fi band, category, and name, then reordered the commands
  - **Authentication:**
    - The assistant opens much faster.
    - Moving to the "Permissions" step no longer restarts the daemon unnecessarily.
    - The Jeedom logo is now legible in dark mode, and the progress bar is no longer continuously animated.
    - The Authentication and Health windows have been migrated to the new core window (jeeDialog).
  - **Parental controls:**
    - The profile image retrieved from the Freebox upon creation and each time it is updated
    - New profile picture background
    - Each device's profile is stored in its network command and displayed in the "Network Tools" window

  - **VM:**
    - New "Clean Shutdown (ACPI)" command: simulates pressing the power button; the VM's system shuts down on its own (services, databases, and disks are shut down properly). Use this, for example, in a scenario that shuts down VMs before restarting the Freebox
    - The "Stop" command becomes "Force Stop": immediate shutdown; use this only for a frozen VM
    - Widget: "Start" and "Stop" (clean shutdown) buttons on the first row, "Restart" and "Force Shutdown" on the second. These two actions take effect immediately, without a clean shutdown of the VM's system; a confirmation message reminds you of this. "Force Shutdown" remains available when the VM is frozen during shutdown
    - New "IP Address" command: detected based on the VM's MAC address among devices in the Network and Guest Network sections, and displayed in the widget
    - New commands for box resources for VMs: memory used / total, vCPUs used / total, USB used by a VM. The widget displays them as a progress bar in the "Box Resources (All VMs)" section.
    - New commands hidden by default: "cloud-init" (enabled or disabled), "Disk Path," and "CD-ROM Path"
    - The buttons on the dedicated widget are reserved for administrators. New option for the "VM Control" device: "Allow non-administrators"
    - Correction: The "OS" command was never updated
  - **LCD display:**
    - LED strip schedule (boxes with LED strips): activation, next change, and the "LED Schedule" button in the widget to edit the weekly schedule
    - Screen saver (always on, enabled, enabled at night) on set-top boxes that offer this feature
  - **Air Media:**
    - New option **Create AirMedia device** in the wizard settings (AirMedia behavior may vary depending on the player): unchecked for a new installation, checked during an update if the AirMedia device already exists. When unchecked, the device search no longer creates the AirMedia device
    - <SPAN style="color:red"><B>Info commands removed</B>: The selections (player, media, URL, password) are no longer saved in info commands. Scenarios that read these commands must be updated.</SPAN>
    - Widget: player and media selection (types supported by the selected player), video URL or photo path, password (for protected players only), Play and Stop buttons. The selections are sent to the box when the Play or Stop button is clicked.
    - "Media Selection" only offers types that are accepted by the Freebox for upload (photos, videos) and supported by the selected player
    - Player that doesn't play photos or videos (speakers: audio rejected by the Freebox): "No supported media" in the widget
    - Widget (Dashboard): "Choose a File" button next to the URL, to select a photo or video from the Freebox's hard drive, or to upload a file from your computer or phone. A video from the hard drive is streamed to the player via Jeedom
    - Sent file: stored in the "Jeedom AirMedia" folder on the Freebox drive, then deleted when you click Stop, when another file is sent, or after 3 hours. New device option: "Maximum size of a sent file" (200 MB by default)
    - Photo: The file path on the Freebox (e.g., /Hard Drive/Photos/photo.jpg) can be entered in plain text
    - Freebox AirMedia Server: new commands to enable, disable, and change its password (blank = no password), also available in the widget

- **Corrections**
  - **Security:**
    - Searching for devices and making changes is restricted to administrators
  - **System:**
    - The Freebox language was displayed as a code ("ita") instead of its name
    - The expansion cards (including the 4G card) were not created: the search recreated the last fan in their place
    - A box without a temperature sensor didn't power any fans or expansion cards
  - **Air Media:**
    - Cannot send to a player whose name contains a space (e.g., "Freebox Player")
    - The entered password was stored in plain text in an info command
  - **Wi-Fi:**
    - Stopping WPS only closed the first session: all open WPS sessions are now closed
  - **LCD display:**
    - A 180-degree orientation was displayed as "280 degrees"
  - **Parental controls:**
    - With multiple vacation zones, only the last one was displayed, with an incorrect label
    - Registering a device with a profile triggered several updates in succession
  - **Network management:**
    - The first option on a list could not be selected: a different method was applied (for example, "Whitelist" instead of parental controls)
    - Searching for "Guest Wi-Fi" replaced the list of devices with only those devices
    - "False" values for DHCP options were displayed as empty instead of 0
  - **Downloads:**
    - The statistics were no longer updating
    - Download mode: Only the selected mode is sent to the box (normal, slow, stop, or scheduled)
  - **VM:**
    - The "Refresh" command was not updating the device
  - **Port Management:**
    - The protocol (TCP/UDP) for each redirect was not displayed correctly
    - Redirects might appear twice when the table was reloaded
    - An error message now appears if the Freebox rejects a modification or deletion. Previously, the plugin always displayed "success."
    - Enhanced controls over interface actions: verification of commands, ports, IP addresses, protocol, and the Freebox address (which can no longer be empty).
  - **Wake on LAN:**
    - The response message displayed "undefined" instead of the Freebox's response.
  - **Authentication:**
    - The rights check might fail
    - Several error or success messages were not displayed, or were displayed incorrectly.
    - The old RefreshToken scheduled task, which is no longer needed, has been removed. It is no longer created during installation and is removed during updates.
  - **Health:**
    - A "N/A" battery was displayed in green
    - The page was slow with a lot of devices
    - The "Start/Stop Downloads" and "Download Mode" commands were not working.
  - **Demon:**
    - "kill: No such process" errors no longer occur when stopping scheduled tasks.
  - **Network devices:**
    - The "Keep Jeedom names" checkbox (formerly "Name Update: Disable") is now supported by the refresh and WebSocket features. If it is not checked, command names will follow those of the Freebox. Check it to keep your custom names.
  - **Cleaning:**
    - Code cleanup for the Jeedom 4.6 and later interface.
    - Cleaning up the code for requests to the Freebox.

### 01/11/2026

- Log and Daemon Improvements

### 19/10/2026

- "Network Mode" variable correction: Router or bridge

### 29/08/2026

- Beta documentation move
- PHP 8.4 error fix
