# Freebox_OS Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Troubleshooting

- **I'm not seeing the authorization message that appears on the Freebox**

  > Check the Freebox OS settings to make sure the **Allow new pairing requests** option is checked _(Freebox Settings -> Access Management -> Settings tab)_
  >
  > <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_association.png" alt="Association" width="500" /></p>

- **I can't see the battery level on the Freebox motion sensor and/or the remote control**

  > This information isn't being sent to the Freebox, so it's impossible to get it in Jeedom.
  >
  > Therefore, they are not available on the health page (the entry shows “sector” or “N/A”)

- **I can't issue commands for the Freebox alarm siren**

  > It is not possible to command this siren directly
  > [See Freebox FS Bug Tracker #30650](https://dev.Freebox.fr/bugs/task/30650)

- **I'm getting the message "Unknown API version"**

  > **You must have Freebox Server version {{ site.data.freebox_os.firmware_min }} or higher for the plugin to work**

  > - The Freebox API version is detected automatically: every day, and at each scan of the standard devices. A Jeedom message is added if it has changed.
  > - The version used is shown in the **Settings** step of the pairing wizard (**Freebox API version** field, read-only).
  > - To force a new detection, run the **standard devices scan** again (**Device scan** step of the pairing wizard, or the **Scan standard devices** button on the plugin page).
  > - If the message persists, update the Freebox Server, then run the scan again.
  >
  > <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_reglage.png" alt="Freebox API version" width="500" /></p>
  >
  > <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_scan.png" alt="Device scan" width="500" /></p>

- **I'm getting the message "unknown host, use IP address or maFreebox.Freebox.fr" and the Demon is not working**

  - Following the Freebox 4.2.3 update
  > Free has changed the Freebox address **_maFreebox.free.fr_**; it no longer works, so you must replace it with **_maFreebox.Freebox.fr_**
  >
  > See the **Installation and Configuration** section

- **I have the connected devices widget, which is no longer available**

  > "The widget was renamed during an update."
  >
  > You need to **search for additional devices** to get the new widget

- **I'm getting the following messages: "Missing device_name" or "Your Jeedom has no name; it is impossible to continue" during pairing**

  > **Your Jeedom has no name**
  >
  > It is essential that your Jeedom be named in order to continue pairing the plugin with your Freebox
  >
  > Go to Settings -> System -> Configuration -> General tab and enter a name
  >
  > Then repeat the authentication process, making sure to reset the configuration
  >
  > <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/nom_jeedom_1.png" alt="Missing device_name" width="800" /></p>
  >
  > <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/nom_jeedom_2.png" alt="Jeedom Name" width="800" /></p>

- **CronDaily error with device names that include icons**

  > - Device names should not include icons.

- **The new "Connected Devices" and "Guest Wi-Fi Connected Devices" do not appear when the equipment is updated**

  > - New devices are not added during the update but only with the daily cron job

- **I don't see any messages in the debug mode logs**

  > - For the Tile component, since the refresh occurs several times per minute, to avoid filling up the logs, no messages appear in the logs.
  >
  > To view logs for a device, click the "Refresh" button for that device

- **I'm getting the message "METHOD OBSOLETE" => PLEASE CHECK THE DOCUMENTATION**

  > The commands in the network section have changed, so you'll need to adjust your approach to use the commands below. *See the "Network Management" section*
  >
  > The following commands will be removed in the next update:
  >
  > - **"Add - Remove MAC filtering"** for *Wi-Fi* devices
  > - **"Add/Remove Static IP"** for *Connected Devices* and *Guest Wi-Fi Connected Devices*
  > - **"Wake on LAN"** for *Connected Devices* and *Guest Wi-Fi Connected Devices*

- **What do the different task engines correspond to?**

  > - **FreeboxPUT**: sends the actions to the Freebox. Started with the daemon.
  >
  > - **Freebox_WebSocket**: receives the Freebox events live (connected devices, VM). Started with the daemon, only if the box is compatible.
  >
  > - **FreeboxGET**: updates the info commands of the home automation part (Freebox Delta). Started with the daemon, only if the **Global Tile Update** option is ticked.
  >
  > - **FreeboxUpdate**: applies the device changes 2 minutes after a plugin update, then deletes itself.
  >
  > The Freebox API version is checked every day by the Jeedom daily task: there is no longer a **FreeboxAPI** or **RefreshToken** task engine.

- **The player's status is not being reported**

  > You must verify that the type for the "Status" command is the **Other** subtype.
  > <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/player.png" alt="Player" width="800" /></p>
  
- **The Player's status is unavailable**

  > You must run a scan of standard devices while the Player is powered on

- **The "Selected Connected Device" and "Select Connected Device" commands in the Network Management section**

  > These commands will be created automatically by the *Connected Devices* and/or *Guest Wi-Fi Connected Devices*

- **Unable to start the daemon**

  > The daemon will be allowed to start only if authentication and permissions are OK. This is done from the "pairing" menu.

- **What is the minimum Freebox Server version?**

 > The plugin requires Freebox Server version **{{ site.data.freebox_os.firmware_min }}** or higher.
 >
 > The version of your Freebox is shown in Freebox OS:
 > <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/firmware.png" alt="Freebox Firmware" width="800" /></p>
