# Plugin „Tendance Baro“

<img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/baro_icon.png" class="pluginLogo" width="100" />

## Wichtig

> **_Zur Erinnerung_**: Wenn keine Informationen zum Update vorliegen, bedeutet dies, dass es sich ausschließlich um die Dokumentation, Übersetzungen oder Korrekturen kleinerer Fehler handelt.
> Die erforderliche Mindestversion des Jeedom-Core steigt auf {{ site.data.versions.core_min }}.
> Die erforderliche Mindestversion von Debian steigt auf {{ site.data.versions.debian_min }}.

## Beschreibung

Dieses Plugin ermöglicht es, die zu erwartende Wetterentwicklung auf der Grundlage der Luftdruckveränderungen der letzten Stunden zu berechnen.

## Konfiguration

Das Plugin hat keine allgemeine Konfiguration. Die Seite jedes Geräts ist in zwei Teile gegliedert:

- **Spezifische Parameter** (linker Teil): der vom Berechnungsvorgang verwendete Parameter;
- **Wetterinfos abrufen** (rechter Teil, unter dem Symbol): Hilfe zum Ausfüllen der Felder mit den Befehlen anderer Wetter-Plugins.

### Spezifische Parameter

Linker Teil der Seite: der für die Trendberechnung verwendete Parameter.

- **Kopieren der Messung** (Kontrollkästchen „Die Daten des Parameters in den Befehl kopieren“):

  - Aktiviert: kopiert den gewählten Luftdruck in einen Info-Befehl des Geräts.
  - Deaktiviert (Standard für ein neues Gerät): dieser Befehl wird nicht erstellt, und ein bereits erstellter wird nicht mehr aktualisiert (er kann gelöscht werden). Der Wert bleibt im gewählten Befehl verfügbar.
  - Beim Update des Plugins wird das Kontrollkästchen für die Geräte aktiviert, die diesen Befehl bereits hatten.

- Der aktuelle Wert jedes gewählten Befehls wird rechts neben dem Feld angezeigt.
- Beim Luftdruck zeigt ein grünes Häkchen, dass die Protokollierung des Befehls aktiv ist, ein rotes Kreuz, dass sie es nicht ist: der Trend benötigt die Protokollierung.

| Parameter | Einheit | Infos |
| :-------- | :---: | :---- |
| Luftdruck | hPa | Erforderlich: protokollierter Befehl, mit „Identische Werte wiederholen“ auf Ja |

### Wetterinfos abrufen

Im rechten Teil, unter dem Symbol, hilft dieser Abschnitt, die Felder der Konfiguration mit den Befehlen der Plugins Metar, Météo, weatherForecast oder Netatmo auszufüllen:

1. Die **Quelle** wählen: ein Metar-, Météo-, weatherForecast-Gerät oder „Netatmo: die Sonden wählen“.
2. Für den Luftdruck wird eine Liste angezeigt, in der der Befehl der gewählten Quelle bereits ausgewählt ist. Er kann durch den einer anderen Quelle ersetzt werden.
3. Auf **Bestätigen** klicken: das Feld Luftdruck wird ausgefüllt.
4. Das Feld prüfen, das weiterhin bearbeitbar bleibt, und dann das Gerät speichern.

<img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/baro_config_recuperer.png" alt="Wetterinfos abrufen" width="700" />

Hinweise:

- Netatmo: die Station (Innenmodul) wird zuerst vorgeschlagen.
- Ein Druck in Pa wird automatisch in hPa umgerechnet (die Berechnung erwartet hPa): jeder Wert über 2000 wird durch 100 geteilt, sowohl bei der Anzeige als auch bei der Berechnung. Die Plugins Netatmo und Météo zeigen die Einheit Pa an, liefern aber bereits hPa (Wert unter 2000): ihr Wert wird unverändert beibehalten.
- Geräte nicht installierter Plugins werden nicht vorgeschlagen. Bei Netatmo werden nur die Wettermodule vorgeschlagen (nicht die Kameras, Melder oder Thermostate).

### Kontrolle der Quellbefehle

Bei jeder Berechnung wird das Aktualisierungsdatum jedes vom Berechnungsvorgang verwendeten Quellbefehls geprüft. Wenn ein Wert seit mehr als 24 h nicht aktualisiert wurde:

- wird die Berechnung mit dem letzten bekannten Wert durchgeführt;
- wird dem Log eine Warnung hinzugefügt;
- wird eine Nachricht an das Nachrichtenzentrum von Jeedom gesendet (nur eine Nachricht pro Gerät und pro Feld, aktualisiert, wenn sie sich wiederholt).

Die Nachricht wird automatisch entfernt, sobald der Wert wieder aktuell ist.

## Erstellte Befehle

Ein vorhandener Befehl wird vom Plugin nie geändert: Ihre Einstellungen (Name, Anzeige, Protokollierung) bleiben erhalten.

| Befehl | LogicalId | Einheit | Angezeigt | Protokolliert |
| :------- | :-------- | :---: | :------: | :--------: |
| dPdT | dPdT | hPa/h | Nein | Nein |
| Luftdruck (1) | pressure | hPa | Nein | Nein |
| Tendenz | td |  | Ja | Nein |
| Numerische Tendenz | td_num |  | Ja | Ja |
| Aktualisieren | refresh |  | Ja | |

(1) Befehl, der nur erstellt und aktualisiert wird, wenn das Kopier-Kontrollkästchen aktiviert ist.

## Wettertrend

> Quellen:
>
> - <a href="http://www.freescale.com/files/sensors/doc/app_note/AN3914.pdf">http://www.freescale.com/files/sensors/doc/app_note/AN3914.pdf</a>
> - <a href="https://www.parallax.com/sites/default/files/downloads/29124-Altimeter-Application-Note-501.pdf">https://www.parallax.com/sites/default/files/downloads/29124-Altimeter-Application-Note-501.pdf</a>

Der Trend wird mit dem Verlauf des Luftdrucks berechnet: letzte Messung, Messungen 2 h und 4 h zuvor. Der Druckbefehl muss daher protokolliert sein.

> Wenn der Verlauf unvollständig ist (zum Beispiel direkt nach dem Aktivieren der Protokollierung), werden der Trend und die numerische Tendenz nicht aktualisiert: man muss 4 h Verlauf abwarten.

Das Plugin berechnet 6 Informationsstufen. Das Symbol folgt dem Jeedom-Thema (hell oder dunkel):

|  Pegel  | Tendenz | Helles Thema | Dunkles Thema |
| :------: | :------- | :---------: | :----------: |
| <b>0</b> | Starke Verschlechterung, unbeständig | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_0_light.svg" alt="Tendenz 0" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_0_dark.svg" alt="Tendenz 0" width="40" /></span> |
| <b>1</b> | Verschlechterung, anhaltend schlechtes Wetter | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_1_light.svg" alt="Tendenz 1" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_1_dark.svg" alt="Tendenz 1" width="40" /></span> |
| <b>2</b> | Langsame Verschlechterung, stabiles Wetter | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_2_light.svg" alt="Tendenz 2" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_2_dark.svg" alt="Tendenz 2" width="40" /></span> |
| <b>3</b> | Langsame Verbesserung, stabiles Wetter | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_3_light.svg" alt="Tendenz 3" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_3_dark.svg" alt="Tendenz 3" width="40" /></span> |
| <b>4</b> | Verbesserung, anhaltend gutes Wetter | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_4_light.svg" alt="Tendenz 4" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_4_dark.svg" alt="Tendenz 4" width="40" /></span> |
| <b>5</b> | Starker Aufschwung, unbeständig | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_5_light.svg" alt="Tendenz 5" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_5_dark.svg" alt="Tendenz 5" width="40" /></span> |

Das Plugin stellt zwei Befehls-Widgets für die numerische Tendenz bereit:

> - Baro/Tendance: Symbol 40x40 (Standard-Widget)
> - Baro/Tendance 80x80: Symbol 80x80

## Widget des Geräts

Jedes Gerät wird mit dem Widget des Plugins angezeigt (Dashboard und mobil). Dieses Widget ist in den Plugins Rosée, Tendance Baro und Température dasselbe: großes Symbol des Berechnungstyps, Hauptwerte und Meldung, in der Konfiguration gewählte Messungen (außer den Schwellen und dem Offset), Warnungen und Ergebnisse.

- Das Widget wird verwendet, wenn das Kontrollkästchen „Widget-Vorlage“ in der erweiterten Konfiguration des Geräts (Reiter Anzeige) aktiviert ist. Es ist standardmäßig aktiviert. Kästchen deaktiviert: Standardanzeige von Jeedom.
- Protokollierter Befehl: ein Klick auf seinen Wert öffnet den Verlauf, und ein kleiner Pfeil zeigt den Trend an (steigend, fallend oder stabil).
- Die Statistiken (Minimum | Mittelwert | Maximum) werden angezeigt, wenn die Jeedom-Option „Statistiken auf den Widgets anzeigen“ aktiv ist und das Kontrollkästchen „Statistiken anzeigen“ des Befehls aktiviert ist.
- Ein graues Fragezeichen ersetzt das Symbol, solange keine Daten vorliegen.

### CSS-Datei des Widgets

Das Erscheinungsbild des Widgets wird in der Datei `plugins/baro/desktop/css/meteo_widget.css` definiert (identische Datei in den 3 Plugins).

Widget-Klassen und Anpassungsbeispiele: [CSS-Dokumentation]({{site.baseurl}}/plugin-tendance_baro/de_DE/css)

## Häufigkeit der Berechnungen

Die Häufigkeit der Berechnungen wird auf der Konfigurationsseite des Plugins (Teil Funktionen) eingestellt: alle 5, 10, 15 oder 30 Minuten oder jede Stunde. Standard: alle 30 Minuten.

- Es werden nur aktive Geräte berechnet; der Fehler eines Geräts (z. B. eine leere Einstellung) verhindert nicht die Berechnung der folgenden.
- Die stündliche Aufgabe wird automatisch deaktiviert, wenn die Aufgabe alle 30 Minuten aktiv ist.
- Der Befehl Aktualisieren des Geräts startet die Berechnung sofort.
