# Plugin „Tendance Baro“

<img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/baro_icon.png" class="pluginLogo" width="100" />

## CSS-Dokumentation

Das Erscheinungsbild des Widgets wird in der Datei `plugins/baro/desktop/css/meteo_widget.css` definiert (identische Datei in den 3 Plugins).

> Diese Datei wird bei jedem Update des Plugins ersetzt: ändern Sie sie nicht. Tragen Sie Ihre eigenen Regeln in die erweiterte Anpassung von Jeedom ein (**Einstellungen → System → Erweiterte Anpassung**, Teil CSS) und verwenden Sie dabei die folgenden Klassen.

### Vorschau

Beispiele des Widgets mit dem hellen und dann dem dunklen Thema von Jeedom:

> <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/baro_widget.png" alt="Widget, helles Thema" width="700" />

> <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/baro_widget_dark.png" alt="Widget, dunkles Thema" width="700" />

### Animierte Bilder

Bild der Tendenz (Berechnung Trend): der Pfeil bewegt sich sanft in seine Richtung.

| Tendenz | Helles Thema | Dunkles Thema |
| :------- | :---------: | :----------: |
| <b>0</b> Starke Verschlechterung, unbeständig | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_0_light.svg" alt="Tendenz 0" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_0_dark.svg" alt="Tendenz 0" width="40" /></span> |
| <b>1</b> Verschlechterung, anhaltend schlechtes Wetter | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_1_light.svg" alt="Tendenz 1" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_1_dark.svg" alt="Tendenz 1" width="40" /></span> |
| <b>2</b> Langsame Verschlechterung, stabiles Wetter | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_2_light.svg" alt="Tendenz 2" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_2_dark.svg" alt="Tendenz 2" width="40" /></span> |
| <b>3</b> Langsame Verbesserung, stabiles Wetter | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_3_light.svg" alt="Tendenz 3" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_3_dark.svg" alt="Tendenz 3" width="40" /></span> |
| <b>4</b> Verbesserung, anhaltend gutes Wetter | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_4_light.svg" alt="Tendenz 4" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_4_dark.svg" alt="Tendenz 4" width="40" /></span> |
| <b>5</b> Starker Aufschwung, unbeständig | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_5_light.svg" alt="Tendenz 5" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_5_dark.svg" alt="Tendenz 5" width="40" /></span> |

### Klassen
Alle Klassen des Widgets beginnen mit `mtw-`.

| Klasse | Element des Widgets |
| :----- | :---------------- |
| `mtw-widget` | Wurzel des Widgets (alle Regeln beginnen mit `.mtw-widget`) |
| `mtw-mobile` | Wurzel des Widgets in der mobilen Version |
| `mtw-hero` | Kopfbereich: großes Symbol, Berechnungstyp, Hauptwerte, Meldung |
| `mtw-art` | Platz für das Bild oder das große Symbol des Kopfbereichs |
| `mtw-img` | Animiertes Bild des Berechnungstyps, mit der Klasse des Berechnungstyps: `mtw-img-rosee`, `mtw-img-rosee_givre`, `mtw-img-givre`, `mtw-img-humidityabs`, `mtw-img-temperature` |
| `mtw-tendance` | Animiertes Bild der Tendenz (Berechnung Trend) |
| `mtw-ico` | Symbol des Kopfbereichs, wenn kein Bild vorhanden ist, mit der Klasse des Berechnungstyps: `mtw-ico-rosee`, `mtw-ico-rosee_givre`, `mtw-ico-givre`, `mtw-ico-humidityabs`, `mtw-ico-temperature`, `mtw-ico-tendance`; `mtw-ico-unknown`: Fragezeichen (keine Daten) |
| `mtw-type` | Name des Berechnungstyps |
| `mtw-big`, `mtw-biglabel` | Hauptwert und sein Name |
| `mtw-msg` | Meldung (Tendenz, Reif, Komfort) |
| `mtw-scale`, `mtw-scale-bar`, `mtw-scale-cursor` | Komfortskala der gefühlten Temperatur (von kalt bis heiß) |
| `mtw-measures`, `mtw-chip`, `mtw-chip-value`, `mtw-chip-label` | In der Konfiguration gewählte Messungen (Temperatur, Feuchtigkeit, Druck, Wind), unter dem Kopfbereich, über die gesamte Breite |
| `mtw-compass`, `mtw-dirtext` | Kompass und Text der Windrichtung |
| `mtw-alerts`, `mtw-alert`, `mtw-on` | Warnungen; `mtw-on`: laufende Warnung |
| `mtw-level-info`, `mtw-level-frost`, `mtw-level-warning`, `mtw-level-danger` | Stufe der Warnung: Tau, Reif, Humidex-Vorwarnung, Humidex-Warnung |
| `mtw-tiles`, `mtw-tile`, `mtw-tile-value`, `mtw-tile-label` | Kacheln der anderen Ergebnisse |

Die Bilder der Tendenz sind `plugins/baro/core/template/img/tendance_<0 bis 5>_light.svg` (helles Thema) und `_dark.svg` (dunkles Thema), die sofort gewechselt werden, wenn das Jeedom-Thema wechselt.

Die Größe des großen Bildes, des Symbols und des Hauptwerts folgt der Breite der Kachel (Einheiten `cqw`: der Inhalt des Widgets, Klasse `mtw-body`, ist ein CSS-Container). Schmale Kachel (Inhalt unter 380 px): Bild, Abstände und Beschriftungen verkleinert; unter 280 px: Bild über den Werten. Beispiel zum Festlegen der Größe:

Die Größe der Texte folgt ebenfalls der Breite der Kachel: Basistext von 10 bis 16 px (12 px für einen Inhalt von 340 px), und jeder Text wird mit der Variablen `--mtw-u` definiert (1 px für einen Inhalt von 340 px), zum Beispiel `font-size: calc(11 * var(--mtw-u))`. Um alle Texte auf einmal zu vergrößern oder zu verkleinern, definieren Sie die Variable in `.mtw-widget .mtw-body` neu, zum Beispiel `.mtw-widget .mtw-body { --mtw-u: calc(clamp(12px, 4cqw, 18px) / 12); }`.

```css
.mtw-widget .mtw-img { width: 64px; height: 64px; }
.mtw-widget .mtw-ico { font-size: 52px; }
```

Die Farbe einer laufenden Warnung ist die Variable `--mtw-alert` ihrer Stufe.

Beispiele für Regeln für die erweiterte Anpassung:

```css
/* Größerer Hauptwert */
.mtw-widget .mtw-big { font-size: 36px; }
/* Laufende Tau-Warnung in Blau */
.mtw-widget .mtw-level-info { --mtw-alert: rgb(60, 140, 220); }
/* Kacheln ohne Hintergrund */
.mtw-widget .mtw-tile { background: none; }
/* Regel nur für die Geräte dieses Plugins */
.mtw-widget[data-eqType="baro"] .mtw-msg { font-style: italic; }
```
