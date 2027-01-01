# Freebox_OS-Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## CSS-Dokumentation

Die Stile des Plugins sind in zwei Dateien zusammengefasst:

- **`plugins/Freebox_OS/desktop/css/Freebox_OS.css`**: gemeinsame Stile, verwendet von:
  - dem **dedizierten Widget** der Geräte (Dashboard und mobil), wenn das Kästchen **Widget-Vorlage** in der erweiterten Konfiguration des Geräts aktiviert ist;
  - der **Kachel eines Netzwerkgeräts** (Geräte Vernetzte Geräte / Vernetzte Geräte im Gast-WLAN);
  - den Fenstern **Netzwerk-Tools**, **Planung** (Wifi, Downloads, LED, Standby-Modus), **Geplante Pausen** (Kindersicherung) und **AirMedia**;
- **`plugins/Freebox_OS/desktop/css/Freebox_OS_remote.css`**: Fernbedienung des Players, nur geladen, wenn das Widget eine anzeigt.

> **Wichtig**
>
> Diese Dateien werden bei jedem Update des Plugins ersetzt: ändern Sie sie nicht direkt, Ihre Änderungen gingen verloren.
>
> Legen Sie Ihre eigenen Regeln in der erweiterten Anpassung von Jeedom an: **Einstellungen → System → Erweiterte Anpassung**, Reiter CSS (siehe die [Jeedom-Dokumentation zur erweiterten Anpassung](https://doc.jeedom.com/core/4.6/de_DE/custom)). Sie bleiben bei Updates erhalten. Wenn eine Regel nicht berücksichtigt wird, fügen Sie `!important` am Ende des Werts hinzu.

## Die Farben des Plugins

| Beispiel | Farbe | Wert | Verwendung |
| :---: | --- | --- | --- |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(150, 201, 39)"></span> | Grün | `rgb(150, 201, 39)` | Schaltflächen „Anwenden“ / „Starten“, aktiver Zustand, grünes Häkchen, Downloadrate, Schieberegler |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(80, 140, 220)"></span> | Blau | `rgb(80, 140, 220)` | Uploadrate, Informationsabzeichen, Symbol der Planungsschaltflächen |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | Orange | `rgb(240, 160, 60)` | Achtung (Festplatte bald voll, Pausenname bereits vergeben) |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | Rot | `rgb(220, 70, 60)` | Fehler, Stopp, Festplatte voll, Wert im Alarm |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(205, 30, 37)"></span> | Free-Rot | `rgb(205, 30, 37)` | Symbol des Widget-Kopfbereichs |

### Vorschau der Schaltflächen

| Beispiel | Klasse | Verwendung |
| --- | --- | --- |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(150, 201, 39);border:1px solid rgb(150, 201, 39);color:rgb(22, 26, 31)"><i style="color:rgb(22, 26, 31) !important" class="fas fa-check"></i> Anwenden</span> | `fbx-apply`, `fbx-start` | Anwenden, starten |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(190, 0, 0);border:1px solid rgb(190, 0, 0);color:rgb(255, 255, 255)"><i style="color:rgb(255, 255, 255) !important" class="fas fa-stop"></i> Stoppen</span> | `fbx-danger` | Stoppen (VM, Downloads, WPS-Sitzung), das Anrufprotokoll leeren, alle Sprachnachrichten löschen |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(190, 0, 0);border:1px solid rgb(190, 0, 0);color:rgb(255, 255, 255)"><i style="color:rgb(255, 255, 255) !important" class="fas fa-user-lock"></i> Sperren</span> | `fbx-block` | Sperren (Kindersicherung) |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(240, 173, 78);border:1px solid rgb(240, 173, 78);color:rgb(255, 255, 255)"><i style="color:rgb(255, 255, 255) !important" class="fas fa-sync"></i> Neu starten</span> | `fbx-warning` | Neu starten (Freebox, VM) |

## Das dedizierte Widget

Das Widget wird aus der Klasse **`fbx-widget`** aufgebaut (und zusätzlich **`fbx-mobile`** in der mobilen Version).

Die Textgröße folgt ebenfalls der Breite der Kachel: Basistext von 10 bis 16 px (12 px für einen Inhalt von 340 px), und jeder Text wird mit der Variablen `--fbx-u` definiert (1 px für einen Inhalt von 340 px), zum Beispiel `font-size: calc(11 * var(--fbx-u))`. Um alle Texte auf einmal zu vergrößern oder zu verkleinern, definieren Sie die Variable auf `.fbx-widget .fbx-body` neu, zum Beispiel `.fbx-widget .fbx-body { --fbx-u: calc(clamp(12px, 4cqw, 18px) / 12); }`. Die Fenster, die Eingabefelder, die Schaltflächen und die Fernbedienung behalten feste Größen. Schmale Kachel (Inhalt unter 300 px): Beschriftung und Steuerelement (Liste, Eingabe) untereinander, Statistiken unter dem Wert, 4 Bilder pro Zeile in der Bildauswahl.

| Element | Klasse | Beschreibung |
| --- | --- | --- |
| Körper | `fbx-body` | Kopfbereich und dann gestapelte Teile |
| Kopfbereich | `fbx-head` | Symbol oder Bild, Titel, Untertitel und Statusabzeichen |
| Bildauswahl | `fbx-pick` | Bilderraster unter dem Kopfbereich (z. B. Profilbild der Kindersicherung); `fbx-on` = aktuelles Bild (grün umrandet) |
| Sekundärtext | `fbx-muted` | Untertitel, Titel eines Teils |
| Teil | `fbx-section` | Gruppe von Zeilen; `fbx-sep` fügt die Trennlinie hinzu |
| Titel eines Teils | `fbx-title` | Titel links, Werkzeugschaltflächen (`fbx-tool`) rechts, z. B. der Kalender |
| Werkzeugschaltfläche Planung | `fbx-planning` | Blaues Symbol der Schaltfläche, die eine Planung öffnet (Wifi, Pausen der Kindersicherung) |
| Infozeile | `fbx-info` | Beschriftung links, Wert rechts |
| Wert im Alarm | `fbx-alert` | In Rot angezeigter Wert |
| Verborgene Daten | `fbx-secret` | Sensible Daten (Name des Wifi-Netzwerks, IP-Adressen): erste 3 Zeichen und dann `*`, Auge im Titel des Teils zum Anzeigen |
| Balken | `fbx-bar` | Balken unter einer Zeile (Raten, Festplatten); `fbx-up` = blau, `fbx-warn` = orange, `fbx-full` = rot |
| Schalter | `fbx-switch` | Beschriftung links, Umschalter rechts: Symbol `fa-toggle-on` (grün, `icon_green`), wenn aktiviert, `fa-toggle-off` (grau), wenn deaktiviert |
| Zeile mit Steuerelement | `fbx-line` | Auswahlliste oder Schieberegler rechts |
| Sprachflagge | `fbx-langflag` | Flagge der gewählten Sprache vor der Liste „Sprache“ (System): Bild `img` |
| Gesperrte Liste | `fbx-locked` | Durch eine andere Einstellung deaktivierte Auswahlliste: abgeschwächte Beschriftung |
| Schieberegler | `fbx-slider` | Dünne Spur, gefüllter Teil in Grün, Wert rechts |
| Schaltflächen | `fbx-buttons` | Schaltflächen nebeneinander (`fbx-vertical`: untereinander) |
| Grüne Schaltfläche | `fbx-start`, `fbx-apply` | Starten, anwenden |
| Schaltfläche Stoppen | `fbx-danger` | Roter Jeedom-Hintergrund, weißer Text: stoppen (VM, Downloads, WPS-Sitzung), das Anrufprotokoll leeren, alle Sprachnachrichten löschen |
| Schaltfläche Sperren | `fbx-block` | Gleiche Farben wie Stoppen: sperren (Kindersicherung) |
| Orangefarbene Schaltfläche | `fbx-warning` | Oranger Jeedom-Hintergrund, weißer Text: neu starten (Freebox, VM) |
| Aufklappbare Liste | `fbx-group`, `fbx-list` | Anklickbare Titelzeile und dann Elemente; `fbx-open` = aufgeklappte Liste, `fbx-empty` = leere Liste (nichts zum Aufklappen), `fbx-new` = neues Element (fett) |
| Pfeil | `fbx-arrow` | Kleiner Pfeil nach der Beschriftung einer aufklappbaren Liste oder eines eingeklappten Teils |
| Elementsymbol | `fbx-flag` | Grünes Häkchen (`fbx-ok`) oder rotes Kreuz vor einem Element (geplante Pausen) |
| Bildschirm der Fernbedienung | `fbx-screen` | Player: Nummer und Name des Senders über den Tasten; `fbx-typing` = Ziffern während der Eingabe (in Grün, größer) |
| Tasten | `fbx-keys` | Player: Raster der Tasten der Fernbedienung (Sender, Ziffern, Lautstärke, Wiedergabe), Anzahl der Spalten durch die Variable `--fbx-cols` vorgegeben; `fbx-key-empty` = leere Zelle |
| Aktive Taste | `fbx-on` | Zweizustandstaste aktiviert (Stumm): Symbol in Rot |
| Wartend | `fbx-wait` | Befehl gesendet, Warten auf die Antwort der Freebox |
| Abgeblendete Schaltfläche | `fbx-off` | Je nach Zustand deaktivierte Schaltfläche (z. B. VM): kein Farbwechsel beim Überfahren |

### Die Fernbedienung des Players

Die Fernbedienung des Players (Teil `fbx-remote`) hat ihre eigene Stylesheet-Datei, `Freebox_OS_remote.css`, nur geladen, wenn das Widget eine anzeigt. Die Tasten und der Bildschirm übernehmen die oben genannten Klassen `fbx-keys` und `fbx-screen`.

| Element | Klasse | Beschreibung |
| --- | --- | --- |
| Gehäuse | `fbx-remote` | Dunkles Gehäuse der Fernbedienung; die Leuchte oben leuchtet während des Sendens einer Taste auf (Taste `fbx-wait`); `fbx-off` = Player aus (Tasten abgeblendet außer Power, Bildschirm abgeschwächt, Animationen gestoppt) |
| Spalten | `fbx-cols`, `fbx-col` | Dashboard: Fernbedienung auf zwei zentrierten Spalten |
| Navigationskreuz | `fbx-keys-dpad` | Scheibe der Pfeile, OK in der Mitte |
| Free-Taste | `fbx-keys-free` | Zeile der Free-Taste (große Kapsel) |
| Anwendungen | `fbx-keys-apps` | Zeile der Anwendungen: kleinere Tasten; `fbx-netflix` = Netflix-Taste (rotes N) |
| Breite Taste | `fbx-key-wide` | Taste mit mehreren Symbolen (z. B. Wiedergabe - Pause) |
| Lautstärke und Sender | `fbx-cap-top`, `fbx-cap-bottom`, `fbx-key-caption` | Senkrechte Kapseln: obere Taste, untere Taste, Name in der Mitte (Vol, Ch) |
| Power-Taste | `fbx-danger` | Roter Hintergrund des Themes und weißes Symbol (wie die Schaltfläche Stoppen); Player an (`fbx-lit`): weißer Hintergrund und animiertes rotes Symbol |
| Aktuelle Taste | `fbx-current` | Angezeigte Anwendung: grüner Ring, der atmet, Symbol, das pulsiert |
| Leuchtende Taste | `fbx-lit` | Z. B. Untertitel aktiv: grünes Symbol, das pulsiert, grüner Halo |
| Aktive Taste | `fbx-on` | Stumm aktiv: rotes Symbol, das pulsiert, roter Halo |

Die Animationen werden gestoppt, wenn das System reduzierte Animationen anfordert.

```css
/* Fernbedienung in Hellgrau */
.fbx-widget .fbx-remote { background: rgb(90, 90, 95) !important; }
/* Keine Animation auf der aktuellen Taste */
.fbx-widget .fbx-remote .fbx-keys > .btn.fbx-current::after, .fbx-widget .fbx-remote .fbx-keys > .btn.fbx-current i { animation: none; }
```

### Die vernetzten Geräte

Kacheln der Geräte (Befehls-Widget) und Widget des Geräts Vernetzte Geräte (nach Kategorie gruppierte Kacheln).

| Element | Klasse | Beschreibung |
| --- | --- | --- |
| Kachel | `fbxNet-tile`, `fbxNet-card` | Kachel eines Geräts und ihr Rahmen; `fbxNet-on` = verbunden (farbiger Rand), `fbxNet-off` = getrennt (abgeschwächtes Symbol) |
| Symbol | `fbxNet-iconBox`, `fbxNet-fallback` | Symbolbereich; Font-Awesome-Symbol, wenn die Box kein Bild für diesen Gerätetyp hat |
| Texte | `fbxNet-name`, `fbxNet-ip` | Name und IP-Adresse des Geräts |
| Klick | `fbxNet-click` | Anklickbare Kachel (Hintergrund `--fbxNet-hover` beim Überfahren) |
| Liste | `fbxNet-list`, `fbxNet-grid` | Widget Vernetzte Geräte: Liste der Kategorien, Raster der Kacheln |
| Kategorie | `fbxNet-groupHead`, `fbxNet-count` | Kategorietitel (gefüllt nach dem Anteil verbundener Geräte), Anzahl verbunden / gesamt |
| | `fbxNet-group-<Kategorie>`, `fbxNet-cat-<Kategorie>` | Teil und Kachel einer Kategorie: `personal_device` (Computer und Mobilgeräte), `network`, `multimedia`, `home`, `other`, `none` |

## Die Fenster

| Fenster | Klasse | Beschreibung |
| --- | --- | --- |
| AirMedia | `fbxAir-path` | Aktueller Ordner |
| | `fbxAir-list`, `fbxAir-item`, `fbxAir-size` | Liste der Dateien auf der Freebox-Festplatte, eine Zeile pro Datei, Größe rechts |
| Planung (Wifi, Downloads, LED, Standby-Modus) | `fbxPlanning_control` | Einstellungen über dem Raster (z. B. Schalter Planung, Standby-Typ) |
| | `fbxPlanning_state` | Zustand der Legende; `fbxPlanning_active` = gewählter Zustand (grün umrahmt) |
| | `fbxPlanning_day`, `fbxPlanning_hour` | Name des Tages, Stunden im Kopf des Rasters |
| | `fbxPlanning_cell` | Zelle des Rasters (Farbe = Zustand); `fbxPlanning_hourStart` = Beginn einer Stunde (stärkere Linie) |
| | `fbxPlanning_changed`, `fbxPlanning_readOnly` | Geändertes Raster (Schaltfläche „Anwenden“ hervorgehoben), schreibgeschützt (Nicht-Administrator-Benutzer) |
| Geplante Pausen (Kindersicherung) | `fbxPauses_day`, `fbxPauses_zone` | Punkte der Tage einer Pause und der Ferienzonen; `fbxPauses_on` = gewählt (in Grün), `fbxPauses_off` = nicht verfügbar, `fbxPauses_holidays` = „Schulferien“ |
| | `fbxPauses_holidaysRow` | Ferienzeile des Profils: Zonen links, Schaltfläche „Anwenden“ rechts |
| | `fbxPauses_row` | Zeile der Pausenliste; `fbxPauses_selected` = im Formular geöffnete Pause, `fbxPauses_disabled` = deaktivierte Pause (abgeschwächt) |
| | `fbxPauses_state`, `fbxPauses_ok` | Spalte Aktiv: grünes Häkchen oder rotes Kreuz |
| | `fbxPauses_grid`, `fbxPauses_hours` | Formular einer Pause: Beschriftungen links, Felder rechts; Start- und Endzeiten in einer Zeile |
| | `fbxPauses_readOnly` | Schreibgeschütztes Formular |

## Die CSS-Variablen

| Variable | Rolle |
| --- | --- |
| `--fbx-pct` | Gefüllter Teil eines Schiebereglers, vom Widget berechnet: nicht ändern |
| `--fbx-cols` | Anzahl der Spalten eines Tastenrasters (Fernbedienung des Players), vom Widget vorgegeben: nicht ändern |
| `--fbxNet-line` | Rand einer Netzwerkkachel |
| `--fbxNet-soft` | Hintergrund einer Netzwerkkachel |
| `--fbxNet-hover` | Hintergrund einer Netzwerkkachel beim Überfahren |
| `--fbxNet-accent` | Rand eines verbundenen Geräts |
| `--fbxNet-fill` | Widget Vernetzte Geräte: Füllgrün des Kategorietitels |
| `--fbxNet-pct` | Widget Vernetzte Geräte: Anteil der verbundenen Geräte der Kategorie (vom Widget berechnet) |
| `--fbxNet-accent-<Kategorie>` | Rand eines verbundenen Geräts dieser Kategorie (Standard `--fbxNet-accent`) |
| `--fbxNet-fill-<Kategorie>` | Füllung des Titels dieser Kategorie (Standard `--fbxNet-fill`) |
| `--fbxNet-search` | Widget Vernetzte Geräte: Hintergrund der Schaltfläche „Neue Geräte suchen“ (standardmäßig Grün der Schaltflächen „Starten“) |
| `--fbxPlanning-…` | Farben der Zellen der Planung (siehe „Farben der Planung“) |

### Farben der Planung

Die Farben der Zellen der Planung (und der Legende) sind CSS-Variablen, wie der Rest änderbar:

| Beispiel | Variable | Standardwert | Zustand |
| :---: | --- | --- | --- |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(76, 168, 52)"></span> | `--fbxPlanning-wifi-on` | `rgb(76, 168, 52)` | Wifi aktiv |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(190, 0, 0)"></span> | `--fbxPlanning-wifi-off` | `var(--al-danger-color)` | Wifi im Standby |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(150, 201, 39)"></span> | `--fbxPlanning-dl-normal` | `rgb(150, 201, 39)` | Downloads: normal |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | `--fbxPlanning-dl-slow` | `rgb(240, 160, 60)` | Downloads: langsam |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | `--fbxPlanning-dl-hibernate` | `rgb(220, 70, 60)` | Downloads: Stopp |

> Definieren Sie diese Variablen auf `body` neu (und nicht auf `:root`), damit sie vor denen des Plugins greifen.

## Das CSS anpassen

Um Ihre eigenen Regeln zu schreiben und anzuwenden, siehe die [Jeedom-Dokumentation zur erweiterten Anpassung](https://doc.jeedom.com/core/4.6/de_DE/custom).

## Regeln des Jeedom-Cores, die vor denen des Plugins greifen

Der Jeedom-Core wendet seine eigenen Stile auf die Widgets an. Das Plugin ersetzt einige davon: gut zu wissen, falls eine Ihrer Regeln nicht berücksichtigt wird.

| Core-Regel | Wirkung | Was das Plugin tut |
| --- | --- | --- |
| `.eqLogic-widget .btn:not(.btn-circle)` | Text der Schaltflächen fett | Wieder auf normal gesetzt: `.fbx-widget .btn { font-weight: normal !important; }` |
| `#div_displayObject .btn` (Theme) | Text der Schaltflächen in der Linkfarbe, auf dem Dashboard | Alle Schaltflächen des Plugins (`fbx-start`, `fbx-apply`, `fbx-danger`, `fbx-block`, `fbx-warning`, `fbxNet-search`): Regeln mit `#div_displayObject` gedoppelt, um ihren Hintergrund und die Farbe ihres Textes beizubehalten, im hellen wie im dunklen Theme |
| `.eqLogic.eqLogic-widget .btn` (Theme) | Text der Schaltflächen in der Linkfarbe, in den anderen Seiten | Farben der Schaltflächen des Plugins mit `!important` |
| `.eqLogic-widget .btn` (Theme) | Grauer Hintergrund der Schaltflächen | Hintergründe der Schaltflächen des Plugins (`fbx-start`, `fbx-apply`, `fbx-danger`, `fbx-block`, `fbx-warning`) mit `!important` |

> Allgemeine Regel: Wenn zwei Regeln `!important` haben, greift diejenige mit einem Bezeichner (`#…`) vor derjenigen, die nur Klassen hat (`.…`). Untersuchen Sie das Element im Browser (Rechtsklick → Untersuchen), um zu sehen, welche Regel gewinnt.
