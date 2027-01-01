# Metar Infos Plugin

<img src="{{site.baseurl}}/plugin-metar_infos/{{site.img}}/metar_infos_icon.png" class="pluginLogo" width="100" />

## CSS Documentation

### Device widget

Each device is shown with the plugin widget (Dashboard and mobile):

- header: animated weather image (light or dark version depending on the Jeedom theme, switched immediately when the theme changes), airport name and ICAO code, sky condition, observation time (its age in a tooltip), CAVOK badge, temperature and feels-like temperature (if it differs); "METAR not valid" if the last observation is not valid;
- measurements: humidity, dew point, pressure, visibility (and minimum visibility with its direction), wind (compass with the arrow pointing the way the wind is going, direction and degrees, speed, direction range if the wind is variable), gusts (only if there are any);
- clouds: up to 3 layers with their altitude;
- weather score: bar from 0 (blue sky) to 14 (downpour);
- **Other information**: collapsed block (a click on its title opens or closes it, the choice is kept by the browser), with the number of pieces of information present in the METAR: recent weather, runway state, runway visual range, wind shear, remarks ("None" if the information is not in the METAR);
- weather report, limited to a few lines (**Read more** shows the whole text);
- forecasts (TAF) with their validity period and the forecast max / min temperatures, for the "Observations (METAR) + Forecasts (TAF)" type;
- **Raw data**: shows the received METAR (and TAF); data source (NOAA).

The widget honors the "Display" box of the commands: an unchecked command is not shown on the widget (its box, its line or its block is hidden). The calculation commands (METAR and TAF validity, wind direction as text, UTC time, TAF date, variable wind range, minimum visibility direction) are still used even when unchecked. The "Remarks" command (RMK part of the METAR, mostly used in the United States) is unchecked by default. It is used when the "Widget template" box is checked in the device's advanced configuration (Display tab). It is checked by default. Box unchecked: standard Jeedom display, command by command.

The size of the image and of the temperature follows the width of the tile.

> <img src="{{site.baseurl}}/plugin-metar_infos/{{site.img}}/metar_widget.png" alt="Widget, light theme" width="700" />

> <img src="{{site.baseurl}}/plugin-metar_infos/{{site.img}}/metar_widget_dark.png" alt="Widget, dark theme" width="700" />

### Animated images

The weather images are in the folder `plugins/Metar_infos/core/template/images/animate`: `<name>.svg` for the light theme (grey clouds with an outline) and `<name>_dark.svg` for the dark theme (white clouds). They are also used by the widget of the "Weather icon" command (standard display).

| Image | Weather |
| :---- | :---- |
| `sunny`, `sunny-n` | Clear sky (day, night) |
| `few`, `few-n` | Few clouds |
| `scattered`, `scattered-n` | Scattered clouds |
| `broken`, `broken-n` | Broken clouds |
| `overcast` | Overcast sky |
| `haze`, `haze-n` | Haze |
| `fog` | Fog |
| `drizzle` | Drizzle |
| `rain` | Rain |
| `snow` | Snow |

### Widget CSS file

The appearance of the widget is defined in the file `plugins/Metar_infos/desktop/css/Metar_infos_widget.css`.

> This file is replaced at each plugin update: do not modify it. Put your own rules in Jeedom's advanced customization (**Settings → System → Advanced customization**, CSS part), reusing the classes below.

All the widget classes begin with `mtr-`.

| Class | Widget element |
| :----- | :---------------- |
| `mtr-widget` | Widget root (all rules begin with `.mtr-widget`) |
| `mtr-mobile` | Widget root in the mobile version |
| `mtr-invalid` | Widget root when the METAR is not valid (header and measurements dimmed) |
| `mtr-body` | Widget content, below the title |
| `mtr-hero`, `mtr-art`, `mtr-img` | Header, circle and animated weather image |
| `mtr-main` | Text part of the header |
| `mtr-name`, `mtr-code` | Airport name and ICAO code |
| `mtr-sky` | Sky condition |
| `mtr-badges`, `mtr-badge`, `mtr-badge-time`, `mtr-badge-cavok`, `mtr-badge-valid`, `mtr-badge-invalid` | Badges: observation time, CAVOK, valid METAR (green), invalid METAR (red) |
| `mtr-taf-state` | Forecasts: TAF validity badge next to the title (green: valid, red: not valid) |
| `mtr-tempbox`, `mtr-temp`, `mtr-feels` | Temperature block, temperature, feels-like temperature |
| `mtr-grid`, `mtr-chip`, `mtr-chip-icon`, `mtr-chip-value`, `mtr-chip-label`, `mtr-chip-sub` | Measurements: grid, chip, colored icon, value, name, additional information (minimum visibility, variable wind) |
| `mtr-wind`, `mtr-wind-text` | Wind chip, speed |
| `mtr-dirbox`, `mtr-compass`, `mtr-compass-n`, `mtr-compass-ring`, `mtr-compass-needle`, `mtr-dirtext` | Wind compass: block, compass, letter N, ring, arrow pointing the way the wind is going, direction and degrees |
| `mtr-clouds`, `mtr-clouds-head`, `mtr-layers`, `mtr-layer`, `mtr-layer-text`, `mtr-layer-alt` | Clouds: block, title, layers, description and altitude |
| `mtr-clouds-body`, `mtr-cloud-scale`, `mtr-cloud-ground`, `mtr-cloud-mark`, `mtr-cloud-mark-alt` | Clouds: diagram of the layer heights (ground at the bottom, each layer at its height with its altitude) |
| `mtr-none` | Missing text (message in italics) |
| `mtr-score-head`, `mtr-score-hint` | Weather score: title and scale (0: blue sky, 14: downpour) |
| `mtr-score`, `mtr-score-bar`, `mtr-score-fill`, `mtr-score-value` | Weather score: bar, filled part, value |
| `mtr-details-head`, `mtr-details-chevron`, `mtr-details-title`, `mtr-details-count`, `mtr-details-some`, `mtr-details-list` | Other information: clickable title, chevron, title text, number of pieces of information present (`mtr-details-some`: at least one), list; `mtr-open` on `mtr-details`: open block |
| `mtr-details`, `mtr-detail`, `mtr-detail-last`, `mtr-detail-label`, `mtr-detail-value` | Other information: block, line (`mtr-detail-date` for dates: `mtr-detail-metar-date`, `mtr-detail-taf-date`; `mtr-detail-temps_recent`, `mtr-detail-pistes`, `mtr-detail-rvr`, `mtr-detail-cisaillement`, `mtr-detail-remarques`), last line, name, value (`mtr-none`: "None") |
| `mtr-card`, `mtr-card-head`, `mtr-card-title` | Frame of a text, header and title |
| `mtr-bulletin`, `mtr-taf`, `mtr-taf-temps` | Weather report, forecasts (TAF), forecast max / min temperatures |
| `mtr-text`, `mtr-clamp`, `mtr-open` | Text; limited to a few lines; `mtr-open`: whole text |
| `mtr-link` | Read more / Collapse, Raw data links |
| `mtr-foot`, `mtr-raw`, `mtr-source` | Widget foot, raw data, source |

The accent color is the variable `--mtr-c1`. The size of the image (`mtr-art`), of the temperature and of the values follows the width of the tile (`cqw` units: `mtr-body` is a CSS container).

Narrow tile (content under 320 px): the temperature moves below the airport if there is not enough room and the clouds diagram moves above the layers. The text size also follows the tile width: base text from 10 to 16 px (12 px for a content of 340 px), and each text is defined with the variable `--mtr-u` (1 px for a content of 340 px), for example `font-size: calc(11 * var(--mtr-u))`. To enlarge or reduce all the texts at once, redefine the variable on `.mtr-widget .mtr-body`, for example `.mtr-widget .mtr-body { --mtr-u: calc(clamp(12px, 4cqw, 18px) / 12); }`.

Example rules for advanced customization:

```css
/* Temperature in orange */
.mtr-widget .mtr-temp { color: rgb(240, 140, 50); }
/* Fixed-size weather image */
.mtr-widget .mtr-art { width: 70px; height: 70px; }
/* Without the weather score */
.mtr-widget .mtr-score, .mtr-widget .mtr-score-head { display: none; }
/* Without the cloud height diagram */
.mtr-widget .mtr-cloud-scale { display: none !important; }
```
