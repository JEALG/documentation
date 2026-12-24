# Freebox_OS Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## CSS documentation

All the styles of the plugin are grouped in a single file: **`plugins/Freebox_OS/desktop/css/Freebox_OS.css`**.

This file is used by:

- the **dedicated widget** of the devices (Dashboard and mobile), when the **Widget template** box is checked in the advanced configuration of the device;
- the **network device tile** (Network management / Guest Wifi devices);
- the **Network tool**, **Planning** (Wifi, downloads) and **Scheduled pauses** (parental control) windows.

> **Important**
>
> This file is replaced at each plugin update: do not modify it directly, your changes would be lost.
>
> Put your own rules in Jeedom's advanced customization: **Settings → System → Advanced customization**, CSS tab (see the [Jeedom documentation on advanced customization](https://doc.jeedom.com/core/4.6/en_US/custom)). They are kept during updates. If a rule is not applied, add `!important` at the end of the value.

## The plugin colors

| Example | Color | Value | Use |
| :---: | --- | --- | --- |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(150, 201, 39)"></span> | Green | `rgb(150, 201, 39)` | "Apply" / "Start" buttons, active state, green check mark, download rate, sliders |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(80, 140, 220)"></span> | Blue | `rgb(80, 140, 220)` | Upload rate, information badges, icon of the planning buttons |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | Orange | `rgb(240, 160, 60)` | Warning (disk almost full, pause name already used) |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | Red | `rgb(220, 70, 60)` | Error, stop, full disk, value in alert |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(205, 30, 37)"></span> | Free red | `rgb(205, 30, 37)` | Icon of the widget header |

### Button preview

| Example | Class | Use |
| --- | --- | --- |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(150, 201, 39);border:1px solid rgb(150, 201, 39);color:rgb(22, 26, 31)"><i style="color:rgb(22, 26, 31) !important" class="fas fa-check"></i> Apply</span> | `fbx-apply`, `fbx-start` | Apply, start |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(190, 0, 0);border:1px solid rgb(190, 0, 0);color:rgb(255, 255, 255)"><i style="color:rgb(255, 255, 255) !important" class="fas fa-stop"></i> Stop</span> | `fbx-danger` | Stop (VM, downloads, WPS session), clear the call log, delete all voice messages |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(190, 0, 0);border:1px solid rgb(190, 0, 0);color:rgb(255, 255, 255)"><i style="color:rgb(255, 255, 255) !important" class="fas fa-user-lock"></i> Block</span> | `fbx-block` | Block (parental control) |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(240, 173, 78);border:1px solid rgb(240, 173, 78);color:rgb(255, 255, 255)"><i style="color:rgb(255, 255, 255) !important" class="fas fa-sync"></i> Restart</span> | `fbx-warning` | Restart (Freebox, VM) |

## The dedicated widget

The widget is built from the **`fbx-widget`** class (plus **`fbx-mobile`** on the mobile version).

| Element | Class | Description |
| --- | --- | --- |
| Body | `fbx-body` | Header then stacked parts |
| Header | `fbx-head` | Icon or image, title, subtitle and status badge |
| Secondary text | `fbx-muted` | Subtitle, part title |
| Part | `fbx-section` | Group of lines; `fbx-sep` adds the separator line |
| Part title | `fbx-title` | Title on the left, tool buttons (`fbx-tool`) on the right, e.g. the calendar |
| Planning tool button | `fbx-planning` | Blue icon of the button that opens a planning (Wifi, parental control pauses) |
| Info line | `fbx-info` | Label on the left, value on the right |
| Value in alert | `fbx-alert` | Value displayed in red |
| Bar | `fbx-bar` | Bar under a line (rates, disks); `fbx-up` = blue, `fbx-warn` = orange, `fbx-full` = red |
| Switch | `fbx-switch` | Label on the left, toggle on the right: `fa-toggle-on` icon (green, `icon_green`) if on, `fa-toggle-off` (grey) if off |
| Line with control | `fbx-line` | Drop-down list or slider on the right |
| Language flag | `fbx-langflag` | Flag of the chosen language in front of the "Language" list (System): `img` image |
| Slider | `fbx-slider` | Thin track, filled part in green, value on the right |
| Buttons | `fbx-buttons` | Buttons side by side (`fbx-vertical`: one below the other) |
| Green button | `fbx-start`, `fbx-apply` | Start, apply |
| Stop button | `fbx-danger` | Jeedom red background, white text: stop (VM, downloads, WPS session), clear the call log, delete all voice messages |
| Block button | `fbx-block` | Same colors as Stop: block (parental control) |
| Orange button | `fbx-warning` | Jeedom orange background, white text: restart (Freebox, VM) |
| Collapsible list | `fbx-group`, `fbx-list` | Clickable title line then items; `fbx-new` = new item (in bold) |
| Item icon | `fbx-flag` | Green check mark (`fbx-ok`) or red cross in front of an item (scheduled pauses) |
| Remote control screen | `fbx-screen` | Player: channel number and name above the keys; `fbx-typing` = digits being typed (in green, larger) |
| Keys | `fbx-keys` | Player: grid of remote control keys (channels, digits, volume, playback), number of columns given by the `--fbx-cols` variable; `fbx-key-empty` = empty cell |
| Active key | `fbx-on` | Two-state key switched on (mute): icon in red |
| Waiting | `fbx-wait` | Command sent, waiting for the Freebox answer |

## The network device tile

| Element | Class | Description |
| --- | --- | --- |
| Tile | `fbxNet-tile` | One device; `fbxNet-on` = connected (green border), `fbxNet-off` = disconnected (faded icon) |
| Card | `fbxNet-card` | Rounded square holding the icon, the name and the IP address |
| Icon | `fbxNet-iconBox` | Freebox image, or `fbxNet-fallback` if the box has none for this type |
| Name | `fbxNet-name` | Two lines at most |
| IP address | `fbxNet-ip` | In italics, below the name |
| Click | `fbxNet-click` | Dashboard: opens the Network tool window |
| Category | `fbxNet-cat-…` | Device category given by the Freebox, see the table below |

Each tile has a class with the device category:

| Class | Category | Device types |
| --- | --- | --- |
| `fbxNet-cat-personal_device` | Computers and mobile devices | Computer, Laptop, Smartphone, Tablet, Smartwatch |
| `fbxNet-cat-multimedia` | Multimedia | Console, Television, Multimedia device |
| `fbxNet-cat-network` | Network | Printer, NAS, Network device, IP phone |
| `fbxNet-cat-home` | Home | Camera, Lighting, Smart plug, Household appliance, Heating system, Shutter |
| `fbxNet-cat-other` | Other | Other, Connected vehicle |
| `fbxNet-cat-none` | No category | Freebox Player, Freebox HD, Freebox Mini, Freebox Delta |

### The dedicated widget of connected devices

With the dedicated widget, the "Connected devices" and "Guest Wifi connected devices" devices group the tiles by category. The tiles keep the classes above.

| Element | Class | Description |
| --- | --- | --- |
| List | `fbxNet-list` | Body of the widget, holds the `--fbxNet-…` variables |
| Search | `fbxNet-search` | "Search for new devices" button: full width, same style as the "Start" buttons (green background, `--fbxNet-search` variable) |
| Category | `fbxNet-group` | One part per category, with the `fbxNet-group-<category>` class (e.g. `fbxNet-group-home`, `fbxNet-group-none` without category) |
| Category title | `fbxNet-groupHead` | Icon and name of the category on the left; background filled in green according to the share of connected devices (`--fbxNet-fill` and `--fbxNet-pct` variables) |
| Count | `fbxNet-count` | Connected devices / devices of the category, on the right of the title |
| Grid | `fbxNet-grid` | Grid of the category tiles (64 px tiles, like the command widget) |

## The CSS variables

| Variable | Role |
| --- | --- |
| `--fbx-pct` | Filled part of a slider, computed by the widget: do not change it |
| `--fbx-cols` | Number of columns of a key grid (player remote control), given by the widget: do not change it |
| `--fbxNet-line` | Border of a network tile |
| `--fbxNet-soft` | Background of a network tile |
| `--fbxNet-hover` | Background of a network tile on hover |
| `--fbxNet-accent` | Border of a connected device |
| `--fbxNet-fill` | Connected devices widget: green filling of the category title |
| `--fbxNet-pct` | Connected devices widget: share of connected devices in the category (computed by the widget) |
| `--fbxNet-accent-<category>` | Border of a connected device of this category (default `--fbxNet-accent`) |
| `--fbxNet-fill-<category>` | Filling of the title of this category (default `--fbxNet-fill`) |
| `--fbxNet-search` | Connected devices widget: background of the "Search for new devices" button (green of the "Start" buttons by default) |
| `--fbxPlanning-…` | Colors of the planning cells (see "Planning colors") |

### Planning colors

The colors of the planning cells (and of the legend) are CSS variables, which can be changed like the rest:

| Example | Variable | Default value | State |
| :---: | --- | --- | --- |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(76, 168, 52)"></span> | `--fbxPlanning-wifi-on` | `rgb(76, 168, 52)` | Wifi on |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(190, 0, 0)"></span> | `--fbxPlanning-wifi-off` | `var(--al-danger-color)` | Wifi in standby |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(150, 201, 39)"></span> | `--fbxPlanning-dl-normal` | `rgb(150, 201, 39)` | Downloads: normal |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | `--fbxPlanning-dl-slow` | `rgb(240, 160, 60)` | Downloads: slow |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | `--fbxPlanning-dl-hibernate` | `rgb(220, 70, 60)` | Downloads: stopped |

> Redefine these variables on `body` (and not on `:root`) so that they take precedence over the plugin ones.

## Customizing the CSS

To write and apply your own rules, see the [Jeedom documentation on advanced customization](https://doc.jeedom.com/core/4.6/en_US/custom).

## Jeedom core rules that take precedence over the plugin ones

The Jeedom core applies its own styles to the widgets. The plugin overrides some of them: good to know if one of your rules is not applied.

| Core rule | Effect | What the plugin does |
| --- | --- | --- |
| `.eqLogic-widget .btn:not(.btn-circle)` | Button text in bold | Set back to normal: `.fbx-widget .btn { font-weight: normal !important; }` |
| `#div_displayObject .btn` (theme) | Button text in the link color, on the Dashboard | All the plugin buttons (`fbx-start`, `fbx-apply`, `fbx-danger`, `fbx-block`, `fbx-warning`, `fbxNet-search`): rules doubled with `#div_displayObject` to keep their background and text color, in light and dark theme |
| `.eqLogic.eqLogic-widget .btn` (theme) | Button text in the link color, in the other pages | Colors of the plugin buttons with `!important` |
| `.eqLogic-widget .btn` (theme) | Grey button background | Backgrounds of the plugin buttons (`fbx-start`, `fbx-apply`, `fbx-danger`, `fbx-block`, `fbx-warning`) with `!important` |

> General rule: when two rules have `!important`, the one containing an identifier (`#…`) takes precedence over the one with only classes (`.…`). Inspect the element in the browser (right-click → Inspect) to see which rule wins.
