# Freebox_OS-Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## CSS-Dokumentation

Alle Stile des Plugins sind in einer einzigen Datei zusammengefasst: **`plugins/Freebox_OS/desktop/css/Freebox_OS.css`**.

Diese Datei wird verwendet von:

- dem **eigenen Widget** der Geräte (Dashboard und Mobil), wenn das Kästchen **Widget-Vorlage** in der erweiterten Konfiguration des Geräts aktiviert ist;
- der **Kachel eines Netzwerkgeräts** (Geräte Netzwerkverwaltung / Gast-Wifi);
- den Fenstern **Netzwerk-Tool**, **Zeitplan** (Wifi, Downloads) und **Geplante Pausen** (Kindersicherung).

> **Wichtig**
>
> Diese Datei wird bei jedem Update des Plugins ersetzt: Ändern Sie sie nicht direkt, Ihre Änderungen gingen verloren.
>
> Legen Sie Ihre eigenen Regeln in der erweiterten Anpassung von Jeedom an: **Einstellungen → System → Erweiterte Anpassung**, Reiter CSS (siehe die [Jeedom-Dokumentation zur erweiterten Anpassung](https://doc.jeedom.com/core/4.6/de_DE/custom)). Sie bleiben bei Updates erhalten. Wenn eine Regel nicht berücksichtigt wird, fügen Sie `!important` am Ende des Werts hinzu.

## Die Farben des Plugins

| Beispiel | Farbe | Wert | Verwendung |
| :---: | --- | --- | --- |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(150, 201, 39)"></span> | Grün | `rgb(150, 201, 39)` | Schaltflächen "Anwenden" / "Starten", aktiver Zustand, grünes Häkchen, Download-Rate, Schieberegler |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(80, 140, 220)"></span> | Blau | `rgb(80, 140, 220)` | Upload-Rate, Info-Badges, Symbol der Zeitplan-Schaltflächen |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | Orange | `rgb(240, 160, 60)` | Achtung (Festplatte bald voll, Pausenname bereits verwendet) |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | Rot | `rgb(220, 70, 60)` | Fehler, Stopp, volle Festplatte, Wert im Alarm |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(205, 30, 37)"></span> | Free-Rot | `rgb(205, 30, 37)` | Symbol im Kopf des Widgets |

### Vorschau der Schaltflächen

| Beispiel | Klasse | Verwendung |
| --- | --- | --- |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(150, 201, 39);border:1px solid rgb(150, 201, 39);color:rgb(22, 26, 31)"><i style="color:rgb(22, 26, 31) !important" class="fas fa-check"></i> Anwenden</span> | `fbx-apply`, `fbx-start` | Anwenden, starten |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(190, 0, 0);border:1px solid rgb(190, 0, 0);color:rgb(255, 255, 255)"><i style="color:rgb(255, 255, 255) !important" class="fas fa-stop"></i> Stoppen</span> | `fbx-danger` | Stoppen (VM, Downloads, WPS-Sitzung), Anrufliste leeren, alle Sprachnachrichten löschen |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(190, 0, 0);border:1px solid rgb(190, 0, 0);color:rgb(255, 255, 255)"><i style="color:rgb(255, 255, 255) !important" class="fas fa-user-lock"></i> Sperren</span> | `fbx-block` | Sperren (Kindersicherung) |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(240, 173, 78);border:1px solid rgb(240, 173, 78);color:rgb(255, 255, 255)"><i style="color:rgb(255, 255, 255) !important" class="fas fa-sync"></i> Neustarten</span> | `fbx-warning` | Neustarten (Freebox, VM) |

## Das eigene Widget

Das Widget wird aus der Klasse **`fbx-widget`** aufgebaut (in der Mobilversion zusätzlich **`fbx-mobile`**).

| Element | Klasse | Beschreibung |
| --- | --- | --- |
| Körper | `fbx-body` | Kopf, dann gestapelte Bereiche |
| Kopf | `fbx-head` | Symbol oder Bild, Titel, Untertitel und Status-Badge |
| Sekundärtext | `fbx-muted` | Untertitel, Bereichstitel |
| Bereich | `fbx-section` | Gruppe von Zeilen; `fbx-sep` fügt die Trennlinie hinzu |
| Bereichstitel | `fbx-title` | Titel links, Werkzeug-Schaltflächen (`fbx-tool`) rechts, z. B. der Kalender |
| Zeitplan-Werkzeugschaltfläche | `fbx-planning` | Blaues Symbol der Schaltfläche, die einen Zeitplan öffnet (Wifi, Pausen der Kindersicherung) |
| Infozeile | `fbx-info` | Bezeichnung links, Wert rechts |
| Wert im Alarm | `fbx-alert` | Wert in Rot angezeigt |
| Balken | `fbx-bar` | Balken unter einer Zeile (Raten, Festplatten); `fbx-up` = blau, `fbx-warn` = orange, `fbx-full` = rot |
| Schalter | `fbx-switch` | Bezeichnung links, Schalter rechts: Symbol `fa-toggle-on` (grün, `icon_green`) wenn aktiviert, `fa-toggle-off` (grau) wenn deaktiviert |
| Zeile mit Steuerelement | `fbx-line` | Auswahlliste oder Schieberegler rechts |
| Sprachflagge | `fbx-langflag` | Flagge der gewählten Sprache vor der Liste "Sprache" (System): Bild `img` |
| Schieberegler | `fbx-slider` | Dünne Spur, gefüllter Teil in Grün, Wert rechts |
| Schaltflächen | `fbx-buttons` | Schaltflächen nebeneinander (`fbx-vertical`: untereinander) |
| Grüne Schaltfläche | `fbx-start`, `fbx-apply` | Starten, anwenden |
| Schaltfläche Stoppen | `fbx-danger` | Hintergrund Jeedom-Rot, weißer Text: stoppen (VM, Downloads, WPS-Sitzung), Anrufliste leeren, alle Sprachnachrichten löschen |
| Schaltfläche Sperren | `fbx-block` | Gleiche Farben wie Stoppen: sperren (Kindersicherung) |
| Orange Schaltfläche | `fbx-warning` | Hintergrund Jeedom-Orange, weißer Text: neustarten (Freebox, VM) |
| Aufklappbare Liste | `fbx-group`, `fbx-list` | Anklickbare Titelzeile, dann Einträge; `fbx-new` = neuer Eintrag (fett) |
| Eintragssymbol | `fbx-flag` | Grünes Häkchen (`fbx-ok`) oder rotes Kreuz vor einem Eintrag (geplante Pausen) |
| Bildschirm der Fernbedienung | `fbx-screen` | Player: Nummer und Name des Senders über den Tasten; `fbx-typing` = Ziffern bei der Eingabe (grün, größer) |
| Tasten | `fbx-keys` | Player: Tastenraster der Fernbedienung (Sender, Ziffern, Lautstärke, Wiedergabe), Spaltenzahl durch die Variable `--fbx-cols`; `fbx-key-empty` = leeres Feld |
| Aktive Taste | `fbx-on` | Eingeschaltete Taste mit zwei Zuständen (Stumm): Symbol in Rot |
| Warten | `fbx-wait` | Befehl gesendet, Warten auf die Antwort der Freebox |

## Die Kachel eines Netzwerkgeräts

| Element | Klasse | Beschreibung |
| --- | --- | --- |
| Kachel | `fbxNet-tile` | Ein Gerät; `fbxNet-on` = verbunden (grüner Rand), `fbxNet-off` = getrennt (verblasstes Symbol) |
| Karte | `fbxNet-card` | Abgerundetes Quadrat mit Symbol, Name und IP-Adresse |
| Symbol | `fbxNet-iconBox` | Bild der Freebox, oder `fbxNet-fallback`, wenn die Box für diesen Typ keines hat |
| Name | `fbxNet-name` | Höchstens zwei Zeilen |
| IP-Adresse | `fbxNet-ip` | Kursiv, unter dem Namen |
| Klick | `fbxNet-click` | Dashboard: öffnet das Fenster Netzwerk-Tool |
| Kategorie | `fbxNet-cat-…` | Von der Freebox gelieferte Gerätekategorie, siehe Tabelle unten |

Jede Kachel trägt eine Klasse mit der Kategorie des Geräts:

| Klasse | Kategorie | Gerätetypen |
| --- | --- | --- |
| `fbxNet-cat-personal_device` | Computer und Mobilgeräte | Computer, Laptop, Smartphone, Tablet, Smartwatch |
| `fbxNet-cat-multimedia` | Multimedia | Konsole, Fernseher, Multimediagerät |
| `fbxNet-cat-network` | Netzwerk | Drucker, NAS, Netzwerkgerät, IP-Telefon |
| `fbxNet-cat-home` | Haus | Kamera, Beleuchtung, Smarte Steckdose, Haushaltsgerät, Heizsystem, Rollladen |
| `fbxNet-cat-other` | Sonstige | Sonstiges, Vernetztes Fahrzeug |
| `fbxNet-cat-none` | Ohne Kategorie | Freebox Player, Freebox HD, Freebox Mini, Freebox Delta |

### Das eigene Widget der verbundenen Geräte

Mit dem eigenen Widget gruppieren die Geräte "Verbundene Geräte" und "Verbundene Geräte Gast-Wifi" die Kacheln nach Kategorie. Die Kacheln behalten die obigen Klassen.

| Element | Klasse | Beschreibung |
| --- | --- | --- |
| Liste | `fbxNet-list` | Körper des Widgets, trägt die Variablen `--fbxNet-…` |
| Suche | `fbxNet-search` | Schaltfläche "Neue Geräte suchen": volle Breite, gleicher Stil wie die Schaltflächen "Starten" (grüner Hintergrund, Variable `--fbxNet-search`) |
| Kategorie | `fbxNet-group` | Ein Bereich pro Kategorie, mit der Klasse `fbxNet-group-<Kategorie>` (z. B. `fbxNet-group-home`, `fbxNet-group-none` ohne Kategorie) |
| Kategorietitel | `fbxNet-groupHead` | Symbol und Name der Kategorie links; Hintergrund je nach Anteil der verbundenen Geräte grün gefüllt (Variablen `--fbxNet-fill` und `--fbxNet-pct`) |
| Anzahl | `fbxNet-count` | Verbundene Geräte / Geräte der Kategorie, rechts vom Titel |
| Raster | `fbxNet-grid` | Raster der Kacheln der Kategorie (Kacheln von 64 px, wie das Befehls-Widget) |

## Die CSS-Variablen

| Variable | Rolle |
| --- | --- |
| `--fbx-pct` | Gefüllter Teil eines Schiebereglers, vom Widget berechnet: nicht ändern |
| `--fbx-cols` | Spaltenzahl eines Tastenrasters (Fernbedienung des Players), vom Widget vorgegeben: nicht ändern |
| `--fbxNet-line` | Rand einer Netzwerkkachel |
| `--fbxNet-soft` | Hintergrund einer Netzwerkkachel |
| `--fbxNet-hover` | Hintergrund einer Netzwerkkachel beim Überfahren |
| `--fbxNet-accent` | Rand eines verbundenen Geräts |
| `--fbxNet-fill` | Widget Verbundene Geräte: grüne Füllung des Kategorietitels |
| `--fbxNet-pct` | Widget Verbundene Geräte: Anteil der verbundenen Geräte der Kategorie (vom Widget berechnet) |
| `--fbxNet-accent-<Kategorie>` | Rand eines verbundenen Geräts dieser Kategorie (Standard `--fbxNet-accent`) |
| `--fbxNet-fill-<Kategorie>` | Füllung des Titels dieser Kategorie (Standard `--fbxNet-fill`) |
| `--fbxNet-search` | Widget Verbundene Geräte: Hintergrund der Schaltfläche "Neue Geräte suchen" (standardmäßig das Grün der Schaltflächen "Starten") |
| `--fbxPlanning-…` | Farben der Felder des Zeitplans (siehe "Farben des Zeitplans") |

### Farben des Zeitplans

Die Farben der Felder des Zeitplans (und der Legende) sind CSS-Variablen, die wie der Rest geändert werden können:

| Beispiel | Variable | Standardwert | Zustand |
| :---: | --- | --- | --- |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(76, 168, 52)"></span> | `--fbxPlanning-wifi-on` | `rgb(76, 168, 52)` | Wifi aktiv |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(190, 0, 0)"></span> | `--fbxPlanning-wifi-off` | `var(--al-danger-color)` | Wifi im Standby |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(150, 201, 39)"></span> | `--fbxPlanning-dl-normal` | `rgb(150, 201, 39)` | Downloads: normal |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | `--fbxPlanning-dl-slow` | `rgb(240, 160, 60)` | Downloads: langsam |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | `--fbxPlanning-dl-hibernate` | `rgb(220, 70, 60)` | Downloads: gestoppt |

> Definieren Sie diese Variablen auf `body` neu (und nicht auf `:root`), damit sie Vorrang vor denen des Plugins haben.

## CSS anpassen

Um eigene Regeln zu schreiben und anzuwenden, siehe die [Jeedom-Dokumentation zur erweiterten Anpassung](https://doc.jeedom.com/core/4.6/de_DE/custom).

## Regeln des Jeedom-Core, die Vorrang vor denen des Plugins haben

Der Jeedom-Core wendet eigene Stile auf die Widgets an. Das Plugin ersetzt einige davon: wichtig zu wissen, wenn eine Ihrer Regeln nicht berücksichtigt wird.

| Core-Regel | Wirkung | Was das Plugin macht |
| --- | --- | --- |
| `.eqLogic-widget .btn:not(.btn-circle)` | Text der Schaltflächen fett | Wieder normal: `.fbx-widget .btn { font-weight: normal !important; }` |
| `#div_displayObject .btn` (Theme) | Text der Schaltflächen in der Linkfarbe, auf dem Dashboard | Alle Schaltflächen des Plugins (`fbx-start`, `fbx-apply`, `fbx-danger`, `fbx-block`, `fbx-warning`, `fbxNet-search`): Regeln mit `#div_displayObject` verdoppelt, um Hintergrund und Textfarbe zu behalten, im hellen wie im dunklen Theme |
| `.eqLogic.eqLogic-widget .btn` (Theme) | Text der Schaltflächen in der Linkfarbe, auf den anderen Seiten | Farben der Schaltflächen des Plugins mit `!important` |
| `.eqLogic-widget .btn` (Theme) | Grauer Hintergrund der Schaltflächen | Hintergründe der Schaltflächen des Plugins (`fbx-start`, `fbx-apply`, `fbx-danger`, `fbx-block`, `fbx-warning`) mit `!important` |

> Allgemeine Regel: Wenn zwei Regeln `!important` haben, hat die Regel mit einem Bezeichner (`#…`) Vorrang vor der Regel, die nur Klassen (`.…`) enthält. Untersuchen Sie das Element im Browser (Rechtsklick → Untersuchen), um zu sehen, welche Regel gewinnt.
