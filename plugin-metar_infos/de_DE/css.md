# Plugin „Metar Infos“

<img src="{{site.baseurl}}/plugin-metar_infos/{{site.img}}/metar_infos_icon.png" class="pluginLogo" width="100" />

## CSS-Dokumentation

### Geräte-Widget

Jedes Gerät wird mit dem Widget des Plugins angezeigt (Dashboard und mobil):

- Kopfzeile: animiertes Wetterbild (helle oder dunkle Version je nach Jeedom-Thema, sofort umgeschaltet, wenn das Thema wechselt), Name des Flughafens und ICAO-Code, Wetterlage, Uhrzeit der Beobachtung (ihr Alter im Tooltip), CAVOK-Abzeichen, Temperatur und gefühlte Temperatur (wenn sie abweicht); „METAR ungültig“, wenn die letzte Beobachtung nicht gültig ist;
- Messwerte: Luftfeuchtigkeit, Taupunkt, Luftdruck, Sichtweite (und minimale Sichtweite mit ihrer Richtung), Wind (Kompass mit dem Pfeil in die Richtung, in die der Wind weht, Richtung und Grad, Geschwindigkeit, Richtungsbereich, wenn der Wind variabel ist), Böen (nur wenn vorhanden);
- Wolken: bis zu 3 Schichten mit ihrer Höhe;
- Wetter-Score: Balken von 0 (blauer Himmel) bis 14 (Wolkenbruch);
- **Weitere Informationen**: eingeklappter Block (ein Klick auf seinen Titel öffnet oder schließt ihn, die Wahl wird vom Browser gespeichert), mit der Anzahl der im METAR vorhandenen Informationen: aktuelles Wetter, Pistenzustand, Pistensichtweite, Windscherung, Bemerkungen („Keine“, wenn die Information nicht im METAR enthalten ist);
- Wetterbericht, auf einige Zeilen begrenzt (**Mehr lesen** zeigt den ganzen Text);
- Vorhersagen (TAF) mit ihrem Gültigkeitszeitraum und den vorhergesagten Höchst- / Tiefsttemperaturen, für den Typ „Beobachtungen (METAR) + Vorhersagen (TAF)“;
- **Rohdaten**: zeigt das empfangene METAR (und TAF); Datenquelle (NOAA).

Das Widget berücksichtigt das Kästchen „Anzeigen“ der Befehle: Ein nicht aktivierter Befehl wird nicht im Widget angezeigt (sein Kästchen, seine Zeile oder sein Block wird ausgeblendet). Die Berechnungsbefehle (Gültigkeit von METAR und TAF, Windrichtung als Text, UTC-Zeit, TAF-Datum, variabler Windbereich, Richtung der minimalen Sichtweite) werden auch dann verwendet, wenn sie nicht aktiviert sind. Der Befehl „Bemerkungen“ (RMK-Teil des METAR, hauptsächlich in den Vereinigten Staaten verwendet) ist standardmäßig nicht aktiviert. Er wird verwendet, wenn das Kästchen „Widget-Vorlage“ in der erweiterten Konfiguration des Geräts (Reiter Anzeige) aktiviert ist. Es ist standardmäßig aktiviert. Kästchen nicht aktiviert: Standardanzeige von Jeedom, Befehl für Befehl.

Die Größe des Bildes und der Temperatur folgt der Breite der Kachel.

> <img src="{{site.baseurl}}/plugin-metar_infos/{{site.img}}/metar_widget.png" alt="Widget, helles Thema" width="700" />

> <img src="{{site.baseurl}}/plugin-metar_infos/{{site.img}}/metar_widget_dark.png" alt="Widget, dunkles Thema" width="700" />

### Animierte Bilder

Die Wetterbilder befinden sich im Ordner `plugins/Metar_infos/core/template/images/animate`: `<name>.svg` für das helle Thema (graue Wolken mit einer Kontur) und `<name>_dark.svg` für das dunkle Thema (weiße Wolken). Sie werden auch vom Widget des Befehls „Wettersymbol“ (Standardanzeige) verwendet.

| Bild | Wetter |
| :---- | :---- |
| `sunny`, `sunny-n` | Klarer Himmel (Tag, Nacht) |
| `few`, `few-n` | Wenige Wolken |
| `scattered`, `scattered-n` | Vereinzelte Wolken |
| `broken`, `broken-n` | Aufgelockerte Bewölkung |
| `overcast` | Bedeckter Himmel |
| `haze`, `haze-n` | Dunst |
| `fog` | Nebel |
| `drizzle` | Nieselregen |
| `rain` | Regen |
| `snow` | Schnee |

### CSS-Datei des Widgets

Das Aussehen des Widgets ist in der Datei `plugins/Metar_infos/desktop/css/Metar_infos_widget.css` definiert.

> Diese Datei wird bei jeder Aktualisierung des Plugins ersetzt: Ändern Sie sie nicht. Legen Sie Ihre eigenen Regeln in der erweiterten Anpassung von Jeedom ab (**Einstellungen → System → Erweiterte Anpassung**, Teil CSS) und übernehmen Sie die Klassen unten.

Alle Klassen des Widgets beginnen mit `mtr-`.

| Klasse | Widget-Element |
| :----- | :---------------- |
| `mtr-widget` | Wurzel des Widgets (alle Regeln beginnen mit `.mtr-widget`) |
| `mtr-mobile` | Wurzel des Widgets in der mobilen Version |
| `mtr-invalid` | Wurzel des Widgets, wenn das METAR nicht gültig ist (Kopfzeile und Messwerte abgeblendet) |
| `mtr-body` | Inhalt des Widgets, unter dem Titel |
| `mtr-hero`, `mtr-art`, `mtr-img` | Kopfzeile, Kreis und animiertes Wetterbild |
| `mtr-main` | Textteil der Kopfzeile |
| `mtr-name`, `mtr-code` | Name des Flughafens und ICAO-Code |
| `mtr-sky` | Wetterlage |
| `mtr-badges`, `mtr-badge`, `mtr-badge-time`, `mtr-badge-cavok`, `mtr-badge-valid`, `mtr-badge-invalid` | Abzeichen: Uhrzeit der Beobachtung, CAVOK, gültiges METAR (grün), ungültiges METAR (rot) |
| `mtr-taf-state` | Vorhersagen: TAF-Gültigkeitsabzeichen neben dem Titel (grün: gültig, rot: nicht gültig) |
| `mtr-tempbox`, `mtr-temp`, `mtr-feels` | Temperaturblock, Temperatur, gefühlte Temperatur |
| `mtr-grid`, `mtr-chip`, `mtr-chip-icon`, `mtr-chip-value`, `mtr-chip-label`, `mtr-chip-sub` | Messwerte: Gitter, Kästchen, farbiges Symbol, Wert, Name, zusätzliche Information (minimale Sichtweite, variabler Wind) |
| `mtr-wind`, `mtr-wind-text` | Windkästchen, Geschwindigkeit |
| `mtr-dirbox`, `mtr-compass`, `mtr-compass-n`, `mtr-compass-ring`, `mtr-compass-needle`, `mtr-dirtext` | Windkompass: Block, Kompass, Buchstabe N, Ring, Pfeil in die Richtung, in die der Wind weht, Richtung und Grad |
| `mtr-clouds`, `mtr-clouds-head`, `mtr-layers`, `mtr-layer`, `mtr-layer-text`, `mtr-layer-alt` | Wolken: Block, Titel, Schichten, Beschreibung und Höhe |
| `mtr-clouds-body`, `mtr-cloud-scale`, `mtr-cloud-ground`, `mtr-cloud-mark`, `mtr-cloud-mark-alt` | Wolken: Schema der Schichthöhen (Boden unten, jede Schicht auf ihrer Höhe mit ihrer Höhenangabe) |
| `mtr-none` | Fehlender Text (Meldung in Kursivschrift) |
| `mtr-score-head`, `mtr-score-hint` | Wetter-Score: Titel und Skala (0: blauer Himmel, 14: Wolkenbruch) |
| `mtr-score`, `mtr-score-bar`, `mtr-score-fill`, `mtr-score-value` | Wetter-Score: Balken, gefüllter Teil, Wert |
| `mtr-details-head`, `mtr-details-chevron`, `mtr-details-title`, `mtr-details-count`, `mtr-details-some`, `mtr-details-list` | Weitere Informationen: anklickbarer Titel, Pfeil, Titeltext, Anzahl der vorhandenen Informationen (`mtr-details-some`: mindestens eine), Liste; `mtr-open` auf `mtr-details`: geöffneter Block |
| `mtr-details`, `mtr-detail`, `mtr-detail-last`, `mtr-detail-label`, `mtr-detail-value` | Weitere Informationen: Block, Zeile (`mtr-detail-date` für Datumsangaben: `mtr-detail-metar-date`, `mtr-detail-taf-date`; `mtr-detail-temps_recent`, `mtr-detail-pistes`, `mtr-detail-rvr`, `mtr-detail-cisaillement`, `mtr-detail-remarques`), letzte Zeile, Name, Wert (`mtr-none`: „Keine“) |
| `mtr-card`, `mtr-card-head`, `mtr-card-title` | Rahmen eines Textes, Kopfzeile und Titel |
| `mtr-bulletin`, `mtr-taf`, `mtr-taf-temps` | Wetterbericht, Vorhersagen (TAF), vorhergesagte Höchst- / Tiefsttemperaturen |
| `mtr-text`, `mtr-clamp`, `mtr-open` | Text; auf einige Zeilen begrenzt; `mtr-open`: ganzer Text |
| `mtr-link` | Links Mehr lesen / Reduzieren, Rohdaten |
| `mtr-foot`, `mtr-raw`, `mtr-source` | Fuß des Widgets, Rohdaten, Quelle |

Die Akzentfarbe ist die Variable `--mtr-c1`. Die Größe des Bildes (`mtr-art`), der Temperatur und der Werte folgt der Breite der Kachel (Einheiten `cqw`: `mtr-body` ist ein CSS-Container).

Schmale Kachel (Inhalt unter 320 px): Die Temperatur rückt unter den Flughafen, wenn der Platz fehlt, und das Wolkenschema rückt über die Schichten. Die Textgröße folgt ebenfalls der Kachelbreite: Basistext von 10 bis 16 px (12 px für einen Inhalt von 340 px), und jeder Text wird mit der Variable `--mtr-u` definiert (1 px für einen Inhalt von 340 px), zum Beispiel `font-size: calc(11 * var(--mtr-u))`. Um alle Texte auf einmal zu vergrößern oder zu verkleinern, die Variable auf `.mtr-widget .mtr-body` neu definieren, zum Beispiel `.mtr-widget .mtr-body { --mtr-u: calc(clamp(12px, 4cqw, 18px) / 12); }`.

Beispielregeln für die erweiterte Anpassung:

```css
/* Temperatur in Orange */
.mtr-widget .mtr-temp { color: rgb(240, 140, 50); }
/* Wetterbild in fester Größe */
.mtr-widget .mtr-art { width: 70px; height: 70px; }
/* Ohne den Wetter-Score */
.mtr-widget .mtr-score, .mtr-widget .mtr-score-head { display: none; }
/* Ohne das Schema der Wolkenhöhe */
.mtr-widget .mtr-cloud-scale { display: none !important; }
```
