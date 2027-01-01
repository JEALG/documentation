# Plugin „Tendance Baro“

<img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/baro_icon.png" class="pluginLogo" width="100" />

## Fehlerbehebung

- Es werden keine Informationen übermittelt

> Der für die Berechnung erforderliche Druckbefehl muss angegeben werden. Der Befehl muss außerdem protokolliert sein, damit der Trend funktioniert.<br/>
> Mit der Schaltfläche „Einen Befehl suchen“ lässt sich der Quellbefehl auswählen.

- Die Berechnung des Trends erfolgt nicht

> Nach dem Anlegen des Geräts muss man 4 h warten, um über einen ausreichenden Verlauf zu verfügen und korrekte Ergebnisse zu erhalten.<br/>
> Die Protokollierung des Druckbefehls muss aktiviert sein, vorzugsweise mit „Identische Werte wiederholen“ auf Ja.

- Ein in Pascal (Pa) ausgedrückter Druck

> Die Berechnung erwartet Hektopascal (hPa). Ein in Pa zurückgegebener Druck (Wert über 2000) wird automatisch in hPa umgerechnet (Division durch 100). Ein Wert unter 2000 gilt als bereits in hPa und wird unverändert beibehalten.

## Meldungen

### Das Feld Luftdruck darf nicht leer sein

```
Configuration : Le champ Pression Atmosphérique ne peut être vide [<nom de l'équipement>]
```

> Der Druckbefehl ist nicht angegeben. Er muss mit der Schaltfläche „Einen Befehl suchen“ ausgewählt werden.

### Der Wert ... darf nicht leer sein

```
La valeur : <libellé> (<nom de la commande>) pour l'équipement [<nom de l'équipement>] ne peut être vide
```

> Der Befehl ist zwar ausgewählt, gibt aber keinen Wert zurück. Es ist zu prüfen, ob das Quellgerät funktioniert und tatsächlich einen Wert übermittelt.

### Der Wert ... muss eine Zahl sein

```
La valeur : <libellé> (<nom de la commande>) pour l'équipement [<nom de l'équipement>] doit être un nombre : <valeur>
```

> Der Befehl gibt einen Wert zurück, der nicht numerisch ist (Text, Einheit am Wert klebend...). Der Quellbefehl ist zu prüfen, damit er einen numerischen Wert zurückgibt.

### Der Wert ... wurde seit mehr als 24 h nicht aktualisiert

```
La valeur : <libellé> (<nom de la commande>) n'a pas été mise à jour depuis plus de 24 h (<date>). Vérifier l'équipement source
```

> Diese Meldung des Nachrichtenzentrums weist auf einen Quellbefehl hin, der nicht mehr aktualisiert wird. Der für die Berechnung verwendete Wert könnte veraltet sein: das Quellgerät ist zu prüfen. Die Meldung verschwindet, sobald der Wert wieder aktuell ist.

### Die Protokollierung des Befehls Druck muss aktiviert sein

```
L'historique de la commande <nom de la commande> doit être activé
```

> Meldung des Nachrichtenzentrums: die Protokollierung des Druckbefehls muss zwingend aktiviert sein (siehe Bilder unten).

![Verlauf](../{{site.img}}/pression1.png)
<br/>
![Verlauf](../{{site.img}}/pression2.png)

In manchen Fällen wird auch empfohlen, „Identische Werte wiederholen“ zu aktivieren, um den Fehler während der Berechnungen zu vermeiden.

![Verlauf](../{{site.img}}/pression3.png)

> Wenn die Protokollierung richtig aktiviert ist, bestätigt das Log des Geräts dies in Grün: „Die Protokollierung des Befehls ... ist richtig aktiviert“.
