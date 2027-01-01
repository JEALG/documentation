# Metar Infos Plugin

<img src="{{site.baseurl}}/plugin-metar_infos/{{site.img}}/metar_infos_icon.png" class="pluginLogo" width="100" />

## Important

> **_Please note_**: If there is no information about the update, it means that the update consists solely of documentation updates, translations, or minor bug fixes.
> The minimum required Jeedom core version is now {{ site.data.versions.core_min }}.
> The minimum required Debian version is now {{ site.data.versions.debian_min }}.

> **_Other info_**: this changelog is temporarily hosted while we await the official website's return to service.

## Changelog Info

## 2026

### 30/12/2026

- Widget: text size adapted to the tile width (base text from 10 to 16 px); narrow tile: temperature below the airport if there is not enough room, clouds diagram above the layers
- "Etat du ciel" command renamed "État du ciel"; the existing command is renamed at the plugin update, unless its name has been changed
- Fix: wind direction stuck at 360° (and other fixed-value commands) on devices created with old versions: a calculation formula reduced to a number (e.g. 360) is removed at the plugin update, the user's formulas are kept
- Fix: widget frozen after a redraw (old values shown again, live updates ignored until the page is reloaded)
- TAF forecasts: main TAF conditions added (wind, visibility, clouds over the whole period), end time of each period, probability (PROB30, PROB40), wind and gusts of the changes; duplicate text removed (e.g. "Fog, Fog")
- TAF: forecast max and min temperatures = highest and lowest of all the TAF values (instead of the first one); duplicate "TAF" at the start of the raw TAF removed
- Widget: "Other information" in a collapsed block (click the title to open it) with the number of pieces of information present; "None" if the information is not in the METAR
- Widget: variable wind direction (VRB) shown "Variable" (instead of 0°); minimum visibility hidden when it is not in the METAR
- Commands renamed without the apostrophe (removed by Jeedom): Variable wind min, Variable wind max, Observation age; the existing commands are renamed at the plugin update
- Logs: a single value per parameter on the line of a METAR element; final weather score shown
- Weather report: variable wind direction (VRB) indicated, wind variation range in the right order (from ... and ...), double space before km/h removed
- Widget: Read more link shown when the text is cut off, TAF period in the form "26 at 15h - 27 at 21h", numbers without a thousands separator (1029 hPa)
- Widget: the "Display" box of the commands is honored (unchecked data hidden). The commands shown by the widget are checked at creation and, once only, at the plugin update (except Remarks, hidden by default)
- Present weather: intensity after the phenomenon ("Drizzle (light)" instead of "There is light drizzle", "nearby" for VC, "Rain and drizzle" for several phenomena)
- Airport list updated from NOAA (5645 active METAR stations in 226 countries): choice of the country then of the airport, airports with forecasts marked TAF, countries shown in the Jeedom language. "METAR + TAF" type not possible for an airport without TAF forecasts (METAR chosen automatically)
- Widget: cloud height diagram (layers drawn at their height above the ground) and "Weather score" title with its scale
- Widget: METAR and TAF validity shown (green or red badges); METAR valid and TAF valid commands checked "Display" (once only at the update)
- Download over https and check of the received content (requested station and METAR/TAF type, new attempt otherwise): no more data from another station or of another type
- Configuration: the Country / Airport list follows the ICAO code entered by hand (its country and its airport, or "off list"); data updated at each save
- Widget: METAR and TAF dates (with their age) in "Other information", TAF date in the Jeedom language
- Clouds: exact height in the texts (152 meters instead of 150), identical to the Cloud Altitude command
- TAF: repeated "TAF AMD" (or COR) header removed, phenomena and cloud layers in lowercase in the forecasts
- New commands: feels-like temperature, CAVOK, minimum visibility and its direction, variable wind (direction range), runway visual range, runway state, wind shear, recent weather, remarks, observation age; TAF: start and end of validity, forecast max / min temperatures. They are added to the existing devices at the plugin update (or by saving the device) and shown in the widget
- Light theme images: darker grey clouds with an outline, to be clearly visible on a light background
- Widget: measurements presented like the Rosée, Température and Tendance Baro plugins (colored icon, value, name); wind shown with a compass (direction and degrees)
- New device widget (Dashboard and mobile): animated weather image, airport, sky condition, temperature, measurements, wind with arrow, clouds, weather score, report, TAF forecasts, raw data; size adapted to the tile width; CSS classes described in the CSS Documentation
- Animated images for the dark theme: grey clouds with the light theme (previously invisible on a light background), white clouds with the dark theme, also for the widget of the "Weather icon" command
- Device page: JavaScript without jQuery (core 4.5)
- Decoding translations: thickness and extent of runway deposits, less, from / to (forecasts), cumulus / cumulonimbus and contamination translated; no more second translation of already translated texts
- PHP 8: TAF without forecasts or without a station read without a warning
- Commands created from a description file (core/config/json/cmd/Metar_infos.json), like the Rosée, Tendance Baro, Température and Horoscope plugins; the TAF commands are created only for the "Observations (METAR) + Forecasts (TAF)" type
- Plugin update: the name, the icon, the widget and the min/max values of the commands are no longer replaced at each update (user's settings kept); only the old fixes are applied if needed (TAF valid, wind conversion to km/h)
- TAF: the validity period (e.g. 2609/2715 = from the 26th at 09:00 to the 27th at 15:00 UTC) is decoded instead of being reported as an unknown element in the log
- New device: information type "Observations (METAR)" selected by default
- Logs harmonized with the other plugins (Update and Command creation blocks, METAR decoding at debug level, a single line per METAR element with the methods tried and the values found); an error on one device is added to the log without blocking the update of the following ones
- Information for Community: disabled devices and ICAO code indicated
- Download of METAR and TAF with the Jeedom core HTTP function (com_http); an unknown station (HTTP error) is now reported as a download error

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

### 26/01/2025

- Documentation link update
- Log improvements for data download issues
- Validate TAF data before updating it

## 2024

### 28/12/2024

- Improvement log
- Plugin icon update
- Screen update for the app store

### 25/11/2024

- Conversion of wind gusts to km/h
- Added wind gusts for new devices (For older devices, simply register this one)
- Added a mobile widget to the "Weather Icon" command
- Added an icon for dew point command

### 22/11/2024

- Add a snow image to the widget

### 13/11/2024

- Replacing the "Badge" widget with the "Line" widget (this applies only to new devices) [https://community.jeedom.com/t/affichage-nouveau-plugin-metar-infos-sur-mobile/133685](https://community.jeedom.com/t/affichage-nouveau-plugin-metar-infos-sur-mobile/133685)

### 12/11/2024

- Maximum correction for the "Wind Direction (degrees)" command

### 04/11/2024

- Voice Message Improvements [https://community.jeedom.com/t/bug-humidite/133056](https://community.jeedom.com/t/bug-humidite/133056)

### 03/11/2024

- Voice Message Improvements [https://community.jeedom.com/t/bug-humidite/133056](https://community.jeedom.com/t/bug-humidite/133056)
- Bug fix for device refresh—thanks @jpty

### 01/11/2024

- Adjusting minimum/maximum humidity [https://community.jeedom.com/t/bug-humidite/133056](https://community.jeedom.com/t/bug-humidite/133056)
- Wind Speed Conversion Correction
- Removing parentheses from voice messages[https://community.jeedom.com/t/bug-humidite/133056/4](https://community.jeedom.com/t/bug-humidite/133056/4)
- French translation of the date for the "Weather Report" and "Local Telegram Time" commands

### 27/10/2024

- Improvements to the voice weather report [https://community.jeedom.com/t/demande-damelioration-de-ce-super-plugin/132881](https://community.jeedom.com/t/demande-damelioration-de-ce-super-plugin/132881)

### 05/10/2024

- FOG image required for the widget

### 24/09/2024

- Fixing PHP 8 warnings
- Reprint of forecast texts
- Add min/max/unit values to digital commands
- Bug fix—thanks @jpty [https://community.jeedom.com/t/error-debian-12-php8/127613](https://community.jeedom.com/t/error-debian-12-php8/127613)
- Code cleanup
- Add translations
- Fixing cron jobs
- Command Name Update (Update + New) => Translation Integration
- Added "weather icon" command => Thanks @Phpvarious + added widget
- Remove "Trending" command
- ICAO code update (typo)
- All command updates have been processed => Thanks @Phpvarious
- Improvements to logs
- Change the logicalId for the "TAF valide" command from "TAFvalide" to "tafvalide"

> **Note: You must register your devices to receive the latest updates or new command features.**
>
> **Core V4.3 Mini Version**

### 05/02/2024

- Removal of community link following Core 4.4 update
- Improvements to the display below the table

### 14/01/2024

- Improvements for Core V4.4

### 08/01/2024

- Bug Fix for Drop-Down List: Airport Selection

### 01/01/2024

- Info Update for Community Regarding Core 4.4
- Typo
- PHP 8 Correction Warning

## 2023

### 02/06/2024

- Add link to Community

### 02/04/2024

- Core 4.4 Support
