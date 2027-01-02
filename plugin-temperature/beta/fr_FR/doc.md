# Plugin Temperature

<img src="{{site.baseurl}}/plugin-temperature/{{site.img}}/temperature_icon.png" class="pluginLogo" width="100" />

## Important

> - **_Pour rappel_**, s'il n'y a pas d'information sur la mise à jour, c'est qu'elle concerne uniquement la documentation, les traductions ou des corrections de bugs mineurs.
> - La version minimale du core Jeedom requise passe à la {{ site.data.versions.core_min }}.
> - La version minimale de Debian requise passe à la {{ site.data.versions.debian_min }}.

## Documentation BETA

## Description

Ce plugin permet de calculer l'effet du vent sur la température ressentie, windchill (plutôt lorsque les températures sont basses), ainsi que l'effet d'inconfort provoqué par le taux d'humidité lorsque les températures sont élevées (humidex).

## Configuration

Le plugin ne comporte pas de configuration générale. La page de chaque équipement est organisée en deux parties :

> - **Paramètres spécifiques** (partie gauche) : le paramètre utilisé par le calcul.
> - **Récupérer les infos météo** (partie droite, sous l'icône) : aide pour remplir les champs avec les commandes d'autres plugins météo.
>- **Paramètres supplémentaires pour le widget** (en bas de la partie gauche) : les paramètres utilisés uniquement par le widget,


### Paramètres spécifiques

Partie gauche de la page : le paramètre utilisé par le calcul de la tendance.

- **Recopie de la mesure** (case "Recopier la donnée du paramètre dans la commande") :

  > - Cochée : recopie la pression atmosphérique choisie dans une commande info de l'équipement.
  > - Décochée (par défaut pour un nouvel équipement) : cette commande n'est pas créée, et celle déjà créée n'est plus mise à jour (elle peut être supprimée). La valeur reste disponible dans la commande choisie.
  > - À la mise à jour du plugin, la case est cochée pour les équipements qui avaient déjà cette commande.

- La valeur actuelle de chaque commande choisie est affichée à droite du champ.

| Paramètre | Unité | Infos |
| :-------- | :---: | :---- |
| Température | °C | Obligatoire |
| Offset Température | °C | Facultatif, 0 par défaut : à ajuster en fonction des observations locales et de la position de la sonde |
| Humidité Relative | % | Obligatoire |
| Vitesse du Vent | km/h | Obligatoire ; une commande en m/s est convertie en km/h |
| Seuil Préalerte Humidex | °C | 30 °C par défaut |
| Seuil Alerte Haute Humidex | °C | 40 °C par défaut (seuil de danger) |

### Paramètres supplémentaires pour le widget

En bas de la partie gauche : les paramètres utilisés uniquement par le widget, jamais par les calculs.

| Paramètre | Unité | Infos |
| :-------- | :---: | :---- |
| Direction du Vent | ° ou N, NE, E... | Facultatif : boussole du widget. Une commande du plugin Metar en vent variable (VRB) est affichée "Variable" |

<img src="{{site.baseurl}}/plugin-temperature/{{site.img}}/temperature_config_widget.png" alt="Paramètres supplémentaires pour le widget" width="700" />

### Récupérer les infos météo

Dans la partie droite, sous l'icône, cette rubrique aide à remplir les champs de la configuration avec les commandes des plugins Metar, Météo, weatherForecast ou Netatmo :

1. Choisir la **Source** : un équipement Metar, Météo, weatherForecast, ou "Netatmo : choisir les sondes".
2. Une liste s'affiche pour chaque mesure (température, humidité, vitesse du vent), avec la commande de la source choisie déjà sélectionnée. Chaque mesure peut être prise d'une autre source (par exemple la vitesse du vent du plugin Metar avec la température d'une sonde Netatmo), ou laissée sur "Ne pas remplir".
3. Cliquer sur **Valider** : les champs de la configuration sont remplis.
4. Vérifier les champs, qui restent modifiables, puis sauvegarder l'équipement.

<img src="{{site.baseurl}}/plugin-temperature/{{site.img}}/temperature_config_recuperer.png" alt="Récupérer les infos météo" width="700" />

Remarques :

- Netatmo : la station (module intérieur) est proposée en premier.
- Les équipements des plugins non installés ne sont pas proposés. Pour Netatmo, seuls les modules météo sont proposés (pas les caméras, détecteurs ou thermostats).

### Contrôle des commandes sources

À chaque calcul, la date de mise à jour de chaque commande source utilisée par le calcul est contrôlée. Si une valeur n'a pas été mise à jour depuis plus de 24 h :

> - le calcul est fait avec la dernière valeur connue ;
> - un avertissement est ajouté au log ;
> - un message est envoyé dans le centre de messages de Jeedom (un seul message par équipement et par champ, mis à jour s'il se répète).

Le message est retiré automatiquement dès que la valeur est de nouveau à jour.

## Commandes créées

Une commande existante n'est jamais modifiée par le plugin : vos réglages (nom, affichage, historique) sont conservés.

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

> - Le widget est utilisé quand la case "Template de widget" est cochée dans la configuration avancée de l'équipement (onglet Affichage). Elle est cochée par défaut. Case décochée : affichage standard de Jeedom.
> - Commande historisée : un clic sur sa valeur ouvre l'historique, et une petite flèche indique la tendance (hausse, baisse ou stable).
> - Un point d'interrogation gris remplace l'icône tant qu'il n'y a pas de donnée.

## Fréquence des calculs

La fréquence des calculs se règle dans la page de configuration du plugin (partie Fonctionnalités) : toutes les 5, 10, 15 ou 30 minutes, ou toutes les heures. Par défaut : toutes les 30 minutes.

> - Seuls les équipements actifs sont calculés ; l'erreur d'un équipement (réglage vide par exemple) n'empêche pas le calcul des suivants.
> - La tâche horaire est désactivée automatiquement si la tâche toutes les 30 minutes est active.
> - La commande Rafraichir de l'équipement lance le calcul immédiatement.
