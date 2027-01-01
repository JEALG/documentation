# Freebox_OS-Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## FAQ

- Wie ändere ich die Farben oder die Darstellung der Widgets?

> Um die Farben oder die Darstellung des Widgets, der Gerätekacheln und der Fenster zu ändern: [CSS-Dokumentation]({{site.baseurl}}/plugin-freebox_os/de_DE/css)

- Wie deaktiviere ich das dedizierte Widget eines Geräts?

> Öffnen Sie die **Erweiterte Konfiguration** des Geräts (Schaltfläche oben auf der Geräteseite), deaktivieren Sie das Kontrollkästchen **„Widget-Vorlage“** auf der Registerkarte **Informationen** und speichern Sie dann. Es wird daraufhin das Standard-Widget von Jeedom angezeigt, mit den Anpassungsoptionen der Anzeige des Cores. Aktivieren Sie das Kästchen erneut, um zum dedizierten Widget zurückzukehren.

### Air Média

- Warum wird das Air-Média-Gerät nicht erstellt?

> Das Air-Média-Gerät wird nur erstellt, wenn die Option **Das Air-Média-Gerät erstellen** in den Einstellungen des Kopplungsassistenten aktiviert ist und anschließend eine Gerätesuche erneut gestartet wird. Die Option ist standardmäßig nicht aktiviert, da das Verhalten von AirMedia je nach Player wirklich unzuverlässig ist. Beim Update des Plugins wird sie aktiviert, wenn das Air-Média-Gerät bereits vorhanden war.

- Welche Player können mit Air Média verwendet werden?

> Die vorgeschlagenen Player sind diejenigen, die die Freebox im Netzwerk erkennt (Freebox Player, Apple TV, TV, Computer, Lautsprecher...). Die Freebox akzeptiert nur zwei Arten des Sendens: **Foto** und **Video**. Ein Player, der keines von beiden wiedergibt (zum Beispiel ein Lautsprecher, der nur Audio wiedergibt), bleibt in der Liste, aber das Widget zeigt **„Kein unterstütztes Medium“** an und es wird nichts gesendet.

- Welche URL muss eingegeben werden?

> - **Video**: die URL muss direkt auf eine Videodatei verweisen (z. B. .mp4, .mov), nicht auf eine Webseite. Ein YouTube-Video zum Beispiel funktioniert nicht.
> - **Foto**: der Pfad der Datei auf der Freebox-Festplatte (z. B. /Disque dur/Photos/photo.jpg).
>
> Beispielvideo für einen Test: `http://anon.nasa-global.edgesuite.net/HD_downloads/GRAIL_launch_480.mov`

- Kann eine Datei anstelle einer URL gestreamt werden?

> Ja, über das Dashboard: die Schaltfläche **„Eine Datei auswählen“** neben dem URL-Feld öffnet ein Fenster mit zwei Registerkarten:
> - **Freebox-Festplatte**: wählen Sie ein Foto oder ein Video auf der Freebox-Festplatte aus. Ein Video wird von Jeedom an den Player weitergeleitet.
> - **Von diesem Gerät**: senden Sie ein Foto oder ein Video vom Computer oder Telefon. Die Datei wird im Ordner **„Jeedom AirMedia“** der Freebox-Festplatte abgelegt und dann beim Klick auf **Stopp**, beim Senden einer anderen Datei oder nach 3 Stunden gelöscht. Die maximale Größe wird im Gerät eingestellt (**„Maximale Größe einer gesendeten Datei“**, standardmäßig 200 MB). Die PHP-Konfiguration von Jeedom (upload_max_filesize, post_max_size) kann sie weiter begrenzen.
>
> Voraussetzungen:
> - die Anwendung des Plugins muss in Freebox OS das Recht **„Zugriff auf den Dateimanager“** haben (Zugriffsverwaltung, Registerkarte Anwendungen);
> - für ein Video von der Festplatte muss der Player Jeedom unter seiner **internen Adresse** erreichen können (Einstellungen > System > Konfiguration > Netzwerke).

- Wie sende ich ein Medium vom Widget aus?

> Wählen Sie den Player, dann das Medium (es werden nur die von diesem Player unterstützten Typen angeboten), geben Sie die URL ein und, falls der Player geschützt ist, sein Passwort. Die Auswahl wird beim Klick auf **Wiedergabe** oder **Stopp** an die Freebox gesendet.

- Die Freebox gibt beim Senden einen Fehler zurück: was ist zu tun?

> Die Fehlermeldung wird im Log des Plugins angezeigt:
> - **http-Fehler**: die Freebox konnte die URL nicht lesen. Prüfen Sie, dass sie direkt auf eine zugängliche Videodatei verweist.
> - **Medientyp nicht unterstützt** (Code unimplemented) oder **Format nicht unterstützt** (Code unsupported_media): dieser Player kann dieses Medium oder dieses Dateiformat nicht wiedergeben.
> - **Passwort** (Code unauthorized): der Player verlangt ein Passwort, das fehlt oder falsch ist.
> - **Player nicht gefunden** (Code unknown_target): der Player ist ausgeschaltet oder nicht mehr im Netzwerk.
> - **Der Player verweigert das Senden** (Code bad_target): von Free nicht dokumentierter Code, häufig bei Apple-Geräten (Apple TV, Mac).

- Air Média funktioniert nicht mit meinem Apple TV (oder einem anderen AirPlay-Gerät): warum?

> Das Senden erfolgt durch die Freebox selbst, das Plugin leitet die Anfrage nur weiter. Das Verhalten von Air Média mit neueren AirPlay-Geräten ist unzuverlässig und hängt von den Versionen der Freebox und des Players ab: die Freebox verarbeitet nicht alle Formate (H.265-Videos, geschützte Streams) und manche Geräte verweigern ihr Senden. Mögliche Ansätze:
> - Air Média in Freebox OS deaktivieren und wieder aktivieren (Freebox-Einstellungen > Lokales Netzwerk > Air Média), dann die Freebox und den Player neu starten;
> - in den AirPlay-Einstellungen des Players prüfen, dass der Zugriff für die Geräte im Netzwerk erlaubt ist;
> - mit einer anderen Videodatei (Format H.264) oder einem anderen Player versuchen, zum Beispiel einem Freebox Player.
