# Tendance Baro Plugin

<img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/baro_icon.png" class="pluginLogo" width="100" />

## Important

> **_Reminder_**: if there is no information about an update, it means it only concerns the documentation, translations, or minor bug fixes.
> The minimum required Jeedom core version is now {{ site.data.versions.core_min }}.
> The minimum required Debian version is now {{ site.data.versions.debian_min }}.

## Description

This plugin calculates the upcoming weather trend based on changes in atmospheric pressure over the past few hours.

## Setup

The plugin has no general settings. Each device page is organized into two parts:

- **Specific parameters** (left part): the parameter used by the calculation;
- **Retrieve weather info** (right part, under the icon): help filling in the fields with commands from other weather plugins.

### Specific parameters

Left part of the page: the parameter used by the trend calculation.

- **Copy of the measurement** ("Copy the parameter data into the command" checkbox):

  - Checked: copies the chosen atmospheric pressure into an info command of the device.
  - Unchecked (default for a new device): this command is not created, and the one already created is no longer updated (it can be deleted). The value remains available in the chosen command.
  - On plugin update, the checkbox is checked for devices that already had this command.

- The current value of each chosen command is shown to the right of the field.
- For the atmospheric pressure, a green check indicates that the command history is enabled, a red cross that it is not: the trend needs the history.

| Parameter | Unit | Info |
| :-------- | :---: | :---- |
| Atmospheric Pressure | hPa | Required: history-enabled command, with "Repeat identical values" set to Yes |

### Retrieve weather info

In the right part, under the icon, this section helps fill in the configuration fields with commands from the Metar, Météo, weatherForecast, or Netatmo plugins:

1. Choose the **Source**: a Metar, Météo, weatherForecast device, or "Netatmo: choose the sensors".
2. A list appears for the atmospheric pressure, with the command of the chosen source already selected. It can be replaced by that of another source.
3. Click **Validate**: the Atmospheric Pressure field is filled in.
4. Check the field, which remains editable, then save the device.

<img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/baro_config_recuperer.png" alt="Retrieve weather info" width="700" />

Notes:

- Netatmo: the station (indoor module) is offered first.
- A pressure in Pa is automatically converted to hPa (the calculation expects hPa): any value above 2000 is divided by 100, both for display and for the calculation. The Netatmo and Météo plugins show the Pa unit but already return hPa (value below 2000): their value is kept as is.
- Devices of plugins that are not installed are not offered. For Netatmo, only the weather modules are offered (not the cameras, detectors, or thermostats).

### Control of the source commands

At each calculation, the update date of each source command used by the calculation is checked. If a value has not been updated for more than 24 h:

- the calculation is done with the last known value;
- a warning is added to the log;
- a message is sent to the Jeedom message center (a single message per device and per field, updated if it recurs).

The message is removed automatically as soon as the value is up to date again.

## Created commands

An existing command is never modified by the plugin: your settings (name, display, history) are kept.

| Command | LogicalId | Unit | Displayed | History |
| :------- | :-------- | :---: | :------: | :--------: |
| dPdT | dPdT | hPa/h | No | No |
| Atmospheric Pressure (1) | pressure | hPa | No | No |
| Trend | td |  | Yes | No |
| Numeric trend | td_num |  | Yes | Yes |
| Refresh | refresh |  | Yes | |

(1) Command created and updated only if the copy checkbox is checked.

## Weather Trend

> Sources:
>
> - <a href="http://www.freescale.com/files/sensors/doc/app_note/AN3914.pdf">http://www.freescale.com/files/sensors/doc/app_note/AN3914.pdf</a>
> - <a href="https://www.parallax.com/sites/default/files/downloads/29124-Altimeter-Application-Note-501.pdf">https://www.parallax.com/sites/default/files/downloads/29124-Altimeter-Application-Note-501.pdf</a>

The trend is calculated with the atmospheric pressure history: latest measurement, measurements 2 h and 4 h earlier. The pressure command must therefore have history enabled.

> If the history is incomplete (for example just after enabling the history), the trend and the numeric trend are not updated: you must wait for 4 h of history.

The plugin calculates 6 information levels. The icon follows the Jeedom theme (light or dark):

|  Level  | Trend | Light theme | Dark theme |
| :------: | :------- | :---------: | :----------: |
| <b>0</b> | Significant deterioration, unstable | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_0_light.svg" alt="Trend 0" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_0_dark.svg" alt="Trend 0" width="40" /></span> |
| <b>1</b> | Deterioration, prolonged bad weather | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_1_light.svg" alt="Trend 1" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_1_dark.svg" alt="Trend 1" width="40" /></span> |
| <b>2</b> | Slow deterioration, stable weather | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_2_light.svg" alt="Trend 2" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_2_dark.svg" alt="Trend 2" width="40" /></span> |
| <b>3</b> | Slow improvement, stable weather | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_3_light.svg" alt="Trend 3" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_3_dark.svg" alt="Trend 3" width="40" /></span> |
| <b>4</b> | Improvement, lasting good weather | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_4_light.svg" alt="Trend 4" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_4_dark.svg" alt="Trend 4" width="40" /></span> |
| <b>5</b> | Strong clearing, unstable | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_5_light.svg" alt="Trend 5" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_5_dark.svg" alt="Trend 5" width="40" /></span> |

The plugin provides two command widgets for the numeric trend:

> - Baro/Tendance: 40x40 icon (default widget)
> - Baro/Tendance 80x80: 80x80 icon

## Device widget

Each device is displayed with the plugin's widget (Dashboard and mobile). This widget is the same in the Rosée, Tendance Baro, and Température plugins: large icon of the calculation type, main values and message, measurements chosen in the configuration (except the thresholds and the offset), alerts, and results.

- The widget is used when the "Widget template" checkbox is checked in the device's advanced configuration (Display tab). It is checked by default. Unchecked: Jeedom's standard display.
- History-enabled command: clicking its value opens the history, and a small arrow indicates the trend (rising, falling, or stable).
- The statistics (minimum | average | maximum) are shown if Jeedom's "Show statistics on widgets" option is active and if the command's "Show statistics" checkbox is checked.
- A gray question mark replaces the icon as long as there is no data.

### Widget CSS file

The widget's appearance is defined in the `plugins/baro/desktop/css/meteo_widget.css` file (identical file in the 3 plugins).

Widget classes and customization examples: [CSS documentation]({{site.baseurl}}/plugin-tendance_baro/en_US/css)

## Calculation frequency

The calculation frequency is set on the plugin's configuration page (Features part): every 5, 10, 15, or 30 minutes, or every hour. Default: every 30 minutes.

- Only active devices are calculated; an error on one device (an empty setting for example) does not prevent the following ones from being calculated.
- The hourly task is disabled automatically if the every-30-minutes task is active.
- The device's Refresh command starts the calculation immediately.
