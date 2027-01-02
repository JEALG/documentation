# Plugin Tendance Baro

<img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/baro_icon.png" class="pluginLogo" width="100" />

## Important

> - **_Pour rappel_**, s'il n'y a pas d'information sur la mise à jour, c'est qu'elle concerne uniquement la documentation, les traductions ou des corrections de bugs mineurs.
> - La version minimale du core Jeedom requise passe à la {{ site.data.versions.core_min }}.
> - La version minimale de Debian requise passe à la {{ site.data.versions.debian_min }}.

## Description

Ce plugin permet de calculer la tendance météo à venir en se basant sur les évolutions de la pression atmosphérique des dernières heures.

## Configuration

Le plugin ne comporte pas de configuration générale. La page de chaque équipement est organisée en deux parties :

- **Paramètres spécifiques** (partie gauche) : le paramètre utilisé par le calcul ;
- **Récupérer les infos météo** (partie droite, sous l'icône) : aide pour remplir les champs avec les commandes d'autres plugins météo.

### Paramètres spécifiques

Partie gauche de la page : le paramètre utilisé par le calcul de la tendance.

- **Recopie de la mesure** (case "Recopier la donnée du paramètre dans la commande") :

  - Cochée : recopie la pression atmosphérique choisie dans une commande info de l'équipement.
  - Décochée (par défaut pour un nouvel équipement) : cette commande n'est pas créée, et celle déjà créée n'est plus mise à jour (elle peut être supprimée). La valeur reste disponible dans la commande choisie.
  - À la mise à jour du plugin, la case est cochée pour les équipements qui avaient déjà cette commande.

- La valeur actuelle de chaque commande choisie est affichée à droite du champ.
- Pour la pression atmosphérique, une coche verte indique que l'historique de la commande est actif, une croix rouge qu'il ne l'est pas : la tendance a besoin de l'historique.

| Paramètre | Unité | Infos |
| :-------- | :---: | :---- |
| Pression Atmosphérique | hPa | Obligatoire : commande historisée, avec "Répéter les valeurs identiques" sur Oui |

### Récupérer les infos météo

Dans la partie droite, sous l'icône, cette rubrique aide à remplir les champs de la configuration avec les commandes des plugins Metar, Météo, weatherForecast ou Netatmo :

1. Choisir la **Source** : un équipement Metar, Météo, weatherForecast, ou "Netatmo : choisir les sondes".
2. Une liste s'affiche pour la pression atmosphérique, avec la commande de la source choisie déjà sélectionnée. Elle peut être remplacée par celle d'une autre source.
3. Cliquer sur **Valider** : le champ Pression Atmosphérique est rempli.
4. Vérifier le champ, qui reste modifiable, puis sauvegarder l'équipement.

<img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/baro_config_recuperer.png" alt="Récupérer les infos météo" width="700" />

Remarques :

- Netatmo : la station (module intérieur) est proposée en premier.
- Une pression en Pa est automatiquement convertie en hPa (le calcul attend des hPa) : toute valeur supérieure à 2000 est divisée par 100, à l'affichage comme au calcul. Les plugins Netatmo et Météo affichent l'unité Pa mais renvoient déjà des hPa (valeur inférieure à 2000) : leur valeur est conservée telle quelle.
- Les équipements des plugins non installés ne sont pas proposés. Pour Netatmo, seuls les modules météo sont proposés (pas les caméras, détecteurs ou thermostats).

### Contrôle des commandes sources

À chaque calcul, la date de mise à jour de chaque commande source utilisée par le calcul est contrôlée. Si une valeur n'a pas été mise à jour depuis plus de 24 h :

- le calcul est fait avec la dernière valeur connue ;
- un avertissement est ajouté au log ;
- un message est envoyé dans le centre de messages de Jeedom (un seul message par équipement et par champ, mis à jour s'il se répète).

Le message est retiré automatiquement dès que la valeur est de nouveau à jour.

## Commandes créées

Une commande existante n'est jamais modifiée par le plugin : vos réglages (nom, affichage, historique) sont conservés.

| Commande | LogicalId | Unité | Affichée | Historisée |
| :------- | :-------- | :---: | :------: | :--------: |
| dPdT | dPdT | hPa/h | Non | Non |
| Pression Atmosphérique (1) | pressure | hPa | Non | Non |
| Tendance | td |  | Oui | Non |
| Tendance numérique | td_num |  | Oui | Oui |
| Rafraichir | refresh |  | Oui | |

(1) Commande créée et mise à jour seulement si la case de recopie est cochée.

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
| <b>0</b> | Forte dégradation, instable | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_0_light.svg" alt="Tendance 0" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_0_dark.svg" alt="Tendance 0" width="40" /></span> |
| <b>1</b> | Dégradation, mauvais temps durable | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_1_light.svg" alt="Tendance 1" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_1_dark.svg" alt="Tendance 1" width="40" /></span> |
| <b>2</b> | Lente dégradation, temps stable | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_2_light.svg" alt="Tendance 2" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_2_dark.svg" alt="Tendance 2" width="40" /></span> |
| <b>3</b> | Lente amélioration, temps stable | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_3_light.svg" alt="Tendance 3" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_3_dark.svg" alt="Tendance 3" width="40" /></span> |
| <b>4</b> | Amélioration, beau temps durable | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_4_light.svg" alt="Tendance 4" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_4_dark.svg" alt="Tendance 4" width="40" /></span> |
| <b>5</b> | Forte embellie, instable | <img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_5_light.svg" alt="Tendance 5" width="40" /> | <span style="display:inline-block;padding:4px;border-radius:6px;background:#2b2b2b"><img src="{{site.baseurl}}/plugin-tendance_baro/{{site.img}}/tendance_5_dark.svg" alt="Tendance 5" width="40" /></span> |

Le plugin met à disposition deux widgets de commande pour la tendance numérique :

> - Baro/Tendance : icône 40x40 (widget par défaut)
> - Baro/Tendance 80x80 : icône 80x80

## Widget de l'équipement

Chaque équipement est affiché avec le widget du plugin (Dashboard et mobile). Ce widget est le même dans les plugins Rosée, Tendance Baro et Température : grande icône du type de calcul, valeurs principales et message, mesures choisies dans la configuration (sauf les seuils et l'offset), alertes et résultats.

- Le widget est utilisé quand la case "Template de widget" est cochée dans la configuration avancée de l'équipement (onglet Affichage). Elle est cochée par défaut. Case décochée : affichage standard de Jeedom.
- Commande historisée : un clic sur sa valeur ouvre l'historique, et une petite flèche indique la tendance (hausse, baisse ou stable).
- Les statistiques (minimum | moyenne | maximum) sont affichées si l'option "Afficher statistiques sur les widgets" de Jeedom est active et si la case "Afficher les statistiques" de la commande est cochée.
- Un point d'interrogation gris remplace l'icône tant qu'il n'y a pas de donnée.

### Fichier CSS du widget

L'apparence du widget est définie dans le fichier `plugins/baro/desktop/css/meteo_widget.css` (fichier identique dans les 3 plugins).

Classes du widget et exemples de personnalisation : [Documentation CSS]({{site.baseurl}}/plugin-tendance_baro/fr_FR/css)

## Fréquence des calculs

La fréquence des calculs se règle dans la page de configuration du plugin (partie Fonctionnalités) : toutes les 5, 10, 15 ou 30 minutes, ou toutes les heures. Par défaut : toutes les 30 minutes.

- Seuls les équipements actifs sont calculés ; l'erreur d'un équipement (réglage vide par exemple) n'empêche pas le calcul des suivants.
- La tâche horaire est désactivée automatiquement si la tâche toutes les 30 minutes est active.
- La commande Rafraichir de l'équipement lance le calcul immédiatement.
