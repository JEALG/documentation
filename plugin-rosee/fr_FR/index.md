# Plugin Rosée - Givre - Tendance

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_icon.png" class="pluginLogo" width="100" />

## Important

> - **_Pour rappel_**, s'il n'y a pas d'information sur la mise à jour, c'est qu'elle concerne uniquement la documentation, les traductions ou des corrections de bugs mineurs.
> - La version minimale du core Jeedom requise passe à la {{ site.data.versions.core_min }}.
> - La version minimale de Debian requise passe à la {{ site.data.versions.debian_min }}.

## Description

Ce plugin permet d'obtenir le point de rosée pour savoir si l'herbe sera mouillée le matin, ou bien en hiver savoir s'il va falloir gratter le pare-brise.
Pour fonctionner, on doit indiquer un équipement de température et un équipement d'humidité (extérieurs, bien sûr…).
Il est aussi possible de calculer la tendance météo à venir en se basant sur l'évolution de la pression atmosphérique.

## Configuration

Le plugin ne comporte pas de configuration générale. La page de chaque équipement est organisée en trois parties :

- **Paramètres spécifiques** (partie gauche) : les paramètres utilisés par les calculs ;
- **Paramètres supplémentaires pour le widget** (en bas de la partie gauche) : les paramètres utilisés uniquement par le widget ;
- **Récupérer les infos météo** (partie droite, sous l'icône) : aide pour remplir les champs avec les commandes d'autres plugins météo.

### Paramètres spécifiques

Partie gauche de la page : les paramètres utilisés par les calculs.

- **Type de Calcul** : Humidité absolue, Point de Givre, Point de Rosée, Point de Rosée et Point de Givre (fait tous les calculs), Tendance Météo ou Température ressentie. Seuls les champs utiles au calcul choisi sont affichés.
- **Recopie des mesures** (case "Recopier les données des paramètres dans les commandes") :

  - Cochée : recopie les mesures choisies (température, humidité, pression, vitesse du vent) dans des commandes info de l'équipement.
  - Décochée (par défaut pour un nouvel équipement) : ces commandes ne sont pas créées, et celles déjà créées ne sont plus mises à jour (elles peuvent être supprimées). La valeur reste disponible dans la commande choisie.
  - À la mise à jour du plugin, la case est cochée pour les équipements qui avaient déjà ces commandes.

- La valeur actuelle de chaque commande choisie est affichée à droite du champ.
- Pour la pression atmosphérique (calcul Tendance Météo), une coche verte indique que l'historique de la commande est actif, une croix rouge qu'il ne l'est pas : la tendance a besoin de l'historique.

Paramètres utilisés selon le type de calcul :

| Paramètre | Unité | Infos |
| :-------- | :---: | :---- |
| Température | °C | Obligatoire (sauf Tendance Météo) |
| Offset Température | °C | Facultatif, 0 par défaut : à ajuster en fonction des observations locales et de la position de la sonde |
| Humidité Relative | % | Obligatoire (sauf Tendance Météo) |
| Pression Atmosphérique | hPa | Obligatoire pour la Tendance Météo (commande historisée, "Répéter les valeurs identiques" sur Oui) ; pour les autres calculs, 1013.25 hPa par défaut si non renseignée |
| Vitesse du Vent | km/h | Obligatoire (Température ressentie) ; une commande en m/s est convertie en km/h |
| Seuil de l'Alerte Rosée | °C | 2 °C par défaut (dépression du point de rosée T° - Tr°), à ajuster en fonction des observations locales |
| Seuil d'Humidité Absolue | g/m³ | 2.8 par défaut : en dessous, il est peu probable qu'il givre |
| Seuil Préalerte Humidex | °C | 30 °C par défaut |
| Seuil Alerte Haute Humidex | °C | 40 °C par défaut (seuil de danger) |

### Paramètres supplémentaires pour le widget

En bas de la partie gauche (type de calcul Température ressentie) : les paramètres utilisés uniquement par le widget, jamais par les calculs.

| Paramètre | Unité | Infos |
| :-------- | :---: | :---- |
| Direction du Vent | ° ou N, NE, E... | Facultatif : boussole du widget. Une commande du plugin Metar en vent variable (VRB) est affichée "Variable" |

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_config_widget.png" alt="Paramètres supplémentaires pour le widget" width="700" />

### Récupérer les infos météo

Dans la partie droite, sous l'icône, cette rubrique aide à remplir les champs de la configuration avec les commandes des plugins Metar, Météo, weatherForecast ou Netatmo :

1. Choisir la **Source** : un équipement Metar, Météo, weatherForecast, ou "Netatmo : choisir les sondes".
2. Une liste s'affiche pour chaque mesure utilisée par le type de calcul (température, humidité, pression, vitesse du vent), avec la commande de la source choisie déjà sélectionnée. Chaque mesure peut être prise d'une autre source (par exemple la vitesse du vent du plugin Metar avec la température d'une sonde Netatmo), ou laissée sur "Ne pas remplir".
3. Cliquer sur **Valider** : les champs de la configuration sont remplis.
4. Vérifier les champs, qui restent modifiables, puis sauvegarder l'équipement.

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_config_recuperer.png" alt="Récupérer les infos météo" width="700" />

Exemple avec le type de calcul Température ressentie : la direction du vent, utilisée uniquement par le widget, est proposée à part.

<img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/rosee_config_recuperer_ressentie.png" alt="Récupérer les infos météo - Température ressentie" width="700" />

Remarques :

- Netatmo : les sondes proposées en premier sont le module extérieur pour la température et l'humidité, la station (module intérieur) pour la pression et l'anémomètre pour le vent. Sans anémomètre, choisir une autre source pour le vent (Metar par exemple).
- Une pression en Pa est automatiquement convertie en hPa (le calcul attend des hPa) : toute valeur supérieure à 2000 est divisée par 100, à l'affichage comme au calcul. Les plugins Netatmo et Météo affichent l'unité Pa mais renvoient déjà des hPa (valeur inférieure à 2000) : leur valeur est conservée telle quelle.
- La direction du vent, qui sert uniquement au widget, est proposée à part, sous "Paramètres supplémentaires pour le widget".
- Les équipements des plugins non installés ne sont pas proposés. Pour Netatmo, seuls les modules météo sont proposés (pas les caméras, détecteurs ou thermostats).

### Contrôle des commandes sources

À chaque calcul, la date de mise à jour de chaque commande source utilisée par le calcul est contrôlée. Si une valeur n'a pas été mise à jour depuis plus de 24 h :

- le calcul est fait avec la dernière valeur connue ;
- un avertissement est ajouté au log ;
- un message est envoyé dans le centre de messages de Jeedom (un seul message par équipement et par champ, mis à jour s'il se répète).

Le message est retiré automatiquement dès que la valeur est de nouveau à jour.

## Commandes créées

Les commandes dépendent du type de calcul. Une commande existante n'est jamais modifiée par le plugin : vos réglages (nom, affichage, historique) sont conservés.

### Point de Rosée

| Commande | LogicalId | Unité | Affichée | Historisée |
| :------- | :-------- | :---: | :------: | :--------: |
| Alerte rosée | alert_1 |  | Oui | Non |
| Point de Rosée | rosee | °C | Oui | Non |
| Température (1) | temperature | °C | Non | Non |
| Pression Atmosphérique (1) | pressure | hPa | Non | Non |
| Rafraichir | refresh |  | Oui | |

### Point de Givre

| Commande | LogicalId | Unité | Affichée | Historisée |
| :------- | :-------- | :---: | :------: | :--------: |
| Humidité absolue | humidityabs_m3 | g/m³ | Oui | Non |
| Pression de vapeur réelle | pressure_vapor | Pa | Non | Non |
| Rapport de mélange | mixing_ratio | g/kg | Non | Non |
| Alerte givre | alert_2 |  | Oui | Non |
| Point de Givrage | frost_point | °C | Oui | Non |
| Message | td |  | Oui | Non |
| Message numérique | td_num |  | Non | Non |
| Température (1) | temperature | °C | Non | Non |
| Pression Atmosphérique (1) | pressure | hPa | Non | Non |
| Humidité Relative (1) | humidityrel | % | Non | Non |
| Rafraichir | refresh |  | Oui | |

### Point de Rosée et Point de Givre

| Commande | LogicalId | Unité | Affichée | Historisée |
| :------- | :-------- | :---: | :------: | :--------: |
| Humidité absolue | humidityabs_m3 | g/m³ | Oui | Non |
| Pression de vapeur réelle | pressure_vapor | Pa | Non | Non |
| Rapport de mélange | mixing_ratio | g/kg | Non | Non |
| Alerte rosée | alert_1 |  | Oui | Non |
| Point de Rosée | rosee | °C | Oui | Non |
| Alerte givre | alert_2 |  | Oui | Non |
| Point de Givrage | frost_point | °C | Oui | Non |
| Message | td |  | Oui | Non |
| Message numérique | td_num |  | Non | Non |
| Température (1) | temperature | °C | Non | Non |
| Pression Atmosphérique (1) | pressure | hPa | Non | Non |
| Humidité Relative (1) | humidityrel | % | Non | Non |
| Rafraichir | refresh |  | Oui | |

### Humidité absolue

| Commande | LogicalId | Unité | Affichée | Historisée |
| :------- | :-------- | :---: | :------: | :--------: |
| Humidité absolue | humidityabs_m3 | g/m³ | Oui | Non |
| Pression de vapeur réelle | pressure_vapor | Pa | Non | Non |
| Rapport de mélange | mixing_ratio | g/kg | Non | Non |
| Température (1) | temperature | °C | Non | Non |
| Pression Atmosphérique (1) | pressure | hPa | Non | Non |
| Humidité Relative (1) | humidityrel | % | Non | Non |
| Rafraichir | refresh |  | Oui | |

### Tendance Météo

| Commande | LogicalId | Unité | Affichée | Historisée |
| :------- | :-------- | :---: | :------: | :--------: |
| Tendance | td |  | Oui | Non |
| Tendance numérique | td_num |  | Oui | Oui |
| Pression Atmosphérique (1) | pressure | hPa | Non | Non |
| dPdT | dPdT | hPa/h | Non | Non |
| Rafraichir | refresh |  | Oui | |

### Température ressentie

| Commande | LogicalId | Unité | Affichée | Historisée |
| :------- | :-------- | :---: | :------: | :--------: |
| Préalerte Humidex | alert_1 |  | Oui | Non |
| Alerte Humidex | alert_2 |  | Oui | Non |
| Température ressentie | windchill | °C | Non | Non |
| Indice de Chaleur (Humidex) | humidex |  | Non | Non |
| Message | td |  | Oui | Non |
| Message numérique | td_num |  | Non | Non |
| Température (1) | temperature | °C | Non | Non |
| Humidité Relative (1) | humidityrel | % | Non | Non |
| Vitesse du Vent (1) | wind | km/h (2) | Non | Non |
| Rafraichir | refresh |  | Oui | |

(1) Commande créée et mise à jour seulement si la case de recopie est cochée.<br/>(2) Unité de la commande de vitesse du vent choisie (km/h si elle est en m/s, valeur convertie, ou sans unité).

## Alerte Givre

> Sources :
>
> - <a href="https://pon.fr/dzvents-alerte-givre-et-calcul-humidite-absolue/">https://pon.fr/dzvents-alerte-givre-et-calcul-humidite-absolue/</a>

Le plugin calcule 4 niveaux d'alerte :

|  Cas  | Infos                                                                                                                                                                                                                                                         |
| :---: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **0** | - Calcul : aucun des cas ci-dessous<br/>- Alerte Givre : 0<br/>- Alerte Rosée : Automatique<br/>- Message numérique Givre : 0<br/>- Message d'info : Aucun risque de Givrage                                                                              |
| **1** | - Calcul : (Température <=1 et Point de Givrage <= 0) et (Humidité absolue (g/m³) < Seuil d'humidité absolue)<br/>- Alerte Givre : 1<br/>- Alerte Rosée : forcée à 0<br/>- Message numérique : 1<br/>- Message : Givre peu probable malgré la température |
| **2** | - Calcul : (Température <=4 et Point de Givrage <= 0.5)<br/>- Alerte Givre : 1<br/>- Alerte Rosée : forcée à 0<br/>- Message numérique : 2<br/>- Message : Risque de givre                                                                                    |
| **3** | - Calcul : (Température <=1 et Point de Givrage <= 0) et (Humidité absolue (g/m³) > Seuil d'humidité absolue)<br/>- Alerte Givre : 1<br/>- Alerte Rosée : forcée à 0<br/>- Message numérique : 3<br/>- Message : Givre, Présence de givre                 |

## Tendance Météo

> Sources :
>
> - <a href="http://www.freescale.com/files/sensors/doc/app_note/AN3914.pdf">http://www.freescale.com/files/sensors/doc/app_note/AN3914.pdf</a>
> - <a href="https://www.parallax.com/sites/default/files/downloads/29124-Altimeter-Application-Note-501.pdf">https://www.parallax.com/sites/default/files/downloads/29124-Altimeter-Application-Note-501.pdf</a>

La tendance est calculée avec l'historique de la pression atmosphérique : dernière mesure, mesures 2 h et 4 h plus tôt. La commande de pression doit donc être historisée.

> Si l'historique est incomplet (par exemple juste après l'activation de l'historique), la tendance et la tendance numérique ne sont pas mises à jour : il faut attendre 4 h d'historique.

Le plugin calcule 6 niveaux d'information. L'icône suit le thème de Jeedom (clair ou sombre) :

|  Niveau  | Tendance | Thème clair | Thème sombre |
| :------: | :------- | :---------: | :----------: |
| <b>0</b> | Forte dégradation, instable | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_0_light.svg" alt="Tendance 0" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_0_dark.svg" alt="Tendance 0" width="40" /></span> |
| <b>1</b> | Dégradation, mauvais temps durable | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_1_light.svg" alt="Tendance 1" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_1_dark.svg" alt="Tendance 1" width="40" /></span> |
| <b>2</b> | Lente dégradation, temps stable | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_2_light.svg" alt="Tendance 2" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_2_dark.svg" alt="Tendance 2" width="40" /></span> |
| <b>3</b> | Lente amélioration, temps stable | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_3_light.svg" alt="Tendance 3" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_3_dark.svg" alt="Tendance 3" width="40" /></span> |
| <b>4</b> | Amélioration, beau temps durable | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_4_light.svg" alt="Tendance 4" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_4_dark.svg" alt="Tendance 4" width="40" /></span> |
| <b>5</b> | Forte embellie, instable | <img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_5_light.svg" alt="Tendance 5" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-rosee/{{site.img}}/tendance_5_dark.svg" alt="Tendance 5" width="40" /></span> |

Le plugin met à disposition deux widgets de commande pour la tendance numérique :

> - Rosee/Tendance : icône 40x40 (widget par défaut)
> - Rosee/Tendance 80x80 : icône 80x80

## Températures ressenties

> Sources :
>
> - <a href="https://fr.m.wikipedia.org/wiki/Refroidissement_éolien#Calcul">https://fr.m.wikipedia.org/wiki/Refroidissement_éolien#Calcul</a>
> - <a href="http://www.meteo-mussidan.fr/hum.php">http://www.meteo-mussidan.fr/hum.php</a>

| Message numérique | Message                                                                                                            |
| :---------------: | :----------------------------------------------------------------------------------------------------------------- |
|     <b>-7</b>     | Danger ! Risque extrêmement élevé de gelures en moins de 2 minutes (voir note) et d'hypothermie. Rester à l'abri. |
|     <b>-6</b>     | Risque très élevé de gelures en 2 à 5 minutes (voir note) sans protection intégrale ni activité.                   |
|     <b>-5</b>     | Risque élevé de gelures en 5 à 10 minutes (voir note) de la peau exposée et d'hypothermie.                         |
|     <b>-4</b>     | Risque modéré de gelures en 10 à 30 minutes de la peau exposée et d'hypothermie.                                   |
|     <b>-3</b>     | Faible risque de gelures et d'hypothermie.                                                                         |
|     <b>-2</b>     | Faible risque de gelures.                                                                                          |
|     <b>-1</b>     | Pas de risque de gelures ni d'hypothermie (pour une exposition normale).                                           |
|     <b>1</b>      | Sensation de frais ou de froid.                                                                                    |
|     <b>2</b>      | Aucun inconfort.                                                                                                   |
|     <b>3</b>      | Sensation de bien-être.                                                                                            |
|     <b>4</b>      | Sensation d'inconfort plus ou moins grande.                                                                        |
|     <b>5</b>      | Sensation d'inconfort assez grande. Prudence. Ralentir certaines activités en plein air.                           |
|     <b>6</b>      | Sensation d'inconfort généralisée. Danger. Éviter les efforts.                                                     |
|     <b>7</b>      | Danger extrême. Arrêt de travail dans de nombreux domaines.                                                        |
|     <b>8</b>      | Coup de chaleur imminent (danger de mort).                                                                         |

## Widget de l'équipement

Chaque équipement est affiché avec le widget du plugin (Dashboard et mobile). Ce widget est le même dans les plugins Rosée, Tendance Baro et Température : grande icône du type de calcul, valeurs principales et message, mesures choisies dans la configuration (sauf les seuils et l'offset), alertes et résultats.

- Le widget est utilisé quand la case "Template de widget" est cochée dans la configuration avancée de l'équipement (onglet Affichage). Elle est cochée par défaut. Case décochée : affichage standard de Jeedom.
- Commande historisée : un clic sur sa valeur ouvre l'historique, et une petite flèche indique la tendance (hausse, baisse ou stable).
- Les statistiques (minimum | moyenne | maximum) sont affichées si l'option "Afficher statistiques sur les widgets" de Jeedom est active et si la case "Afficher les statistiques" de la commande est cochée.
- Un point d'interrogation gris remplace l'icône tant qu'il n'y a pas de donnée.

### Fichier CSS du widget

L'apparence du widget est définie dans le fichier `plugins/rosee/desktop/css/meteo_widget.css` (fichier identique dans les 3 plugins).

Classes du widget et exemples de personnalisation : [Documentation CSS]({{site.baseurl}}/plugin-rosee/fr_FR/css)

## Fréquence des calculs

La fréquence des calculs se règle dans la page de configuration du plugin (partie Fonctionnalités) : toutes les 5, 10, 15 ou 30 minutes, ou toutes les heures. Par défaut : toutes les 30 minutes.

- Seuls les équipements actifs sont calculés ; l'erreur d'un équipement (réglage vide par exemple) n'empêche pas le calcul des suivants.
- La tâche horaire est désactivée automatiquement si la tâche toutes les 30 minutes est active.
- La commande Rafraichir de l'équipement lance le calcul immédiatement.

## Autres infos

- **Est-ce que le plugin s'appuie sur des API tierces ?**

> Non, le plugin fait le calcul en interne par rapport à la température, l'humidité et la vitesse du vent.

- **Refroidissement éolien (ou indice Windchill), kesako ?**

> Le refroidissement éolien, parfois aussi appelé facteur vent ou windchill, désigne la sensation de froid produite par le vent, alors que la température réelle de l'air ambiant ne s'abaisse pas.

- **Et l'indice de chaleur ou humidex ?**

> L'indice de chaleur (nom original en anglais Heat Index (HI) ou humiture) est un indice développé aux États-Unis.
>
> Il combine la température de l'air ambiant et l'humidité relative, dans des zones ombragées, pour tenter de déterminer la perception de la température que ressent le corps humain, c'est-à-dire de combien il ressentirait la chaleur si l'hygrométrie était à une autre valeur à l'ombre.
>
> Le résultat est également connu comme la _"température ressentie à l'air"_ ou _"la température apparente"_.
>
> Par exemple, quand la température est de 32 °C (ou 90 °F) avec 70 % d'humidité relative :
>
> - L'index de chaleur est alors de 41 °C (ou 106 °F).
> - Cette température d'index de chaleur a une humidité implicite (non spécifiée) de 20 %.
> - C'est la valeur de l'humidité relative pour laquelle la formule d'index de chaleur indique que 41 °C est ressentie comme 41 °C.
> - Une température d'index de chaleur de 32 °C a une humidité relative implicite de 38 %.
>
> L'indice de chaleur est basé sur la capacité du corps humain à refroidir la peau par la production de sueur.
>
> Celle-ci s'évapore dans l'air, ce qui nécessite de l'énergie qui est prise au milieu et baisse la température de la couche limite touchant à la peau, donnant une sensation de fraîcheur.
>
> Quand l'humidité relative de l'air augmente, l'évaporation se fait moins bien et donne une sensation subjective de chaleur accrue. Cet indice ne doit pas être confondu avec le facteur humidex canadien qui utilise une autre formule pour quantifier le même effet.
