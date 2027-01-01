# Freebox_OS-Plugin

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Kopplung (Authentifizierung)

Die Kopplung verbindet Jeedom mit der Freebox: Die Freebox autorisiert die Anwendung des Plugins, danach werden die Zugriffsrechte dieser Anwendung in Freebox OS eingestellt. Sie ist nur einmal nötig, nach der Installation des Plugins (oder nach einem Wechsel der Freebox).

> **Voraussetzungen**
>
> - Der Freebox Server muss mindestens die Version **{{ site.data.versions.freebox_firmware_min }}** haben.
> - Jeedom muss einen Namen haben (**Einstellungen → System → Konfiguration**, Reiter **Allgemein**): Ohne Namen kann die Kopplung nicht fortgesetzt werden.
> - Die Freebox muss während der Kopplung erreichbar sein: Die Autorisierungsanfrage wird auf dem Display der Freebox bestätigt, innerhalb kurzer Zeit.

### Assistenten öffnen

Auf der Hauptseite des Plugins auf **Pairing** klicken.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-rss" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(115, 115, 115) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(115, 115, 115)">Pairing</span></span></p>

### Aufbau des Assistenten

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_01.png" alt="Kopplungsassistent" width="700" /></p>

- **Ganz oben**: der Fortschrittsbalken der Kopplung (grün am Ende, rot bei einem Fehler).
- **Unter dem Fortschrittsbalken**: links das Logo der Freebox, rechts das Logo von Jeedom, verbunden durch Pfeile, die in beide Richtungen animiert sind (rot von der Freebox zu Jeedom, grün von Jeedom zur Freebox). In der Mitte der Pfeile zeigt ein Schloss den Status der Verbindung an:
  - **geschlossenes Schloss**, das von rot auf grün wechselt: sichere Verbindung (HTTPS) aktiv;
  - **offenes Schloss**, das orange blinkt und schwingt: unsichere Verbindung (HTTP), im Schritt **Sicherheit** zu aktivieren.

<div style="display:flex;flex-wrap:wrap;gap:15px;align-items:flex-start"><figure style="flex:1 1 300px;margin:0;text-align:center"><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_08_HTTP-1.png" alt="Kopfzeile, offenes Schloss" style="width:100%" /><figcaption><i>Offenes Schloss: unsichere Verbindung (HTTP)</i></figcaption></figure><figure style="flex:1 1 300px;margin:0;text-align:center"><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_08_HTTPS-1.png" alt="Kopfzeile, geschlossenes Schloss" style="width:100%" /><figcaption><i>Geschlossenes Schloss: sichere Verbindung (HTTPS)</i></figcaption></figure></div>

- **Unter den Logos**: die Schritte des Assistenten (Start, Einstellungen, Authentifizierung, Rechte, Sicherheit, Freebox Delta, Scannen von Geräten, Ende). Der aktuelle Schritt ist rot, die abgeschlossenen Schritte sind grün.
- **Unter den Schritten**: alle Schaltflächen, immer an derselben Stelle: **Zurück** links, in der Mitte die Schaltfläche **Dokumentation** (sie öffnet diese Seite) mit den Schaltflächen des aktuellen Schritts (Speichern, Starten der Authentifizierung, Überprüfung der Rechte...), **Weiter** rechts.

> Wenn etwas blockiert, ersetzt ein orangefarbenes Warndreieck das Schloss zwischen den Pfeilen: Es weist auf den Schritt hin, der behoben werden muss, bevor es weitergehen kann (Jeedom ohne Namen, fehlende Pflichtrechte...).

### Schritt 1: Start

Auf **Weiter** klicken, um zu beginnen.

### Schritt 2: Einstellungen

<div style="display:flex;flex-wrap:wrap;gap:15px;align-items:flex-start"><figure style="flex:1 1 300px;margin:0;text-align:center"><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_02.png" alt="Einstellungen" style="width:100%" /><figcaption><i>&nbsp;</i></figcaption></figure><figure style="flex:1 1 300px;margin:0;text-align:center"><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_02_DEBUG.png" alt="Einstellungen im Debug-Modus" style="width:100%" /><figcaption><i>Log des Plugins im Debug-Modus</i></figcaption></figure></div>

- **IP Freebox**: Verbindungsadresse der Freebox _(Standard: mafreebox.freebox.fr)_.
- **Name des angeschlossenen Geräts**: der Name von Jeedom, hier nicht änderbar.
- **API-Version der Freebox**: verwendete API-Version, nicht änderbar.
- **Automatisches Hinzufügen von erkannten Geräten in**: Standardobjekt (Raum) der erstellten Geräte.
- **Air Média-Gerät anlegen**: Wenn das Kästchen aktiviert ist, wird das Air-Média-Gerät bei der Gerätesuche erstellt _(Standard: nicht aktiviert)_.
  > AirMedia funktioniert sehr unzuverlässig: Es hängt vom Player ab, und viele lehnen die Übertragung der Freebox ab (insbesondere Apple-Geräte). Siehe die [FAQ]({{site.baseurl}}/plugin-freebox_os/de_DE/faq).

Wenn das Log des Plugins im Modus **Debug** ist (Bild rechts), werden zwei zusätzliche Felder angezeigt:

- **Name der Anwendung Freebox Server**: Name der auf der Freebox angemeldeten Anwendung _(Standard: Plugin Freebox OS)_.
- **Id der Anwendung Freebox Server**: Kennung dieser Anwendung _(Standard: plugin.freebox.jeedom)_.

Schaltflächen:

- **Speichern**: speichert die Einstellungen. Nach jeder Änderung auszuführen.
- **Reset der Konfiguration**: stellt die Standardeinstellungen wieder her:
  - **IP Freebox**: mafreebox.freebox.fr;
  - **Name des angeschlossenen Geräts**: aktueller Name von Jeedom (nützlich, wenn Jeedom seit der letzten Kopplung umbenannt wurde);
  - **API-Version der Freebox**: Standardversion des Plugins;
  - **Name der Anwendung Freebox Server**: Plugin Freebox OS;
  - **Id der Anwendung Freebox Server**: plugin.freebox.jeedom;
  - **Sichere Verbindung (HTTPS)**: aktiviert;
  - der erkannte Box-Typ wird gelöscht, er wird bei der Gerätesuche neu gelesen.

  Die Werte werden sofort gespeichert (kein Klick auf **Speichern** nötig). Die Kopplung bleibt erhalten: die Authentifizierung muss nicht wiederholt werden. Das Standardobjekt, die Air-Media-Option, die Einstellungen der Freebox Delta und die Geräte werden nicht geändert.

> **Jeedom ohne Namen.** Wenn Jeedom keinen Namen hat, ist das Feld **Name des angeschlossenen Geräts** leer, in der Kopfzeile erscheint ein Warndreieck und die Meldung _"Ihr Jeedom hat keinen Namen, die Kopplung kann nicht fortgesetzt werden"_ wird angezeigt: Die Kopplung ist blockiert. Jeedom einen Namen geben (**Einstellungen → System → Konfiguration**, Reiter **Allgemein**), dann den Assistenten erneut öffnen.
>
> <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_02_ERROR.png" alt="Einstellungen: Jeedom ohne Namen" width="600" /></p>

### Schritt 3: Authentifizierung

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_03.png" alt="Authentifizierung" width="700" /></p>

Wenn die Freebox noch nicht mit Jeedom verbunden ist:

1. Sich vor die Freebox stellen (oder eine andere Person darum bitten): Für die Bestätigung bleiben nur wenige Sekunden.
2. Auf **Starten der Authentifizierung** klicken (orange Schaltfläche, unter den Schritten).
3. Die Autorisierungsanfrage auf dem Display der Freebox bestätigen.

Der Assistent verfolgt die Anfrage und zeigt ihren Status an:

| Meldung | Bedeutung | Was tun |
|---|---|---|
| Sie haben die Anwendung auf der Freebox noch nicht bestätigt | Anfrage ausstehend | Auf dem Display der Freebox bestätigen |
| Herzlichen Glückwunsch, Ihre Freebox ist nun mit Jeedom verbunden | Autorisierung erteilt | Auf **Weiter** klicken |
| Sie haben nicht rechtzeitig bestätigt | Zeit überschritten | Die Authentifizierung erneut starten |
| Sie haben abgelehnt | Anfrage auf der Freebox abgelehnt | Die Authentifizierung erneut starten |
| Die Anwendung hat ein ungültiges Token oder wurde widerrufen | Autorisierung in Freebox OS gelöscht | Die Authentifizierung erneut starten |
| Die Zuordnung neuer Anwendungen ist deaktiviert | Einstellung von Freebox OS | Neue Anwendungen in Freebox OS (Zugriffsverwaltung) erlauben, dann die Authentifizierung erneut starten |

Wenn die Freebox bereits verbunden ist, direkt auf **Weiter** klicken.

### Schritt 4: Rechte

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_04.png" alt="Rechte: alle Rechte erteilt" width="700" /></p>

Die Anwendung des Plugins braucht Zugriffsrechte, die direkt in Freebox OS eingestellt werden:

1. Auf **Freebox-Schnittstelle öffnen** klicken, sich anmelden und die **Einstellungen der Freebox** öffnen.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_para.png" alt="Einstellungen der Freebox" width="100" /></p>

{:start="2"}
2. Die **Zugriffsverwaltung** öffnen _(diese Einstellung befindet sich im erweiterten Modus)_.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_gestion_acces_1.png" alt="Zugriffsverwaltung der Freebox" width="600" /></p>

{:start="3"}
3. Auf den Reiter **Anwendungen** klicken und die bei der Installation des Plugins angemeldete Anwendung wählen _(Standard: Plugin Freebox OS)_.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_gestion_acces_2.png" alt="Anwendungen der Freebox" width="500" /></p>

{:start="4"}
4. Die Kästchen der Rechte aktivieren und auf die Schaltflächen **OK** klicken.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modification_droit.png" alt="Änderung der Zugriffsrechte" width="500" /></p>

Überprüfung:

- Nach dem Klick auf **Freebox-Schnittstelle öffnen** prüft der Assistent die Rechte automatisch alle 5 Sekunden, höchstens 5 Minuten lang.
- Die Schaltfläche **Überprüfung der Rechte** startet die Prüfung bei Bedarf.
- Die Tabelle zeigt den Status jedes Rechts (**OK** / **NOK**), und eine Zusammenfassung listet die fehlenden Pflichtrechte auf.
- Wenn alle Pflichtrechte erteilt sind, wird die Schaltfläche **Weiter** sichtbar.
- **Ignorieren Überprüfung der Rechte** geht ohne Prüfung zum nächsten Schritt (nicht empfohlen: Funktionen ohne Recht funktionieren nicht).

Solange ein Pflichtrecht fehlt, erscheint in der Kopfzeile ein Warndreieck, die Tabelle wird rot (**NOK**) und die Zusammenfassung listet die fehlenden Rechte auf.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_04_NOK.png" alt="Rechte: fehlende Pflichtrechte" width="700" /></p>

| Recht | Pflicht | Verwendet für |
|---|---|---|
| Zugriff auf die Kindersicherung (Parental) | Ja | Kindersicherung, Netzwerkverwaltung |
| Verwaltung der Benutzerprofile (Profile) | Ja | Profile der Kindersicherung |
| Änderung der Einstellungen der Freebox (Settings) | Ja | Wifi, System, Netzwerk, Display... |
| Verwaltung der Alarmanlage und des Smart Home (Home) | Ja | Hausautomation (Freebox Delta) |
| Steuerung der VM (VM) | Ja | Virtuelle Maschinen |
| Zugriff auf die Kameras (Camera) | Ja | Kameras |
| Steuerung des Freebox Players (Player) | Ja | Player |
| Zugriff auf die Anrufliste (Calls) | Ja | Telefon |
| Zugriff auf den Download-Manager (Download) | Ja | Downloads |
| Zugriff auf die Dateien der Freebox (Explorer) | Nein | Senden von Air-Média-Dateien |
| Zugriff auf den TV-Guide (TV) | Nein | |
| Programmierung der Aufnahmen (PVR) | Nein | |
| Zugriff auf die Kontakte der Freebox (Contacts) | Nein | Kontakte des Telefons |
| Bereitstellung der Geräte (WDO) | Nein | |

> Die Rechte werden vom Plugin in diesem Schritt gespeichert und dann bei jeder mit der Freebox geöffneten Sitzung erneut gelesen (Start des Daemons, Erneuerung des Tokens): Ein später in Freebox OS erteiltes oder entzogenes Recht wird also berücksichtigt.
>
> Bei den Gerätesuchen wird alles, was von einem verweigerten Recht abhängt, nicht erstellt, mit einer Warnung im Suchlog: Telefon (Calls), Downloads (Download), Player (Player), VM (VM), Kindersicherung (Profile und Parental beide verweigert), Hausautomation (Home), Kontakte des Telefons (Contacts). Ohne das Recht Explorer wird die Schaltfläche "Eine Datei wählen" von Air Média nicht angezeigt. Bereits erstellte Geräte werden nicht gelöscht.
>
> Die Rechte werden auch in den an Community gesendeten Informationen angegeben (Zeile **Rechte**).

### Schritt 5: Sicherheit

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_05.png" alt="Sicherheit: sichere Verbindung aktiv" width="700" /></p>

Dieser Schritt aktiviert die sichere Verbindung (HTTPS) zwischen Jeedom und der Freebox: Der Austausch wird verschlüsselt, das Sitzungstoken und die an die Box gesendeten Einstellungen zirkulieren nicht mehr im Klartext über das Netzwerk. Das Zertifikat der Box wird mit den Zertifizierungsstellen von Freebox (und Iliadbox für Italien) überprüft, die mit dem Plugin geliefert werden. Free fordert alle Anwendungen auf, auf HTTPS umzustellen: Der HTTP-Zugang wird eines Tages entfernt.

- **Adresse der Freebox**: im Schritt **Einstellungen** eingegebene Adresse, hier wiederholt.
- **Austausch Jeedom ↔ Freebox verschlüsseln**: Schalter der sicheren Verbindung (HTTPS), mit der Schaltfläche **Speichern** gespeichert.

Schaltflächen:

- **Testen**: testet die sichere Verbindung, ohne etwas zu speichern, und zeigt das Ergebnis an: getestete Adresse, Zertifikat der Box, ausstellende Stelle, Ablaufdatum, Box-Modell und Antwortzeit. Bei einem Fehler wird der Fehler mit einem Tipp angezeigt. Das Detail ist auch über **Details der sicheren Verbindung** unten im Fenster verfügbar.
- **Speichern**: speichert die Wahl. Zum Aktivieren wird die Verbindung zuerst getestet: Sie wird nur aktiviert, wenn der Test erfolgreich ist. Wenn der Daemon läuft, wird er neu gestartet, um die Verbindung mit der Freebox erneut zu öffnen.
- **Diagnose starten**: öffnet die Diagnose des Plugins, um bei Problemen weiter zu gehen.

Wenn die sichere Verbindung aktiv ist, wird der Test beim Öffnen des Schritts automatisch gestartet: Das grüne Banner _"Sichere Verbindung OK: Zertifikat der Freebox überprüft"_ und die Zertifikatsinformationen werden ohne Klick auf **Testen** angezeigt.

#### Sicherheitsempfehlungen für die Box

Zusätzlich zur Verschlüsselung zeigt dieser Schritt den Status der wichtigsten Sicherheitseinstellungen der Freebox an, jeweils mit einer Empfehlung und, falls nötig, einer Schaltfläche, um die Korrektur direkt aus dem Assistenten anzuwenden:

- **Fernzugriff & sichere Verbindung**: Fernzugriff nur über HTTPS _(empfohlen: nur HTTPS, oder deaktiviert, wenn nicht genutzt)_.
- **VPN**: offene VPN-Server. Empfehlung: nur einen offen lassen (vorzugsweise WireGuard), die anderen schließen (OpenVPN geroutet und bridge, IPsec IKE und NAT-T, WireGuard, PPTP). Die Schaltfläche **Liste anzeigen** klappt die Server auf, und jede Schaltfläche **VPN schließen...** schließt den gewählten.
- **IPv6-Firewall** _(empfohlen: aktiviert)_.
- **FTP** _(empfohlen: geschlossen)_.
- **BitTorrent** _(empfohlen: geschlossen, wenn nicht genutzt)_.
- **DMZ** _(empfohlen: deaktiviert)_.
- **UPnP IGD** _(empfohlen: deaktiviert, außer bei Bedarf: Konsolen, Spiele)_.
- **Portweiterleitungen** _(empfohlen: keine, außer bei konkretem Bedarf)_.

> Diese Empfehlungen sind Ratschläge: Das Plugin ändert nichts ohne Ihre Aktion. Jede Schaltfläche (IPv6-Firewall deaktivieren, Öffnen/Schließen..., UPnP IGD aktivieren...) wirkt sofort auf die Freebox.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_05_NON_SAFETY.png" alt="Sicherheit: unsichere Verbindung" width="700" /></p>

Wenn die Verbindung nicht verschlüsselt ist (HTTP), bleibt das Schloss in der Kopfzeile offen (ein Warndreieck kann es ersetzen), der Schalter **Austausch verschlüsseln** ist aus und das blaue Banner zeigt _"Unverschlüsselte Verbindung (HTTP). Verschlüsselung aktivieren und dann Speichern, um den Austausch mit der Freebox zu sichern"_.

> Standardmäßig ist die sichere Verbindung bei einer Neuinstallation und nach einem **Reset der Konfiguration** aktiviert. Nach einer Aktualisierung des Plugins bleibt die Verbindung in HTTP, bis sie in diesem Schritt aktiviert wird. Die Authentifizierung muss nicht wiederholt werden: den Assistenten öffnen, zum Schritt **Sicherheit** gehen, die Verbindung aktivieren und das Fenster schließen.
>
> Die Verschlüsselung braucht bei jedem Austausch mit der Freebox etwas mehr Zeit: einige Millisekunden pro Anfrage im lokalen Netzwerk, was die Aktualisierungen und die Gerätesuche leicht verlängern kann. Die gemessene Antwortzeit wird nach dem Test angezeigt.
>
> Das Zertifikat wird für den Namen der Box ausgestellt: Mit einer IP-Adresse (z. B. 192.168.1.254) in **IP Freebox** schlägt die Überprüfung fehl. Die Adresse **mafreebox.freebox.fr** verwenden.
>
> Der Status der sicheren Verbindung wird auch im Fenster **Gesundheit** des Plugins und in den an Community gesendeten Informationen angezeigt.
>
> Wenn die sichere Verbindung aktiv ist und die im Schritt **Einstellungen** eingegebene Adresse die Überprüfung des Zertifikats nicht erlaubt (z. B. eine IP-Adresse), wechselt das Plugin beim Speichern zurück auf HTTP, und eine Meldung weist darauf hin.

### Schritt 6: Freebox Delta

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_06.png" alt="Freebox Delta" width="700" /></p>

> Dieser Schritt erscheint nur mit einer Freebox Delta: Bei den anderen Boxen geht der Assistent direkt zum nächsten Schritt.

- **Globale Aktualisierung der Tiles**: Wenn das Kästchen aktiviert ist, werden die Geräte der Hausautomation (Tiles) global aktualisiert.
  > Es wird empfohlen, diese Option zu deaktivieren, wenn Sie Rollläden mit IO-Protokoll haben.
- **Räume**: Die Tabelle listet die in der Freebox angelegten Räume auf. Für jeden Raum das Jeedom-Objekt wählen, in das seine Geräte der Hausautomation kommen. Mit **Standardobjekt des Plugins** kommen sie in das im Schritt Einstellungen gewählte Objekt.
  > Die Auswahl gilt für die Geräte, die bei den nächsten Scans der Tiles erstellt werden: Bereits erstellte Geräte werden nicht verschoben.
- Auf **Speichern** klicken, um die Änderungen zu übernehmen.

### Schritt 7: Scannen von Geräten

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_07.png" alt="Scannen von Geräten" width="700" /></p>

Jede Karte startet eine Suche: irgendwo auf die Karte oder auf ihre Schaltfläche klicken.

- **Scannen von Standardgeräten**: Systemgeräte der Freebox (System, Wifi, Netzwerk, Festplatten, Telefon, Player...).
- **Scannen der Kindersicherung**: ein Gerät pro Profil der Kindersicherung.
- **Scannen der Tiles**: Geräte der Hausautomation _(nur bei der Freebox Delta: Bei den anderen Boxen ist die Karte ausgegraut)_.

Nach Abschluss der Suche wird die Karte grau und der Fortschrittsbalken rückt vor. Die Scans können in beliebiger Reihenfolge ausgeführt werden, danach auf **Weiter** klicken.

> Die Scans können auch später auf der Hauptseite des Plugins erneut gestartet werden.

### Schritt 8: Ende

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_08.png" alt="Kopplung abgeschlossen" width="700" /></p>

Die Kopplung ist abgeschlossen: Die Freebox und Jeedom sind durch =-Zeichen verbunden, mit dem Schloss der Verbindung in der Mitte: geschlossen bei HTTPS, offen bei HTTP. Auf **Schließen** klicken, um das Fenster zu schließen. Der Daemon des Plugins startet automatisch, wenn seine automatische Verwaltung aktiviert ist.

<div style="display:flex;flex-wrap:wrap;gap:15px;align-items:flex-start"><figure style="flex:1 1 300px;margin:0;text-align:center"><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_08_HTTP-2.png" alt="Ende, unsichere Verbindung" style="width:100%" /><figcaption><i>Unsichere Verbindung (HTTP): offenes Schloss</i></figcaption></figure><figure style="flex:1 1 300px;margin:0;text-align:center"><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_08_HTTPS-2.png" alt="Ende, sichere Verbindung" style="width:100%" /><figcaption><i>Sichere Verbindung (HTTPS): geschlossenes Schloss</i></figcaption></figure></div>

### Problem bei der Kopplung

Bei einem Problem das Log des Plugins auf **Debug** stellen und das Log **Freebox_OS** im Forum bereitstellen. Jeder Schritt des Assistenten ist darin angegeben:

```
0000|[2026-12-25 12:48:04] INFO  ──────────▶︎ Étape : setting
0001|[2026-12-25 12:48:04] INFO  ───▶︎ IP : mafreebox.freebox.fr
0002|[2026-12-25 12:48:04] INFO  ───▶︎ Nom API : Plugin Freebox OS
0003|[2026-12-25 12:48:04] INFO  ───▶︎ Id API : plugin.freebox.jeedom
0004|[2026-12-25 12:48:04] INFO  ───▶︎ Nom de votre Jeedom : JAG Jeedom-VM2
0005|[2026-12-25 12:48:04] INFO  ───▶︎ Objet par défaut : 16
0006|[2026-12-25 12:48:04] INFO  ───▶︎ Création de l'équipement Air Média : OK
0007|[2026-12-25 12:48:04] INFO  ───▶︎ Version API Freebox : v16
0008|[2026-12-25 12:48:05] INFO  ──────────▶︎ Étape : authentification
0009|[2026-12-25 12:48:06] INFO  ──────────▶︎ Étape : rights
0010|[2026-12-25 12:48:06] DEBUG  OK  [Freebox Password]
0011|[2026-12-25 12:48:06] DEBUG  [get Freebox Open Session Data] : 
0012|[2026-12-25 12:48:06] INFO  ───▶︎ Les droits sont OK
0013|[2026-12-25 12:48:07] INFO  ──────────▶︎ Étape : security
0014|[2026-12-25 12:48:07] DEBUG  [HTTPS] GET https://mafreebox.freebox.fr/api_version ───▶︎ HTTP 200 (10 ms)
0015|[2026-12-25 12:48:07] INFO  ───▶︎ Connexion sécurisée : OK
0016|[2026-12-25 12:48:07] INFO  ───▶︎ Test de la connexion sécurisée : OK
0017|[2026-12-25 12:48:08] INFO  ──────────▶︎ Étape : room
0018|[2026-12-25 12:48:08] INFO  ┌── Recherche des équipements (box) : détails dans le log Freebox_OS_EQ
0019|[2026-12-25 12:48:08] INFO  ───▶︎ Cron Global Titles ACTIVATION : NOK
0020|[2026-12-25 12:48:08] INFO  └── Fin de la recherche des équipements (box)
0021|[2026-12-25 12:48:08] INFO  ┌── Recherche des équipements domotique (Tiles_group) : détails dans le log Freebox_OS_Tiles
0022|[2026-12-25 12:48:08] INFO  └── Fin de la recherche des équipements domotique (Tiles_group)
0023|[2026-12-25 12:48:08] INFO  ───▶︎ Compatibilité avec la partie domotique : OK
0024|[2026-12-25 12:48:09] INFO  ──────────▶︎ Étape : scan
0025|[2026-12-25 12:48:09] INFO  ──────────▶︎ Étape : end
```

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/debug_log.png" alt="Debug-Log aktivieren" width="600" /></p>
