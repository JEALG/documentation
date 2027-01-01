# Plugin „Rosée – Givre – Trend“

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_icon.png" class="pluginLogo" width="100" />

## Wichtig

> **_Zur Erinnerung_**: Wenn keine Informationen zum Update vorliegen, bedeutet dies, dass es sich ausschließlich um die Dokumentation, Übersetzungen oder Korrekturen kleinerer Fehler handelt.
> Die mindestens erforderliche Version des Jeedom-Cores steigt auf {{ site.data.versions.core_min }}.
> Die mindestens erforderliche Debian-Version steigt auf {{ site.data.versions.debian_min }}.

## Beschreibung

Mit diesem Plugin lässt sich der Taupunkt ermitteln, um zu wissen, ob der Rasen am Morgen nass sein wird, oder im Winter, ob man die Windschutzscheibe freikratzen muss.
Damit es funktioniert, müssen ein Gerät zur Temperaturmessung und ein Gerät zur Feuchtigkeitsmessung angegeben werden (natürlich für Außenbedingungen…).
Es ist auch möglich, die kommende Wetterentwicklung auf der Grundlage der Entwicklung des Luftdrucks zu berechnen.

## Konfiguration

Das Plugin verfügt über keine allgemeine Konfiguration. Die Seite jedes Geräts ist in drei Teile gegliedert:

- **Spezifische Parameter** (linker Teil): die von den Berechnungen verwendeten Parameter;
- **Zusätzliche Parameter für das Widget** (unten im linken Teil): die nur vom Widget verwendeten Parameter;
- **Wetterinfos abrufen** (rechter Teil, unter dem Symbol): Hilfe zum Ausfüllen der Felder mit den Befehlen anderer Wetter-Plugins.

### Spezifische Parameter

Linker Teil der Seite: die von den Berechnungen verwendeten Parameter.

- **Berechnungsart**: Absolute Luftfeuchtigkeit, Gefrierpunkt, Taupunkt, Taupunkt und Frostpunkt (führt alle Berechnungen durch), Wettertrend oder Gefühlte Temperatur. Es werden nur die für die gewählte Berechnung nützlichen Felder angezeigt.
- **Übernahme der Messwerte** (Kontrollkästchen „Parameterdaten in die Befehle kopieren“):

  - Aktiviert: kopiert die gewählten Messwerte (Temperatur, Luftfeuchtigkeit, Druck, Windgeschwindigkeit) in Info-Befehle des Geräts.
  - Deaktiviert (Standard für ein neues Gerät): diese Befehle werden nicht erstellt, und bereits erstellte werden nicht mehr aktualisiert (sie können gelöscht werden). Der Wert bleibt im gewählten Befehl verfügbar.
  - Beim Plugin-Update ist das Kontrollkästchen für die Geräte aktiviert, die diese Befehle bereits hatten.

- Der aktuelle Wert jedes gewählten Befehls wird rechts neben dem Feld angezeigt.
- Für den Luftdruck (Berechnung Wettertrend) zeigt ein grünes Häkchen an, dass der Verlauf des Befehls aktiviert ist, ein rotes Kreuz, dass er es nicht ist: der Trend benötigt den Verlauf.

Je nach Berechnungsart verwendete Parameter:

| Parameter | Einheit | Infos |
| :-------- | :---: | :---- |
| Temperatur | °C | Pflichtfeld (außer Wettertrend) |
| Temperatur-Offset | °C | Optional, standardmäßig 0: je nach den örtlichen Beobachtungen und der Position des Fühlers anzupassen |
| Relative Luftfeuchtigkeit | % | Pflichtfeld (außer Wettertrend) |
| Luftdruck | hPa | Pflichtfeld für den Wettertrend (Befehl mit aktiviertem Verlauf, „Identische Werte wiederholen“ auf „Ja“); bei den anderen Berechnungen standardmäßig 1013,25 hPa, sofern kein Wert eingegeben wird |
| Windgeschwindigkeit | km/h | Pflichtfeld (Gefühlte Temperatur); ein Befehl in m/s wird in km/h umgerechnet |
| Schwellenwert der Tauwarnung | °C | standardmäßig 2 °C (Taupunktabsenkung T° - Tr°), je nach den örtlichen Beobachtungen anzupassen |
| Schwellenwert für absolute Luftfeuchtigkeit | g/m³ | standardmäßig 2,8: darunter ist Vereisung unwahrscheinlich |
| Schwellenwert der Humidex-Vorwarnung | °C | standardmäßig 30 °C |
| Schwellenwert der hohen Humidex-Warnung | °C | standardmäßig 40 °C (Gefahrenschwelle) |

### Zusätzliche Parameter für das Widget

Unten im linken Teil (Berechnungsart Gefühlte Temperatur): die nur vom Widget verwendeten Parameter, niemals von den Berechnungen.

| Parameter | Einheit | Infos |
| :-------- | :---: | :---- |
| Windrichtung | ° oder N, NO, O... | Optional: Kompass des Widgets. Ein Befehl des Metar-Plugins mit variablem Wind (VRB) wird als „Variabel“ angezeigt |

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_config_widget.png" alt="Zusätzliche Parameter für das Widget" width="700" />

### Wetterinfos abrufen

Im rechten Teil, unter dem Symbol, hilft dieser Abschnitt, die Konfigurationsfelder mit den Befehlen der Plugins Metar, Météo, weatherForecast oder der Netatmo-Fühler auszufüllen:

1. Wählen Sie die **Quelle**: ein Metar-, Météo-, weatherForecast-Gerät oder „Netatmo: Fühler auswählen“.
2. Für jeden von der Berechnungsart verwendeten Messwert (Temperatur, Luftfeuchtigkeit, Druck, Windgeschwindigkeit) wird eine Liste angezeigt, wobei der Befehl der gewählten Quelle bereits ausgewählt ist. Jeder Messwert kann aus einer anderen Quelle stammen (zum Beispiel die Windgeschwindigkeit vom Metar-Plugin mit der Temperatur eines Netatmo-Fühlers) oder auf „Nicht ausfüllen“ belassen werden.
3. Klicken Sie auf **Bestätigen**: die Konfigurationsfelder werden ausgefüllt.
4. Überprüfen Sie die Felder, die weiterhin bearbeitbar bleiben, und speichern Sie dann das Gerät.

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_config_recuperer.png" alt="Wetterinfos abrufen" width="700" />

Beispiel mit der Berechnungsart Gefühlte Temperatur: die Windrichtung, die nur vom Widget verwendet wird, wird separat angeboten.

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_config_recuperer_ressentie.png" alt="Wetterinfos abrufen – Gefühlte Temperatur" width="700" />

Hinweise:

- Netatmo: die zuerst angebotenen Fühler sind das Außenmodul für Temperatur und Luftfeuchtigkeit, die Station (Innenmodul) für den Druck und das Anemometer für den Wind. Ohne Anemometer wählen Sie eine andere Quelle für den Wind (zum Beispiel Metar).
- Ein Druck in Pa wird automatisch in hPa umgerechnet (die Berechnung erwartet hPa): jeder Wert über 2000 wird durch 100 geteilt, sowohl bei der Anzeige als auch bei der Berechnung. Die Plugins Netatmo und Météo zeigen die Einheit Pa an, liefern aber bereits hPa (Wert unter 2000): ihr Wert wird unverändert beibehalten.
- Die Windrichtung, die nur dem Widget dient, wird separat unter „Zusätzliche Parameter für das Widget“ angeboten.
- Geräte nicht installierter Plugins werden nicht angeboten. Für Netatmo werden nur die Wettermodule angeboten (nicht die Kameras, Melder oder Thermostate).

### Kontrolle der Quellbefehle

Bei jeder Berechnung wird das Aktualisierungsdatum jedes von der Berechnung verwendeten Quellbefehls überprüft. Wenn ein Wert seit mehr als 24 h nicht aktualisiert wurde:

- wird die Berechnung mit dem letzten bekannten Wert durchgeführt;
- wird eine Warnung zum Log hinzugefügt;
- wird eine Meldung an das Nachrichtenzentrum von Jeedom gesendet (eine einzige Meldung pro Gerät und pro Feld, aktualisiert, wenn sie sich wiederholt).

Die Meldung wird automatisch entfernt, sobald der Wert wieder aktuell ist.

## Erstellte Befehle

Die Befehle hängen von der Berechnungsart ab. Ein bestehender Befehl wird vom Plugin niemals geändert: Ihre Einstellungen (Name, Anzeige, Verlauf) bleiben erhalten.

### Taupunkt

| Befehl | LogicalId | Einheit | Angezeigt | Historisiert |
| :------- | :-------- | :---: | :------: | :--------: |
| Tauwarnung | alert_1 |  | Ja | Nein |
| Taupunkt | rosee | °C | Ja | Nein |
| Temperatur (1) | temperature | °C | Nein | Nein |
| Luftdruck (1) | pressure | hPa | Nein | Nein |
| Aktualisieren | refresh |  | Ja | |

### Gefrierpunkt

| Befehl | LogicalId | Einheit | Angezeigt | Historisiert |
| :------- | :-------- | :---: | :------: | :--------: |
| Absolute Luftfeuchtigkeit | humidityabs_m3 | g/m³ | Ja | Nein |
| Tatsächlicher Dampfdruck | pressure_vapor | Pa | Nein | Nein |
| Mischungsverhältnis | mixing_ratio | g/kg | Nein | Nein |
| Vereisungswarnung | alert_2 |  | Ja | Nein |
| Vereisungspunkt | frost_point | °C | Ja | Nein |
| Meldung | td |  | Ja | Nein |
| Numerische Meldung | td_num |  | Nein | Nein |
| Temperatur (1) | temperature | °C | Nein | Nein |
| Luftdruck (1) | pressure | hPa | Nein | Nein |
| Relative Luftfeuchtigkeit (1) | humidityrel | % | Nein | Nein |
| Aktualisieren | refresh |  | Ja | |

### Taupunkt und Frostpunkt

| Befehl | LogicalId | Einheit | Angezeigt | Historisiert |
| :------- | :-------- | :---: | :------: | :--------: |
| Absolute Luftfeuchtigkeit | humidityabs_m3 | g/m³ | Ja | Nein |
| Tatsächlicher Dampfdruck | pressure_vapor | Pa | Nein | Nein |
| Mischungsverhältnis | mixing_ratio | g/kg | Nein | Nein |
| Tauwarnung | alert_1 |  | Ja | Nein |
| Taupunkt | rosee | °C | Ja | Nein |
| Vereisungswarnung | alert_2 |  | Ja | Nein |
| Vereisungspunkt | frost_point | °C | Ja | Nein |
| Meldung | td |  | Ja | Nein |
| Numerische Meldung | td_num |  | Nein | Nein |
| Temperatur (1) | temperature | °C | Nein | Nein |
| Luftdruck (1) | pressure | hPa | Nein | Nein |
| Relative Luftfeuchtigkeit (1) | humidityrel | % | Nein | Nein |
| Aktualisieren | refresh |  | Ja | |

### Absolute Luftfeuchtigkeit

| Befehl | LogicalId | Einheit | Angezeigt | Historisiert |
| :------- | :-------- | :---: | :------: | :--------: |
| Absolute Luftfeuchtigkeit | humidityabs_m3 | g/m³ | Ja | Nein |
| Tatsächlicher Dampfdruck | pressure_vapor | Pa | Nein | Nein |
| Mischungsverhältnis | mixing_ratio | g/kg | Nein | Nein |
| Temperatur (1) | temperature | °C | Nein | Nein |
| Luftdruck (1) | pressure | hPa | Nein | Nein |
| Relative Luftfeuchtigkeit (1) | humidityrel | % | Nein | Nein |
| Aktualisieren | refresh |  | Ja | |

### Wettertrend

| Befehl | LogicalId | Einheit | Angezeigt | Historisiert |
| :------- | :-------- | :---: | :------: | :--------: |
| Trend | td |  | Ja | Nein |
| Numerischer Trend | td_num |  | Ja | Ja |
| Luftdruck (1) | pressure | hPa | Nein | Nein |
| dPdT | dPdT | hPa/h | Nein | Nein |
| Aktualisieren | refresh |  | Ja | |

### Gefühlte Temperatur

| Befehl | LogicalId | Einheit | Angezeigt | Historisiert |
| :------- | :-------- | :---: | :------: | :--------: |
| Humidex-Vorwarnung | alert_1 |  | Ja | Nein |
| Humidex-Warnung | alert_2 |  | Ja | Nein |
| Gefühlte Temperatur | windchill | °C | Nein | Nein |
| Hitzeindex (Humidex) | humidex |  | Nein | Nein |
| Meldung | td |  | Ja | Nein |
| Numerische Meldung | td_num |  | Nein | Nein |
| Temperatur (1) | temperature | °C | Nein | Nein |
| Relative Luftfeuchtigkeit (1) | humidityrel | % | Nein | Nein |
| Windgeschwindigkeit (1) | wind | km/h (2) | Nein | Nein |
| Aktualisieren | refresh |  | Ja | |

(1) Befehl nur erstellt und aktualisiert, wenn das Kopier-Kontrollkästchen aktiviert ist.<br/>(2) Einheit des gewählten Windgeschwindigkeitsbefehls (km/h, wenn er in m/s ist, Wert umgerechnet, oder ohne Einheit).

## Frostwarnung

> Quellen:
>
> - <a href="https://pon.fr/dzvents-alerte-givre-et-calcul-humidite-absolue/">https://pon.fr/dzvents-alerte-givre-et-calcul-humidite-absolue/</a>

Das Plugin berechnet 4 Alarmstufen:

|  Fall  | Infos                                                                                                                                                                                                                                                         |
| :---: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **0** | - Berechnung: keiner der folgenden Fälle<br/>- Vereisungswarnung: 0<br/>- Tauwarnung: Automatisch<br/>- Numerische Vereisungsmeldung: 0<br/>- Informationsmeldung: Keine Vereisungsgefahr                                                                              |
| **1** | - Berechnung: (Temperatur <=1 und Vereisungspunkt <= 0) und (absolute Luftfeuchtigkeit (g/m³) < Schwellenwert für absolute Luftfeuchtigkeit)<br/>- Vereisungswarnung: 1<br/>- Tauwarnung: fest auf 0 gesetzt<br/>- Numerische Meldung: 1<br/>- Meldung: Vereisung trotz der Temperatur unwahrscheinlich |
| **2** | - Berechnung: (Temperatur <=4 und Vereisungspunkt <= 0,5)<br/>- Vereisungswarnung: 1<br/>- Tauwarnung: fest auf 0 gesetzt<br/>- Numerische Meldung: 2<br/>- Meldung: Vereisungsgefahr                                                                                    |
| **3** | - Berechnung: (Temperatur <=1 und Vereisungspunkt <= 0) und (absolute Luftfeuchtigkeit (g/m³) > Schwellenwert für absolute Luftfeuchtigkeit)<br/>- Vereisungswarnung: 1<br/>- Tauwarnung: fest auf 0 gesetzt<br/>- Numerische Meldung: 3<br/>- Meldung: Vereisung, Vereisung vorhanden                 |

## Wettertrend

> Quellen:
>
> - <a href="http://www.freescale.com/files/sensors/doc/app_note/AN3914.pdf">http://www.freescale.com/files/sensors/doc/app_note/AN3914.pdf</a>
> - <a href="https://www.parallax.com/sites/default/files/downloads/29124-Altimeter-Application-Note-501.pdf">https://www.parallax.com/sites/default/files/downloads/29124-Altimeter-Application-Note-501.pdf</a>

Der Trend wird mit dem Verlauf des Luftdrucks berechnet: letzte Messung, Messungen 2 h und 4 h zuvor. Der Druckbefehl muss daher einen aktivierten Verlauf haben.

> Wenn der Verlauf unvollständig ist (zum Beispiel direkt nach der Aktivierung des Verlaufs), werden der Trend und der numerische Trend nicht aktualisiert: Man muss auf 4 h Verlauf warten.

Das Plugin berechnet 6 Informationsebenen. Das Symbol folgt dem Jeedom-Theme (hell oder dunkel):

|  Pegel  | Trend | Helles Theme | Dunkles Theme |
| :------: | :------- | :---------: | :----------: |
| <b>0</b> | Starker Rückgang, instabil | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_0_light.svg" alt="Trend 0" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_0_dark.svg" alt="Trend 0" width="40" /></span> |
| <b>1</b> | Verschlechterung, anhaltend schlechtes Wetter | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_1_light.svg" alt="Trend 1" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_1_dark.svg" alt="Trend 1" width="40" /></span> |
| <b>2</b> | Langsamer Rückgang, stabiles Wetter | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_2_light.svg" alt="Trend 2" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_2_dark.svg" alt="Trend 2" width="40" /></span> |
| <b>3</b> | Langsame Verbesserung, stabiles Wetter | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_3_light.svg" alt="Trend 3" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_3_dark.svg" alt="Trend 3" width="40" /></span> |
| <b>4</b> | Verbesserung, anhaltend gutes Wetter | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_4_light.svg" alt="Trend 4" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_4_dark.svg" alt="Trend 4" width="40" /></span> |
| <b>5</b> | Deutliche Erholung, instabil | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_5_light.svg" alt="Trend 5" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_5_dark.svg" alt="Trend 5" width="40" /></span> |

Das Plugin stellt zwei Befehls-Widgets für den numerischen Trend zur Verfügung:

> - Rosee/Tendance: 40x40-Symbol (Standard-Widget)
> - Rosee/Tendance 80x80: 80x80-Symbol

## Gefühlte Temperaturen

> Quellen:
>
> - <a href="https://fr.m.wikipedia.org/wiki/Refroidissement_éolien#Calcul">https://fr.m.wikipedia.org/wiki/Refroidissement_éolien#Calcul</a>
> - <a href="http://www.meteo-mussidan.fr/hum.php">http://www.meteo-mussidan.fr/hum.php</a>

| Numerische Meldung | Meldung                                                                                                            |
| :---------------: | :----------------------------------------------------------------------------------------------------------------- |
|     <b>-7</b>     | Gefahr! Extrem hohes Risiko von Erfrierungen in weniger als 2 Minuten (siehe Hinweis) und von Unterkühlung. Suchen Sie Schutz. |
|     <b>-6</b>     | Sehr hohes Erfrierungsrisiko innerhalb von 2 bis 5 Minuten (siehe Hinweis) ohne vollständigen Schutz und ohne körperliche Aktivität. |
|     <b>-5</b>     | Hohes Risiko von Erfrierungen innerhalb von 5 bis 10 Minuten (siehe Hinweis) an ungeschützter Haut und von Unterkühlung. |
|     <b>-4</b>     | Mäßiges Risiko von Erfrierungen an unbedeckter Haut innerhalb von 10 bis 30 Minuten und von Unterkühlung. |
|     <b>-3</b>     | Geringes Risiko für Erfrierungen und Unterkühlung. |
|     <b>-2</b>     | Geringes Erfrierungsrisiko. |
|     <b>-1</b>     | Keine Gefahr von Erfrierungen oder Unterkühlung (bei normaler Exposition). |
|     <b>1</b>      | Gefühl von Kühle oder Kälte. |
|     <b>2</b>      | Keine Unannehmlichkeiten. |
|     <b>3</b>      | Wohlfühlatmosphäre. |
|     <b>4</b>      | Mehr oder weniger starkes Unbehagen. |
|     <b>5</b>      | Ziemlich starkes Unbehagen. Vorsicht. Bestimmte Aktivitäten im Freien einschränken. |
|     <b>6</b>      | Allgemeines Unwohlsein. Gefahr. Anstrengungen vermeiden. |
|     <b>7</b>      | Äußerste Gefahr. Arbeitsniederlegung in vielen Bereichen. |
|     <b>8</b>      | Drohender Hitzschlag (Lebensgefahr). |

## Geräte-Widget

Jedes Gerät wird mit dem Widget des Plugins angezeigt (Dashboard und mobil). Dieses Widget ist in den Plugins Rosée, Tendance Baro und Température dasselbe: großes Symbol der Berechnungsart, Hauptwerte und Meldung, in der Konfiguration gewählte Messwerte (außer den Schwellenwerten und dem Offset), Warnungen und Ergebnisse.

- Das Widget wird verwendet, wenn das Kontrollkästchen „Widget-Vorlage“ in der erweiterten Konfiguration des Geräts (Registerkarte Anzeige) aktiviert ist. Es ist standardmäßig aktiviert. Kontrollkästchen deaktiviert: Standardanzeige von Jeedom.
- Befehl mit Verlauf: ein Klick auf seinen Wert öffnet den Verlauf, und ein kleiner Pfeil zeigt den Trend an (steigend, fallend oder stabil).
- Die Statistiken (Minimum | Mittelwert | Maximum) werden angezeigt, wenn die Jeedom-Option „Statistiken auf den Widgets anzeigen“ aktiv ist und wenn das Kontrollkästchen „Statistiken anzeigen“ des Befehls aktiviert ist.
- Ein graues Fragezeichen ersetzt das Symbol, solange keine Daten vorliegen.

### CSS-Datei des Widgets

Das Erscheinungsbild des Widgets wird in der Datei `plugins/rosee/desktop/css/meteo_widget.css` definiert (identische Datei in den 3 Plugins).

Widget-Klassen und Anpassungsbeispiele: [CSS-Dokumentation]({{site.baseurl}}/plugin-rosee/de_DE/css)

## Berechnungshäufigkeit

Die Berechnungshäufigkeit wird auf der Konfigurationsseite des Plugins (Teil Funktionen) eingestellt: alle 5, 10, 15 oder 30 Minuten oder jede Stunde. Standard: alle 30 Minuten.

- Nur aktive Geräte werden berechnet; der Fehler eines Geräts (zum Beispiel eine leere Einstellung) verhindert nicht die Berechnung der folgenden.
- Die stündliche Aufgabe wird automatisch deaktiviert, wenn die Aufgabe alle 30 Minuten aktiv ist.
- Der Befehl Aktualisieren des Geräts startet die Berechnung sofort.

## Weitere Informationen

- **Basiert das Plugin auf APIs von Drittanbietern?**

> Nein, das Plugin führt die Berechnung intern anhand von Temperatur, Luftfeuchtigkeit und Windgeschwindigkeit durch.

- **Windchill (oder Windchill-Index) – was ist das?**

> Der Windchill-Effekt, manchmal auch als Windfaktor oder Windchill bezeichnet, beschreibt das durch den Wind hervorgerufene Kältegefühl, obwohl die tatsächliche Lufttemperatur nicht sinkt.

- **Und wie sieht es mit dem Hitzeindex oder Humidex aus?**

> Der Hitzeindex (engl. Heat Index (HI) oder „Humiture“) ist ein in den Vereinigten Staaten entwickelter Index.
>
> Er kombiniert die Raumlufttemperatur und die relative Luftfeuchtigkeit in schattigen Bereichen, um zu ermitteln, wie der menschliche Körper die Temperatur wahrnimmt, d. h. wie stark er die Wärme empfinden würde, wenn die Luftfeuchtigkeit im Schatten einen anderen Wert hätte.
>
> Das Ergebnis wird auch als _„gefühlte Lufttemperatur“_ oder _„scheinbare Temperatur“_ bezeichnet.
>
> Beispiel: Bei einer Temperatur von 32 °C (oder 90 °F) und einer relativen Luftfeuchtigkeit von 70 %:
>
> - Der Hitzeindex liegt dann bei 41 °C (oder 106 °F).
> - Diese Hitzeindex-Temperatur hat eine implizite (nicht angegebene) Luftfeuchtigkeit von 20 %.
> - Dies ist der Wert der relativen Luftfeuchtigkeit, bei dem laut der Hitzeindexformel 41 °C wie 41 °C empfunden werden.
> - Eine Hitzeindex-Temperatur von 32 °C entspricht einer impliziten relativen Luftfeuchtigkeit von 38 %.
>
> Der Hitzeindex basiert auf der Fähigkeit des menschlichen Körpers, die Haut durch Schweißbildung zu kühlen.
>
> Dieser verdunstet in der Luft, was Energie erfordert, die der Umgebung entzogen wird und die Temperatur der an der Haut anliegenden Grenzschicht senkt, wodurch ein Gefühl der Frische entsteht.
>
> Mit steigender relativer Luftfeuchtigkeit wird die Verdunstung beeinträchtigt, was zu einem subjektiven Gefühl erhöhter Wärme führt. Dieser Index darf nicht mit dem kanadischen Humidex-Faktor verwechselt werden, der denselben Effekt anhand einer anderen Formel quantifiziert.
