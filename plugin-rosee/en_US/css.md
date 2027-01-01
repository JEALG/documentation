# Rosée - Givre - Trend Plug-in

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_icon.png" class="pluginLogo" width="100" />

## CSS documentation

The widget's appearance is defined in the `plugins/rosee/desktop/css/meteo_widget.css` file (identical file in the 3 plugins).

> This file is replaced at each plugin update: do not modify it. Put your own rules in Jeedom's advanced customization (**Settings → System → Advanced customization**, CSS part), reusing the classes below.

### Preview

Examples of the widget with Jeedom's light theme then dark theme:

> <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_widget.png" alt="Widget, light theme" width="700" />

> <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_widget_dark.png" alt="Widget, dark theme" width="700" />

### Animated images

Large header image according to the calculation type (animated in the widget):

| Calculation type | Light theme | Dark theme |
| :------------- | :---------: | :----------: |
| Dew point | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_rosee.svg" alt="Dew point" width="60" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_rosee_dark.svg" alt="Dew point" width="60" /></span> |
| Dew - Frost | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_rosee_givre.svg" alt="Dew - Frost" width="60" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_rosee_givre_dark.svg" alt="Dew - Frost" width="60" /></span> |
| Frost point | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_givre.svg" alt="Frost point" width="60" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_givre_dark.svg" alt="Frost point" width="60" /></span> |
| Absolute humidity | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_humidityabs.svg" alt="Absolute humidity" width="60" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_humidityabs_dark.svg" alt="Absolute humidity" width="60" /></span> |
| Feels-like temperature | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_temperature.svg" alt="Feels-like temperature" width="60" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_temperature_dark.svg" alt="Feels-like temperature" width="60" /></span> |

Trend image (Trend calculation): the arrow advances gently in its direction.

| Trend | Light theme | Dark theme |
| :------- | :---------: | :----------: |
| <b>0</b> Significant deterioration, unstable | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_0_light.svg" alt="Trend 0" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_0_dark.svg" alt="Trend 0" width="40" /></span> |
| <b>1</b> Deterioration, prolonged bad weather | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_1_light.svg" alt="Trend 1" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_1_dark.svg" alt="Trend 1" width="40" /></span> |
| <b>2</b> Slow deterioration, stable weather | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_2_light.svg" alt="Trend 2" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_2_dark.svg" alt="Trend 2" width="40" /></span> |
| <b>3</b> Slow improvement, stable weather | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_3_light.svg" alt="Trend 3" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_3_dark.svg" alt="Trend 3" width="40" /></span> |
| <b>4</b> Improvement, lasting good weather | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_4_light.svg" alt="Trend 4" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_4_dark.svg" alt="Trend 4" width="40" /></span> |
| <b>5</b> Strong clearing, unstable | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_5_light.svg" alt="Trend 5" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_5_dark.svg" alt="Trend 5" width="40" /></span> |

### Classes
All the widget classes start with `mtw-`.

| Class | Widget element |
| :----- | :---------------- |
| `mtw-widget` | Root of the widget (all rules start with `.mtw-widget`) |
| `mtw-mobile` | Root of the widget in mobile version |
| `mtw-hero` | Header: large icon, calculation type, main values, message |
| `mtw-art` | Slot for the large header image or icon |
| `mtw-img` | Animated image of the calculation type, with the calculation type class: `mtw-img-rosee`, `mtw-img-rosee_givre`, `mtw-img-givre`, `mtw-img-humidityabs`, `mtw-img-temperature` |
| `mtw-tendance` | Animated trend image (Trend calculation) |
| `mtw-ico` | Header icon when there is no image, with the calculation type class: `mtw-ico-rosee`, `mtw-ico-rosee_givre`, `mtw-ico-givre`, `mtw-ico-humidityabs`, `mtw-ico-temperature`, `mtw-ico-tendance`; `mtw-ico-unknown`: question mark (no data) |
| `mtw-type` | Name of the calculation type |
| `mtw-big`, `mtw-biglabel` | Main value and its name |
| `mtw-msg` | Message (trend, frost, comfort) |
| `mtw-scale`, `mtw-scale-bar`, `mtw-scale-cursor` | Comfort scale of the feels-like temperature (from cold to hot) |
| `mtw-measures`, `mtw-chip`, `mtw-chip-value`, `mtw-chip-label` | Measurements chosen in the configuration (temperature, humidity, pressure, wind), under the header, across the full width |
| `mtw-compass`, `mtw-dirtext` | Compass and wind direction text |
| `mtw-alerts`, `mtw-alert`, `mtw-on` | Alerts; `mtw-on`: active alert |
| `mtw-level-info`, `mtw-level-frost`, `mtw-level-warning`, `mtw-level-danger` | Alert level: dew, frost, Humidex pre-alert, Humidex alert |
| `mtw-tiles`, `mtw-tile`, `mtw-tile-value`, `mtw-tile-label` | Tiles of the other results |

The animated images are in the `plugins/rosee/core/template/img/animate` folder: `<calculation>.svg` for the light theme and `<calculation>_dark.svg` for the dark theme (switched immediately when the Jeedom theme changes). The trend images are `plugins/rosee/core/template/img/tendance_<0 to 5>_light.svg` and `_dark.svg`.

The size of the large image, the icon, and the main value follows the width of the tile (`cqw` units: the widget content, class `mtw-body`, is a CSS container). Narrow tile (content below 380 px): image, spacing, and labels reduced; below 280 px: image above the values. Example to set the size:

The size of the texts also follows the width of the tile: base text from 10 to 16 px (12 px for a content of 340 px), and each text is defined with the `--mtw-u` variable (1 px for a content of 340 px), for example `font-size: calc(11 * var(--mtw-u))`. To enlarge or reduce all the texts at once, redefine the variable on `.mtw-widget .mtw-body`, for example `.mtw-widget .mtw-body { --mtw-u: calc(clamp(12px, 4cqw, 18px) / 12); }`.

```css
.mtw-widget .mtw-img { width: 64px; height: 64px; }
.mtw-widget .mtw-ico { font-size: 52px; }
```

The color of an active alert is the `--mtw-alert` variable of its level.

Examples of rules for the advanced customization:

```css
/* Larger main value */
.mtw-widget .mtw-big { font-size: 36px; }
/* Active dew alert in blue */
.mtw-widget .mtw-level-info { --mtw-alert: rgb(60, 140, 220); }
/* Tiles without background */
.mtw-widget .mtw-tile { background: none; }
/* Rule for this plugin's devices only */
.mtw-widget[data-eqType="rosee"] .mtw-msg { font-style: italic; }
```
