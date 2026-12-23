# Freebox_OS-Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## CSS-Dokumentation

Alle Stile des Plugins sind in einer einzigen Datei zusammengefasst: **`plugins/Freebox_OS/desktop/css/Freebox_OS.css`**.

Diese Datei wird verwendet von:

- das **spezielle Widget** für Geräte (Dashboard und Mobilgeräte), wenn das Kontrollkästchen **Widget-Vorlage** in den erweiterten Einstellungen des Geräts aktiviert ist;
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
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(80, 140, 220)"></span> | Blau | `rgb(80, 140, 220)` | Upload-Rate, Informationssymbole, Symbol für Planungsschaltflächen |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 160, 60)"></span> | Orange | `rgb(240, 160, 60)` | Achtung (Festplatte bald voll, Pausenbezeichnung bereits verwendet) |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(220, 70, 60)"></span> | Rot | `rgb(220, 70, 60)` | Fehler, Ausfall, Festplatte voll, Alarmwert |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(205, 30, 37)"></span> | Rouge Free | `rgb(205, 30, 37)` | Symbol in der Widget-Kopfzeile |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(190, 0, 0)"></span> | Jeedom-Rot | `var(--al-danger-color)` | Schaltflächen „Stoppen“, „Sperren“, „Anrufprotokoll leeren“ und „Alle Sprachnachrichten löschen“: Hintergrund in Jeedom-Rot (hell oder dunkel), weißer Text |
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(240, 173, 78)"></span> | Orange Jeedom | `var(--al-warning-color)` | „Neustart“-Schaltflächen: Hintergrund in Orange des Jeedom-Themes (hell oder dunkel), weißer Text |

Die grauen Elemente (Linien, Hintergründe, leere Balken) passen sich automatisch dem hellen oder dunklen Design von Jeedom an.

### Übersicht über die Schaltflächen

| Beispiel | Klasse | Verwendung |
| :---: | --- | --- |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(150, 201, 39);border:1px solid rgb(150, 201, 39);color:rgb(22, 26, 31)"><i class="fas fa-check"></i> Anwenden</span> | `fbx-apply`, `fbx-start` | Anwenden, starten |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(190, 0, 0);border:1px solid rgb(190, 0, 0);color:rgb(255, 255, 255)"><i class="fas fa-stop"></i> Beenden</span> | `fbx-danger` | Beenden (VM, Downloads, WPS-Sitzung), Anrufprotokoll löschen, alle Sprachnachrichten löschen |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(190, 0, 0);border:1px solid rgb(190, 0, 0);color:rgb(255, 255, 255)"><i class="fas fa-user-lock"></i> Blockieren</span> | `fbx-block` | Blockieren (Kindersicherung) |
| <span style="display:inline-block;padding:4px 12px;border-radius:4px;font-size:13px;background:rgb(240, 173, 78);border:1px solid rgb(240, 173, 78);color:rgb(255, 255, 255)"><i class="fas fa-sync"></i> Neustart</span> | `fbx-warning` | Neustart (Freebox, VM) |

> Die rote Farbe der Schaltfläche „Stopp“ entspricht der des Jeedom-Themes: Im dunklen Theme weicht sie leicht ab (`rgb(185, 58, 62)`).

## Das entsprechende Widget

Das Widget basiert auf der Klasse **`fbx-widget`** (und zusätzlich auf **`fbx-mobile`** in der mobilen Version).

| Element | Klasse | Beschreibung |
| --- | --- | --- |
| Körper | `fbx-body` | Kopfzeile, gefolgt von gestapelten Teilen |
| Kopfzeile | `fbx-head` | Symbol oder Bild, Titel, Untertitel und Status-Badge |
| Sekundärtext | `fbx-muted` | Untertitel, Abschnittstitel |
| Abschnitt | `fbx-section` | Zeilengruppe; `fbx-sep` fügt die Trennlinie hinzu |
| Abschnittstitel | `fbx-title` | Titel links, Werkzeugschaltflächen (`fbx-tool`) rechts, z. B. der Kalender |
| Schaltfläche „Planung“ | `fbx-planning` | Blaues Symbol der Schaltfläche, die einen Zeitplan öffnet (WLAN, Pausen der Kindersicherung) |
| Infozeile | `fbx-info` | Bezeichnung links, Wert rechts |
| Wert bei Alarm | `fbx-alert` | Wert wird rot angezeigt |
| Balken | `fbx-bar` | Balken unter einer Linie (Durchflussmengen, Festplatten); `fbx-up` = blau, `fbx-warn` = orange, `fbx-full` = rot |
| Schalter | `fbx-switch` | Beschriftung links, Umschalter rechts: Symbol `fa-toggle-on` (grün, `icon_green`) bei Aktivierung, `fa-toggle-off` (grau) bei Deaktivierung |
| Zeile mit Steuerelement | `fbx-line` | Auswahlliste oder Schieberegler rechts |
| Sprachflagge | `fbx-langflag` | Flagge der ausgewählten Sprache vor der Liste „Sprache“ (System): Bild `img` |
| Schieberegler | `fbx-slider` | Dünne Linie, grün ausgefüllter Bereich, Wert rechts |
| Schaltflächen | `fbx-buttons` | Schaltflächen nebeneinander (`fbx-vertical`: übereinander) |
| Grüne Schaltfläche | `fbx-start`, `fbx-apply` | Starten, Anwenden |
| Stopp-Schaltfläche | `fbx-danger` | Roter Jeedom-Hintergrund, weißer Text: Stopp (VM, Downloads, WPS-Sitzung), Anrufprotokoll löschen, alle Sprachnachrichten löschen |
| Schaltfläche „Blockieren“ | `fbx-block` | Gleiche Farben wie „Beenden“: Blockieren (Kindersicherung) |
| Orangefarbene Schaltfläche | `fbx-warning` | Orangefarbener Jeedom-Hintergrund, weißer Text: Neustart (Freebox, VM) |
| Dropdown-Liste | `fbx-group`, `fbx-list` | Anklickbare Titelzeile, gefolgt von Elementen; `fbx-new` = neues Element (fett) |
| Element-Symbol | `fbx-flag` | Grünes Häkchen (`fbx-ok`) oder rotes Kreuz vor einem Element (geplante Pausen) |
| Fernbedienungsdisplay | `fbx-screen` | Player: Kanalnummer und -name über den Tasten; `fbx-typing` = gerade eingegebene Ziffern (grün, größer) |
| Tasten | `fbx-keys` | Player: Tastenraster der Fernbedienung (Kanäle, Ziffern, Lautstärke, Wiedergabe), Anzahl der Spalten wird durch die Variable `--fbx-cols` festgelegt; `fbx-key-empty` = leeres Feld |
| Aktive Taste | `fbx-on` | Zweistufige Taste aktiviert (Stummschaltung): rotes Symbol |
| Warten | `fbx-wait` | Befehl gesendet, warte auf die Antwort der Freebox |

## Die Kachel eines Netzwerkgeräts

| Element | Klasse | Beschreibung |
| --- | --- | --- |
| Kachel | `fbxNet-tile` | Ein Gerät; `fbxNet-on` = verbunden (grüner Rand), `fbxNet-off` = nicht verbunden (Symbol ausgegraut) |
| Karte | `fbxNet-card` | Abgerundetes Quadrat mit Symbol, Name und IP-Adresse |
| Symbol | `fbxNet-iconBox` | Bild der Freebox oder `fbxNet-fallback`, falls die Box kein Bild für diesen Typ hat |
| Name | `fbxNet-name` | Maximal zwei Zeilen |
| IP-Adresse | `fbxNet-ip` | Kursiv unter dem Namen |
| Klick | `fbxNet-click` | Dashboard: Öffnet das Fenster „Netzwerk-Tool“ |
| Kategorie | `fbxNet-cat-…` | Von der Freebox zugewiesene Gerätekategorie, siehe Tabelle unten |

Jede Kachel enthält eine Klasse mit der Gerätekategorie:

| Klasse | Kategorie | Gerätetypen |
| --- | --- | --- |
| `fbxNet-cat-personal_device` | Computer und mobile Geräte | Computer, Laptop, Smartphone, Tablet, Smartwatch |
| `fbxNet-cat-multimedia` | Multimedia | Konsole, Fernseher, Multimedia-Gerät |
| `fbxNet-cat-network` | Netzwerk | Drucker, NAS, Netzwerkgerät, IP-Telefon |
| `fbxNet-cat-home` | Haus | Kamera, Beleuchtung, Smart-Steckdose, Haushaltsgeräte, Heizungssystem, Rollläden |
| `fbxNet-cat-other` | Sonstiges | Sonstiges, vernetztes Fahrzeug |

| `fbxNet-cat-none` | Ohne Kategorie | Freebox Player, Freebox HD, Freebox Mini, Freebox Delta |

### Das spezielle Widget für vernetzte Geräte

Mit dem entsprechenden Widget gruppieren die Bereiche „Vernetzte Geräte“ und „Vernetzte Geräte (Gast-WLAN)“ die Kacheln nach Kategorien. Die Kacheln behalten die oben genannten Kategorien bei.

| Element | Klasse | Beschreibung |
| --- | --- | --- |
| Liste | `fbxNet-list` | Hauptteil des Widgets, enthält die Variablen `--fbxNet-…` |
| Suche | `fbxNet-search` | Schaltfläche „Nach neuen Geräten suchen“: volle Breite, derselbe Stil wie die „Start“-Schaltflächen (grüner Hintergrund, Variable `--fbxNet-search`) |
| Kategorie | `fbxNet-group` | Ein Element pro Kategorie mit der Klasse `fbxNet-group-<Kategorie>` (z. B. `fbxNet-group-home`, `fbxNet-group-none` ohne Kategorie) |
| Kategorieüberschrift | `fbxNet-groupHead` | Symbol und Name der Kategorie auf der linken Seite; Hintergrund wird je nach Anteil der verbundenen Geräte grün ausgefüllt (Variablen `--fbxNet-fill` und `--fbxNet-pct`) |
| Anzahl | `fbxNet-count` | Verbundene Geräte / Geräte der Kategorie, rechts neben der Überschrift |
| Raster | `fbxNet-grid` | Raster der Kacheln dieser Kategorie (64-px-Kacheln, wie beim Steuerungs-Widget) |

## CSS-Variablen

| Variable | Herkunft | Funktion |
| --- | --- | --- |
| `--contrast-color` | Jeedom | Grau im hellen/dunklen Design |
| `--logo-primary-color` | Jeedom | Hauptfarbe des Themes (Rahmen eines verbundenen Geräts, im Zeitplan ausgewählter Status) |
| `--fbx-pct` | Plugin | Vom Widget berechneter, mit einem Schieberegler ausgefüllter Bereich: bitte nicht ändern |
| `--fbx-cols` | Plugin | Anzahl der Spalten eines Tastenrasters (Fernbedienung des Players), vom Widget vorgegeben: nicht ändern |
| `--fbxNet-line` | Plugin | Rand einer Netzwerkkachel |
| `--fbxNet-soft` | Plugin | Hintergrund einer Netzwerkkachel |
| `--fbxNet-hover` | Plugin | Hintergrund einer Netzwerkkachel beim Überfahren mit der Maus |
| `--fbxNet-accent` | Plugin | Rahmen eines verbundenen Geräts |
| `--fbxNet-fill` | Plugin | Widget „Vernetzte Geräte“: Grüne Füllfarbe für die Kategorieüberschrift |
| `--fbxNet-pct` | Plugin | Widget „Vernetzte Geräte“: Anteil der vernetzten Geräte in der Kategorie (vom Widget berechnet) |
| `--fbxNet-accent-<Kategorie>` | Plugin | Rahmen eines verbundenen Geräts dieser Kategorie (Standard: `--fbxNet-accent`) |
| `--fbxNet-fill-<Kategorie>` | Plugin | Ausfüllen des Titels dieser Kategorie (Standard: `--fbxNet-fill`) |
| `--fbxNet-search` | Plugin | Widget „Verbundene Geräte“: Hintergrund der Schaltfläche „Nach neuen Geräten suchen“ (standardmäßig grün wie die „Start“-Schaltflächen) |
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
| <span style="display:inline-block;width:40px;height:18px;border-radius:4px;border:1px solid rgba(128,128,128,.4);background:rgb(190, 0, 0)"></span> | `--fbxPlanning-wifi-off` | Jeedom-Rot `var(--al-danger-color)` | WLAN im Standby-Modus (dasselbe Rot wie die Schaltfläche „Stopp“) |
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

- **Netzwerkkacheln: blauer Rand für vernetzte Geräte im Haus**

```css
.fbxNet-cat-home.fbxNet-on .fbxNet-card { border-color: rgb(80, 140, 220); }
```

- **Vernetzte Geräte: Titel in Blau und Name in Kleinbuchstaben**

```css
.fbx-widget .fbxNet-list { --fbxNet-fill: rgba(80, 140, 220, .35); }
.fbx-widget .fbxNet-groupHead { text-transform: none; }
```

- **Vernetzte Geräte: eine Farbe pro Kategorie**

Jede Kategorie hat ihre eigenen Variablen, die nicht standardmäßig definiert sind (gleiche Farbe für alle): `--fbxNet-accent-<Kategorie>` (Rahmen eines verbundenen Geräts) und `--fbxNet-fill-<Kategorie>` (Füllfarbe des Titels), wobei `<Kategorie>` = `personal_device`, `network`, `multimedia`, `home`, `other` oder `none` ist. Beispiel für die Kategorie „Haus“ in Orange:

```css
body { --fbxNet-accent-home: rgb(240, 160, 60); --fbxNet-fill-home: rgba(240, 160, 60, .35); }
```

- **WLAN-Zeitplan: Standby in Grau statt in Rot**

```css
body { --fbxPlanning-wifi-off: rgb(140, 140, 140); }
```

- **Schalter: blau = eingeschaltet, rot = ausgeschaltet**

```css
.fbx-widget .fbx-switch .fa-toggle-on { color: rgb(80, 140, 220) !important; }
.fbx-widget .fbx-switch .fa-toggle-off { color: rgb(220, 70, 60) !important; }
```

- **Fernbedienung des Players: Tasten weiter oben und blaues Display**

```css
.fbx-widget .fbx-keys > .btn { padding: 10px 0; }
.fbx-widget .fbx-screen.fbx-typing { color: rgb(80, 140, 220); }
```

- **Größere Schalter**

```css
.fbx-widget .fbx-switch > i { font-size: 24px; }
```

- **Orangefarbener Rahmen für vernetzte Geräte**

```css
.eqLogic-widget .cmds:has(.fbxNet-tile) { --fbxNet-accent: rgb(240, 160, 60); }
```

- **Fettgedruckter Text auf den Schaltflächen (wie bei den anderen Jeedom-Widgets)**

Das Plugin zeigt den Text der Schaltflächen ohne Fettdruck an (`.fbx-widget .btn { font-weight: normal !important; }`). Um zum Fettdruck des Core-Plugins zurückzukehren:

```css
.fbx-widget .btn { font-weight: bold !important; }
```

- **Farbe des Textes auf einer Schaltfläche im Dashboard**

Auf dem Dashboard legt das Jeedom-Theme die Farbe der Links für den Text aller Schaltflächen der Widgets fest, und zwar mit einer Regel, die mit einer ID beginnt (`#div_displayObject .btn`). Eine Regel, die nur mit Klassen beginnt, hat keine Priorität, selbst mit `!important` nicht. Fügen Sie daher `#div_displayObject` vor der Regel ein und behalten Sie gleichzeitig die Version ohne ID für die Ansichten, das Design und die mobile Ansicht bei:

```css
.fbx-widget .btn.fbx-start,
#div_displayObject .fbx-widget .btn.fbx-start,
#div_displayObject .fbx-widget .btn.fbx-start:hover { color: rgb(255, 255, 255) !important; }
```

## Jeedom-Core-Regeln, die Vorrang vor den Regeln des Plugins haben

Der Jeedom-Kern wendet eigene Stile auf die Widgets an. Das Plugin ersetzt einige davon: Dies sollten Sie beachten, falls eine Ihrer Regeln nicht berücksichtigt wird.

| Core-Regel | Effekt | Was das Plugin tut |
| --- | --- | --- |
| `.eqLogic-widget .btn:not(.btn-circle)` | Fettgedruckter Text auf den Schaltflächen | Zurück auf normale Schrift: `.fbx-widget .btn { font-weight: normal !important; }` |
| `#div_displayObject .btn` (Design) | Text der Schaltflächen in der Farbe der Links auf dem Dashboard | Alle Schaltflächen des Plugins (`fbx-start`, `fbx-apply`, `fbx-danger`, `fbx-block`, `fbx-warning`, `fbxNet-search`): Regeln mit `#div_displayObject` kombiniert, um ihren Hintergrund und ihre Textfarbe beizubehalten, sowohl im hellen als auch im dunklen Design |
| `.eqLogic.eqLogic-widget .btn` (Design) | Text der Schaltflächen in der Farbe der Links auf den anderen Seiten | Farben der Schaltflächen des Plugins mit `!important` |
| `.eqLogic-widget .btn` (Design) | Grauer Hintergrund der Schaltflächen | Hintergründe der Schaltflächen des Plugins (`fbx-start`, `fbx-apply`, `fbx-danger`, `fbx-block`, `fbx-warning`) mit `!important` |

> Allgemeine Regel: Wenn zwei Regeln `!important` enthalten, hat diejenige Vorrang, die einen Bezeichner (`#…`) enthält, vor derjenigen, die nur Klassen (`.…`) enthält. Überprüfen Sie das Element im Browser (Rechtsklick → „Element untersuchen“), um zu sehen, welche Regel Vorrang hat.
