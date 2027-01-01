# Plugin „Metar Infos“

<img src="{{site.baseurl}}/plugin-metar_infos/{{site.img}}/metar_infos_icon.png" class="pluginLogo" width="100" />

## Wichtig

> **_Zur Erinnerung_**: Wenn keine Informationen zum Update vorliegen, bedeutet dies, dass es sich ausschließlich um Aktualisierungen der Dokumentation, Übersetzungen oder Korrekturen kleinerer Fehler handelt.
> Die mindestens erforderliche Version des Jeedom-Cores ist nun {{ site.data.versions.core_min }}.
> Die mindestens erforderliche Debian-Version ist nun {{ site.data.versions.debian_min }}.

> **_Weitere Infos_**: Dieses Changelog wird vorübergehend hier gehostet, bis die offizielle Website wieder in Betrieb genommen wird.

## Info zum Änderungsprotokoll

## 2026

### 30/12/2026

- Widget: Textgröße an die Kachelbreite angepasst (Basistext von 10 bis 16 px); schmale Kachel: Temperatur unter dem Flughafen, wenn der Platz fehlt, Wolkenschema über den Schichten
- Befehl „Etat du ciel“ umbenannt in „État du ciel“; Umbenennung des bestehenden Befehls bei der Aktualisierung des Plugins, außer wenn sein Name geändert wurde
- Korrektur: Windrichtung bei 360° festgehalten (und andere Befehle mit festem Wert) auf mit alten Versionen erstellten Geräten: eine auf eine Zahl reduzierte Berechnungsformel (z. B. 360) wird bei der Aktualisierung des Plugins entfernt, die Formeln des Benutzers bleiben erhalten
- Korrektur: Widget nach einem Neuzeichnen eingefroren (alte Werte erneut angezeigt, Live-Aktualisierungen bis zum Neuladen der Seite ignoriert)
- TAF-Vorhersagen: Hauptbedingungen des TAF hinzugefügt (Wind, Sichtweite, Wolken über den gesamten Zeitraum), Endzeit jedes Zeitraums, Wahrscheinlichkeit (PROB30, PROB40), Wind und Böen der Entwicklungen; doppelter Text entfernt (z. B. „Nebel, Nebel“)
- TAF: vorhergesagte Höchst- und Tiefsttemperaturen = höchster und niedrigster aller TAF-Werte (statt des ersten); doppeltes „TAF“ am Anfang des rohen TAF entfernt
- Widget: „Weitere Informationen“ in einem eingeklappten Block (Klick auf den Titel zum Öffnen) mit der Anzahl der vorhandenen Informationen; „Keine“, wenn die Information nicht im METAR enthalten ist
- Widget: variable Windrichtung (VRB) als „Variabel“ angezeigt (statt 0°); minimale Sichtweite ausgeblendet, wenn sie nicht im METAR enthalten ist
- Befehle ohne Apostroph umbenannt (von Jeedom entfernt): Variabler Wind min, Variabler Wind max, Beobachtungsalter; Umbenennung der bestehenden Befehle bei der Aktualisierung des Plugins
- Protokolle: ein einziger Wert pro Parameter in der Zeile eines METAR-Elements; endgültiger Wetter-Score angezeigt
- Wetterbericht: variable Windrichtung (VRB) angegeben, Schwankungsbereich des Windes in der richtigen Reihenfolge (von ... und ...), doppeltes Leerzeichen vor km/h entfernt
- Widget: Link „Mehr lesen“ angezeigt, wenn der Text abgeschnitten ist, TAF-Zeitraum in der Form „26 um 15h - 27 um 21h“, Zahlen ohne Tausendertrennzeichen (1029 hPa)
- Widget: das Kästchen „Anzeigen“ der Befehle wird berücksichtigt (nicht aktivierte Daten ausgeblendet). Die vom Widget angezeigten Befehle werden bei der Erstellung und einmalig bei der Aktualisierung des Plugins aktiviert (außer Bemerkungen, standardmäßig ausgeblendet)
- Aktuelles Wetter: Intensität nach dem Phänomen („Nieselregen (leicht)“ statt „Es gibt leichten Nieselregen“, „in der Nähe“ für VC, „Regen und Nieselregen“ für mehrere Phänomene)
- Flughafenliste von der NOAA aktualisiert (5645 aktive METAR-Stationen in 226 Ländern): Auswahl des Landes, dann des Flughafens, Flughäfen mit Vorhersagen mit TAF markiert, Länder in der Sprache von Jeedom angezeigt. Typ „METAR + TAF“ für einen Flughafen ohne TAF-Vorhersagen nicht möglich (METAR automatisch gewählt)
- Widget: Schema der Wolkenhöhe (Schichten auf ihrer Höhe über dem Boden gezeichnet) und Titel „Wetter-Score“ mit seiner Skala
- Widget: Gültigkeit von METAR und TAF angezeigt (grüne oder rote Abzeichen); Befehle METAR gültig und TAF gültig auf „Anzeigen“ gesetzt (einmalig bei der Aktualisierung)
- Download über https und Prüfung des empfangenen Inhalts (angeforderte Station und METAR/TAF-Typ, sonst neuer Versuch): keine Daten mehr von einer anderen Station oder eines anderen Typs
- Konfiguration: die Liste Land / Flughafen folgt dem von Hand eingegebenen ICAO-Code (sein Land und sein Flughafen oder „außerhalb der Liste“); Daten bei jedem Speichern aktualisiert
- Widget: Daten des METAR und des TAF (mit ihrem Alter) in „Weitere Informationen“, TAF-Datum in der Sprache von Jeedom
- Wolken: genaue Höhe in den Texten (152 Meter statt 150), identisch mit dem Befehl Wolkenhöhe
- TAF: wiederholte Kopfzeile „TAF AMD“ (oder COR) entfernt, Phänomene und Wolkenschichten in Kleinbuchstaben in den Vorhersagen
- Neue Befehle: gefühlte Temperatur, CAVOK, minimale Sichtweite und ihre Richtung, variabler Wind (Richtungsbereich), Pistensichtweite, Pistenzustand, Windscherung, aktuelles Wetter, Bemerkungen, Beobachtungsalter; TAF: Beginn und Ende der Gültigkeit, vorhergesagte Höchst- / Tiefsttemperaturen. Sie werden bei der Aktualisierung des Plugins (oder durch Speichern des Geräts) zu den bestehenden Geräten hinzugefügt und im Widget angezeigt
- Bilder des hellen Themas: dunklere graue Wolken mit einer Kontur, um auf hellem Hintergrund gut sichtbar zu sein
- Widget: Messwerte wie bei den Plugins Rosée, Température und Tendance Baro dargestellt (farbiges Symbol, Wert, Name); Wind mit einem Kompass angezeigt (Richtung und Grad)
- Neues Geräte-Widget (Dashboard und mobil): animiertes Wetterbild, Flughafen, Wetterlage, Temperatur, Messwerte, Wind mit Pfeil, Wolken, Wetter-Score, Bericht, TAF-Vorhersagen, Rohdaten; Größe an die Kachelbreite angepasst; CSS-Klassen in der CSS-Dokumentation beschrieben
- Animierte Bilder für das dunkle Thema: graue Wolken mit dem hellen Thema (zuvor auf hellem Hintergrund unsichtbar), weiße Wolken mit dem dunklen Thema, auch für das Widget des Befehls „Wettersymbol“
- Geräteseite: JavaScript ohne jQuery (Core 4.5)
- Übersetzungen der Dekodierung: Dicke und Ausdehnung der Ablagerungen auf der Piste, weniger, von / bis (Vorhersagen), Cumulus / Cumulonimbus und Kontamination übersetzt; keine zweite Übersetzung bereits übersetzter Texte mehr
- PHP 8: TAF ohne Vorhersagen oder ohne Station ohne Warnung gelesen
- Erstellung der Befehle aus einer Beschreibungsdatei (core/config/json/cmd/Metar_infos.json), wie bei den Plugins Rosée, Tendance Baro, Température und Horoscope; die TAF-Befehle werden nur für den Typ „Beobachtungen (METAR) + Vorhersagen (TAF)“ erstellt
- Aktualisierung des Plugins: der Name, das Symbol, das Widget und die Min/Max-Werte der Befehle werden nicht mehr bei jeder Aktualisierung ersetzt (Benutzereinstellungen bleiben erhalten); nur die alten Korrekturen werden bei Bedarf angewendet (TAF gültig, Windumrechnung in km/h)
- TAF: der Gültigkeitszeitraum (z. B. 2609/2715 = vom 26. um 09:00 bis zum 27. um 15:00 UTC) wird dekodiert, statt als unbekanntes Element im Protokoll gemeldet zu werden
- Neues Gerät: Informationstyp „Beobachtungen (METAR)“ standardmäßig ausgewählt
- Protokolle mit den anderen Plugins harmonisiert (Blöcke Aktualisierung und Erstellung der Befehle, METAR-Dekodierung auf Debug-Ebene, eine einzige Zeile pro METAR-Element mit den versuchten Methoden und den gefundenen Werten); ein Fehler eines Geräts wird dem Protokoll hinzugefügt, ohne die Aktualisierung der folgenden zu blockieren
- Informationen für Community: deaktivierte Geräte und ICAO-Code angegeben
- Download von METAR und TAF mit der HTTP-Funktion des Jeedom-Cores (com_http); eine unbekannte Station (HTTP-Fehler) wird jetzt als Download-Fehler gemeldet

### 19/12/2026

- API-Schlüssel-Konfiguration: Deaktivierung und eingeschränkter Zugriff
- Core mini: 4.5
- Debian Mini: 12
- Entfernung von Code für Core 3.x

### 30/08/2026

- Verschiebung der Beta-Dokumentation und Übersetzung

### 06/03/2026

- Verbesserung und Aktualisierung des Plugins

## 2025

### 26/01/2025

- Link zur Dokumentation aktualisiert
- Verbesserung der Protokollierung bei Problemen beim Herunterladen von Daten
- TAF-Prüfung vor der Aktualisierung der TAF-Daten

## 2024

### 28/12/2024

- Verbesserung des Protokolls
- Aktualisierung des Plugin-Symbols
- Aktualisierung des Screenshots für den Market

### 25/11/2024

- Umrechnung von Windböen in km/h
- Windböen für neue Geräte hinzugefügt (Bei älteren Geräten reicht es aus, diese zu speichern)
- Hinzufügen eines mobilen Widgets zum Befehl „Wettersymbol“
- Symbol für die Taupunktsteuerung hinzugefügt

### 22/11/2024

- Schneebild für das Widget hinzufügen

### 13/11/2024

- Ersetzung des Widgets „Badge“ durch das Widget „Line“ (gilt nur für neue Geräte) [https://community.jeedom.com/t/affichage-nouveau-plugin-metar-infos-sur-mobile/133685](https://community.jeedom.com/t/affichage-nouveau-plugin-metar-infos-sur-mobile/133685)

### 12/11/2024

- Maximale Korrektur des Befehls „Windrichtung (Grad)“

### 04/11/2024

- Verbesserung der Sprachnachrichten [https://community.jeedom.com/t/bug-humidite/133056](https://community.jeedom.com/t/bug-humidite/133056)

### 03/11/2024

- Verbesserung der Sprachnachrichten [https://community.jeedom.com/t/bug-humidite/133056](https://community.jeedom.com/t/bug-humidite/133056)
- Fehlerbehebung beim Aktualisieren der Ausrüstung – danke @jpty

### 01/11/2024

- Anpassung der minimalen/maximalen Luftfeuchtigkeit [https://community.jeedom.com/t/bug-humidite/133056](https://community.jeedom.com/t/bug-humidite/133056)
- Korrektur der Windgeschwindigkeitsumrechnung
- Entfernen von Klammern bei Sprachnachrichten[https://community.jeedom.com/t/bug-humidite/133056/4](https://community.jeedom.com/t/bug-humidite/133056/4)
- Übersetzung des Datums ins Französische für die Befehle „Wetterbericht“ und „Ortszeit des Telegramms“

### 27/10/2024

- Verbesserung des gesprochenen Wetterberichts [https://community.jeedom.com/t/demande-damelioration-de-ce-super-plugin/132881](https://community.jeedom.com/t/demande-damelioration-de-ce-super-plugin/132881)

### 05/10/2024

- FOG-Bild für das Widget hinzufügen

### 24/09/2024

- Behebung der PHP-8-Warnungen
- Übernahme der Prognosetexte
- Hinzufügen von Min/Max/Einheit zu den numerischen Bedienelementen
- Fehlerbehebung, danke @jpty [https://community.jeedom.com/t/error-debian-12-php8/127613](https://community.jeedom.com/t/error-debian-12-php8/127613)
- Code-Bereinigung
- Übersetzungen hinzufügen
- Korrektur der Cron-Jobs
- Aktualisierung der Befehlsnamen (Update + Neu) => Einbindung der Übersetzung
- Befehl „Wettersymbol“ hinzugefügt => Danke @Phpvarious + Widget hinzugefügt
- Trendbefehl löschen
- Aktualisierung des ICAO-Codes (Tippfehler)
- Alle Aktualisierungen der Befehle wurden übernommen => Danke @Phpvarious
- Verbesserung der Protokolle
- Änderung der logicalId für den Befehl „TAF gültig“ von „TAFvalide“ in „tafvalide“

> **Achtung: Die Geräte müssen registriert werden, um die neuesten Korrekturen oder neuen Befehle zu erhalten.**
>
> **Mini-Version des Core V4.3**

### 05/02/2024

- Entfernung des Community-Links nach der Umstellung auf Core 4.4
- Verbesserung der Anzeige unter der Tabelle

### 14/01/2024

- Verbesserungen für Core V4.4

### 08/01/2024

- Fehlerbehebung bei der Dropdown-Liste: Auswahl des Flughafens

### 01/01/2024

- Verbesserung der Informationen für die Community zu Core 4.4
- Tippfehler
- Warnung in PHP 8 beheben

## 2023

### 02/06/2024

- Link zur Community hinzufügen

### 02/04/2024

- Unterstützung für Core 4.4
