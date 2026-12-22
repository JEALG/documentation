# Freebox_OS Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## CSS Documentation

All of the plugin's styles are grouped into a single file: **`plugins/Freebox_OS/desktop/css/Freebox_OS.css`**.

This file is used by:

- the **dedicated widget** for devices (Dashboard and mobile), when the **Dedicated Widget** option is checked for the device;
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
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(80, 140, 220)"></span> | Blue | `rgb(80, 140, 220)` | Upload speed, information badges |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | Orange | `rgb(240, 160, 60)` | Warning (disk nearly full, pause name already in use) |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | Red | `rgb(220, 70, 60)` | Error, shutdown, disk full, alert value |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 155)"></span> | Pale red | `rgb(240, 160, 155)` | "Stop" / "Restart" buttons |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(205, 30, 37)"></span> | Rouge Free | `rgb(205, 30, 37)` | Widget header icon |

Gray elements (lines, backgrounds, empty bars) automatically follow Jeedom's light or dark theme.

## The dedicated widget

The widget is built using the **`fbx-widget`** class (and **`fbx-mobile`** as well on the mobile version).

| Element | Class | Description |
| --- | --- | --- |
| Body | `fbx-body` | Header followed by stacked sections |
| Header | `fbx-head` | Icon or image, title, subtitle, and status badge |
| Secondary text | `fbx-muted` | Subtitle, section title |
| Section | `fbx-section` | Group of lines; `fbx-sep` adds a separator line |
| Section title | `fbx-title` | Title on the left, tool buttons (`fbx-tool`) on the right, e.g., the calendar |
| Info line | `fbx-info` | Label on the left, value on the right |
| Alert value | `fbx-alert` | Value displayed in red |
| Bar | `fbx-bar` | Bar below a line (data rates, disks); `fbx-up` = blue, `fbx-warn` = orange, `fbx-full` = red |
| Switch | `fbx-switch` | Label on the left, On/Off toggle on the right |
| Line with control | `fbx-line` | Drop-down list or slider on the right |
| Slider | `fbx-slider` | Thin track, green-filled section, value on the right |
| Buttons | `fbx-buttons` | Side-by-side buttons (`fbx-vertical`: one below the other) |
| Green button | `fbx-start`, `fbx-apply` | Start, Apply |
| Pale red button | `fbx-stop` | Stop, restart |
| Drop-down list | `fbx-group`, `fbx-list` | Clickable title bar followed by items; `fbx-new` = new item (in bold) |
| Item icon | `fbx-flag` | Green checkmark (`fbx-ok`) or red X in front of an item (scheduled pauses) |
| Pending | `fbx-wait` | Command sent, waiting for a response from the Freebox |

## A network device tile

| Element | Class | Description |
| --- | --- | --- |
| Tile | `fbxNet-tile` | A device; `fbxNet-on` = connected, `fbxNet-off` = disconnected |
| Card | `fbxNet-card` | Rounded square containing the icon, name, and IP address |
| Icon | `fbxNet-iconBox` | Image of the Freebox, or `fbxNet-fallback` if the box does not have one for this type |
| Name | `fbxNet-name` | Up to two lines |
| IP address | `fbxNet-ip` | In italics, below the name |
| Click | `fbxNet-click` | Dashboard: Opens the Network Tool window |

## CSS variables

| Variable | Source | Role |
| --- | --- | --- |
| `--contrast-color` | Jeedom | Light/Dark Theme Gray |
| `--logo-primary-color` | Jeedom | Primary theme color (border of a connected device, selected status in the schedule) |
| `--fbx-pct` | Plugin | Section filled by a slider, calculated by the widget: do not modify it |
| `--fbxNet-line` | Plugin | Network tile border |
| `--fbxNet-soft` | Plugin | Network tile background |
| `--fbxNet-hover` | Plugin | Background of a network tile on hover |
| `--fbxNet-accent` | Plugin | Border of a connected device |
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
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(155, 32, 23)"></span> | `--fbxPlanning-wifi-off` | `rgb(155, 32, 23)` | Wi-Fi in standby mode |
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

- **Wi-Fi Schedule: Standby mode shown in gray instead of red**

```css
body { --fbxPlanning-wifi-off: rgb(140, 140, 140); }
```

- **Orange border for connected devices**

```css
.eqLogic-widget .cmds:has(.fbxNet-tile) { --fbxNet-accent: rgb(240, 160, 60); }
```
