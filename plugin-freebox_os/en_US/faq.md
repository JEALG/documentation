# Freebox_OS Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## FAQ

- How do I change the colors or layout of the widgets?

> To change the colors or layout of the widget, device tiles, and windows: [CSS Documentation]({{site.baseurl}}/plugin-freebox_os/fr_FR/css)

- How do I disable a device's dedicated widget?

> Open the device's **Advanced Settings** (button at the top of the device page), uncheck the **"Widget Template"** box on the **Information** tab, then save. The standard Jeedom widget will then be displayed, along with the options for customizing the core’s display. Check the box again to return to the dedicated widget.

### Air Media

- Why hasn't Air Media equipment been developed?

> The Air Media device is created only if the **Create Air Media Device** option is checked in the authentication wizard settings, and then a device search is restarted. The option is not checked by default, because AirMedia's behavior is true depending on the player. When updating the plugin, this option is checked if the Air Media device already existed.

- Which players can be used with Air Media?

> The players listed are those that the Freebox detects on the network (Freebox Player, Apple TV, TV, computer, speaker, etc.). The Freebox only supports two types of content: **photos** and **videos**. A device that cannot play either (for example, a speaker that only plays audio) remains in the list, but the widget displays **"No supported media"** and nothing is sent.

- What URL should I enter?

> - **Video**: The URL must point directly to a video file (e.g., .mp4, .mov), not to a web page. A YouTube video, for example, will not work.
> - **Photo**: the file path on the Freebox hard drive (e.g., /Hard Drive/Photos/photo.jpg).
>
> Sample video for a test run: `http://anon.nasa-global.edgesuite.net/HD_downloads/GRAIL_launch_480.mov`

- Can I share a file instead of a URL?

> Yes, from the Dashboard: the **"Choose a File"** button next to the URL field opens a window with two tabs:
> - **Freebox Drive**: Select a photo or video from the Freebox drive. Jeedom streams the video to the player.
> - **From this device**: Send a photo or video from your computer or phone. The file is saved in the **"Jeedom AirMedia"** folder on the Freebox drive, then deleted when you click **Stop**, when another file is sent, or after 3 hours. The maximum size can be adjusted in the device settings (**"Maximum size of a sent file"**, 200 MB by default). Jeedom’s PHP configuration (upload_max_filesize, post_max_size) may impose further limits.
>
> Prerequisites:
> - The plugin's app must have the **"Access to File Manager"** permission in Freebox OS (Access Management, Applications tab);
> - To play a video from the disk, the player must be able to connect to Jeedom using its **internal address** (Settings > System > Configuration > Networks).

- How do I send media from the widget?

> Select the player, then the media file (only types supported by that player are available), enter the URL, and, if the player is password-protected, enter the password. Your selections are sent to the Freebox when you click **Play** or **Stop**.

- The Freebox returns an error when sending data: what should I do?

> The error message is shown in the plugin's log:
> - **HTTP error**: The Freebox was unable to read the URL. Make sure it points directly to an accessible video file.
> - **Unsupported media type** (code: unimplemented) or **unsupported format** (code: unsupported_media): This player cannot play this media or file format.
> - **Password** (unauthorized code): The player is requesting a password, but it is either missing or incorrect.
> - **Player not found** (code unknown_target): The player is turned off or is no longer on the network.
> - **The player refuses to send** (code bad_target): code not documented by Free; common with Apple devices (Apple TV, Mac).

- Air Media isn't working with my Apple TV (or another AirPlay device): why?

> The Freebox itself sends the request; the plugin simply relays it. Air Media’s performance with recent AirPlay devices is inconsistent and depends on the versions of the Freebox and the player: the Freebox does not support all formats (H.265 videos, protected streams), and some devices refuse to accept its requests. Things to try:
> - Disable and then re-enable Air Media in Freebox OS (Freebox Settings > Local Network > Air Media), then restart the Freebox and the player;
> - Check the player's AirPlay settings to ensure that network devices are allowed access;
> - Try using a different video file (H.264 format) or a different player, such as a Freebox Player.
