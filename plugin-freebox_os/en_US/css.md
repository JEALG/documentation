# Freebox_OS Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## CSS Documentation

All of the plugin's styles are grouped into a single file: **`plugins/Freebox_OS/desktop/css/Freebox_OS.css`**.

This file is used by:

- the **dedicated widget** for devices (Dashboard and mobile), when the **Widget Template** checkbox is selected in the device's advanced settings;
- the **network device tile** (Network Management / Guest Wi-Fi equipment);
- the **Network Tool**, **Schedule** (Wi-Fi, downloads), and **Scheduled Breaks** (parental controls) windows.

> **Important**
>
> This file is replaced every time the plugin is updated: do not edit it directly, as your changes will be lost.
>
> Set your own rules in Jeedom's advanced customization: **Settings → System → Advanced Customization**, CSS tab (see the [Jeedom documentation on advanced customization](https://doc.jeedom.com/core/4.6/fr_FR/custom)). These rules are preserved during updates. If a rule isn't being applied, add `!important` at the end of the value.

## Plugin Colors

| Example | Color | Value | Usage |
| :---: | --- | --- | --- |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(150, 201, 39)"></SPAN> | Green | `rgb(150, 201, 39)` | "Apply" / "Start" buttons, active state, green checkmark, downward flow, sliders |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(80, 140, 220)"></span> | Blue | `rgb(80, 140, 220)` | Upload speed, information badges, schedule button icons |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | Orange | `rgb(240, 160, 60)` | Warning (disk nearly full, pause name already in use) |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | Red | `rgb(220, 70, 60)` | Error, shutdown, disk full, alert value |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(205, 30, 37)"></span> | Rouge Free | `rgb(205, 30, 37)` | Widget header icon |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(190, 0, 0)"></span> | Jeedom Red | `var(--al-danger-color)` | "Stop," "Block," "Clear Call Log," and "Delete All Voicemails" buttons: red background from the Jeedom theme (light or dark), white text |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 173, 78)"></span> | Orange Jeedom | `var(--al-warning-color)` | "Restart" buttons: orange background from the Jeedom theme (light or dark), white text |

Gray elements (lines, backgrounds, empty bars) automatically follow Jeedom's light or dark theme.

### Button Overview

| Example | Class | Usage |
| :---: | --- | --- |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(150, 201, 39);border:1px solid rgb(150, 201, 39);color:rgb(22, 26, 31)"><i class="fas fa-check"></i> Apply</span> | `fbx-apply`, `fbx-start` | Apply, start |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(190, 0, 0);border:1px solid rgb(190, 0, 0);color:rgb(255, 255, 255)"><i class="fas fa-stop"></i> Stop</span> | `fbx-danger` | Stop (VM, downloads, WPS session), clear call log, delete all voicemails |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(190, 0, 0);border:1px solid rgb(190, 0, 0);color:rgb(255, 255, 255)"><i class="fas fa-user-lock"></i> Block</span> | `fbx-block` | Block (parental controls) |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(240, 173, 78);border:1px solid rgb(240, 173, 78);color:rgb(255, 255, 255)"><i class="fas fa-sync"></i> Restart</span> | `fbx-warning` | Restart (Freebox, VM) |

> The red color of the "Stop" button is the one used in the Jeedom theme: it's slightly different in dark mode (`rgb(185, 58, 62)`).

## The dedicated widget

The widget is built using the **`fbx-widget`** class (and **`fbx-mobile`** as well on the mobile version).

| Element | Class | Description |
| --- | --- | --- |
| Body | `fbx-body` | Header followed by stacked sections |
| Header | `fbx-head` | Icon or image, title, subtitle, and status badge |
| Secondary text | `fbx-muted` | Subtitle, section title |
| Section | `fbx-section` | Group of lines; `fbx-sep` adds a separator line |
| Section title | `fbx-title` | Title on the left, tool buttons (`fbx-tool`) on the right, e.g., the calendar |
| Schedule tool button | `fbx-planning` | Blue button icon that opens a schedule (Wi-Fi, parental control breaks) |
| Info line | `fbx-info` | Label on the left, value on the right |
| Alert value | `fbx-alert` | Value displayed in red |
| Bar | `fbx-bar` | Bar below a line (data rates, disks); `fbx-up` = blue, `fbx-warn` = orange, `fbx-full` = red |
| Switch | `fbx-switch` | Label on the left, toggle on the right: `fa-toggle-on` icon (green, `icon_green`) when enabled, `fa-toggle-off` (gray) when disabled |
| Line with control | `fbx-line` | Drop-down list or slider on the right |
| Language flag | `fbx-langflag` | Selected language flag before the "Language" list (System): `img` image |
| Slider | `fbx-slider` | Thin track, green-filled section, value on the right |
| Buttons | `fbx-buttons` | Side-by-side buttons (`fbx-vertical`: one below the other) |
| Green button | `fbx-start`, `fbx-apply` | Start, Apply |
| Stop Button | `fbx-danger` | Jeedom red background, white text: Stop (VM, downloads, WPS session), clear call log, delete all voicemails |
| Block Button | `fbx-block` | Same colors as Stop: block (parental controls) |
| Orange button | `fbx-warning` | Orange Jeedom background, white text: Restart (Freebox, VM) |
| Drop-down list | `fbx-group`, `fbx-list` | Clickable title bar followed by items; `fbx-new` = new item (in bold) |
| Item icon | `fbx-flag` | Green checkmark (`fbx-ok`) or red X in front of an item (scheduled pauses) |
| Remote control screen | `fbx-screen` | Player: channel number and name above the buttons; `fbx-typing` = numbers being entered (in green, larger) |
| Keys | `fbx-keys` | Player: remote control key layout (channels, numbers, volume, play), number of columns specified by the `--fbx-cols` variable; `fbx-key-empty` = empty slot |
| Active button | `fbx-on` | Two-state button activated (mute): red icon |
| Pending | `fbx-wait` | Command sent, waiting for a response from the Freebox |

## A network device tile

| Element | Class | Description |
| --- | --- | --- |
| Tile | `fbxNet-tile` | A device; `fbxNet-on` = connected (green border), `fbxNet-off` = disconnected (faded icon) |
| Card | `fbxNet-card` | Rounded square containing the icon, name, and IP address |
| Icon | `fbxNet-iconBox` | Image of the Freebox, or `fbxNet-fallback` if the box does not have one for this type |
| Name | `fbxNet-name` | Up to two lines |
| IP address | `fbxNet-ip` | In italics, below the name |
| Click | `fbxNet-click` | Dashboard: Opens the Network Tool window |
| Category | `fbxNet-cat-…` | Device category assigned by the Freebox; see the table below |

Each tile ports a class indicating the device category:

| Class | Category | Device Types |
| --- | --- | --- |
| `fbxNet-cat-personal_device` | Computers and mobile devices | Computer, Laptop, Smartphone, Tablet, Smartwatch |
| `fbxNet-cat-multimedia` | Multimedia | Console, TV, Multimedia Device |
| `fbxNet-cat-network` | Network | Printer, NAS, Network Device, IP Phone |
| `fbxNet-cat-home` | Home | Camera, Lighting, Smart Plug, Appliances, Heating System, Shutters |
| `fbxNet-cat-other` | Other | Other, Connected Vehicle |

| `fbxNet-cat-none` | Uncategorized | Freebox Player, Freebox HD, Freebox Mini, Freebox Delta |

### The dedicated widget for connected devices

With the dedicated widget, the "Connected Devices" and "Guest Wi-Fi Connected Devices" sections group tiles by category. The tiles retain the categories listed above.

| Element | Class | Description |
| --- | --- | --- |
| List | `fbxNet-list` | Widget body; ports the `--fbxNet-…` variables |
| Search | `fbxNet-search` | "Search for new devices" button: full width, same style as the "Start" buttons (green background, `--fbxNet-search` variable) |
| Category | `fbxNet-group` | One section per category, using the class `fbxNet-group-<category>` (e.g., `fbxNet-group-home`, `fbxNet-group-none` for unclassified) |
| Category title | `fbxNet-groupHead` | Category icon and name on the left; background filled with green based on the percentage of connected devices (variables `--fbxNet-fill` and `--fbxNet-pct`) |
| Number | `fbxNet-count` | Connected devices / devices in the category, to the right of the title |
| Grid | `fbxNet-grid` | Grid of tiles in this category (64-px tiles, like the command widget) |

## CSS variables

| Variable | Source | Role |
| --- | --- | --- |
| `--contrast-color` | Jeedom | Light/Dark Theme Gray |
| `--logo-primary-color` | Jeedom | Primary theme color (border of a connected device, selected status in the schedule) |
| `--fbx-pct` | Plugin | Section filled by a slider, calculated by the widget: do not modify it |
| `--fbx-cols` | Plugin | Number of columns in a button grid (player remote control), as specified by the widget: do not change this |
| `--fbxNet-line` | Plugin | Network tile border |
| `--fbxNet-soft` | Plugin | Network tile background |
| `--fbxNet-hover` | Plugin | Background of a network tile on hover |
| `--fbxNet-accent` | Plugin | Border of a connected device |
| `--fbxNet-fill` | Plugin | Connected Devices widget: green fill for category title |
| `--fbxNet-pct` | Plugin | Connected Devices Widget: percentage of connected devices in the category (calculated by the widget) |
| `--fbxNet-accent-<category>` | Plugin | Border of a connected device in this category (default `--fbxNet-accent`) |
| `--fbxNet-fill-<category>` | Plugin | Fills in the title of this category (default `--fbxNet-fill`) |
| `--fbxNet-search` | Plugin | Connected Devices widget: background of the "Search for new devices" button (green, same as the "Start" buttons by default) |
| `--fbxPlanning-…` | Plugin | Schedule box colors (see "Schedule Colors") |

## Windows

Each window has its own ID, which allows you to target specific elements without affecting other pages in Jeedom:

| Window | Primary ID |
| --- | --- |
| Network Tool | `#table_hostInfo`, `#table_redir`, `#hostInfo_icon` |
| Schedule (Wi-Fi, downloads) | `#fbxPlanning` (grid: `#fbxPlanning_grid`, legend: `#fbxPlanning_legend`) |
| Scheduled Breaks | `#fbxPauses` (list: `#fbxPauses_table`, form: `#fbxPauses_form`) |

### Schedule Colors

The colors of the schedule boxes (and the legend) are CSS variables and can be modified just like everything else:

| Example | Variable | Default value | Status |
| :---: | --- | --- | --- |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(76, 168, 52)"></SPAN> | `--fbxPlanning-wifi-on` | `rgb(76, 168, 52)` | Wi-Fi active |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(190, 0, 0)"></span> | `--fbxPlanning-wifi-off` | Jeedom red `var(--al-danger-color)` | Wi-Fi in standby mode (same red as the "Stop" button) |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(150, 201, 39)"></span> | `--fbxPlanning-dl-normal` | `rgb(150, 201, 39)` | Downloads: normal |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | `--fbxPlanning-dl-slow` | `rgb(240, 160, 60)` | Downloads: slow |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | `--fbxPlanning-dl-hibernate` | `rgb(220, 70, 60)` | Downloads: Off |

> Redefine these variables on `body` (rather than on `:root`) so that they take precedence over the plugin's variables.

## Examples

Copy the rules below into **Settings → System → Advanced Customization**, CSS tab (see the [Jeedom documentation on advanced customization](https://doc.jeedom.com/core/4.6/fr_FR/custom)).

- **Change the color of the downward flow bars**

```css
.fbx-widget .fbx-bar > span { background: rgb(0, 150, 136); }
```

- **Blue "Apply" and "Start" buttons**

```css
.fbx-widget .btn.fbx-start, .fbx-widget .btn.fbx-apply { background: rgb(80, 140, 220) !important; border-color: rgb(80, 140, 220) !important; }
```

- **Larger network tiles**

```css
.eqLogic-widget .cmds:has(.fbxNet-tile) { grid-template-columns: repeat(auto-fill, 100px); }
.fbxNet-card { width: 100px; height: 110px; }
```

- **Network tiles: blue border for connected home devices**

```css
.fbxNet-cat-home.fbxNet-on .fbxNet-card { border-color: rgb(80, 140, 220); }
```

- **Connected devices: Title in blue and name in lowercase**

```css
.fbx-widget .fbxNet-list { --fbxNet-fill: rgba(80, 140, 220, .35); }
.fbx-widget .fbxNet-groupHead { text-transform: none; }
```

- **Smart devices: one color per category**

Each category has its own variables, which are not defined by default (same color for all): `--fbxNet-accent-<category>` (border of a connected device) and `--fbxNet-fill-<category>` (title fill), where `<category>` = `personal_device`, `network`, `multimedia`, `home`, `other`, or `none`. Example for the "Home" category in orange:

```css
body { --fbxNet-accent-home: rgb(240, 160, 60); --fbxNet-fill-home: rgba(240, 160, 60, .35); }
```

- **Wi-Fi Schedule: Standby mode shown in gray instead of red**

```css
body { --fbxPlanning-wifi-off: rgb(140, 140, 140); }
```

- **Switches: Toggle switch on (blue), toggle switch off (red)**

```css
.fbx-widget .fbx-switch .fa-toggle-on { color: rgb(80, 140, 220) !important; }
.fbx-widget .fbx-switch .fa-toggle-off { color: rgb(220, 70, 60) !important; }
```

- **Player remote control: higher buttons and blue screen**

```css
.fbx-widget .fbx-keys > .btn { padding: 10px 0; }
.fbx-widget .fbx-screen.fbx-typing { color: rgb(80, 140, 220); }
```

- **Larger switches**

```css
.fbx-widget .fbx-switch > i { font-size: 24px; }
```

- **Orange border for connected devices**

```css
.eqLogic-widget .cmds:has(.fbxNet-tile) { --fbxNet-accent: rgb(240, 160, 60); }
```

- **Button text in bold (like other Jeedom widgets)**

The plugin displays button text in a non-bold font (`.fbx-widget .btn { font-weight: normal !important; }`). To revert to the core's bold font:

```css
.fbx-widget .btn { font-weight: bold !important; }
```

- **Button text color on the Dashboard**

On the Dashboard, the Jeedom theme overrides the link color for all widget buttons, using a rule that starts with an ID (`#div_displayObject .btn`). A rule that starts only with classes will not take precedence, even with `!important`. So add `#div_displayObject` at the beginning, while also keeping the version without the ID for views, design, and mobile:

```css
.fbx-widget .btn.fbx-start,
#div_displayObject .fbx-widget .btn.fbx-start,
#div_displayObject .fbx-widget .btn.fbx-start:hover { color: rgb(255, 255, 255) !important; }
```

## Jeedom core rules that take precedence over those of the plugin

The Jeedom core applies its own styles to widgets. The plugin overrides some of these styles—this is something to keep in mind if one of your rules isn't being applied.

| Core Rule | Effect | What the plugin does |
| --- | --- | --- |
| `.eqLogic-widget .btn:not(.btn-circle)` | Button text in bold | Reset to normal: `.fbx-widget .btn { font-weight: normal !important; }` |
| `#div_displayObject .btn` (theme) | Button text in link color on the Dashboard | All plugin buttons (`fbx-start`, `fbx-apply`, `fbx-danger`, `fbx-block`, `fbx-warning`, `fbxNet-search`): rules combined with `#div_displayObject` to preserve their background and text colors in both light and dark themes |
| `.eqLogic.eqLogic-widget .btn` (theme) | Button text in the same color as links on other pages | Plugin button colors with `!important` |
| `.eqLogic-widget .btn` (theme) | Gray button backgrounds | Plugin button backgrounds (`fbx-start`, `fbx-apply`, `fbx-danger`, `fbx-block`, `fbx-warning`) with `!important` |

> General rule: When two rules have `!important`, the one that contains an identifier (`#…`) takes precedence over the one that only has classes (`.…`). Inspect the element in the browser (right-click → Inspect) to see which rule takes precedence.
