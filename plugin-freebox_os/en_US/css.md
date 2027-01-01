# Freebox_OS Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## CSS documentation

The plugin styles are grouped into two files:

- **`plugins/Freebox_OS/desktop/css/Freebox_OS.css`**: common styles, used by:
  - the **dedicated widget** of the devices (Dashboard and mobile), when the **Widget template** box is checked in the device's advanced configuration;
  - the **network device tile** (Connected devices / Guest Wifi connected devices equipment);
  - the **Network tool**, **Schedule** (Wifi, downloads, LED, standby mode), **Scheduled pauses** (parental control) and **AirMedia** windows;
- **`plugins/Freebox_OS/desktop/css/Freebox_OS_remote.css`**: player remote control, loaded only when the widget displays one.

> **Important**
>
> These files are replaced with each plugin update: do not modify them directly, your changes would be lost.
>
> Put your own rules in Jeedom's advanced customization: **Settings → System → Advanced customization**, CSS tab (see the [Jeedom documentation on advanced customization](https://doc.jeedom.com/core/4.6/en_US/custom)). They are kept during updates. If a rule is not applied, add `!important` at the end of the value.

## The plugin colors

| Example | Color | Value | Use |
| :---: | --- | --- | --- |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(150, 201, 39)"></span> | Green | `rgb(150, 201, 39)` | "Apply" / "Start" buttons, active state, green check, download rate, sliders |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(80, 140, 220)"></span> | Blue | `rgb(80, 140, 220)` | Upload rate, information badges, schedule button icon |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | Orange | `rgb(240, 160, 60)` | Warning (disk almost full, pause name already used) |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | Red | `rgb(220, 70, 60)` | Error, stop, disk full, value in alert |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(205, 30, 37)"></span> | Free Red | `rgb(205, 30, 37)` | Widget header icon |

### Button preview

| Example | Class | Use |
| --- | --- | --- |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(150, 201, 39);border:1px solid rgb(150, 201, 39);color:rgb(22, 26, 31)"><i style="color:rgb(22, 26, 31) !important" class="fas fa-check"></i> Apply</span> | `fbx-apply`, `fbx-start` | Apply, start |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(190, 0, 0);border:1px solid rgb(190, 0, 0);color:rgb(255, 255, 255)"><i style="color:rgb(255, 255, 255) !important" class="fas fa-stop"></i> Stop</span> | `fbx-danger` | Stop (VM, downloads, WPS session), clear the call log, delete all voice messages |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(190, 0, 0);border:1px solid rgb(190, 0, 0);color:rgb(255, 255, 255)"><i style="color:rgb(255, 255, 255) !important" class="fas fa-user-lock"></i> Block</span> | `fbx-block` | Block (parental control) |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(240, 173, 78);border:1px solid rgb(240, 173, 78);color:rgb(255, 255, 255)"><i style="color:rgb(255, 255, 255) !important" class="fas fa-sync"></i> Restart</span> | `fbx-warning` | Restart (Freebox, VM) |

## The dedicated widget

The widget is built from the **`fbx-widget`** class (plus **`fbx-mobile`** on the mobile version).

The text size also follows the tile width: base text from 10 to 16 px (12 px for a 340 px content), and each text is defined with the `--fbx-u` variable (1 px for a 340 px content), for example `font-size: calc(11 * var(--fbx-u))`. To enlarge or reduce all texts at once, redefine the variable on `.fbx-widget .fbx-body`, for example `.fbx-widget .fbx-body { --fbx-u: calc(clamp(12px, 4cqw, 18px) / 12); }`. The windows, the input fields, the buttons and the remote control keep fixed sizes. Narrow tile (content less than 300 px): label and control (list, input) one below the other, statistics below the value, 4 images per row in the image picker.

| Element | Class | Description |
| --- | --- | --- |
| Body | `fbx-body` | Header then stacked parts |
| Header | `fbx-head` | Icon or image, title, subtitle and status badge |
| Image picker | `fbx-pick` | Grid of images under the header (e.g. parental control profile image); `fbx-on` = current image (outlined in green) |
| Secondary text | `fbx-muted` | Subtitle, part title |
| Part | `fbx-section` | Group of rows; `fbx-sep` adds the separator line |
| Part title | `fbx-title` | Title on the left, tool buttons (`fbx-tool`) on the right, e.g. the calendar |
| Schedule tool button | `fbx-planning` | Blue icon of the button that opens a schedule (Wifi, parental control pauses) |
| Info row | `fbx-info` | Label on the left, value on the right |
| Value in alert | `fbx-alert` | Value shown in red |
| Hidden data | `fbx-secret` | Sensitive data (Wifi network name, IP addresses): first 3 characters then `*`, eye in the part title to show it |
| Bar | `fbx-bar` | Bar under a row (rates, disks); `fbx-up` = blue, `fbx-warn` = orange, `fbx-full` = red |
| Switch | `fbx-switch` | Label on the left, toggle on the right: `fa-toggle-on` icon (green, `icon_green`) if enabled, `fa-toggle-off` (gray) if disabled |
| Row with control | `fbx-line` | Choice list or slider on the right |
| Language flag | `fbx-langflag` | Flag of the chosen language before the "Language" list (System): `img` image |
| Locked list | `fbx-locked` | Choice list disabled by another setting: dimmed label |
| Slider | `fbx-slider` | Thin track, filled part in green, value on the right |
| Buttons | `fbx-buttons` | Buttons side by side (`fbx-vertical`: one below the other) |
| Green button | `fbx-start`, `fbx-apply` | Start, apply |
| Stop button | `fbx-danger` | Jeedom red background, white text: stop (VM, downloads, WPS session), clear the call log, delete all voice messages |
| Block button | `fbx-block` | Same colors as Stop: block (parental control) |
| Orange button | `fbx-warning` | Jeedom orange background, white text: restart (Freebox, VM) |
| Expandable list | `fbx-group`, `fbx-list` | Clickable title row then items; `fbx-open` = expanded list, `fbx-empty` = empty list (nothing to expand), `fbx-new` = new item (in bold) |
| Arrow | `fbx-arrow` | Small arrow after the label of an expandable list or a collapsed part |
| Item icon | `fbx-flag` | Green check (`fbx-ok`) or red cross before an item (scheduled pauses) |
| Remote control screen | `fbx-screen` | Player: channel number and name above the keys; `fbx-typing` = digits being entered (in green, larger) |
| Keys | `fbx-keys` | Player: grid of remote control keys (channels, digits, volume, playback), number of columns given by the `--fbx-cols` variable; `fbx-key-empty` = empty cell |
| Active key | `fbx-on` | Two-state key enabled (mute): icon in red |
| Waiting | `fbx-wait` | Command sent, waiting for the Freebox's response |
| Dimmed button | `fbx-off` | Button disabled depending on the state (e.g. VM): no color change on hover |

### The player remote control

The player remote control (`fbx-remote` part) has its own stylesheet, `Freebox_OS_remote.css`, loaded only when the widget displays one. The keys and the screen reuse the `fbx-keys` and `fbx-screen` classes above.

| Element | Class | Description |
| --- | --- | --- |
| Case | `fbx-remote` | Dark case of the remote control; the light at the top turns on while a key is being sent (`fbx-wait` key); `fbx-off` = player off (keys dimmed except Power, screen dimmed, animations stopped) |
| Columns | `fbx-cols`, `fbx-col` | Dashboard: remote control on two centered columns |
| Navigation pad | `fbx-keys-dpad` | Disc of arrows, OK in the center |
| Free key | `fbx-keys-free` | Row of the Free key (large capsule) |
| Applications | `fbx-keys-apps` | Applications row: smaller keys; `fbx-netflix` = Netflix key (red N) |
| Wide key | `fbx-key-wide` | Key with several icons (e.g. Play - Pause) |
| Volume and channels | `fbx-cap-top`, `fbx-cap-bottom`, `fbx-key-caption` | Vertical capsules: top key, bottom key, name in the middle (Vol, Ch) |
| Power key | `fbx-danger` | Theme red background and white icon (like the Stop button); player on (`fbx-lit`): white background and animated red icon |
| Current key | `fbx-current` | Displayed application: green ring that breathes, icon that pulses |
| Lit key | `fbx-lit` | E.g. subtitles active: green icon that pulses, green halo |
| Active key | `fbx-on` | Mute active: red icon that pulses, red halo |

The animations are stopped if the system requests reduced animations.

```css
/* Remote control in light gray */
.fbx-widget .fbx-remote { background: rgb(90, 90, 95) !important; }
/* No animation on the current key */
.fbx-widget .fbx-remote .fbx-keys > .btn.fbx-current::after, .fbx-widget .fbx-remote .fbx-keys > .btn.fbx-current i { animation: none; }
```

### The connected devices

Device tiles (command widget) and widget of the Connected devices equipment (tiles grouped by category).

| Element | Class | Description |
| --- | --- | --- |
| Tile | `fbxNet-tile`, `fbxNet-card` | Tile of a device and its frame; `fbxNet-on` = connected (colored border), `fbxNet-off` = disconnected (dimmed icon) |
| Icon | `fbxNet-iconBox`, `fbxNet-fallback` | Icon area; Font Awesome icon if the box has no image for this device type |
| Texts | `fbxNet-name`, `fbxNet-ip` | Name and IP address of the device |
| Click | `fbxNet-click` | Clickable tile (`--fbxNet-hover` background on hover) |
| List | `fbxNet-list`, `fbxNet-grid` | Connected devices widget: list of categories, grid of tiles |
| Category | `fbxNet-groupHead`, `fbxNet-count` | Category title (filled according to the share of connected devices), number connected / total |
| | `fbxNet-group-<category>`, `fbxNet-cat-<category>` | Part and tile of a category: `personal_device` (computers and mobiles), `network`, `multimedia`, `home`, `other`, `none` |

## The windows

| Window | Class | Description |
| --- | --- | --- |
| AirMedia | `fbxAir-path` | Current folder |
| | `fbxAir-list`, `fbxAir-item`, `fbxAir-size` | List of files on the Freebox disk, one row per file, size on the right |
| Schedule (Wifi, downloads, LED, standby mode) | `fbxPlanning_control` | Settings above the grid (e.g. Scheduling switch, standby type) |
| | `fbxPlanning_state` | Legend state; `fbxPlanning_active` = chosen state (framed in green) |
| | `fbxPlanning_day`, `fbxPlanning_hour` | Day name, hours in the grid header |
| | `fbxPlanning_cell` | Grid cell (color = state); `fbxPlanning_hourStart` = start of an hour (stronger line) |
| | `fbxPlanning_changed`, `fbxPlanning_readOnly` | Modified grid ("Apply" button highlighted), read only (non-administrator user) |
| Scheduled pauses (parental control) | `fbxPauses_day`, `fbxPauses_zone` | Dots of a pause's days and of the holiday zones; `fbxPauses_on` = chosen (in green), `fbxPauses_off` = not available, `fbxPauses_holidays` = "School holidays" |
| | `fbxPauses_holidaysRow` | Profile holidays row: zones on the left, "Apply" button on the right |
| | `fbxPauses_row` | Row of the pause list; `fbxPauses_selected` = pause open in the form, `fbxPauses_disabled` = disabled pause (dimmed) |
| | `fbxPauses_state`, `fbxPauses_ok` | Active column: green check or red cross |
| | `fbxPauses_grid`, `fbxPauses_hours` | Form of a pause: labels on the left, fields on the right; start and end hours on one row |
| | `fbxPauses_readOnly` | Read-only form |

## The CSS variables

| Variable | Role |
| --- | --- |
| `--fbx-pct` | Filled part of a slider, calculated by the widget: do not modify it |
| `--fbx-cols` | Number of columns of a key grid (player remote control), given by the widget: do not modify it |
| `--fbxNet-line` | Border of a network tile |
| `--fbxNet-soft` | Background of a network tile |
| `--fbxNet-hover` | Background of a network tile on hover |
| `--fbxNet-accent` | Border of a connected device |
| `--fbxNet-fill` | Connected devices widget: fill green of the category title |
| `--fbxNet-pct` | Connected devices widget: share of connected devices of the category (calculated by the widget) |
| `--fbxNet-accent-<category>` | Border of a connected device of this category (default `--fbxNet-accent`) |
| `--fbxNet-fill-<category>` | Fill of this category's title (default `--fbxNet-fill`) |
| `--fbxNet-search` | Connected devices widget: background of the "Search for new devices" button (green of the "Start" buttons by default) |
| `--fbxPlanning-…` | Colors of the schedule cells (see "Schedule colors") |

### Schedule colors

The colors of the schedule cells (and of the legend) are CSS variables, modifiable like the rest:

| Example | Variable | Default value | State |
| :---: | --- | --- | --- |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(76, 168, 52)"></span> | `--fbxPlanning-wifi-on` | `rgb(76, 168, 52)` | Wifi active |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(190, 0, 0)"></span> | `--fbxPlanning-wifi-off` | `var(--al-danger-color)` | Wifi on standby |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(150, 201, 39)"></span> | `--fbxPlanning-dl-normal` | `rgb(150, 201, 39)` | Downloads: normal |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | `--fbxPlanning-dl-slow` | `rgb(240, 160, 60)` | Downloads: slow |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | `--fbxPlanning-dl-hibernate` | `rgb(220, 70, 60)` | Downloads: stopped |

> Redefine these variables on `body` (and not on `:root`) so that they take precedence over the plugin's ones.

## Customizing the CSS

To write and apply your own rules, see the [Jeedom documentation on advanced customization](https://doc.jeedom.com/core/4.6/en_US/custom).

## Jeedom core rules that take precedence over the plugin ones

The Jeedom core applies its own styles to the widgets. The plugin overrides some of them: good to know if one of your rules is not applied.

| Core rule | Effect | What the plugin does |
| --- | --- | --- |
| `.eqLogic-widget .btn:not(.btn-circle)` | Button text in bold | Set back to normal: `.fbx-widget .btn { font-weight: normal !important; }` |
| `#div_displayObject .btn` (theme) | Button text in the link color, on the Dashboard | All the plugin buttons (`fbx-start`, `fbx-apply`, `fbx-danger`, `fbx-block`, `fbx-warning`, `fbxNet-search`): rules doubled with `#div_displayObject` to keep their background and their text color, in light theme as in dark theme |
| `.eqLogic.eqLogic-widget .btn` (theme) | Button text in the link color, in the other pages | Colors of the plugin buttons with `!important` |
| `.eqLogic-widget .btn` (theme) | Gray background of the buttons | Backgrounds of the plugin buttons (`fbx-start`, `fbx-apply`, `fbx-danger`, `fbx-block`, `fbx-warning`) with `!important` |

> General rule: when two rules have `!important`, the one that contains an identifier (`#…`) takes precedence over the one that has only classes (`.…`). Inspect the element in the browser (right click → Inspect) to see which rule wins.
