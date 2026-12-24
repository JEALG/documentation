# Freebox_OS-Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Fehlerbehebung

- **Ich erhalte die Autorisierungsmeldung, die auf der Freebox angezeigt wird, nicht**

  > Überprüfen Sie in den Einstellungen des Freebox-Betriebssystems, ob die Option **Neue Verbindungsanfragen zulassen** aktiviert ist _(Freebox-Einstellungen -> Zugriffsverwaltung -> Registerkarte „Einstellungen“)_
  >
  > <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_association.png" alt="Verknüpfung" width="500" /></p>

- **Der Akkustand wird beim Präsenzsensor der Freebox und/oder bei der Fernbedienung nicht angezeigt**

  > Diese Daten werden nicht an die Freebox weitergeleitet, daher ist es nicht möglich, sie in Jeedom abzurufen.
  >
  > Sie sind daher nicht auf der Gesundheitsseite verfügbar (es wird „Sektor“ oder „N/A“ angezeigt).

- **Ich kann die Sirene des Freebox-Alarms nicht steuern**

  > Diese Sirene kann nicht direkt bestellt werden
  > [Siehe Freebox-Bugtracker FS#30650](https://dev.Freebox.fr/bugs/task/30650)

- **Ich erhalte die Meldung „Unbekannte API-Version“**

  > **Damit das Plugin funktioniert, muss der Freebox Server mindestens die Version {{ site.data.freebox_os.firmware_min }} haben**

  > - Die API-Version der Freebox wird automatisch erkannt: jeden Tag und bei jedem Scan der Standardgeräte. Wenn sie sich geändert hat, wird eine Jeedom-Meldung hinzugefügt.
  > - Die verwendete Version wird im Schritt **Einstellungen** des Kopplungsassistenten angezeigt (Feld **API-Version der Freebox**, nicht änderbar).
  > - Um eine neue Erkennung zu erzwingen, den **Scan der Standardgeräte** erneut starten (Schritt **Gerätescan** des Kopplungsassistenten oder Schaltfläche **Scan Standardgeräte** auf der Plugin-Seite).
  > - Wenn die Meldung bleibt, den Freebox Server aktualisieren und den Scan erneut starten.
  >
  > <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_reglage.png" alt="API-Version der Freebox" width="500" /></p>
  >
  > <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_scan.png" alt="Gerätescan" width="500" /></p>

- **Ich erhalte die Meldung „Unbekannter Host, IP-Adresse oder maFreebox.Freebox.fr verwenden“ und der Daemon funktioniert nicht**

  - Nach dem Update der Freebox auf Version 4.2.3
  > Free hat die Adresse der Freebox **_maFreebox.free.fr_** geändert; diese funktioniert nicht mehr und muss durch **_maFreebox.Freebox.fr_** ersetzt werden.
  >
  > Siehe Abschnitt **Installation und Konfiguration**

- **Das Widget für verbundene Geräte ist nicht mehr verfügbar**

  > Das Widget wurde bei einem Update umbenannt.
  >
  > Man muss nach **zusätzlichen Geräten** suchen, um das neue Widget zu erhalten.

- **Beim Pairing erscheinen folgende Meldungen: „Missing device_name“ oder „Ihr Jeedom hat keinen Namen, daher kann der Vorgang nicht fortgesetzt werden“**

  > **Ihr Jeedom hat keinen Namen**
  >
  > Es ist unbedingt erforderlich, dass Ihr Jeedom einen Namen hat, damit die Kopplung des Plugins mit Ihrer Freebox fortgesetzt werden kann.
  >
  > Gehen Sie zu „Einstellungen“ -> „System“ -> „Konfiguration“ -> Registerkarte „Allgemein“ und geben Sie einen Namen ein
  >
  > Führen Sie anschließend die Authentifizierung erneut durch und vergessen Sie dabei nicht, die Konfiguration zurückzusetzen
  >
  > <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/nom_jeedom_1.png" alt="Missing device_name" width="800" /></p>
  >
  > <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/nom_jeedom_2.png" alt="Jeedom-Name" width="800" /></p>

- **CronDaily-Fehler bei Gerätenamen mit Symbolen**

  > - Gerätenamen dürfen keine Symbole enthalten.

- **Die neuen „vernetzten Geräte“ und „vernetzten Geräte im Gast-WLAN“ werden bei der Aktualisierung der Geräte nicht angezeigt**

  > - Neue Geräte werden nicht bei der Aktualisierung hinzugefügt, sondern ausschließlich über den täglichen Cron-Job.

- **Im Debug-Modus gibt es keine Meldungen in den Protokollen**

  > - Was den Tile-Teil betrifft: Da die Aktualisierung mehrmals pro Minute erfolgt, soll verhindert werden, dass die Protokolle überfüllt werden. In den Protokollen erscheint keine Meldung.
  >
  > Um Protokolle anzuzeigen, klicken Sie bei einem Gerät auf die Schaltfläche „Aktualisieren“ des Geräts.

- **Ich erhalte die Meldung „METHODE VERALTET => BITTE SIEHE DOKUMENTATION“**

  > Die Befehle im Bereich „Netzwerk“ haben sich geändert, daher muss die Vorgehensweise angepasst werden, um die folgenden Befehle zu verwenden. *Siehe Abschnitt „Netzwerkverwaltung“*
  >
  > Die folgenden Befehle werden beim nächsten Update entfernt:
  >
  > - **„Hinzufügen – Mac-Filterung entfernen“** für *WLAN*-Geräte
  > - **„Feste IP-Adresse hinzufügen/löschen“** für die Geräte *Verbundene Geräte* und *Verbundene Geräte (Gast-WLAN)*
  > - **„Wake on LAN“** für *vernetzte Geräte* und *vernetzte Geräte im Gast-WLAN*

- **Was bedeuten die verschiedenen Aufgabenmotoren?**

  > - **FreeboxPUT**: sendet die Aktionen an die Freebox. Wird mit dem Daemon gestartet.
  >
  > - **Freebox_WebSocket**: empfängt die Ereignisse der Freebox live (vernetzte Geräte, VM). Wird mit dem Daemon gestartet, nur wenn die Box kompatibel ist.
  >
  > - **FreeboxGET**: aktualisiert die Info-Befehle des Hausautomationsteils (Freebox Delta). Wird mit dem Daemon gestartet, nur wenn die Option **Globale Aktualisierung der Tiles** aktiviert ist.
  >
  > - **FreeboxUpdate**: übernimmt die Änderungen der Geräte 2 Minuten nach einem Update des Plugins und löscht sich danach.
  >
  > Die API-Version der Freebox wird jeden Tag von der täglichen Jeedom-Aufgabe geprüft: die Aufgabenmotoren **FreeboxAPI** und **RefreshToken** gibt es nicht mehr.

- **Der Status des Players wird nicht gemeldet**

  > Es muss überprüft werden, ob der Typ für den Befehl „Status“ der Untertyp **Sonstiges** ist.
  > <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/player.png" alt="Player" width="800" /></p>
  
- **Der Status des Players ist nicht verfügbar**

  > Es ist unbedingt erforderlich, einen Scan der Standardgeräte durchzuführen, während der Player eingeschaltet ist.

- **Die Befehle „Ausgewähltes verbundenes Gerät“ und „Verbundenes Gerät auswählen“ im Menü „Netzwerkverwaltung“**

  > Diese Befehle werden automatisch von den Geräten unter *Verbundene Geräte* und/oder *Über das Gast-WLAN verbundene Geräte* erstellt.

- **Der Daemon kann nicht gestartet werden**

  > Der Daemon darf nur gestartet werden, wenn die Authentifizierung und die Berechtigungen in Ordnung sind. Dies erfolgt über das Menü „Kopplung“.

- **Welche Mindestversion des Freebox Servers ist erforderlich?**

 > Das Plugin benötigt den Freebox Server mindestens in der Version **{{ site.data.freebox_os.firmware_min }}**.
 >
 > Die Version Ihrer Freebox wird in Freebox OS angezeigt:
 > <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/firmware.png" alt="Freebox-Firmware" width="800" /></p>
