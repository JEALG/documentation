# Freebox_OS Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## FAQ

- How do I change the colors or the layout of the widgets?

> To change the colors or the layout of the widget, of the device tiles and of the windows: [CSS documentation]({{site.baseurl}}/plugin-freebox_os/en_US/css)

- How do I disable the dedicated widget of a device?

> Open the device's **Advanced configuration** (button at the top of the device page), uncheck the **"Widget template"** checkbox on the **Information** tab, then save. Jeedom's standard widget is then displayed, with the core's display customization options. Check the box again to return to the dedicated widget.

### Air Media

- Why isn't the Air Media device created?

> The Air Media device is created only if the **Create the Air Media device** option is checked in the pairing assistant settings, then a device scan is run again. The option is not checked by default, because AirMedia's behavior is really unpredictable depending on the players. On plugin update, it is checked if the Air Media device already existed.

- Which players can be used with Air Media?

> The players offered are the ones the Freebox detects on the network (Freebox Player, Apple TV, TV, computer, speaker...). The Freebox accepts only two kinds of sending: **photo** and **video**. A player that reads neither (for example a speaker, which only plays audio) stays in the list, but the widget shows **"No supported media"** and nothing is sent.

- Which URL should be entered?

> - **Video**: the URL must point directly to a video file (e.g. .mp4, .mov), not to a web page. A YouTube video, for example, does not work.
> - **Photo**: the path of the file on the Freebox disk (e.g. /Disque dur/Photos/photo.jpg).
>
> Example video for a test: `http://anon.nasa-global.edgesuite.net/HD_downloads/GRAIL_launch_480.mov`

- Can a file be streamed instead of a URL?

> Yes, from the Dashboard: the **"Choose a file"** button next to the URL field opens a window with two tabs:
> - **Freebox disk**: choose a photo or a video on the Freebox disk. A video is relayed to the player by Jeedom.
> - **From this device**: send a photo or a video from the computer or the phone. The file is stored in the **"Jeedom AirMedia"** folder of the Freebox disk, then deleted when you click **Stop**, when another file is sent, or after 3 hours. The maximum size is set in the device (**"Maximum size of a sent file"**, 200 MB by default). Jeedom's PHP configuration (upload_max_filesize, post_max_size) may limit it further.
>
> Prerequisites:
> - the plugin's application must have the **"Access to the file manager"** right in Freebox OS (access management, Applications tab);
> - for a video from the disk, the player must be able to reach Jeedom at its **internal address** (Settings > System > Configuration > Networks).

- How do I send a media item from the widget?

> Choose the player, then the media item (only the types supported by this player are offered), enter the URL and, if the player is protected, its password. The choices are sent to the Freebox when you click **Play** or **Stop**.

- The Freebox returns an error when sending: what should I do?

> The error message is shown in the plugin log:
> - **http error**: the Freebox could not read the URL. Check that it points directly to an accessible video file.
> - **Media type not supported** (unimplemented code) or **format not supported** (unsupported_media code): this player cannot read this media item or this file format.
> - **Password** (unauthorized code): the player asks for a password, missing or incorrect.
> - **Player not found** (unknown_target code): the player is off or no longer on the network.
> - **The player refuses the send** (bad_target code): code not documented by Free, frequent with Apple devices (Apple TV, Mac).

- Air Media does not work with my Apple TV (or another AirPlay device): why?

> The sending is done by the Freebox itself, the plugin only forwards the request. Air Media's behavior with recent AirPlay devices is unpredictable and depends on the versions of the Freebox and of the player: the Freebox does not handle all formats (H.265 videos, protected streams) and some devices refuse its send. Things to try:
> - disable then re-enable Air Media in Freebox OS (Freebox settings > Local network > Air Media), then restart the Freebox and the player;
> - check in the player's AirPlay settings that access is allowed to the devices on the network;
> - try with another video file (H.264 format) or another player, for example a Freebox Player.
