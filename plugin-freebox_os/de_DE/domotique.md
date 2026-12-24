# Freebox_OS-Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Freebox Delta "Hausautomation"

Die Freebox Delta bietet ein Sicherheitspaket (Alarm, Melder, Fernbedienung, Kameras) und kann einige an die Box angeschlossene Hausautomationsgeräte steuern (Steckdosen, Rollläden, Beleuchtung...). Die Freebox nennt diese Geräte **Tiles**.

> Dieser Teil ist **nur auf der Freebox Delta verfügbar**. Auf den anderen Boxen ist die Karte **Scan der Tiles** des Kopplungsassistenten ausgegraut, und der Scan wird mit einer Meldung im Log beendet.

## Einstellungen

Die Einstellungen werden im Schritt **Freebox Delta** des Kopplungsassistenten vorgenommen (siehe die Seite [Kopplung]({{site.baseurl}}/plugin-freebox_os/de_DE/appairage)), danach auf **Speichern** klicken.

| Einstellung | Beschreibung |
| --- | --- |
| Globale Aktualisierung der Tiles | Kästchen aktiviert: alle Hausautomationsgeräte werden zusammen von einem einzigen Cron aktualisiert. Kästchen deaktiviert: jedes Gerät wird von seinem eigenen Cron aktualisiert (siehe **Aktualisierungsintervall** weiter unten) |
| Freebox-Räume | Für jeden Raum der Freebox Auswahl des Jeedom-Objekts, in dem seine Geräte abgelegt werden. **Standardobjekt des Plugins**: das in den Einstellungen des Assistenten gewählte Objekt wird verwendet |

> Es wird empfohlen, die Option **Globale Aktualisierung der Tiles** zu deaktivieren, wenn Sie Rollläden mit IO-Protokoll haben.
>
> Die Auswahl der Räume gilt für die Geräte, die bei den nächsten Scans der Tiles erstellt werden: bereits erstellte Geräte werden nicht verschoben.

## Erstellung der Geräte

Auf die Schaltfläche **_Scan – Kacheln_** der Plugin-Seite klicken (oder auf die Karte **Scan der Tiles** des Kopplungsassistenten): die Geräte und die Befehle der verschiedenen angeschlossenen Geräte werden erstellt.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-home" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan – Kacheln</span></span></p>

Die erstellten Geräte erscheinen im Bereich **Meine Geräte Home - Tiles** der Plugin-Seite. Ihre Befehle hängen davon ab, was die Freebox für jedes Gerät liefert.

| Freebox-Gerät | Jeedom-Kategorie | Standard-Aktualisierung |
| --- | --- | --- |
| Alarmzentrale, Bewegungsmelder, Öffnungsmelder, Tastatur | Sicherheit | Jede Minute |
| Fernbedienung des Alarms | Sicherheit | Alle 5 Minuten |
| Kamera | Sicherheit | Alle 15 Minuten |
| Beleuchtung | Licht | Alle 5 Minuten |
| Andere Geräte (Steckdosen, Rollläden, Tore...) | Standard | Alle 5 Minuten |

> Die Standard-Aktualisierung gilt nur, wenn die Option **Globale Aktualisierung der Tiles** deaktiviert ist. Sie kann in jedem Gerät geändert werden.

### Home Adapters

Das Gerät **Home Adapters** (Hausautomations-Adapter der Freebox) wird beim Scan leer erstellt.

Das Gerät öffnen und auf die Schaltfläche **Suche nach Befehlen** klicken: das Plugin erstellt einen binären Info-Befehl pro Adapter.

> Neue Befehle werden außerdem jede Nacht automatisch hinzugefügt.

## Der Alarm

### Alarmstatus

Das Plugin meldet den Alarmstatus über den Befehl **État de l'alarme**.

![Alarmstatus]({{site.baseurl}}/plugin-freebox_os/{{site.img}}/alarme_statut.png)

| Wert | Beschreibung |
| --- | --- |
| idle | Alarm deaktiviert |
| alarm_1_arming | Der Hauptalarm wird aktiviert: Countdown, während dem nur die Sensoren außerhalb der Zone den Alarm auslösen können |
| alarm_2_arming | Der Teilalarm wird aktiviert: Countdown, während dem nur die Sensoren außerhalb der Zone den Alarm auslösen können |
| alarm_1_armed | Vollalarm aktiviert |
| alarm_2_armed | Teilalarm aktiviert |
| alarm1_alert_timer | Der Hauptalarm wurde von einem Sensor ausgelöst und die Sirene ertönt nach einem Countdown |
| alarm2_alert_timer | Der Nachtalarm wurde von einem Sensor ausgelöst und die Sirene ertönt nach einem Countdown |
| alert | Die Sirene ertönt |

### Integration mit dem Alarm-Plugin

Das Alarmsystem ist mit Homebridge und der mobilen App kompatibel: es ist keine Konfiguration nötig.

Für die Integration mit dem Alarm-Plugin werden zwei Info-Befehle hinzugefügt:

| Befehl | Typ | Wert |
| --- | --- | --- |
| Actif | Info (binär) | 1 = Alarm aktiviert |
| Statut | Info (binär) | 1 = Sirene aktiv |

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/alarme_dashboard.png" alt="Alarmstatus" width="250" /></p>

### Status der Fernbedienung

Das Plugin meldet den Verlauf der Fernbedienung: es zeigt die letzte mit der Fernbedienung ausgeführte Aktion.

| Wert | Beschreibung |
| --- | --- |
| null oder 0 | Kein Status |
| 1 | Hauptalarm |
| 2 | Deaktivierung |
| 3 | Zweitalarm |

## Kameras

Die Kameras der Freebox werden automatisch im **Kamera-Plugin** erstellt, wenn es installiert ist. Bei der Erstellung jeder Kamera wird eine Meldung angezeigt.

## Aktualisierungsintervall

Seit der Plugin-Version 20210507 ist für den Hausautomationsteil standardmäßig ein globaler Aktualisierungs-Cron aktiviert (Option **Globale Aktualisierung der Tiles**).

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/cron_tiles.png" alt="Aktualisierungsintervall" width="800" /></p>

Wenn diese Option deaktiviert ist, wird jedes Gerät von seinem eigenen Cron aktualisiert (siehe die Tabelle im Teil **Erstellung der Geräte**).

> Je kürzer die Zeit, desto höher die Last auf der CPU der Freebox.

## Nicht erkanntes Gerät (Debug Tiles)

Angesichts der Weiterentwicklung der Freebox ist nicht jedes Gerät unbedingt im Plugin integriert.

Um neue Geräte integrieren zu können, muss man:

1. Das Plugin in den Debug-Modus versetzen
2. Den Daemon neu starten
3. Auf die Schaltfläche **_Debug Tiles_** der Plugin-Seite klicken

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-question-circle" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(115, 115, 115) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(115, 115, 115)">Debug Tiles</span></span></p>

Ein Thema in der Community eröffnen (wenn noch kein Thema diese Anfrage behandelt) und folgende Informationen liefern:

- einen Screenshot des Geräts

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/tiles1.png" alt="Tiles-Gerät 1" width="800" /></p>

- einen Screenshot der Befehle des Geräts

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/tiles2.png" alt="Tiles-Gerät 2" width="800" /></p>

- die Logs als Text und nicht als Screenshot ([siehe Absatz **11** Formatez correctement](https://community.jeedom.com/t/comment-nous-aider-a-vous-aider-ou-comment-poser-une-bonne-question/34932)), zum Beispiel:

```
    [2020-08-24 07:37:41][DEBUG] : ┌───────── Commande trouvée pour l'équipement FREEBOX : FREEBOX - Eclairage Canapé -- Pièce : Salon (Node ID 9)
[2020-08-24 07:37:41][DEBUG] : │ Label : Enclenché -- Name : switch_state
[2020-08-24 07:37:41][DEBUG] : │ Type (eq) : light -- Action (eq): intensity_picker
[2020-08-24 07:37:41][DEBUG] : │ Index : 0 -- Value Type : bool -- Access : rw
[2020-08-24 07:37:41][DEBUG] : │ Valeur actuelle :
[2020-08-24 07:37:41][DEBUG] : │ Range : ----- -- Range color : -
[2020-08-24 07:37:41][DEBUG] : │ Name: Etat -- Type : info -- LogicalID : 0 -- Template Widget / Ligne : core::light/0-- Type de générique : LIGHT_STATE -- Inverser : 0 -- Icône :  -- Min/Max : default/default
[2020-08-24 07:37:41][DEBUG] : │ No Repeat pour l'info avec le nom : Etat
[2020-08-24 07:37:41][DEBUG] : │ Name: On -- Type : action -- LogicalID : PB_On -- Template Widget / Ligne : core::light/1-- Type de générique : LIGHT_ON -- Inverser : 0 -- Icône :  -- Min/Max : default/default
[2020-08-24 07:37:41][DEBUG] : │ Name: Off -- Type : action -- LogicalID : PB_Off -- Template Widget / Ligne : core::light/0-- Type de générique : LIGHT_OFF -- Inverser : 0 -- Icône :  -- Min/Max : default/default
[2020-08-24 07:37:41][DEBUG] : └─────────
[2020-08-24 07:37:41][DEBUG] : ┌───────── Commande trouvée pour l'équipement FREEBOX : FREEBOX - Eclairage Canapé -- Pièce : Salon (Node ID 9)
[2020-08-24 07:37:41][DEBUG] : │ Label : Luminosité -- Name : luminosity
[2020-08-24 07:37:41][DEBUG] : │ Type (eq) : light -- Action (eq): intensity_picker
[2020-08-24 07:37:41][DEBUG] : │ Index : 2 -- Value Type : int -- Access : rw
[2020-08-24 07:37:41][DEBUG] : │ Valeur actuelle : 254
[2020-08-24 07:37:41][DEBUG] : │ Range : ----- -- Range color : -
[2020-08-24 07:37:41][DEBUG] : │ Name: Etat Luminosité -- Type : info -- LogicalID : 2 -- Template Widget / Ligne : /0-- Type de générique : LIGHT_COLOR -- Inverser : 0 -- Icône :  -- Min/Max : 0/255
[2020-08-24 07:37:41][DEBUG] : │ No Repeat pour l'info avec le nom : Etat Luminosité
[2020-08-24 07:37:41][DEBUG] : │ Name: Luminosité -- Type : action -- LogicalID : 2 -- Template Widget / Ligne : default/0-- Type de générique : LIGHT_SET_COLOR -- Inverser : 0 -- Icône :  -- Min/Max : 0/255
[2020-08-24 07:37:41][DEBUG] : └─────────
```
