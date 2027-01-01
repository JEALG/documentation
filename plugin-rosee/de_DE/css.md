# Plugin „Rosée – Givre – Trend“

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_icon.png" class="pluginLogo" width="100" />

## CSS-Dokumentation

Das Erscheinungsbild des Widgets wird in der Datei `plugins/rosee/desktop/css/meteo_widget.css` definiert (identische Datei in den 3 Plugins).

> Diese Datei wird bei jedem Plugin-Update ersetzt: ändern Sie sie nicht. Fügen Sie Ihre eigenen Regeln in die erweiterte Anpassung von Jeedom ein (**Einstellungen → System → Erweiterte Anpassung**, CSS-Teil), indem Sie die folgenden Klassen verwenden.

### Vorschau

Beispiele des Widgets mit dem hellen und dann dem dunklen Theme von Jeedom:

> <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_widget.png" alt="Widget, helles Theme" width="700" />

> <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_widget_dark.png" alt="Widget, dunkles Theme" width="700" />

### Animierte Bilder

Großes Bild der Kopfzeile je nach Berechnungsart (im Widget animiert):

| Berechnungsart | Helles Theme | Dunkles Theme |
| :------------- | :---------: | :----------: |
| Taupunkt | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_rosee.svg" alt="Taupunkt" width="60" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_rosee_dark.svg" alt="Taupunkt" width="60" /></span> |
| Tau - Reif | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_rosee_givre.svg" alt="Tau - Reif" width="60" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_rosee_givre_dark.svg" alt="Tau - Reif" width="60" /></span> |
| Gefrierpunkt | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_givre.svg" alt="Gefrierpunkt" width="60" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_givre_dark.svg" alt="Gefrierpunkt" width="60" /></span> |
| Absolute Luftfeuchtigkeit | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_humidityabs.svg" alt="Absolute Luftfeuchtigkeit" width="60" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_humidityabs_dark.svg" alt="Absolute Luftfeuchtigkeit" width="60" /></span> |
| Gefühlte Temperatur | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_temperature.svg" alt="Gefühlte Temperatur" width="60" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/widget_temperature_dark.svg" alt="Gefühlte Temperatur" width="60" /></span> |

Bild des Trends (Berechnung Trend): der Pfeil bewegt sich langsam in seine Richtung.

| Trend | Helles Theme | Dunkles Theme |
| :------- | :---------: | :----------: |
| <b>0</b> Starker Rückgang, instabil | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_0_light.svg" alt="Trend 0" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_0_dark.svg" alt="Trend 0" width="40" /></span> |
| <b>1</b> Verschlechterung, anhaltend schlechtes Wetter | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_1_light.svg" alt="Trend 1" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_1_dark.svg" alt="Trend 1" width="40" /></span> |
| <b>2</b> Langsamer Rückgang, stabiles Wetter | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_2_light.svg" alt="Trend 2" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_2_dark.svg" alt="Trend 2" width="40" /></span> |
| <b>3</b> Langsame Verbesserung, stabiles Wetter | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_3_light.svg" alt="Trend 3" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_3_dark.svg" alt="Trend 3" width="40" /></span> |
| <b>4</b> Verbesserung, anhaltend gutes Wetter | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_4_light.svg" alt="Trend 4" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_4_dark.svg" alt="Trend 4" width="40" /></span> |
| <b>5</b> Deutliche Erholung, instabil | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_5_light.svg" alt="Trend 5" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_5_dark.svg" alt="Trend 5" width="40" /></span> |

### Klassen
Alle Klassen des Widgets beginnen mit `mtw-`.

| Klasse | Widget-Element |
| :----- | :---------------- |
| `mtw-widget` | Wurzel des Widgets (alle Regeln beginnen mit `.mtw-widget`) |
| `mtw-mobile` | Wurzel des Widgets in der mobilen Version |
| `mtw-hero` | Kopfzeile: großes Symbol, Berechnungsart, Hauptwerte, Meldung |
| `mtw-art` | Platz für das große Bild oder Symbol der Kopfzeile |
| `mtw-img` | Animiertes Bild der Berechnungsart, mit der Klasse der Berechnungsart: `mtw-img-rosee`, `mtw-img-rosee_givre`, `mtw-img-givre`, `mtw-img-humidityabs`, `mtw-img-temperature` |
| `mtw-tendance` | Animiertes Trendbild (Berechnung Trend) |
| `mtw-ico` | Symbol der Kopfzeile, wenn kein Bild vorhanden ist, mit der Klasse der Berechnungsart: `mtw-ico-rosee`, `mtw-ico-rosee_givre`, `mtw-ico-givre`, `mtw-ico-humidityabs`, `mtw-ico-temperature`, `mtw-ico-tendance`; `mtw-ico-unknown`: Fragezeichen (keine Daten) |
| `mtw-type` | Name der Berechnungsart |
| `mtw-big`, `mtw-biglabel` | Hauptwert und sein Name |
| `mtw-msg` | Meldung (Trend, Reif, Komfort) |
| `mtw-scale`, `mtw-scale-bar`, `mtw-scale-cursor` | Komfortskala der gefühlten Temperatur (von kalt bis warm) |
| `mtw-measures`, `mtw-chip`, `mtw-chip-value`, `mtw-chip-label` | In der Konfiguration gewählte Messwerte (Temperatur, Luftfeuchtigkeit, Druck, Wind), unter der Kopfzeile, über die gesamte Breite |
| `mtw-compass`, `mtw-dirtext` | Kompass und Text der Windrichtung |
| `mtw-alerts`, `mtw-alert`, `mtw-on` | Warnungen; `mtw-on`: aktive Warnung |
| `mtw-level-info`, `mtw-level-frost`, `mtw-level-warning`, `mtw-level-danger` | Stufe der Warnung: Tau, Reif, Humidex-Vorwarnung, Humidex-Warnung |
| `mtw-tiles`, `mtw-tile`, `mtw-tile-value`, `mtw-tile-label` | Kacheln der anderen Ergebnisse |

Die animierten Bilder befinden sich im Ordner `plugins/rosee/core/template/img/animate`: `<Berechnung>.svg` für das helle Theme und `<Berechnung>_dark.svg` für das dunkle Theme (sofort gewechselt, wenn das Jeedom-Theme wechselt). Die Bilder des Trends sind `plugins/rosee/core/template/img/tendance_<0 bis 5>_light.svg` und `_dark.svg`.

Die Größe des großen Bildes, des Symbols und des Hauptwerts folgt der Breite der Kachel (`cqw`-Einheiten: der Inhalt des Widgets, Klasse `mtw-body`, ist ein CSS-Container). Schmale Kachel (Inhalt unter 380 px): Bild, Abstände und Beschriftungen verkleinert; unter 280 px: Bild über den Werten. Beispiel zum Festlegen der Größe:

Die Größe der Texte folgt ebenfalls der Breite der Kachel: Basistext von 10 bis 16 px (12 px bei einem Inhalt von 340 px), und jeder Text wird mit der Variablen `--mtw-u` definiert (1 px bei einem Inhalt von 340 px), zum Beispiel `font-size: calc(11 * var(--mtw-u))`. Um alle Texte auf einmal zu vergrößern oder zu verkleinern, definieren Sie die Variable auf `.mtw-widget .mtw-body` neu, zum Beispiel `.mtw-widget .mtw-body { --mtw-u: calc(clamp(12px, 4cqw, 18px) / 12); }`.

```css
.mtw-widget .mtw-img { width: 64px; height: 64px; }
.mtw-widget .mtw-ico { font-size: 52px; }
```

Die Farbe einer aktiven Warnung ist die Variable `--mtw-alert` ihrer Stufe.

Beispiele für Regeln für die erweiterte Anpassung:

```css
/* Größerer Hauptwert */
.mtw-widget .mtw-big { font-size: 36px; }
/* Aktive Tauwarnung in Blau */
.mtw-widget .mtw-level-info { --mtw-alert: rgb(60, 140, 220); }
/* Kacheln ohne Hintergrund */
.mtw-widget .mtw-tile { background: none; }
/* Regel nur für die Geräte dieses Plugins */
.mtw-widget[data-eqType="rosee"] .mtw-msg { font-style: italic; }
```
