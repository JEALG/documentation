# Freebox_OS-Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## CSS-Dokumentation

Alle Stile des Plugins sind in einer einzigen Datei zusammengefasst: **`plugins/Freebox_OS/desktop/css/Freebox_OS.css`**.

Diese Datei wird verwendet von:

- das **spezielle Widget** für Geräte (Dashboard und Mobilgeräte), wenn die Option **Spezielles Widget** für das Gerät aktiviert ist;
- die **Kachel eines Netzwerkgeräts** (Geräte unter „Netzwerkverwaltung“ / „Gast-WLAN“);
- die Fenster **Netzwerk-Tool**, **Zeitplan** (WLAN, Downloads) und **Geplante Pausen** (Kindersicherung).

> **Wichtig**
>
> Diese Datei wird bei jedem Update des Plugins ersetzt: Ändern Sie sie nicht direkt, da Ihre Änderungen sonst verloren gehen würden.
>
> Fügen Sie Ihre eigenen Regeln in den erweiterten Anpassungsbereich von Jeedom ein: **Einstellungen → System → Erweiterte Anpassung**, Registerkarte „CSS“ (siehe die [Jeedom-Dokumentation zur erweiterten Anpassung](https://doc.jeedom.com/core/4.6/fr_FR/custom)). Diese werden bei Updates beibehalten. Wenn eine Regel nicht berücksichtigt wird, fügen Sie `!important` am Ende des Werts hinzu.

## Die Farben des Plugins

| Beispiel | Farbe | Wert | Verwendung |
| :---: | --- | --- | --- |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(150, 201, 39)"></span> | Grün | `rgb(150, 201, 39)` | Schaltflächen „Übernehmen“ / „Start“, aktiver Zustand, grünes Häkchen, absteigender Durchfluss, Schieberegler |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(80, 140, 220)"></span> | Blau | `rgb(80, 140, 220)` | Upload-Rate, Informationssymbole |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | Orange | `rgb(240, 160, 60)` | Achtung (Festplatte bald voll, Pausenbezeichnung bereits verwendet) |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | Rot | `rgb(220, 70, 60)` | Fehler, Ausfall, Festplatte voll, Alarmwert |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 155)"></span> | Hellrot | `rgb(240, 160, 155)` | Schaltflächen „Stopp“ / „Neustart“ |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(205, 30, 37)"></span> | Rouge Free | `rgb(205, 30, 37)` | Symbol in der Widget-Kopfzeile |

Die grauen Elemente (Linien, Hintergründe, leere Balken) passen sich automatisch dem hellen oder dunklen Design von Jeedom an.

## Das entsprechende Widget

Das Widget basiert auf der Klasse **`fbx-widget`** (und zusätzlich auf **`fbx-mobile`** in der mobilen Version).

| Element | Klasse | Beschreibung |
| --- | --- | --- |
| Körper | `fbx-body` | Kopfzeile, gefolgt von gestapelten Teilen |
| Kopfzeile | `fbx-head` | Symbol oder Bild, Titel, Untertitel und Status-Badge |
| Sekundärtext | `fbx-muted` | Untertitel, Abschnittstitel |
| Abschnitt | `fbx-section` | Zeilengruppe; `fbx-sep` fügt die Trennlinie hinzu |
| Abschnittstitel | `fbx-title` | Titel links, Werkzeugschaltflächen (`fbx-tool`) rechts, z. B. der Kalender |
| Infozeile | `fbx-info` | Bezeichnung links, Wert rechts |
| Wert bei Alarm | `fbx-alert` | Wert wird rot angezeigt |
| Balken | `fbx-bar` | Balken unter einer Linie (Durchflussmengen, Festplatten); `fbx-up` = blau, `fbx-warn` = orange, `fbx-full` = rot |
| Schalter | `fbx-switch` | Beschriftung links, Ein-/Aus-Wippschalter rechts |
| Zeile mit Steuerelement | `fbx-line` | Auswahlliste oder Schieberegler rechts |
| Schieberegler | `fbx-slider` | Dünne Linie, grün ausgefüllter Bereich, Wert rechts |
| Schaltflächen | `fbx-buttons` | Schaltflächen nebeneinander (`fbx-vertical`: übereinander) |
| Grüne Schaltfläche | `fbx-start`, `fbx-apply` | Starten, Anwenden |
| Hellrote Schaltfläche | `fbx-stop` | Anhalten, Neustart |
| Dropdown-Liste | `fbx-group`, `fbx-list` | Anklickbare Titelzeile, gefolgt von Elementen; `fbx-new` = neues Element (fett) |
| Element-Symbol | `fbx-flag` | Grünes Häkchen (`fbx-ok`) oder rotes Kreuz vor einem Element (geplante Pausen) |
| Warten | `fbx-wait` | Befehl gesendet, warte auf die Antwort der Freebox |

## Die Kachel eines Netzwerkgeräts

| Element | Klasse | Beschreibung |
| --- | --- | --- |
| Kachel | `fbxNet-tile` | Ein Gerät; `fbxNet-on` = verbunden, `fbxNet-off` = getrennt |
| Karte | `fbxNet-card` | Abgerundetes Quadrat mit Symbol, Name und IP-Adresse |
| Symbol | `fbxNet-iconBox` | Bild der Freebox oder `fbxNet-fallback`, falls die Box kein Bild für diesen Typ hat |
| Name | `fbxNet-name` | Maximal zwei Zeilen |
| IP-Adresse | `fbxNet-ip` | Kursiv unter dem Namen |
| Klick | `fbxNet-click` | Dashboard: Öffnet das Fenster „Netzwerk-Tool“ |

## CSS-Variablen

| Variable | Herkunft | Funktion |
| --- | --- | --- |
| `--contrast-color` | Jeedom | Grau im hellen/dunklen Design |
| `--logo-primary-color` | Jeedom | Hauptfarbe des Themes (Rahmen eines verbundenen Geräts, im Zeitplan ausgewählter Status) |
| `--fbx-pct` | Plugin | Vom Widget berechneter, mit einem Schieberegler ausgefüllter Bereich: bitte nicht ändern |
| `--fbxNet-line` | Plugin | Rand einer Netzwerkkachel |
| `--fbxNet-soft` | Plugin | Hintergrund einer Netzwerkkachel |
| `--fbxNet-hover` | Plugin | Hintergrund einer Netzwerkkachel beim Überfahren mit der Maus |
| `--fbxNet-accent` | Plugin | Rahmen eines verbundenen Geräts |
| `--fbxPlanning-…` | Plugin | Farben der Felder im Zeitplan (siehe „Farben des Zeitplans“) |

## Die Fenster

Jedes Fenster hat eine eigene Kennung, wodurch man bestimmte Elemente gezielt ansteuern kann, ohne andere Seiten von Jeedom zu beeinflussen:

| Fenster | Primäre Kennung |
| --- | --- |
| Netzwerk-Tool | `#table_hostInfo`, `#table_redir`, `#hostInfo_icon` |
| Planung (WLAN, Downloads) | `#fbxPlanning` (Raster: `#fbxPlanning_grid`, Legende: `#fbxPlanning_legend`) |
| Geplante Pausen | `#fbxPauses` (Liste: `#fbxPauses_table`, Formular: `#fbxPauses_form`) |

### Farben im Zeitplan

Die Farben der Felder im Zeitplan (und in der Legende) sind CSS-Variablen, die wie alles andere auch geändert werden können:

| Beispiel | Variable | Standardwert | Status |
| :---: | --- | --- | --- |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(76, 168, 52)"></span> | `--fbxPlanning-wifi-on` | `rgb(76, 168, 52)` | WLAN aktiv |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(155, 32, 23)"></span> | `--fbxPlanning-wifi-off` | `rgb(155, 32, 23)` | WLAN im Standby-Modus |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(150, 201, 39)"></span> | `--fbxPlanning-dl-normal` | `rgb(150, 201, 39)` | Downloads: normal |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | `--fbxPlanning-dl-slow` | `rgb(240, 160, 60)` | Downloads: langsam |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | `--fbxPlanning-dl-hibernate` | `rgb(220, 70, 60)` | Downloads: Aus |

> Setzen Sie diese Variablen auf `body` (und nicht auf `:root`), damit sie Vorrang vor denen des Plugins haben.

## Beispiele

Die folgenden Regeln müssen unter **Einstellungen → System → Erweiterte Anpassung** auf der Registerkarte „CSS“ eingefügt werden (siehe die [Jeedom-Dokumentation zur erweiterten Anpassung](https://doc.jeedom.com/core/4.6/fr_FR/custom)).

- **Farbe der abwärts gerichteten Durchflussbalken ändern**

```css
.fbx-widget .fbx-bar > span { background: rgb(0, 150, 136); }
```

- **Blaue Schaltflächen „Übernehmen“ und „Start“**

```css
.fbx-widget .btn.fbx-start, .fbx-widget .btn.fbx-apply { background: rgb(80, 140, 220) !important; border-color: rgb(80, 140, 220) !important; }
```

- **Größere Netzwerkkacheln**

```css
.eqLogic-widget .cmds:has(.fbxNet-tile) { grid-template-columns: repeat(auto-fill, 100px); }
.fbxNet-card { width: 100px; height: 110px; }
```

- **WLAN-Zeitplan: Standby in Grau statt in Rot**

```css
body { --fbxPlanning-wifi-off: rgb(140, 140, 140); }
```

- **Orangefarbener Rahmen für vernetzte Geräte**

```css
.eqLogic-widget .cmds:has(.fbxNet-tile) { --fbxNet-accent: rgb(240, 160, 60); }
```
