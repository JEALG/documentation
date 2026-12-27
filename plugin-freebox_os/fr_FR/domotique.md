# Plugin Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Freebox Delta "Domotique"

La Freebox Delta permet d'avoir un pack de sécurité (alarme, détecteurs, télécommande, caméras) et de piloter certains équipements domotiques connectés à la box (prises, volets, éclairages...). Ces équipements sont appelés **Tiles** par la Freebox.

> Cette partie est **uniquement disponible sur la Freebox Delta**. Sur les autres box, la carte **Scan des Tiles** de l'assistant d'appairage est grisée et le scan s'arrête avec un message dans le log.

## Réglages

Les réglages sont faits dans l'étape **Freebox Delta** de l'assistant d'appairage (voir la page [Appairage]({{site.baseurl}}/plugin-freebox_os/fr_FR/appairage)), puis cliquer sur **Sauvegarder**.

| Réglage | Description |
| --- | --- |
| Actualisation Globale des Tiles | Case cochée : tous les équipements domotiques sont actualisés ensemble par un seul cron. Case décochée : chaque équipement est actualisé par son propre cron (voir **Temps de rafraichissement** plus bas) |
| Pièces Freebox | Pour chaque pièce de la Freebox, choix de l'objet Jeedom dans lequel sont placés ses équipements. **Objet par défaut du plugin** : l'objet choisi dans les réglages de l'assistant est utilisé |

> Il est conseillé de désactiver l'option **Actualisation Globale des Tiles** si vous avez des volets sous protocole IO.
>
> Le choix des pièces s'applique aux équipements créés lors des prochains scans des Tiles : les équipements déjà créés ne sont pas déplacés.

## Création des équipements

Cliquer sur le bouton **_Scan - Tiles_** de la page du plugin (ou sur la carte **Scan des Tiles** de l'assistant d'appairage) : les équipements et les commandes des différents équipements connectés vont être créés.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-home" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(148, 202, 2) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(148, 202, 2)">Scan - Tiles</span></span></p>

Les équipements créés apparaissent dans la partie **Mes Equipements Home - Tiles** de la page du plugin. Leurs commandes dépendent de ce que la Freebox renvoie pour chaque équipement.

| Équipement Freebox | Catégorie Jeedom | Rafraîchissement par défaut |
| --- | --- | --- |
| Centrale d'alarme, détecteurs de mouvement, détecteurs d'ouverture, clavier | Sécurité | Toutes les minutes |
| Télécommande de l'alarme | Sécurité | Toutes les 5 minutes |
| Caméra | Sécurité | Toutes les 15 minutes |
| Éclairage | Lumière | Toutes les 5 minutes |
| Autres équipements (prises, volets, portails...) | Défaut | Toutes les 5 minutes |

> Le rafraîchissement par défaut s'applique seulement si l'option **Actualisation Globale des Tiles** est décochée. Il peut être modifié dans chaque équipement.

### Home Adapters

L'équipement **Home Adapters** (adaptateurs domotiques de la Freebox) est créé vide lors du scan.

Ouvrir l'équipement et cliquer sur le bouton **Recherche des commandes** : le plugin crée une commande info binaire par adaptateur.

> Les nouvelles commandes sont aussi ajoutées automatiquement chaque nuit.

## L'alarme

### Statut de l'alarme

Le plugin remonte l'état de l'alarme par la commande **État de l'alarme**.

![État de l'alarme]({{site.baseurl}}/plugin-freebox_os/{{site.img}}/alarme_statut.png)

| Valeur | Description |
| --- | --- |
| idle | Alarme désactivée |
| alarm_1_arming | L'alarme principale est en cours d'activation : compte à rebours pendant lequel seuls les capteurs ne se trouvant pas dans la zone peuvent déclencher l'alerte |
| alarm_2_arming | L'alarme partielle est en cours d'activation : compte à rebours pendant lequel seuls les capteurs ne se trouvant pas dans la zone peuvent déclencher l'alerte |
| alarm_1_armed | Alarme totale activée |
| alarm_2_armed | Alarme partielle activée |
| alarm1_alert_timer | L'alarme principale a été déclenchée par un capteur et la sirène sonnera après un compte à rebours |
| alarm2_alert_timer | L'alarme de nuit a été déclenchée par un capteur et la sirène sonnera après un compte à rebours |
| alert | La sirène sonne |

### Intégration avec le plugin Alarme

Le système d'alarme est compatible avec Homebridge et l'application mobile : aucune configuration n'est à faire.

Pour permettre l'intégration avec le plugin Alarme, deux commandes info sont ajoutées :

| Commande | Type | Valeur |
| --- | --- | --- |
| Actif | Info (binaire) | 1 = alarme activée |
| Statut | Info (binaire) | 1 = sirène active |

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/alarme_dashboard.png" alt="Statut de l'alarme" width="250" /></p>

### Statut de la télécommande

Le plugin remonte l'historique de la télécommande : il affiche la dernière action faite avec la télécommande.

| Valeur | Description |
| --- | --- |
| null ou 0 | Aucun état |
| 1 | Alarme principale |
| 2 | Désactivation |
| 3 | Alarme secondaire |

## Les caméras

Les caméras de la Freebox sont créées automatiquement dans le **plugin Caméra**, s'il est installé. Un message s'affiche à la création de chaque caméra.

## Temps de rafraichissement

Depuis la version du plugin 20210507, un cron d'actualisation global est activé par défaut pour la partie domotique (option **Actualisation Globale des Tiles**).

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/cron_tiles.png" alt="Temps de rafraichissement" width="800" /></p>

Si cette option est désactivée, chaque équipement est actualisé par son propre cron (voir le tableau de la partie **Création des équipements**).

> Plus le temps est court, plus il y aura de charge sur le processeur de la Freebox.

## Équipement non reconnu (Debug Tiles)

Chaque équipement n'est pas forcément intégré dans le plugin, vu l'évolution de la Freebox.

Afin de pouvoir intégrer les nouveaux équipements, il faut :

1. Mettre le plugin en mode Debug
2. Redémarrer le démon
3. Cliquer sur le bouton **_Debug Tiles_** de la page du plugin

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-question-circle" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(115, 115, 115) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(115, 115, 115)">Debug Tiles</span></span></p>

Ouvrir un sujet sur Community (si aucun sujet ne traite déjà cette demande) et fournir les infos suivantes :

- une copie d'écran de l'équipement

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/tiles1.png" alt="Équipement tiles 1" width="800" /></p>

- une copie d'écran des commandes de l'équipement

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/tiles2.png" alt="Équipement tiles 2" width="800" /></p>

- les logs sous forme de texte et non une copie d'écran ([voir le paragraphe **11** Formatez correctement](https://community.jeedom.com/t/comment-nous-aider-a-vous-aider-ou-comment-poser-une-bonne-question/34932)), par exemple :

```
    [2020-08-24 07:37:41][DEBUG] : ┌───────── Commande trouvée pour l'équipement FREEBOX : FREEBOX - Eclairage Canapé -- Pièce : Salon (Node ID 9)
[2020-08-24 07:37:41][DEBUG] : │ Label : Enclenché -- Name : switch_state
[2020-08-24 07:37:41][DEBUG] : │ Type (eq) : light -- Action (eq): intensity_picker
[2020-08-24 07:37:41][DEBUG] : │ Index : 0 -- Value Type : bool -- Access : rw
[2020-08-24 07:37:41][DEBUG] : │ Valeur actuelle :
[2020-08-24 07:37:41][DEBUG] : │ Range : ----- -- Range color : -
[2020-08-24 07:37:41][DEBUG] : │ Name: Etat -- Type : info -- LogicalID : 0 -- Template Widget / Ligne : core::light/0-- Type de générique : LIGHT_STATE -- Inverser : 0 -- Icône :  -- Min/Max : default/default
[2020-08-24 07:37:41][DEBUG] : │ No Repeat pour l'info avec le nom : Etat
[2020-08-24 07:37:41][DEBUG] : │ Name: On -- Type : action -- LogicalID : PB_On -- Template Widget / Ligne : core::light/1-- Type de générique : LIGHT_ON -- Inverser : 0 -- Icône :  -- Min/Max : default/default
[2020-08-24 07:37:41][DEBUG] : │ Name: Off -- Type : action -- LogicalID : PB_Off -- Template Widget / Ligne : core::light/0-- Type de générique : LIGHT_OFF -- Inverser : 0 -- Icône :  -- Min/Max : default/default
[2020-08-24 07:37:41][DEBUG] : └─────────
[2020-08-24 07:37:41][DEBUG] : ┌───────── Commande trouvée pour l'équipement FREEBOX : FREEBOX - Eclairage Canapé -- Pièce : Salon (Node ID 9)
[2020-08-24 07:37:41][DEBUG] : │ Label : Luminosité -- Name : luminosity
[2020-08-24 07:37:41][DEBUG] : │ Type (eq) : light -- Action (eq): intensity_picker
[2020-08-24 07:37:41][DEBUG] : │ Index : 2 -- Value Type : int -- Access : rw
[2020-08-24 07:37:41][DEBUG] : │ Valeur actuelle : 254
[2020-08-24 07:37:41][DEBUG] : │ Range : ----- -- Range color : -
[2020-08-24 07:37:41][DEBUG] : │ Name: Etat Luminosité -- Type : info -- LogicalID : 2 -- Template Widget / Ligne : /0-- Type de générique : LIGHT_COLOR -- Inverser : 0 -- Icône :  -- Min/Max : 0/255
[2020-08-24 07:37:41][DEBUG] : │ No Repeat pour l'info avec le nom : Etat Luminosité
[2020-08-24 07:37:41][DEBUG] : │ Name: Luminosité -- Type : action -- LogicalID : 2 -- Template Widget / Ligne : default/0-- Type de générique : LIGHT_SET_COLOR -- Inverser : 0 -- Icône :  -- Min/Max : 0/255
[2020-08-24 07:37:41][DEBUG] : └─────────
```
