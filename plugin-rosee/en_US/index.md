# Rosée - Givre - Trend Plug-in

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_icon.png" class="pluginLogo" width="100" />

## Important

> **_Reminder_**: if there is no information about an update, it means it only concerns the documentation, translations, or minor bug fixes.
> The minimum required Jeedom core version is now {{ site.data.versions.core_min }}.
> The minimum required Debian version is now {{ site.data.versions.debian_min }}.

## Description

This plugin lets you get the dew point to know whether the grass will be wet in the morning, or in winter whether you will have to scrape the windshield.
To work, you must specify a temperature device and a humidity device (outdoor ones, of course…).
It is also possible to calculate the upcoming weather trend based on the evolution of the atmospheric pressure.

## Setup

The plugin has no general settings. Each device page is organized into three parts:

- **Specific parameters** (left part): the parameters used by the calculations;
- **Additional parameters for the widget** (bottom of the left part): the parameters used only by the widget;
- **Retrieve weather info** (right part, under the icon): help filling in the fields with commands from other weather plugins.

### Specific parameters

Left part of the page: the parameters used by the calculations.

- **Calculation Type**: Absolute humidity, Frost Point, Dew Point, Dew Point and Frost Point (performs all calculations), Weather Trend, or Feels-like temperature. Only the fields useful for the chosen calculation are shown.
- **Copy of the measurements** ("Copy the parameter data into the commands" checkbox):

  - Checked: copies the chosen measurements (temperature, humidity, pressure, wind speed) into info commands of the device.
  - Unchecked (default for a new device): these commands are not created, and those already created are no longer updated (they can be deleted). The value remains available in the chosen command.
  - On plugin update, the checkbox is checked for devices that already had these commands.

- The current value of each chosen command is shown to the right of the field.
- For the atmospheric pressure (Weather Trend calculation), a green check indicates that the command history is enabled, a red cross that it is not: the trend needs the history.

Parameters used according to the calculation type:

| Parameter | Unit | Info |
| :-------- | :---: | :---- |
| Temperature | °C | Required (except Weather Trend) |
| Temperature Offset | °C | Optional, 0 by default: adjust according to local observations and the sensor's position |
| Relative Humidity | % | Required (except Weather Trend) |
| Atmospheric Pressure | hPa | Required for the Weather Trend (history-enabled command, "Repeat identical values" set to Yes); for the other calculations, 1013.25 hPa by default if not filled in |
| Wind Speed | km/h | Required (Feels-like temperature); a command in m/s is converted to km/h |
| Dew Alert Threshold | °C | 2 °C by default (dew point depression T° - Tr°), adjust according to local observations |
| Absolute Humidity Threshold | g/m³ | 2.8 by default: below it, frost is unlikely |
| Humidex Pre-alert Threshold | °C | 30 °C by default |
| Humidex High Alert Threshold | °C | 40 °C by default (danger threshold) |

### Additional parameters for the widget

At the bottom of the left part (Feels-like temperature calculation type): the parameters used only by the widget, never by the calculations.

| Parameter | Unit | Info |
| :-------- | :---: | :---- |
| Wind Direction | ° or N, NE, E... | Optional: widget compass. A Metar plugin command with a variable wind (VRB) is displayed as "Variable" |

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_config_widget.png" alt="Additional parameters for the widget" width="700" />

### Retrieve weather info

In the right part, under the icon, this section helps fill in the configuration fields with commands from the Metar, Météo, weatherForecast, or Netatmo plugins:

1. Choose the **Source**: a Metar, Météo, weatherForecast device, or "Netatmo: choose the sensors".
2. A list appears for each measurement used by the calculation type (temperature, humidity, pressure, wind speed), with the command of the chosen source already selected. Each measurement can be taken from another source (for example wind speed from the Metar plugin with temperature from a Netatmo sensor), or left on "Do not fill in".
3. Click **Validate**: the configuration fields are filled in.
4. Check the fields, which remain editable, then save the device.

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_config_recuperer.png" alt="Retrieve weather info" width="700" />

Example with the Feels-like temperature calculation type: the wind direction, used only by the widget, is offered separately.

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_config_recuperer_ressentie.png" alt="Retrieve weather info - Feels-like temperature" width="700" />

Notes:

- Netatmo: the sensors offered first are the outdoor module for temperature and humidity, the station (indoor module) for pressure, and the anemometer for wind. Without an anemometer, choose another source for the wind (Metar for example).
- A pressure in Pa is automatically converted to hPa (the calculation expects hPa): any value above 2000 is divided by 100, both for display and for the calculation. The Netatmo and Météo plugins show the Pa unit but already return hPa (value below 2000): their value is kept as is.
- The wind direction, which is used only by the widget, is offered separately, under "Additional parameters for the widget".
- Devices of plugins that are not installed are not offered. For Netatmo, only the weather modules are offered (not the cameras, detectors, or thermostats).

### Control of the source commands

At each calculation, the update date of each source command used by the calculation is checked. If a value has not been updated for more than 24 h:

- the calculation is done with the last known value;
- a warning is added to the log;
- a message is sent to the Jeedom message center (a single message per device and per field, updated if it recurs).

The message is removed automatically as soon as the value is up to date again.

## Created commands

The commands depend on the calculation type. An existing command is never modified by the plugin: your settings (name, display, history) are kept.

### Dew Point

| Command | LogicalId | Unit | Displayed | History |
| :------- | :-------- | :---: | :------: | :--------: |
| Dew alert | alert_1 |  | Yes | No |
| Dew Point | rosee | °C | Yes | No |
| Temperature (1) | temperature | °C | No | No |
| Atmospheric Pressure (1) | pressure | hPa | No | No |
| Refresh | refresh |  | Yes | |

### Frost Point

| Command | LogicalId | Unit | Displayed | History |
| :------- | :-------- | :---: | :------: | :--------: |
| Absolute humidity | humidityabs_m3 | g/m³ | Yes | No |
| Actual vapor pressure | pressure_vapor | Pa | No | No |
| Mixing ratio | mixing_ratio | g/kg | No | No |
| Frost alert | alert_2 |  | Yes | No |
| Frost Point | frost_point | °C | Yes | No |
| Message | td |  | Yes | No |
| Numeric message | td_num |  | No | No |
| Temperature (1) | temperature | °C | No | No |
| Atmospheric Pressure (1) | pressure | hPa | No | No |
| Relative Humidity (1) | humidityrel | % | No | No |
| Refresh | refresh |  | Yes | |

### Dew Point and Frost Point

| Command | LogicalId | Unit | Displayed | History |
| :------- | :-------- | :---: | :------: | :--------: |
| Absolute humidity | humidityabs_m3 | g/m³ | Yes | No |
| Actual vapor pressure | pressure_vapor | Pa | No | No |
| Mixing ratio | mixing_ratio | g/kg | No | No |
| Dew alert | alert_1 |  | Yes | No |
| Dew Point | rosee | °C | Yes | No |
| Frost alert | alert_2 |  | Yes | No |
| Frost Point | frost_point | °C | Yes | No |
| Message | td |  | Yes | No |
| Numeric message | td_num |  | No | No |
| Temperature (1) | temperature | °C | No | No |
| Atmospheric Pressure (1) | pressure | hPa | No | No |
| Relative Humidity (1) | humidityrel | % | No | No |
| Refresh | refresh |  | Yes | |

### Absolute humidity

| Command | LogicalId | Unit | Displayed | History |
| :------- | :-------- | :---: | :------: | :--------: |
| Absolute humidity | humidityabs_m3 | g/m³ | Yes | No |
| Actual vapor pressure | pressure_vapor | Pa | No | No |
| Mixing ratio | mixing_ratio | g/kg | No | No |
| Temperature (1) | temperature | °C | No | No |
| Atmospheric Pressure (1) | pressure | hPa | No | No |
| Relative Humidity (1) | humidityrel | % | No | No |
| Refresh | refresh |  | Yes | |

### Weather Trend

| Command | LogicalId | Unit | Displayed | History |
| :------- | :-------- | :---: | :------: | :--------: |
| Trend | td |  | Yes | No |
| Numeric trend | td_num |  | Yes | Yes |
| Atmospheric Pressure (1) | pressure | hPa | No | No |
| dPdT | dPdT | hPa/h | No | No |
| Refresh | refresh |  | Yes | |

### Feels-like temperature

| Command | LogicalId | Unit | Displayed | History |
| :------- | :-------- | :---: | :------: | :--------: |
| Humidex Pre-alert | alert_1 |  | Yes | No |
| Humidex Alert | alert_2 |  | Yes | No |
| Feels-like temperature | windchill | °C | No | No |
| Heat Index (Humidex) | humidex |  | No | No |
| Message | td |  | Yes | No |
| Numeric message | td_num |  | No | No |
| Temperature (1) | temperature | °C | No | No |
| Relative Humidity (1) | humidityrel | % | No | No |
| Wind Speed (1) | wind | km/h (2) | No | No |
| Refresh | refresh |  | Yes | |

(1) Command created and updated only if the copy checkbox is checked.<br/>(2) Unit of the chosen wind speed command (km/h if it is in m/s, value converted, or no unit).

## Frost Alert

> Sources:
>
> - <a href="https://pon.fr/dzvents-alerte-givre-et-calcul-humidite-absolue/">https://pon.fr/dzvents-alerte-givre-et-calcul-humidite-absolue/</a>

The plugin calculates 4 alert levels:

|  Case  | Info                                                                                                                                                                                                                                                         |
| :---: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **0** | - Calculation: none of the cases below<br/>- Frost Alert: 0<br/>- Dew Alert: Automatic<br/>- Numeric Frost Message: 0<br/>- Info message: No risk of frost                                                                              |
| **1** | - Calculation: (Temperature <=1 and Frost Point <= 0) and (Absolute humidity (g/m³) < Absolute humidity threshold)<br/>- Frost Alert: 1<br/>- Dew Alert: forced to 0<br/>- Numeric message: 1<br/>- Message: Frost unlikely despite the temperature |
| **2** | - Calculation: (Temperature <=4 and Frost Point <= 0.5)<br/>- Frost Alert: 1<br/>- Dew Alert: forced to 0<br/>- Numeric message: 2<br/>- Message: Risk of frost                                                                                    |
| **3** | - Calculation: (Temperature <=1 and Frost Point <= 0) and (Absolute humidity (g/m³) > Absolute humidity threshold)<br/>- Frost Alert: 1<br/>- Dew Alert: forced to 0<br/>- Numeric message: 3<br/>- Message: Frost, Frost detected                 |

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
| <b>0</b> | Significant deterioration, unstable | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_0_light.svg" alt="Trend 0" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_0_dark.svg" alt="Trend 0" width="40" /></span> |
| <b>1</b> | Deterioration, prolonged bad weather | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_1_light.svg" alt="Trend 1" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_1_dark.svg" alt="Trend 1" width="40" /></span> |
| <b>2</b> | Slow deterioration, stable weather | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_2_light.svg" alt="Trend 2" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_2_dark.svg" alt="Trend 2" width="40" /></span> |
| <b>3</b> | Slow improvement, stable weather | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_3_light.svg" alt="Trend 3" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_3_dark.svg" alt="Trend 3" width="40" /></span> |
| <b>4</b> | Improvement, lasting good weather | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_4_light.svg" alt="Trend 4" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_4_dark.svg" alt="Trend 4" width="40" /></span> |
| <b>5</b> | Strong clearing, unstable | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_5_light.svg" alt="Trend 5" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_5_dark.svg" alt="Trend 5" width="40" /></span> |

The plugin provides two command widgets for the numeric trend:

> - Rosee/Tendance: 40x40 icon (default widget)
> - Rosee/Tendance 80x80: 80x80 icon

## Feels-like temperatures

> Sources:
>
> - <a href="https://fr.m.wikipedia.org/wiki/Refroidissement_éolien#Calcul">https://fr.m.wikipedia.org/wiki/Refroidissement_éolien#Calcul</a>
> - <a href="http://www.meteo-mussidan.fr/hum.php">http://www.meteo-mussidan.fr/hum.php</a>

| Numeric message | Message                                                                                                            |
| :---------------: | :----------------------------------------------------------------------------------------------------------------- |
|     <b>-7</b>     | Danger! Extremely high risk of frostbite in less than 2 minutes (see note) and of hypothermia. Stay indoors. |
|     <b>-6</b>     | Very high risk of frostbite within 2 to 5 minutes (see note) without full protection or activity. |
|     <b>-5</b>     | High risk of frostbite within 5 to 10 minutes (see note) on exposed skin and of hypothermia. |
|     <b>-4</b>     | Moderate risk of frostbite within 10 to 30 minutes on exposed skin and of hypothermia. |
|     <b>-3</b>     | Low risk of frostbite and hypothermia. |
|     <b>-2</b>     | Low risk of frostbite. |
|     <b>-1</b>     | No risk of frostbite or hypothermia (under normal exposure). |
|     <b>1</b>      | Feeling cool or cold. |
|     <b>2</b>      | No discomfort. |
|     <b>3</b>      | A feeling of well-being. |
|     <b>4</b>      | More or less significant feeling of discomfort. |
|     <b>5</b>      | Fairly significant feeling of discomfort. Caution. Slow down certain outdoor activities. |
|     <b>6</b>      | General feeling of discomfort. Danger. Avoid exertion. |
|     <b>7</b>      | Extreme danger. Work stoppage in many areas. |
|     <b>8</b>      | Heatstroke imminent (life-threatening). |

## Device widget

Each device is displayed with the plugin's widget (Dashboard and mobile). This widget is the same in the Rosée, Tendance Baro, and Température plugins: large icon of the calculation type, main values and message, measurements chosen in the configuration (except the thresholds and the offset), alerts, and results.

- The widget is used when the "Widget template" checkbox is checked in the device's advanced configuration (Display tab). It is checked by default. Unchecked: Jeedom's standard display.
- History-enabled command: clicking its value opens the history, and a small arrow indicates the trend (rising, falling, or stable).
- The statistics (minimum | average | maximum) are shown if Jeedom's "Show statistics on widgets" option is active and if the command's "Show statistics" checkbox is checked.
- A gray question mark replaces the icon as long as there is no data.

### Widget CSS file

The widget's appearance is defined in the `plugins/rosee/desktop/css/meteo_widget.css` file (identical file in the 3 plugins).

Widget classes and customization examples: [CSS documentation]({{site.baseurl}}/plugin-rosee/en_US/css)

## Calculation frequency

The calculation frequency is set on the plugin's configuration page (Features part): every 5, 10, 15, or 30 minutes, or every hour. Default: every 30 minutes.

- Only active devices are calculated; an error on one device (an empty setting for example) does not prevent the following ones from being calculated.
- The hourly task is disabled automatically if the every-30-minutes task is active.
- The device's Refresh command starts the calculation immediately.

## More info

- **Does the plugin rely on third-party APIs?**

> No, the plugin performs the calculation internally based on the temperature, the humidity, and the wind speed.

- **Wind chill (or Windchill index), what is it?**

> Wind chill, sometimes also called the wind factor or windchill, refers to the sensation of cold produced by the wind, even though the actual ambient air temperature does not drop.

- **And the heat index or humidex?**

> The heat index (original English name Heat Index (HI) or humiture) is an index developed in the United States.
>
> It combines ambient air temperature and relative humidity, in shaded areas, to try to determine the temperature perceived by the human body, that is, how much warmer it would feel if the humidity were at a different value in the shade.
>
> The result is also known as the _"air-sensed temperature"_ or _"apparent temperature"_.
>
> For example, when the temperature is 32 °C (or 90 °F) with 70% relative humidity:
>
> - The heat index is then 41 °C (or 106 °F).
> - This heat index temperature has an implied (unspecified) humidity of 20%.
> - This is the relative humidity value for which the heat index formula indicates that 41 °C feels like 41 °C.
> - A heat index temperature of 32 °C has an implied relative humidity of 38%.
>
> The heat index is based on the human body's ability to cool the skin by producing sweat.
>
> This evaporates into the air, which requires energy that is taken from the surroundings and lowers the temperature of the boundary layer touching the skin, giving a cooling sensation.
>
> When the relative humidity of the air increases, evaporation is less efficient and gives a subjective sensation of increased heat. This index should not be confused with the Canadian humidex factor, which uses a different formula to quantify the same effect.
