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
> **NOTE: YOU MUST RUN A NEW SEARCH FOR STANDARD DEVICES**

- **Important Information**
  - Core mini: 4.6
  - Debian Mini: 12

- **What's New**
  - **Port management (a device's "Network Tools" window):**
    - Add a port forwarding rule directly from Jeedom: source IP, start and end ports, TCP/UDP protocol, destination IP, destination port, and comment. If a field is left blank, a default value is used: all source IPs, the start port, or the device's IP.
    - Modify all fields of an existing redirect, except for the ID.
    - The message "No port forwarding configured" appears when the device has none configured.
    - A device's redirects are identified by its MAC address (case-insensitive) or by its IP address.
  - **Types of devices:**
    - The list of "Network Management" device types is now retrieved directly from the Freebox; translations are managed by the Freebox
    - Update to the Connected Devices Widget
  - **Network devices:**
    - The category of each device, provided by the Freebox, is stored in its command.
    - The new order of the commands was only visible after refreshing the widget.
  - Upgrade to the Freebox v16 API.
  - **WebSocket addition:**
    - A new scheduled task, Freebox_WebSocket, launched with the daemon for the network and VM components;
    - Network devices (router mode): connected/disconnected, IPv4, and type updated immediately
    - **VM:** status updated immediately, and completion of disk operations indicated in the logs
    - A log entry if a new device or VM needs to be added based on a search
    - WebSocket is enabled only on a compatible box, which is verified during the update and when scanning standard devices
    - If WebSocket is available, the periodic refresh of the "Connected Devices" and "Guest Wi-Fi" devices occurs twice per hour (status changes are already received in real time). A full refresh is performed each time the WebSocket connects.
  - **Authentication:**
    - The assistant opens much faster.
    - Moving to the "Permissions" step no longer restarts the daemon unnecessarily.
    - The rights check might fail
    - The Jeedom logo is now legible in dark mode, and the progress bar is no longer continuously animated.
    - The Authentication and Health windows have been migrated to the new core window (jeeDialog).
  - **Health:**
    - A "N/A" battery was displayed in green.
    - The page was slow when there were a lot of devices.

- **Corrections**
  - **Port Management:**
    - The protocol (TCP/UDP) for each redirect was not displayed correctly;
    - The "Update" button stopped working after the table was reloaded
    - Redirects might appear twice when the table was reloaded
    - An error message now appears if the Freebox rejects a modification or deletion. Previously, the plugin always displayed “success.”
    - Enhanced controls over interface actions: verification of commands, ports, IP addresses, protocol, and the Freebox address (which can no longer be empty).
  - **Wake on LAN:**
    - The response message displayed "undefined" instead of the Freebox's response.
  - **Authentication:**
    - Several error or success messages were not displayed, or were displayed incorrectly.
    - The plugin's API key is no longer regenerated with every update.
    - The old RefreshToken scheduled task, which is no longer needed, has been removed. It is no longer created during installation and is removed during updates.
    - Several interface texts and messages were not translated.
    - Searching for device commands no longer freezes the page during processing.
    - The Freebox API update message has now been translated.
  - **Health:**
    - The "Start/Stop Downloads" and "Download Mode" commands were not working.
  - **Demon:**
    - Resolving "kill: No such process" errors when stopping scheduled tasks.
  - **Network devices:**
    - The "Keep Jeedom names" checkbox (formerly "Name Update: Disable") is now supported by the refresh and WebSocket features. If it is not checked, command names will follow those of the Freebox. Check it to keep your custom names.
  - **Cleaning:**
    - Code cleanup for the Jeedom 4.6 and later interface.
    - Cleaning up the code for requests to the Freebox.

### 01/11/2026

- Log and Demon Improvements

### 19/10/2026

- "Network Mode" variable correction: Router or bridge

### 29/08/2026

- Beta documentation move
- PHP 8.4 error fix
