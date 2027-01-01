# Freebox_OS Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Pairing (Authentication)

Pairing links Jeedom to the Freebox: the Freebox authorizes the plugin application, then the access rights of this application are set in Freebox OS. It only needs to be done once, after installing the plugin (or after changing Freebox).

> **Prerequisites**
>
> - The Freebox Server must be at least version **{{ site.data.versions.freebox_firmware_min }}**.
> - Jeedom must have a name (**Settings → System → Configuration**, **General** tab): without a name, pairing cannot continue.
> - You must be able to reach the Freebox during pairing: the authorization request has to be confirmed on the Freebox screen, within a short time.

### Open the wizard

On the main page of the plugin, click **Pairing**.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-rss" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(115, 115, 115) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(115, 115, 115)">Pairing</span></span></p>

### Overview of the wizard

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_01.png" alt="Pairing wizard" width="700" /></p>

- **At the very top**: the pairing progress bar (green at the end, red in case of error).
- **Below the progress bar**: the Freebox logo on the left, the Jeedom logo on the right, linked by arrows animated in both directions (red from the Freebox to Jeedom, green from Jeedom to the Freebox). In the middle of the arrows, a padlock shows the connection status:
  - **closed padlock**, turning from red to green: secure connection (HTTPS) active;
  - **open padlock**, blinking orange and swinging: unsecured connection (HTTP), to be enabled at the **Security** step.

<div style="display:flex;flex-wrap:wrap;gap:15px;align-items:flex-start"><figure style="flex:1 1 300px;margin:0;text-align:center"><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_08_HTTP-1.png" alt="Header, open padlock" style="width:100%" /><figcaption><i>Open padlock: unsecured connection (HTTP)</i></figcaption></figure><figure style="flex:1 1 300px;margin:0;text-align:center"><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_08_HTTPS-1.png" alt="Header, closed padlock" style="width:100%" /><figcaption><i>Closed padlock: secure connection (HTTPS)</i></figcaption></figure></div>

- **Below the logos**: the steps of the wizard (Home, Settings, Authentication, Rights, Security, Freebox Delta, Equipment scan, End). The current step is red, the completed steps are green.
- **Below the steps**: all the buttons, always in the same place: **Previous** on the left, in the middle the **Documentation** button (which opens this page) with the buttons of the current step (Save, Start authentication, Verification of rights...), **Next** on the right.

> If something blocks, an orange warning triangle replaces the padlock between the arrows: it flags the step to fix before you can continue (Jeedom without a name, missing mandatory rights...).

### Step 1: Home

Click **Next** to start.

### Step 2: Settings

<div style="display:flex;flex-wrap:wrap;gap:15px;align-items:flex-start"><figure style="flex:1 1 300px;margin:0;text-align:center"><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_02.png" alt="Settings" style="width:100%" /><figcaption><i>&nbsp;</i></figcaption></figure><figure style="flex:1 1 300px;margin:0;text-align:center"><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_02_DEBUG.png" alt="Settings in debug mode" style="width:100%" /><figcaption><i>Plugin log in Debug mode</i></figcaption></figure></div>

- **IP Freebox**: connection address of the Freebox _(default: mafreebox.freebox.fr)_.
- **Name of connected equipment**: the name of Jeedom, cannot be changed here.
- **Freebox API version**: version of the API used, cannot be changed.
- **Automatically add detected devices to**: default object (room) of the created devices.
- **Create the Air Media device**: if the box is checked, the Air Media device is created during the device search _(default: unchecked)_.
  > AirMedia is really unreliable: it depends on the player, and many of them refuse what the Freebox sends (Apple devices in particular). See the [FAQ]({{site.baseurl}}/plugin-freebox_os/en_US/faq).

When the plugin log is in **Debug** mode (image on the right), two more fields are displayed:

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
  - **Secure connection (HTTPS)**: enabled;
  - the detected box type is cleared, it will be read again during the device search.

  The values are saved immediately (no need to click **Save**). The pairing is kept: there is no need to authenticate again. The default object, the Air Media option, the Freebox Delta settings and the devices are not changed.

> **Jeedom without a name.** If Jeedom has no name, the **Name of connected equipment** field is empty, a warning triangle appears in the header and the message _"Your Jeedom has no Name, pairing cannot continue"_ shows up: pairing is blocked. Give Jeedom a name (**Settings → System → Configuration**, **General** tab), then reopen the wizard.
>
> <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_02_ERROR.png" alt="Settings: Jeedom without a name" width="600" /></p>

### Step 3: Authentication

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_03.png" alt="Authentication" width="700" /></p>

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

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_04.png" alt="Rights: all rights granted" width="700" /></p>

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

As long as a mandatory right is missing, a warning triangle appears in the header, the table turns red (**NOK**) and the summary lists the missing rights.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_04_NOK.png" alt="Rights: missing mandatory rights" width="700" /></p>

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
| Access to the Freebox contacts (Contacts) | No | Phone contacts |
| Device provisioning (WDO) | No | |

> The rights are memorized by the plugin at this step, then read again at each session opened with the Freebox (daemon start, token renewal): a right granted or removed later in Freebox OS is therefore taken into account.
>
> During the device searches, anything that depends on a refused right is not created, with a warning in the search log: Phone (Calls), Downloads (Download), Players (Player), VM (VM), parental control (Profile and Parental both refused), home automation (Home), Phone contacts (Contacts). Without the Explorer right, the "Choose a file" button of Air Media is not shown. Devices already created are not deleted.
>
> The rights are also shown in the information sent to Community (**Rights** line).

### Step 5: Security

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_05.png" alt="Security: secure connection active" width="700" /></p>

This step enables the secure connection (HTTPS) between Jeedom and the Freebox: the exchanges are encrypted, the session token and the settings sent to the box no longer travel in clear text over the network. The box certificate is verified against the Freebox certification authorities (and Iliadbox for Italy) provided with the plugin. Free asks every application to switch to HTTPS: HTTP access will be removed some day.

- **Freebox address**: address entered at the **Settings** step, repeated here.
- **Encrypt the exchanges Jeedom ↔ Freebox**: secure connection (HTTPS) switch, saved with the **Save** button.

Buttons:

- **Test**: tests the secure connection without saving anything and shows the result: tested address, box certificate, issuing authority, expiry date, box model and response time. On failure, the error is shown with a tip. The detail is also available from **Details of the secure connection**, at the bottom of the window.
- **Save**: saves the choice. To enable it, the connection is tested first: it is only enabled if the test succeeds. If the daemon is running, it is restarted to reopen the connection with the Freebox.
- **Run Diagnostic**: opens the plugin diagnostic to go further in case of trouble.

When the secure connection is active, the test runs automatically when the step opens: the green banner _"Secure connection OK: Freebox certificate verified"_ and the certificate information are shown without clicking **Test**.

#### Security recommendations for the box

In addition to encryption, this step shows the state of the main security settings of the Freebox, each with a piece of advice and, if needed, a button to apply the fix directly from the wizard:

- **Remote access & secure connection**: remote access over HTTPS only _(recommended: HTTPS only, or disabled if not used)_.
- **VPN**: open VPN servers. Advice: keep only one open (WireGuard preferably), close the others (OpenVPN routed and bridge, IPsec IKE and NAT-T, WireGuard, PPTP). The **See the list** button expands the servers and each **Close VPN...** button closes the chosen one.
- **IPv6 firewall** _(recommended: enabled)_.
- **FTP** _(recommended: closed)_.
- **BitTorrent** _(recommended: closed if not used)_.
- **DMZ** _(recommended: disabled)_.
- **UPnP IGD** _(recommended: disabled, except when needed: consoles, games)_.
- **Port forwarding** _(recommended: none, except for a specific need)_.

> These recommendations are advice: the plugin changes nothing without your action. Each button (Disable the IPv6 firewall, Open/Close..., Enable UPnP IGD...) acts on the Freebox immediately.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_05_NON_SAFETY.png" alt="Security: unsecured connection" width="700" /></p>

When the connection is not encrypted (HTTP), the padlock in the header stays open (a warning triangle may replace it), the **Encrypt the exchanges** switch is off and the blue banner reads _"Unencrypted connection (HTTP). Enable encryption then Save to secure the exchanges with the Freebox"_.

> By default, the secure connection is enabled for a new installation and after a **Reset configuration**. After a plugin update, the connection stays in HTTP until it is enabled in this step. There is no need to authenticate again: open the wizard, go to the **Security** step, enable the connection then close the window.
>
> Encryption takes a little more time at each exchange with the Freebox: a few milliseconds per request on the local network, which can slightly lengthen refreshes and the device search. The measured response time is shown after the test.
>
> The certificate is issued for the box name: with an IP address (e.g. 192.168.1.254) in **IP Freebox**, the verification fails. Use the **mafreebox.freebox.fr** address.
>
> The state of the secure connection is also shown in the plugin **Health** window and in the information sent to Community.
>
> If the secure connection is active and the address entered at the **Settings** step does not allow the certificate to be verified (an IP address for example), the plugin switches back to HTTP when saving and a message says so.

### Step 6: Freebox Delta

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_06.png" alt="Freebox Delta" width="700" /></p>

> This step only appears with a Freebox Delta: for the other boxes, the wizard goes directly to the next step.

- **Global Tile Update**: if the box is checked, the home automation devices (tiles) are refreshed globally.
  > It is recommended to disable this option if you have shutters using the IO protocol.
- **Rooms**: the table lists the rooms declared in the Freebox. For each one, choose the Jeedom object where its home automation devices go. With **Plugin default object**, they go into the object chosen in the Settings step.
  > The choice applies to the devices created during the next Tiles scans: the devices already created are not moved.
- Click **Save** to apply the changes.

### Step 7: Equipment scanning

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_07.png" alt="Equipment scanning" width="700" /></p>

Each card starts a search: click anywhere on the card or on its button.

- **Scanning standard equipment**: system devices of the Freebox (system, Wifi, network, disks, phone, players...).
- **Parental Controls Scan**: one device per parental control profile.
- **Tile scanning**: home automation devices _(Freebox Delta only: the card is greyed out on the other boxes)_.

Once the search is over, the card turns grey and the progress bar moves forward. The scans can be done in any order, then click **Next**.

> The scans can also be run again later from the main page of the plugin.

### Step 8: End

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_08.png" alt="Pairing completed" width="700" /></p>

Pairing is complete: the Freebox and Jeedom are linked by = signs, with the connection padlock in the middle: closed in HTTPS, open in HTTP. Click **Close** to close the window. The plugin daemon starts automatically if its automatic management is enabled.

<div style="display:flex;flex-wrap:wrap;gap:15px;align-items:flex-start"><figure style="flex:1 1 300px;margin:0;text-align:center"><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_08_HTTP-2.png" alt="End, unsecured connection" style="width:100%" /><figcaption><i>Unsecured connection (HTTP): open padlock</i></figcaption></figure><figure style="flex:1 1 300px;margin:0;text-align:center"><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_08_HTTPS-2.png" alt="End, secure connection" style="width:100%" /><figcaption><i>Secure connection (HTTPS): closed padlock</i></figcaption></figure></div>

### Pairing problem

If there is a problem, set the plugin log to **Debug** mode and provide the **Freebox_OS** log on the forum. Each step of the wizard is shown in it:

```
0001|[2027-01-01 15:37:22] INFO  ──────────▶︎ Étape : setting
0002|[2027-01-01 15:37:22] INFO  ───▶︎ Nom API : Plugin Freebox OS
0003|[2027-01-01 15:37:22] INFO  ───▶︎ IP : mafreebox.freebox.fr
0004|[2027-01-01 15:37:22] INFO  ───▶︎ Id API : plugin.freebox.jeedom
0005|[2027-01-01 15:37:22] INFO  ───▶︎ Création de l'équipement Air Média : OK
0006|[2027-01-01 15:37:22] INFO  ───▶︎ Nom de votre Jeedom : JAG Jeedom-VM2
0007|[2027-01-01 15:37:22] INFO  ───▶︎ Objet par défaut : 16
0008|[2027-01-01 15:37:22] INFO  ───▶︎ Version API Freebox : v16
0009|[2027-01-01 15:37:23] INFO  ──────────▶︎ Étape : authentification
0010|[2027-01-01 15:37:24] INFO  ──────────▶︎ Étape : rights
0011|[2027-01-01 15:37:24] DEBUG  OK  [Freebox Password]
0012|[2027-01-01 15:37:24] DEBUG  [get Freebox Open Session Data] : OK - Droits : parental OK, contacts OK, explorer OK, tv OK, wdo OK, downloader OK, profile OK, camera OK, settings OK, calls OK, home OK, pvr OK, vm OK, player OK
0013|[2027-01-01 15:37:24] INFO  ───▶︎ Les droits sont OK
0014|[2027-01-01 15:37:25] INFO  ──────────▶︎ Étape : security
0015|[2027-01-01 15:37:25] DEBUG  [Freebox Request Connexion] : GET sur l'adresse : https://mafreebox.freebox.fr/api/v16/fw/incoming/
0016|[2027-01-01 15:37:25] DEBUG  [Freebox Request Result] : 
0017|[2027-01-01 15:37:25] DEBUG  [Freebox Request Connexion] : GET sur l'adresse : https://mafreebox.freebox.fr/api/v16/connection/ipv6/config/
0018|[2027-01-01 15:37:25] INFO  ───▶︎ Connexion sécurisée : OK
0019|[2027-01-01 15:37:25] DEBUG  [HTTPS] GET https://mafreebox.freebox.fr/api_version ───▶︎ HTTP 200 (10 ms)
0020|[2027-01-01 15:37:25] DEBUG  [Freebox Request Result] :
0021|[2027-01-01 15:37:25] DEBUG  [Freebox Request Connexion] : GET sur l'adresse : https://mafreebox.freebox.fr/api/v16/ftp/config/
0022|[2027-01-01 15:37:25] INFO  ───▶︎ Test de la connexion sécurisée : OK
0023|[2027-01-01 15:37:25] DEBUG  [Freebox Request Result] :
0024|[2027-01-01 15:37:25] DEBUG  [Freebox Request Connexion] : GET sur l'adresse : https://mafreebox.freebox.fr/api/v16/downloads/
0025|[2027-01-01 15:37:25] DEBUG  [Freebox Request Connexion] : GET sur l'adresse : https://mafreebox.freebox.fr/api/v16/fw/dmz/
0026|[2027-01-01 15:37:25] DEBUG  [Freebox Request Result] : {"success":true,"result":{"enabled":false,"ip":""}}
0027|[2027-01-01 15:37:25] DEBUG  [Freebox Request Connexion] : GET sur l'adresse : https://mafreebox.freebox.fr/api/v16/upnpigd/config/
0028|[2027-01-01 15:37:25] DEBUG  [Freebox Request Result] : {"success":true,"result":{"enabled":false,"version":1}}
0029|[2027-01-01 15:37:25] DEBUG  [Freebox Request Connexion] : GET sur l'adresse : https://mafreebox.freebox.fr/api/v16/fw/redir/
0030|[2027-01-01 15:37:25] INFO  ──────────▶︎ Étape : room
0031|[2027-01-01 15:37:25] INFO  ┌── Recherche des équipements (box) : détails dans le log Freebox_OS_EQ
0032|[2027-01-01 15:37:25] INFO  ───▶︎ Cron Global Titles ACTIVATION : NOK
0033|[2027-01-01 15:37:25] INFO  └── Fin de la recherche des équipements (box)
0034|[2027-01-01 15:37:25] INFO  ──────────▶︎ Étape : scan
0035|[2027-01-01 15:37:25] INFO  ───▶︎ Compatibilité avec la partie domotique : NOK
0036|[2027-01-01 15:37:26] INFO  ──────────▶︎ Étape : end
```[2026-12-25 12:48:09] INFO  ──────────▶︎ Étape : end
```

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/debug_log.png" alt="Enabling the debug log" width="600" /></p>
