# Plugin „Rosée – Givre – Trend“

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_icon.png" class="pluginLogo" width="100" />

## Fehlerbehebung

- Mir liegen dazu keine Informationen vor

> Die für die verschiedenen Berechnungen erforderlichen Geräte müssen angegeben werden (Temperatur, Luftfeuchtigkeit, Druck...).<br/>
> Für jedes Feld ermöglicht die Schaltfläche „Einen Befehl suchen“ die Auswahl des Quellbefehls.

- Der Vereisungspunkt beträgt 5 °C

> Wenn die Temperatur 5 °C übersteigt, wird der Vereisungspunkt nicht mehr berechnet: sein Wert wird auf 5 °C festgelegt.

- Die Berechnung des Trends erfolgt nicht

> Nach dem Anlegen des Geräts muss man 4 h warten, um einen ausreichenden Verlauf zu haben und korrekte Ergebnisse zu erhalten.<br/>
> Der Verlauf des Druckbefehls muss aktiviert sein, vorzugsweise mit „Identische Werte wiederholen“ auf „Ja“.

- Ein in Pascal (Pa) ausgedrückter Druck

> Die Berechnung erwartet Hektopascal (hPa). Ein in Pa zurückgegebener Druck (Wert über 2000) wird automatisch in hPa umgerechnet (Division durch 100). Ein Wert unter 2000 gilt als bereits in hPa und wird unverändert beibehalten.

## Meldungen

### Das Feld BERECHNUNGSART darf nicht leer sein

```
Le champ TYPE DE CALCUL ne peut être vide pour l'équipement : <nom de l'équipement>
```

> Es muss eine Berechnungsart im Feld „Berechnungsart“ gewählt werden: es darf nicht leer bleiben oder auf „Keine“ stehen.

![Berechnungsart leer](../{{site.img}}/type_calcul.png)

### Das Feld ... darf nicht leer sein

```
Configuration : Le champ <Température / Humidité Relative / Pression Atmosphérique ...> ne peut être vide [<nom de l'équipement>]
```

> Ein obligatorischer Quellbefehl ist nicht angegeben. Es muss ein Befehl mit der Schaltfläche „Einen Befehl suchen“ im betreffenden Feld ausgewählt werden: Temperatur (blauer Pfeil), Relative Luftfeuchtigkeit (roter Pfeil) oder Luftdruck (orangefarbener Pfeil), siehe Abbildung unten.

![Feld leer](../{{site.img}}/erreur_champ_vide.png)

### Der Wert ... darf nicht leer sein

```
La valeur : <libellé> (<nom de la commande>) pour l'équipement [<nom de l'équipement>] ne peut être vide
```

> Der Befehl ist zwar ausgewählt, gibt aber keinen Wert zurück. Es muss überprüft werden, ob das Quellgerät funktioniert und tatsächlich einen Wert liefert.

### Der Wert ... muss eine Zahl sein

```
La valeur : <libellé> (<nom de la commande>) pour l'équipement [<nom de l'équipement>] doit être un nombre : <valeur>
```

> Der Befehl gibt einen nicht numerischen Wert zurück (Text, an den Wert geklebte Einheit...). Es muss der Quellbefehl überprüft werden, damit er einen numerischen Wert zurückgibt.

### Der Wert ... wurde seit mehr als 24 h nicht aktualisiert

```
La valeur : <libellé> (<nom de la commande>) n'a pas été mise à jour depuis plus de 24 h (<date>). Vérifier l'équipement source
```

> Diese Meldung des Nachrichtenzentrums weist auf einen Quellbefehl hin, der nicht mehr aktualisiert wird. Der für die Berechnung verwendete Wert kann veraltet sein: es muss das Quellgerät überprüft werden. Die Meldung verschwindet, sobald der Wert wieder aktuell ist.

### Der Verlauf des Druckbefehls muss aktiviert sein

```
L'historique de la commande <nom de la commande> doit être activé
```

> Meldung des Nachrichtenzentrums, angezeigt für die Berechnung „Wettertrend“: der Verlauf des Druckbefehls muss unbedingt aktiviert sein (siehe Abbildungen unten).

![Verlauf](../{{site.img}}/pression1.png)
<br/>
![Verlauf](../{{site.img}}/pression2.png)

In bestimmten Fällen empfiehlt es sich außerdem, „Identische Werte wiederholen“ zu aktivieren, um den Fehler während der Berechnungen zu vermeiden.

![Verlauf](../{{site.img}}/pression3.png)

> Wenn der Verlauf richtig aktiviert ist, bestätigt das Log des Geräts dies in Grün: „Der Verlauf des Befehls ... ist richtig aktiviert“.

### Luftdruck zu niedrig für die Berechnung

```
Pression atmosphérique trop faible pour le calcul : <valeur> hPa
```

> Der verwendete Druck ist zu niedrig, um verwertbar zu sein (abweichender Wert oder falsche Einheit). Es müssen der Druckbefehl und seine Einheit überprüft werden.
