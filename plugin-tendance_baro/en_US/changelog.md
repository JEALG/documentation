# Tendance Baro Plugin

<img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/baro_icon.png" class="pluginLogo" width="100" />

## Important

> **_Reminder_**: if there is no information about an update, it means it only concerns the documentation, translations, or minor bug fixes.
> The minimum required Jeedom core version is now {{ site.data.versions.core_min }}.
> The minimum required Debian version is now {{ site.data.versions.debian_min }}.

## Changelog Info

## 2026

### 30/12/2026

- Widget: text size adapted to the tile width (base text from 10 to 16 px); pressure in Pa from an hPa source (Netatmo, Météo) displayed in hPa
- Widget: layout adapted to the tile width (narrow tile: image and spacing reduced, image above the values if very narrow); measurements under the header, across the full width (large image aligned with the main values)
- Calculations: control of the source commands, a value not updated for more than 24 h is reported in the log and by a message in the message center (removed automatically when the value is up to date again)
- Configuration: new "Retrieve weather info" section, fills the fields with commands from the Metar, Météo, weatherForecast plugins or Netatmo sensors, one source per measurement (editable)
- Widget: wind direction from the Metar plugin with a variable wind (VRB) displayed as "Variable" without an arrow, like the Metar widget (instead of N 0°)
- Fix: commands stuck on a fixed value on devices created with older versions: calculation formula reduced to a number (e.g. 360) removed on plugin update, the user's formulas are kept
- Fix: widget frozen after a redraw (old values shown again, live updates ignored until the page is reloaded)
- Security: display of the value of the configuration commands limited to info commands (an action command is never executed)
- Widget: size of the icon (or the image) and the main value adapted to the tile width
- Widget: animated images in the header (dew, frost, dew + frost, absolute humidity, feels-like temperature) and animated trend arrows, in light and dark versions according to the Jeedom theme
- New plugin icon
- New icons for the Trend widget, adapted to the light and dark themes
- Numeric trend: history-enabled on creation, with the "Show statistics" checkbox checked
- New universal device widget (Dashboard and mobile): measurements chosen in the configuration, calculation results, trend icon, and history of the history-enabled commands ("Widget template" option of the device's advanced configuration)
- Display of the current value of the command chosen in the configuration
- New "Copy the parameter data into the command" option (Atmospheric Pressure): disabled by default for new devices, enabled on update for devices that already have the command
- Fix: error if the Atmospheric Pressure field is empty
- Code optimization: calculations, logs, scheduled tasks, and command creation (command description file) identical in the Rosée, Tendance Baro, and Température plugins
- Scheduled tasks: the hourly task is disabled if the every-30-minutes task is active

### 19/12/2026

- API Key Configuration: Deactivation and Restricted Access
- Core mini: 4.5
- Debian Mini: 12
- Code removal for Core 3.x

### 30/08/2026

- Moving beta documentation and translations

### 06/03/2026

- Plugin improvement and update

## 2025

### 19/04/2025

- GitHub Plugin Migration

### 06/02/2025

- Documentation link updated

### 15/01/2025

- Typo

## 2024

### 30/12/2024

- Log improvements + translation

### 28/12/2024

- Typo
- Improvement log

### 27/09/2024

- Fixed a bug with installation from the Market

#### 25/09/2024

- Bug fix for setConfiguration when creating commands

### 22/09/2024

- Trend: If there is no data in the history, the trend data and numerical trend are not updated
- Translation

### 13/09/2024

- Log plugin enhancement
- Resuming command creation
- Bug fix in the update (2 active cron jobs running at the same time)
- Translation courtesy of @Mips
- Behavior: No calculation if the history is null
- PHP 8 Warning Fix

### 04/02/2024

- Removal of community link following Core 4.4 update
- Search bar improvements

## 2023 

### 08/10/2023

- Info Update for Community Regarding Core 4.4
- Typo

### 02/04/2023

- Fix for Core 4.4
- The Core mini version for the plugin is 4.2

### Version 20230327

- Typo

## 2022 

### Version 20220909

- Core V4.3 Feature Addition

### Version 20220205

- Core Display v4.2

## 2021

### Version 20210728

- Core v4.2 (beta) dashboard display
- Parent Object Correction
- General display improvements

## 2020

### Version 20201129

- Improved display, added tooltips for commands
- Improvements and Updates to Commands

### Version 20201027

- Visu Improvements on the Dashboard
- Improvements to command creation
- Improvements and Updates to Commands
- Modify command display
- Add "Reset Search" button
- Clean Log + code
- Bug fix: removal of the "Refresh" command
- PHP Warning Correction
- Correcting Undefined Variables
- Bug fix for command creation
- Improvements to the list of parent objects

### Version 20200525

- Bug fix for command recreation
- Final cleanup following the relocation of documentation
- Code improvement (handling the display of parameters based on the calculation mode)

### Version 20200523

- Update documentation

### Version 20200512

- Bug fix for individual registration of each device
- Registering devices after each update
- Widget modification for the trend

### Version 20200418

- Added core widget for commands, except for trend
- Add a widget for the trend (Core V4 only)
- Documentation Update
- Modifying internal calculation variables

### Version 20200414

- Bug Fix: Trend Calculation

### Version 20200413

- Add additional logging in DEBUG mode
- Log cleanup
- Bug Fix: Trend Calculation
- Add a button to recreate the commands
- Modifying and Creating Commands
- Assigning Min and Max Values to the "Numeric Trend"
- V4 Display Improvements

> \*Note: Remember to back up each device

## <2020

### Version 2.2

- Add a cron job 30
- Display Improvements for Core V4
- Option to rename commands
- Correcting history records
- Refresh command (on a tile, scenario, etc.)
- Improvements to logs
- Type of standard correction of opening credits
- Bug Fix: Data is no longer updated if the device is disabled
- Cleaning up folders

> _Note: We recommend uninstalling the plugin and then reinstalling it._

### Version 2.1

- PHP 7.3 Support
- Migration to Font Awesome 5
- Migration to Core V4 display format

### Version 2.0

- Update for Jeedom V3 compatibility

### Version 1.0

- Creating the plugin
