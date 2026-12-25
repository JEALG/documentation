# Freebox_OS-Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Kopplung (Authentifizierung)

Die Kopplung verbindet Jeedom mit der Freebox: Die Freebox autorisiert die Anwendung des Plugins, danach werden die Zugriffsrechte dieser Anwendung in Freebox OS eingestellt. Sie ist nur einmal nötig, nach der Installation des Plugins (oder nach einem Wechsel der Freebox).

> **Voraussetzungen**
>
> - Der Freebox Server muss mindestens die Version **{{ site.data.freebox_os.firmware_min }}** haben.
> - Jeedom muss einen Namen haben (**Einstellungen → System → Konfiguration**, Reiter **Allgemein**): Ohne Namen kann die Kopplung nicht fortgesetzt werden.
> - Die Freebox muss während der Kopplung erreichbar sein: Die Autorisierungsanfrage wird auf dem Display der Freebox bestätigt, innerhalb kurzer Zeit.

### Assistenten öffnen

Auf der Hauptseite des Plugins auf **Pairing** klicken.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-rss" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(115, 115, 115) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(115, 115, 115)">Pairing</span></span></p>

### Aufbau des Assistenten

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_01_accueil.png" alt="Kopplungsassistent" width="600" /></p>

- **Ganz oben**: der Fortschrittsbalken der Kopplung (grün am Ende, rot bei einem Fehler).
- **Unter dem Fortschrittsbalken**: links das Logo der Freebox, rechts das Logo von Jeedom, verbunden durch Pfeile, die in beide Richtungen animiert sind (rot von der Freebox zu Jeedom, grün von Jeedom zur Freebox).
- **Unter den Logos**: die Schritte des Assistenten. Der aktuelle Schritt ist rot, die abgeschlossenen Schritte sind grün.
- **Unter den Schritten**: alle Schaltflächen, immer an derselben Stelle: **Zurück** links, in der Mitte die Schaltfläche **Dokumentation** (sie öffnet diese Seite) mit den Schaltflächen des aktuellen Schritts (Speichern, Starten der Authentifizierung, Überprüfung der Rechte...), **Weiter** rechts.

### Schritt 1: Start

Auf **Weiter** klicken, um zu beginnen.

### Schritt 2: Einstellungen

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_02_reglage.png" alt="Einstellungen" width="600" /></p>

- **IP Freebox**: Verbindungsadresse der Freebox _(Standard: mafreebox.freebox.fr)_.
- **Name des angeschlossenen Geräts**: der Name von Jeedom, hier nicht änderbar.
- **API-Version der Freebox**: verwendete API-Version, nicht änderbar.
- **Automatisches Hinzufügen von erkannten Geräten in**: Standardobjekt (Raum) der erstellten Geräte.
- **Air Média-Gerät anlegen**: Wenn das Kästchen aktiviert ist, wird das Air-Média-Gerät bei der Gerätesuche erstellt _(Standard: nicht aktiviert)_.
  > AirMedia funktioniert sehr unzuverlässig: Es hängt vom Player ab, und viele lehnen die Übertragung der Freebox ab (insbesondere Apple-Geräte). Siehe die [FAQ]({{site.baseurl}}/plugin-freebox_os/de_DE/faq).

Wenn das Log des Plugins im Modus **Debug** ist, werden zwei zusätzliche Felder angezeigt:

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_02_reglage_debug.png" alt="Einstellungen im Debug-Modus" width="600" /></p>

- **Name der Anwendung Freebox Server**: Name der auf der Freebox angemeldeten Anwendung _(Standard: Plugin Freebox OS)_.
- **Id der Anwendung Freebox Server**: Kennung dieser Anwendung _(Standard: plugin.freebox.jeedom)_.

Schaltflächen:

- **Speichern**: speichert die Einstellungen. Nach jeder Änderung auszuführen.
- **Reset der Konfiguration**: stellt die Standardeinstellungen wieder her:
  - **IP Freebox**: mafreebox.freebox.fr;
  - **Name des angeschlossenen Geräts**: aktueller Name von Jeedom (nützlich, wenn Jeedom seit der letzten Kopplung umbenannt wurde);
  - **API-Version der Freebox**: Standardversion des Plugins;
  - **Name der Anwendung Freebox Server**: Plugin Freebox OS;
  - **Id der Anwendung Freebox Server**: plugin.freebox.jeedom;
  - der erkannte Box-Typ wird gelöscht, er wird bei der Gerätesuche neu gelesen.

  Die Werte werden sofort gespeichert (kein Klick auf **Speichern** nötig). Die Kopplung bleibt erhalten: die Authentifizierung muss nicht wiederholt werden. Das Standardobjekt, die Air-Media-Option, die Einstellungen der Freebox Delta und die Geräte werden nicht geändert.

### Schritt 3: Authentifizierung

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_04_authentification.png" alt="Authentifizierung" width="600" /></p>

Wenn die Freebox noch nicht mit Jeedom verbunden ist:

1. Sich vor die Freebox stellen (oder eine andere Person darum bitten): Für die Bestätigung bleiben nur wenige Sekunden.
2. Auf **Starten der Authentifizierung** klicken (orange Schaltfläche, unter den Schritten).
3. Die Autorisierungsanfrage auf dem Display der Freebox bestätigen.

Der Assistent verfolgt die Anfrage und zeigt ihren Status an:

| Meldung | Bedeutung | Was tun |
|---|---|---|
| Sie haben die Anwendung auf der Freebox noch nicht bestätigt | Anfrage ausstehend | Auf dem Display der Freebox bestätigen |
| Herzlichen Glückwunsch, Ihre Freebox ist nun mit Jeedom verbunden | Autorisierung erteilt | Auf **Weiter** klicken |
| Sie haben nicht rechtzeitig bestätigt | Zeit überschritten | Die Authentifizierung erneut starten |
| Sie haben abgelehnt | Anfrage auf der Freebox abgelehnt | Die Authentifizierung erneut starten |
| Die Anwendung hat ein ungültiges Token oder wurde widerrufen | Autorisierung in Freebox OS gelöscht | Die Authentifizierung erneut starten |
| Die Zuordnung neuer Anwendungen ist deaktiviert | Einstellung von Freebox OS | Neue Anwendungen in Freebox OS (Zugriffsverwaltung) erlauben, dann die Authentifizierung erneut starten |

Wenn die Freebox bereits verbunden ist, direkt auf **Weiter** klicken.

### Schritt 4: Rechte

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_05_droits.png" alt="Rechte" width="600" /></p>

Die Anwendung des Plugins braucht Zugriffsrechte, die direkt in Freebox OS eingestellt werden:

1. Auf **Freebox-Schnittstelle öffnen** klicken, sich anmelden und die **Einstellungen der Freebox** öffnen.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_para.png" alt="Einstellungen der Freebox" width="100" /></p>

{:start="2"}
2. Die **Zugriffsverwaltung** öffnen _(diese Einstellung befindet sich im erweiterten Modus)_.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_gestion_acces_1.png" alt="Zugriffsverwaltung der Freebox" width="600" /></p>

{:start="3"}
3. Auf den Reiter **Anwendungen** klicken und die bei der Installation des Plugins angemeldete Anwendung wählen _(Standard: Plugin Freebox OS)_.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_gestion_acces_2.png" alt="Anwendungen der Freebox" width="500" /></p>

{:start="4"}
4. Die Kästchen der Rechte aktivieren und auf die Schaltflächen **OK** klicken.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modification_droit.png" alt="Änderung der Zugriffsrechte" width="500" /></p>

Überprüfung:

- Nach dem Klick auf **Freebox-Schnittstelle öffnen** prüft der Assistent die Rechte automatisch alle 5 Sekunden, höchstens 5 Minuten lang.
- Die Schaltfläche **Überprüfung der Rechte** startet die Prüfung bei Bedarf.
- Die Tabelle zeigt den Status jedes Rechts (**OK** / **NOK**), und eine Zusammenfassung listet die fehlenden Pflichtrechte auf.
- Wenn alle Pflichtrechte erteilt sind, wird die Schaltfläche **Weiter** sichtbar.
- **Ignorieren Überprüfung der Rechte** geht ohne Prüfung zum nächsten Schritt (nicht empfohlen: Funktionen ohne Recht funktionieren nicht).

| Recht | Pflicht | Verwendet für |
|---|---|---|
| Zugriff auf die Kindersicherung (Parental) | Ja | Kindersicherung, Netzwerkverwaltung |
| Verwaltung der Benutzerprofile (Profile) | Ja | Profile der Kindersicherung |
| Änderung der Einstellungen der Freebox (Settings) | Ja | Wifi, System, Netzwerk, Display... |
| Verwaltung der Alarmanlage und des Smart Home (Home) | Ja | Hausautomation (Freebox Delta) |
| Steuerung der VM (VM) | Ja | Virtuelle Maschinen |
| Zugriff auf die Kameras (Camera) | Ja | Kameras |
| Steuerung des Freebox Players (Player) | Ja | Player |
| Zugriff auf die Anrufliste (Calls) | Ja | Telefon |
| Zugriff auf den Download-Manager (Download) | Ja | Downloads |
| Zugriff auf die Dateien der Freebox (Explorer) | Nein | Senden von Air-Média-Dateien |
| Zugriff auf den TV-Guide (TV) | Nein | |
| Programmierung der Aufnahmen (PVR) | Nein | |
| Zugriff auf die Kontakte der Freebox (Contacts) | Nein | |
| Bereitstellung der Geräte (WDO) | Nein | |

### Schritt 5: Freebox Delta

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_06_delta.png" alt="Freebox Delta" width="600" /></p>

> Dieser Schritt erscheint nur mit einer Freebox Delta: Bei den anderen Boxen geht der Assistent direkt zum nächsten Schritt.

- **Globale Aktualisierung der Tiles**: Wenn das Kästchen aktiviert ist, werden die Geräte der Hausautomation (Tiles) global aktualisiert.
  > Es wird empfohlen, diese Option zu deaktivieren, wenn Sie Rollläden mit IO-Protokoll haben.
- **Räume**: Die Tabelle listet die in der Freebox angelegten Räume auf. Für jeden Raum das Jeedom-Objekt wählen, in das seine Geräte der Hausautomation kommen. Mit **Standardobjekt des Plugins** kommen sie in das im Schritt Einstellungen gewählte Objekt.
  > Die Auswahl gilt für die Geräte, die bei den nächsten Scans der Tiles erstellt werden: Bereits erstellte Geräte werden nicht verschoben.
- Auf **Speichern** klicken, um die Änderungen zu übernehmen.

### Schritt 6: Scannen von Geräten

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_07_scan.png" alt="Scannen von Geräten" width="600" /></p>

Jede Karte startet eine Suche: irgendwo auf die Karte oder auf ihre Schaltfläche klicken.

- **Scannen von Standardgeräten**: Systemgeräte der Freebox (System, Wifi, Netzwerk, Festplatten, Telefon, Player...).
- **Scannen der Kindersicherung**: ein Gerät pro Profil der Kindersicherung.
- **Scannen der Tiles**: Geräte der Hausautomation _(nur bei der Freebox Delta: Bei den anderen Boxen ist die Karte ausgegraut)_.

Nach Abschluss der Suche wird die Karte grau und der Fortschrittsbalken rückt vor. Die Scans können in beliebiger Reihenfolge ausgeführt werden, danach auf **Weiter** klicken.

> Die Scans können auch später auf der Hauptseite des Plugins erneut gestartet werden.

### Schritt 7: Ende

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_08_fin.png" alt="Kopplung abgeschlossen" width="600" /></p>

Die Kopplung ist abgeschlossen: auf **Schließen** klicken, um das Fenster zu schließen. Der Daemon des Plugins startet automatisch, wenn seine automatische Verwaltung aktiviert ist.

### Problem bei der Kopplung

Bei einem Problem das Log des Plugins auf **Debug** stellen und das Log **Freebox_OS** im Forum bereitstellen. Jeder Schritt des Assistenten ist darin angegeben:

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

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/debug_log.png" alt="Debug-Log aktivieren" width="600" /></p>
