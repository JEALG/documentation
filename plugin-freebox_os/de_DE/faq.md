# Freebox_OS-Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Häufig gestellte Fragen

- Wie kann man die Farben oder das Layout der Widgets ändern?

> So ändern Sie die Farben oder das Erscheinungsbild des Widgets, der Geräte-Kacheln und der Fenster: [CSS-Dokumentation]({{site.baseurl}}/plugin-freebox_os/fr_FR/css)

- Wie deaktiviere ich das spezielle Widget eines Geräts?

> Öffnen Sie die **Erweiterte Konfiguration** des Geräts (Schaltfläche oben auf der Geräteseite), deaktivieren Sie das Kontrollkästchen **„Widget-Vorlage“** auf der Registerkarte **Informationen** und speichern Sie anschließend. Das Standard-Widget von Jeedom wird nun angezeigt, zusammen mit den Optionen zur Anpassung der Core-Anzeige. Aktivieren Sie das Kontrollkästchen erneut, um zum speziellen Widget zurückzukehren.

### Air Média

- Warum gibt es noch keine Air-Media-Geräte?

> Das AirMedia-Gerät wird nur erstellt, wenn die Option **„AirMedia-Gerät erstellen“** in den Einstellungen des Authentifizierungsassistenten aktiviert ist und anschließend die Gerätesuche erneut gestartet wird. Die Option ist standardmäßig nicht aktiviert, da die Funktionsweise von AirMedia je nach Player sehr unvorhersehbar ist. Bei der Aktualisierung des Plugins ist sie aktiviert, wenn das AirMedia-Gerät bereits vorhanden war.

- Welche Player können mit Air Média verwendet werden?

> Die angebotenen Player sind diejenigen, die die Freebox im Netzwerk erkennt (Freebox Player, Apple TV, Fernseher, Computer, Lautsprecher ...). Die Freebox akzeptiert nur zwei Arten von Übertragungen: **Foto** und **Video**. Ein Player, der weder das eine noch das andere abspielen kann (z. B. ein Lautsprecher, der nur Audio wiedergibt), bleibt zwar in der Liste, aber das Widget zeigt **„Keine Medien unterstützt“** an und es wird nichts übertragen.

- Welche URL muss eingegeben werden?

> - **Video**: Die URL muss direkt auf eine Videodatei (z. B. .mp4, .mov) verweisen, nicht auf eine Webseite. Ein YouTube-Video funktioniert beispielsweise nicht.
> - **Foto**: Der Dateipfad auf der Festplatte der Freebox (z. B. /Festplatte/Fotos/photo.jpg).
>
> Beispielvideo für einen Test: `http://anon.nasa-global.edgesuite.net/HD_downloads/GRAIL_launch_480.mov`

- Kann man eine Datei anstelle einer URL bereitstellen?

> Ja, über das Dashboard: Die Schaltfläche **„Datei auswählen“** neben dem URL-Feld öffnet ein Fenster mit zwei Registerkarten:
> - **Freebox-Festplatte**: Wählen Sie ein Foto oder ein Video auf der Freebox-Festplatte aus. Ein Video wird von Jeedom an den Player weitergeleitet.
> - **Von diesem Gerät aus**: Senden Sie ein Foto oder ein Video vom Computer oder Smartphone. Die Datei wird im Ordner **„Jeedom AirMedia“** auf der Festplatte der Freebox gespeichert und anschließend gelöscht, wenn Sie auf **„Beenden“** klicken, eine weitere Datei senden oder nach 3 Stunden. Die maximale Dateigröße lässt sich im Gerät einstellen (**„Maximale Größe einer gesendeten Datei“**, standardmäßig 200 MB). Die PHP-Konfiguration von Jeedom (upload_max_filesize, post_max_size) kann weitere Einschränkungen vorsehen.
>
> Voraussetzungen:
> - Die Plugin-Anwendung muss in Freebox OS (Zugriffsverwaltung, Registerkarte „Anwendungen“) die Berechtigung **„Zugriff auf den Dateimanager“** haben;
> - Damit ein Video von der Festplatte abgespielt werden kann, muss der Player über die **interne Adresse** eine Verbindung zu Jeedom herstellen können (Einstellungen > System > Konfiguration > Netzwerke).

- Wie kann man über das Widget eine Mediendatei senden?

> Wählen Sie den Player und anschließend das Medium aus (es werden nur die von diesem Player unterstützten Dateitypen angezeigt), geben Sie die URL ein und, falls der Player geschützt ist, das Passwort. Die Auswahl wird bei einem Klick auf **Wiedergabe** oder **Stopp** an die Freebox gesendet.

- Die Freebox gibt beim Senden eine Fehlermeldung aus: Was tun?

> Die Fehlermeldung wird im Protokoll des Plugins angezeigt:
> - **HTTP-Fehler**: Die Freebox konnte die URL nicht lesen. Bitte überprüfen Sie, ob sie direkt auf eine zugängliche Videodatei verweist.
> - **Medientyp wird nicht unterstützt** (Code „unimplemented“) oder **Format wird nicht unterstützt** (Code „unsupported_media“): Dieser Player kann dieses Medium oder dieses Dateiformat nicht wiedergeben.
> - **Passwort** (Code nicht autorisiert): Der Player fordert ein Passwort an, das fehlt oder falsch ist.
> - **Player nicht gefunden** (Code „unknown_target“): Der Player ist ausgeschaltet oder nicht mehr im Netzwerk vorhanden.
> - **Der Player lehnt die Übertragung ab** (Code „bad_target“): Dieser Code wird von Free nicht dokumentiert und tritt häufig bei Apple-Geräten (Apple TV, Mac) auf.

- Air Média funktioniert nicht mit meinem Apple TV (oder einem anderen AirPlay-Gerät): Warum?

> Die Übertragung erfolgt über die Freebox selbst, das Plugin leitet lediglich die Anfrage weiter. Die Funktionsweise von Air Média mit neueren AirPlay-Geräten ist unvorhersehbar und hängt von den Versionen der Freebox und des Players ab: Die Freebox unterstützt nicht alle Formate (H.265-Videos, geschützte Streams) und manche Geräte lehnen die Übertragung ab. Mögliche Lösungsansätze:
> - Air Média in Freebox OS deaktivieren und anschließend wieder aktivieren (Freebox-Einstellungen > Lokales Netzwerk > Air Média), dann die Freebox und den Player neu starten;
> - Überprüfen Sie in den AirPlay-Einstellungen des Players, ob der Zugriff für Geräte im Netzwerk zugelassen ist;
> - Versuchen Sie es mit einer anderen Videodatei (H.264-Format) oder einem anderen Player, zum Beispiel einem Freebox Player.
