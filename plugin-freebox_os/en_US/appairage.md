# Freebox_OS Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Pairing (Authentication)

Pairing links Jeedom to the Freebox: the Freebox authorizes the plugin application, then the access rights of this application are set in Freebox OS. It only needs to be done once, after installing the plugin (or after changing Freebox).

> **Prerequisites**
>
> - The Freebox Server must be at least version **{{ site.data.freebox_os.firmware_min }}**.
> - Jeedom must have a name (**Settings → System → Configuration**, **General** tab): without a name, pairing cannot continue.
> - You must be able to reach the Freebox during pairing: the authorization request has to be confirmed on the Freebox screen, within a short time.

### Open the wizard

On the main page of the plugin, click **Pairing**.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-rss" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(115, 115, 115) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(115, 115, 115)">Pairing</span></span></p>

### Overview of the wizard

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_01_accueil.png" alt="Pairing wizard" width="600" /></p>

- **At the very top**: the pairing progress bar (green at the end, red in case of error).
- **Below the progress bar**: the Freebox logo on the left, the Jeedom logo on the right, linked by arrows animated in both directions (red from the Freebox to Jeedom, green from Jeedom to the Freebox).
- **Below the logos**: the steps of the wizard. The current step is red, the completed steps are green.
- **Below the steps**: all the buttons, always in the same place: **Previous** on the left, in the middle the **Documentation** button (which opens this page) with the buttons of the current step (Save, Start authentication, Verification of rights...), **Next** on the right.

### Step 1: Home

Click **Next** to start.

### Step 2: Settings

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_02_reglage.png" alt="Settings" width="600" /></p>

- **IP Freebox**: connection address of the Freebox _(default: mafreebox.freebox.fr)_.
- **Name of connected equipment**: the name of Jeedom, cannot be changed here.
- **Freebox API version**: version of the API used, cannot be changed.
- **Automatically add detected devices to**: default object (room) of the created devices.
- **Create the Air Media device**: if the box is checked, the Air Media device is created during the device search _(default: unchecked)_.
  > AirMedia is really unreliable: it depends on the player, and many of them refuse what the Freebox sends (Apple devices in particular). See the [FAQ]({{site.baseurl}}/plugin-freebox_os/en_US/faq).

When the plugin log is in **Debug** mode, two more fields are displayed:

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_02_reglage_debug.png" alt="Settings in debug mode" width="600" /></p>

- **Freebox server application name**: name of the application declared on the Freebox _(default: Plugin Freebox OS)_.
- **Id of Freebox server application**: identifier of this application _(default: plugin.freebox.jeedom)_.

Buttons:

- **Save**: saves the settings. To be done after each change.
- **Reset configuration**: restores the default settings:
  - **IP Freebox**: mafreebox.freebox.fr;
  - **Name of connected equipment**: current name of Jeedom (useful if Jeedom was renamed since the last pairing);
  - **Freebox API version**: default version of the plugin;
  - **Freebox server application name**: Plugin Freebox OS;
  - **Id of Freebox server application**: plugin.freebox.jeedom;
  - the detected box type is cleared, it will be read again during the device search.

  The values are saved immediately (no need to click **Save**). The pairing is kept: there is no need to authenticate again. The default object, the Air Media option, the Freebox Delta settings and the devices are not changed.

### Step 3: Authentication

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_04_authentification.png" alt="Authentication" width="600" /></p>

If the Freebox is not yet linked to Jeedom:

1. Stand in front of the Freebox (or ask someone to): you only have a few seconds to confirm.
2. Click **Start authentication** (orange button, below the steps).
3. Confirm the authorization request on the Freebox screen.

The wizard follows the request and displays its status:

| Message | Meaning | What to do |
|---|---|---|
| You have not yet validated the application on the Freebox | Request pending | Confirm on the Freebox screen |
| Congratulations, your Freebox is now connected to Jeedom | Authorization granted | Click **Next** |
| You did not validate in time | Time limit exceeded | Start the authentication again |
| You refused | Request refused on the Freebox | Start the authentication again |
| The application has an invalid token or has been revoked | Authorization removed in Freebox OS | Start the authentication again |
| The association of new applications is disabled | Freebox OS setting | Allow new applications in Freebox OS (access management), then start the authentication again |

If the Freebox is already linked, click **Next** directly.

### Step 4: Rights

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_05_droits.png" alt="Rights" width="600" /></p>

The plugin application needs access rights, set directly in Freebox OS:

1. Click **Open Freebox Interface**, log in, then open the **Freebox Settings**.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_para.png" alt="Freebox settings" width="100" /></p>

{:start="2"}
2. Open **Access management** _(this setting is in advanced mode)_.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_gestion_acces_1.png" alt="Freebox access management" width="600" /></p>

{:start="3"}
3. Click the **Applications** tab and choose the application declared when the plugin was installed _(default: Plugin Freebox OS)_.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_gestion_acces_2.png" alt="Freebox applications" width="500" /></p>

{:start="4"}
4. Check the rights boxes and click the **OK** buttons.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modification_droit.png" alt="Changing the access rights" width="500" /></p>

Verification:

- After clicking **Open Freebox Interface**, the wizard checks the rights automatically every 5 seconds, for 5 minutes at most.
- The **Verification of rights** button starts the check on demand.
- The table shows the status of each right (**OK** / **NOK**) and a summary lists the missing mandatory rights.
- When all the mandatory rights are granted, the **Next** button becomes visible.
- **Ignore Rights check** goes to the next step without checking (not recommended: features without the right will not work).

| Right | Mandatory | Used for |
|---|---|---|
| Access to parental control (Parental) | Yes | Parental control, network management |
| User profile management (Profile) | Yes | Parental control profiles |
| Changing the Freebox settings (Settings) | Yes | Wifi, system, network, display... |
| Alarm and smart home management (Home) | Yes | Home automation (Freebox Delta) |
| VM control (VM) | Yes | Virtual machines |
| Access to cameras (Camera) | Yes | Cameras |
| Freebox Player control (Player) | Yes | Players |
| Access to the call log (Calls) | Yes | Phone |
| Access to the download manager (Download) | Yes | Downloads |
| Access to the Freebox files (Explorer) | No | Sending Air Media files |
| Access to the TV guide (TV) | No | |
| Recording scheduling (PVR) | No | |
| Access to the Freebox contacts (Contacts) | No | |
| Device provisioning (WDO) | No | |

### Step 5: Freebox Delta

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_06_delta.png" alt="Freebox Delta" width="600" /></p>

> This step only appears with a Freebox Delta: for the other boxes, the wizard goes directly to the next step.

- **Global Tile Update**: if the box is checked, the home automation devices (tiles) are refreshed globally.
  > It is recommended to disable this option if you have shutters using the IO protocol.
- **Rooms**: the table lists the rooms declared in the Freebox. For each one, choose the Jeedom object where its home automation devices go. With **Plugin default object**, they go into the object chosen in the Settings step.
  > The choice applies to the devices created during the next Tiles scans: the devices already created are not moved.
- Click **Save** to apply the changes.

### Step 6: Equipment scanning

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_07_scan.png" alt="Equipment scanning" width="600" /></p>

Each card starts a search: click anywhere on the card or on its button.

- **Scanning standard equipment**: system devices of the Freebox (system, Wifi, network, disks, phone, players...).
- **Parental Controls Scan**: one device per parental control profile.
- **Tile scanning**: home automation devices _(Freebox Delta only: the card is greyed out on the other boxes)_.

Once the search is over, the card turns grey and the progress bar moves forward. The scans can be done in any order, then click **Next**.

> The scans can also be run again later from the main page of the plugin.

### Step 7: End

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_08_fin.png" alt="Pairing completed" width="600" /></p>

Pairing is complete: click **Close** to close the window. The plugin daemon starts automatically if its automatic management is enabled.

### Pairing problem

If there is a problem, set the plugin log to **Debug** mode and provide the **Freebox_OS** log on the forum. Each step of the wizard is shown in it:

```
0000|[2024-10-11 18:53:49] INFO  ──────────▶︎ Étape : setting
0001|[2024-10-11 18:53:49] INFO  ───▶︎ IP : mafreebox.freebox.fr
0002|[2024-10-11 18:53:49] INFO  ───▶︎ Nom API : Plugin Freebox OS
0003|[2024-10-11 18:53:49] INFO  ───▶︎ Id API : plugin.freebox.jeedom
0004|[2024-10-11 18:53:49] INFO  ───▶︎ Nom de votre Jeedom : JAG Jeedom-VM2
0005|[2024-10-11 18:53:49] INFO  ───▶︎ Objet par défaut : 13
0006|[2024-10-11 18:53:49] INFO  ───▶︎ Version API Freebox : v12
0007|[2024-10-11 18:53:51] INFO  ──────────▶︎ Étape : authentification
0008|[2024-10-11 18:53:53] INFO  ──────────▶︎ Étape : rights
0013|[2024-10-11 18:53:57] INFO  ───▶︎ Les droits sont OK
0014|[2024-10-11 18:53:58] INFO  ──────────▶︎ Étape : room
0016|[2024-10-11 18:53:58] INFO  ───▶︎ Compatibilité avec la partie domotique : NOK
0017|[2024-10-11 18:53:58] INFO  ──────────▶︎ Étape : scan
0018|[2024-10-11 18:53:59] INFO  ──────────▶︎ Étape : end
```

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/debug_log.png" alt="Enabling the debug log" width="600" /></p>
