# Plugin Freebox_OS

<img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/Freebox_OS_icon.png" class="pluginLogo" width="100" />

## Appairage (Authentification)

L'appairage relie Jeedom à la Freebox : la Freebox autorise l'application du plugin, puis les droits d'accès de cette application sont réglés dans Freebox OS. Il est à faire une seule fois, après l'installation du plugin (ou après un changement de Freebox).

> **Prérequis**
>
> - Le Freebox Server doit être en version **{{ site.data.versions.freebox_firmware_min }}** minimum.
> - Jeedom doit avoir un nom (**Réglages → Système → Configuration**, onglet **Général**) : sans nom, l'appairage ne peut pas continuer.
> - Il faut pouvoir accéder à la Freebox pendant l'appairage : la demande d'autorisation est à valider sur l'écran de la Freebox, dans un délai court.

### Ouvrir l'assistant

Sur la page principale du plugin, cliquer sur **Appairage**.

<p><span style="display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-start;box-sizing:border-box;width:130px;height:130px;padding:22px 6px 0;text-align:center;vertical-align:top;background:rgb(232, 232, 234);color:rgb(115, 115, 115)"><i class="fas fa-rss" style="font-size:38px;font-weight:900;line-height:38px;margin-bottom:12px;color:rgb(115, 115, 115) !important"></i><span style="font-size:14px;line-height:18px;color:rgb(115, 115, 115)">Appairage</span></span></p>

### Présentation de l'assistant

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_01.png" alt="Assistant d'appairage" width="700" /></p>

- **Tout en haut** : la barre de progression de l'appairage (verte à la fin, rouge en cas d'erreur).
- **Sous la barre de progression** : le logo de la Freebox à gauche, celui de Jeedom à droite, reliés par des flèches animées dans les deux sens (en rouge de la Freebox vers Jeedom, en vert de Jeedom vers la Freebox). Au milieu des flèches, un cadenas indique l'état de la connexion :
  - **cadenas fermé**, qui passe du rouge au vert : connexion sécurisée (HTTPS) active ;
  - **cadenas ouvert**, qui clignote en orange et se balance : connexion non sécurisée (HTTP), à activer à l'étape **Sécurité**.

<div style="display:flex;flex-wrap:wrap;gap:15px;align-items:flex-start"><figure style="flex:1 1 300px;margin:0;text-align:center"><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_08_HTTP-1.png" alt="En-tête, cadenas ouvert" style="width:100%" /><figcaption><i>Cadenas ouvert : connexion non sécurisée (HTTP)</i></figcaption></figure><figure style="flex:1 1 300px;margin:0;text-align:center"><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_08_HTTPS-1.png" alt="En-tête, cadenas fermé" style="width:100%" /><figcaption><i>Cadenas fermé : connexion sécurisée (HTTPS)</i></figcaption></figure></div>

- **Sous les logos** : les étapes de l'assistant (Accueil, Réglages, Authentification, Droits, Sécurité, Freebox Delta, Scan des équipements, Fin). L'étape en cours est en rouge, les étapes passées en vert.
- **Sous les étapes** : tous les boutons, toujours à la même position : **Précédent** à gauche, au centre le bouton **Documentation** (qui ouvre cette page) avec les boutons propres à l'étape en cours (Sauvegarder, Lancement de l'authentification, Vérification des droits...), **Suivant** à droite.

> En cas de blocage, un triangle orange de danger remplace le cadenas au milieu des flèches : il signale l'étape à corriger avant de pouvoir continuer (Jeedom sans nom, droits obligatoires manquants...).

### Étape 1 : Accueil

Cliquer sur **Suivant** pour commencer.

### Étape 2 : Réglages

<div style="display:flex;flex-wrap:wrap;gap:15px;align-items:flex-start"><figure style="flex:1 1 300px;margin:0;text-align:center"><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_02.png" alt="Réglages" style="width:100%" /><figcaption><i>&nbsp;</i></figcaption></figure><figure style="flex:1 1 300px;margin:0;text-align:center"><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_02_DEBUG.png" alt="Réglages en mode debug" style="width:100%" /><figcaption><i>Log du plugin en mode Debug</i></figcaption></figure></div>

- **IP Freebox** : adresse de connexion de la Freebox _(par défaut : mafreebox.freebox.fr)_.
- **Nom de l'équipement connecté** : le nom de Jeedom, non modifiable ici.
- **Version API de la Freebox** : version de l'API utilisée, non modifiable.
- **Ajouter automatiquement les équipements détectés dans** : objet (pièce) par défaut des équipements créés.
- **Créer l'équipement Air Média** : si la case est cochée, l'équipement Air Média est créé lors de la recherche des équipements _(par défaut : non cochée)_.
  > Le fonctionnement d'AirMedia est vraiment aléatoire : il dépend du player, et beaucoup refusent l'envoi de la Freebox (en particulier les appareils Apple). Voir la [FAQ]({{site.baseurl}}/plugin-freebox_os/fr_FR/faq).

Quand le log du plugin est en mode **Debug** (image de droite), deux champs supplémentaires s'affichent :

- **Nom de l'application Freebox serveur** : nom de l'application déclarée sur la Freebox _(par défaut : Plugin Freebox OS)_.
- **Id de l'application Freebox serveur** : identifiant de cette application _(par défaut : plugin.freebox.jeedom)_.

Boutons :

- **Sauvegarder** : enregistre les réglages. À faire après chaque modification.
- **Reset de la configuration** : remet les réglages par défaut :
  - **IP Freebox** : mafreebox.freebox.fr ;
  - **Nom de l'équipement connecté** : nom actuel de Jeedom (utile si Jeedom a été renommé depuis le dernier appairage) ;
  - **Version API de la Freebox** : version par défaut du plugin ;
  - **Nom de l'application Freebox serveur** : Plugin Freebox OS ;
  - **Id de l'application Freebox serveur** : plugin.freebox.jeedom ;
  - **Connexion sécurisée (HTTPS)** : activée ;
  - le type de box détecté est effacé, il sera relu lors de la recherche des équipements.

  Les valeurs sont enregistrées tout de suite (pas besoin de cliquer sur **Sauvegarder**). L'appairage est conservé : il n'est pas nécessaire de refaire l'authentification. L'objet par défaut, l'option Air Média, les réglages de la Freebox Delta et les équipements ne sont pas modifiés.

> **Jeedom sans nom.** Si Jeedom n'a pas de nom, le champ **Nom de l'équipement connecté** est vide, un triangle de danger s'affiche dans l'en-tête et le message _« Votre Jeedom n'a pas de Nom, il est impossible de continuer l'appairage »_ apparaît : l'appairage est bloqué. Donner un nom à Jeedom (**Réglages → Système → Configuration**, onglet **Général**), puis rouvrir l'assistant.
>
> <p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_02_ERROR.png" alt="Réglages : Jeedom sans nom" width="600" /></p>

### Étape 3 : Authentification

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_03.png" alt="Authentification" width="700" /></p>

Si la Freebox n'est pas encore reliée à Jeedom :

1. Se placer devant la Freebox (ou demander à une personne de s'y placer) : le délai de validation est de quelques secondes.
2. Cliquer sur **Lancement de l'authentification** (bouton orange, sous les étapes).
3. Valider la demande d'autorisation sur l'écran de la Freebox.

L'assistant suit la demande et affiche son état :

| Message | Signification | Que faire |
|---|---|---|
| Vous n'avez pas encore validé l'application sur la Freebox | Demande en attente | Valider sur l'écran de la Freebox |
| Félicitation votre Freebox est maintenant reliée à Jeedom | Autorisation accordée | Cliquer sur **Suivant** |
| Vous n'avez pas validé à temps | Délai dépassé | Relancer l'authentification |
| Vous avez refusé | Demande refusée sur la Freebox | Relancer l'authentification |
| L'application a un token invalide ou a été révoqué | Autorisation supprimée dans Freebox OS | Relancer l'authentification |
| L'association de nouvelles applications est désactivée | Réglage de Freebox OS | Autoriser l'ajout de nouvelles applications dans Freebox OS (gestion des accès), puis relancer l'authentification |

Si la Freebox est déjà reliée, cliquer directement sur **Suivant**.

### Étape 4 : Droits

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_04.png" alt="Droits : tous les droits accordés" width="700" /></p>

L'application du plugin doit avoir des droits d'accès, à régler directement dans Freebox OS :

1. Cliquer sur **Ouvrir Interface Freebox**, se connecter puis ouvrir les **Paramètres de la Freebox**.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_para.png" alt="Paramètres de la Freebox" width="100" /></p>

{:start="2"}
2. Ouvrir la **Gestion des accès** _(ce réglage se trouve dans le mode avancé)_.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_gestion_acces_1.png" alt="Gestion des accès de la Freebox" width="600" /></p>

{:start="3"}
3. Cliquer sur l'onglet **Applications** et choisir l'application déclarée lors de l'installation du plugin _(par défaut : Plugin Freebox OS)_.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/freebox_gestion_acces_2.png" alt="Applications de la Freebox" width="500" /></p>

{:start="4"}
4. Cocher les cases des droits et cliquer sur les boutons **OK**.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/modification_droit.png" alt="Modification des droits d'accès" width="500" /></p>

Vérification :

- Après le clic sur **Ouvrir Interface Freebox**, l'assistant vérifie les droits automatiquement toutes les 5 secondes, pendant 5 minutes au maximum.
- Le bouton **Vérification des droits** lance la vérification à la demande.
- Le tableau indique l'état de chaque droit (**OK** / **NOK**) et un résumé liste les droits obligatoires manquants.
- Quand tous les droits obligatoires sont accordés, le bouton **Suivant** devient visible.
- **Ignorer Vérification des droits** passe à l'étape suivante sans vérification (déconseillé : les fonctions sans droit ne marcheront pas).

Tant qu'il manque un droit obligatoire, un triangle de danger s'affiche dans l'en-tête, le tableau passe en rouge (**NOK**) et le résumé liste les droits manquants.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_04_NOK.png" alt="Droits : droits obligatoires manquants" width="700" /></p>

| Droit | Obligatoire | Utilisé pour |
|---|---|---|
| Accès au contrôle parental (Parental) | Oui | Contrôle parental, gestion réseau |
| Gestion des profils utilisateur (Profile) | Oui | Profils du contrôle parental |
| Modification des réglages de la Freebox (Settings) | Oui | Wifi, système, réseau, afficheur... |
| Gestion de l'alarme et maison connectée (Home) | Oui | Domotique (Freebox Delta) |
| Contrôle de la VM (VM) | Oui | Machines virtuelles |
| Accès aux caméras (Camera) | Oui | Caméras |
| Contrôle du Freebox Player (Player) | Oui | Players |
| Accès au journal d'appels (Calls) | Oui | Téléphone |
| Accès au gestionnaire de téléchargements (Download) | Oui | Téléchargements |
| Accès aux fichiers de la Freebox (Explorer) | Non | Envoi de fichiers Air Média |
| Accès au guide TV (TV) | Non | |
| Programmation des enregistrements (PVR) | Non | |
| Accès à la base de contacts de la Freebox (Contacts) | Non | Contacts du Téléphone |
| Provisionnement des équipements (WDO) | Non | |

> Les droits sont mémorisés par le plugin à cette étape, puis relus à chaque ouverture de session avec la Freebox (démarrage du démon, renouvellement du token) : un droit accordé ou retiré plus tard dans Freebox OS est donc pris en compte.
>
> Lors des recherches d'équipements, ce qui dépend d'un droit refusé n'est pas créé, avec un avertissement dans le log des recherches : Téléphone (Calls), Téléchargements (Download), Players (Player), VM (VM), contrôle parental (Profile et Parental refusés tous les deux), domotique (Home), contacts du Téléphone (Contacts). Sans le droit Explorer, le bouton "Choisir un fichier" d'Air Média n'est pas affiché. Les équipements déjà créés ne sont pas supprimés.
>
> Les droits sont aussi indiqués dans les informations envoyées sur Community (ligne **Droits**).

### Étape 5 : Sécurité

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_05.png" alt="Sécurité : connexion sécurisée active" width="700" /></p>

Cette étape active la connexion sécurisée (HTTPS) entre Jeedom et la Freebox : les échanges sont chiffrés, le jeton de session et les réglages envoyés à la box ne circulent plus en clair sur le réseau. Le certificat de la box est vérifié avec les autorités de certification Freebox (et Iliadbox pour l'Italie) fournies avec le plugin. Free demande à toutes les applications de passer en HTTPS : l'accès en HTTP sera supprimé un jour.

- **Adresse de la Freebox** : adresse saisie à l'étape **Réglages**, rappelée ici.
- **Chiffrer les échanges Jeedom ↔ Freebox** : interrupteur de la connexion sécurisée (HTTPS), enregistré avec le bouton **Sauvegarder**.

Boutons :

- **Tester** : teste la connexion sécurisée sans rien enregistrer et affiche le résultat : adresse testée, certificat de la box, autorité qui l'a émis, date de fin de validité, modèle de la box et temps de réponse. En cas d'échec, l'erreur est affichée avec un conseil. Le détail est aussi accessible via **Détails de la connexion sécurisée**, en bas de la fenêtre.
- **Sauvegarder** : enregistre le choix. Pour l'activation, la connexion est d'abord testée : elle n'est activée que si le test réussit. Si le démon tourne, il est relancé pour rouvrir la connexion avec la Freebox.
- **Lancer Diagnostic** : ouvre le diagnostic du plugin pour aller plus loin en cas de souci.

Quand la connexion sécurisée est active, le test est lancé automatiquement à l'ouverture de l'étape : le bandeau vert _« Connexion sécurisée OK : certificat de la Freebox vérifié »_ et les informations du certificat s'affichent sans cliquer sur **Tester**.

#### Recommandations de sécurité de la box

En plus du chiffrement, cette étape affiche un état des principaux réglages de sécurité de la Freebox, avec pour chacun un conseil et, si besoin, un bouton pour appliquer la correction directement depuis l'assistant :

- **Accès distant & connexion sécurisée** : accès distant en HTTPS uniquement _(conseillé : HTTPS uniquement, ou désactivé s'il ne sert pas)_.
- **VPN** : serveurs VPN ouverts. Conseil : n'en garder qu'un seul ouvert (WireGuard de préférence), fermer les autres (OpenVPN routé et bridge, IPsec IKE et NAT-T, WireGuard, PPTP). Le bouton **Voir la liste** déplie les serveurs et chaque bouton **Fermer VPN...** ferme celui choisi.
- **Pare-feu IPv6** _(conseillé : activé)_.
- **FTP** _(conseillé : fermé)_.
- **BitTorrent** _(conseillé : fermé s'il ne sert pas)_.
- **DMZ** _(conseillé : désactivée)_.
- **UPnP IGD** _(conseillé : désactivé, sauf besoin : consoles, jeux)_.
- **Redirections de ports** _(conseillé : aucune, sauf besoin précis)_.

> Ces recommandations sont des conseils : le plugin ne modifie rien sans votre action. Chaque bouton (Désactiver le pare-feu IPv6, Ouvrir/Fermer..., Activer l'UPnP IGD...) agit sur la Freebox immédiatement.

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_05_NON_SAFETY.png" alt="Sécurité : connexion non sécurisée" width="700" /></p>

Quand la connexion n'est pas chiffrée (HTTP), le cadenas de l'en-tête reste ouvert (un triangle de danger peut le remplacer), l'interrupteur **Chiffrer les échanges** est décoché et le bandeau bleu indique _« Connexion non chiffrée (HTTP). Activez le chiffrement puis Sauvegarder pour sécuriser les échanges avec la Freebox »_.

> Par défaut, la connexion sécurisée est activée pour une nouvelle installation et après un **Reset de la configuration**. Après une mise à jour du plugin, la connexion reste en HTTP jusqu'à ce qu'elle soit activée dans cette étape. Il n'est pas nécessaire de refaire l'authentification : ouvrir l'assistant, aller à l'étape **Sécurité**, activer la connexion puis fermer la fenêtre.
>
> Le chiffrement demande un peu plus de temps à chaque échange avec la Freebox : quelques millisecondes par requête sur le réseau local, ce qui peut rallonger légèrement les actualisations et la recherche des équipements. Le temps de réponse mesuré est affiché après le test.
>
> Le certificat est établi pour le nom de la box : avec une adresse IP (ex. 192.168.1.254) dans **IP Freebox**, la vérification échoue. Utiliser l'adresse **mafreebox.freebox.fr**.
>
> L'état de la connexion sécurisée est aussi affiché dans la fenêtre **Santé** du plugin et dans les informations envoyées sur Community.
>
> Si la connexion sécurisée est active et que l'adresse saisie à l'étape **Réglages** ne permet pas de vérifier le certificat (adresse IP par exemple), le plugin repasse en HTTP lors de la sauvegarde et un message l'indique.

### Étape 6 : Freebox Delta

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_06.png" alt="Freebox Delta" width="700" /></p>

> Cette étape n'apparaît qu'avec une Freebox Delta : pour les autres box, l'assistant passe directement à l'étape suivante.

- **Actualisation Globale des Tiles** : si la case est cochée, l'actualisation des équipements domotiques (tiles) est faite de façon globale.
  > Il est conseillé de désactiver cette option si vous avez des volets sous protocole IO.
- **Pièces** : le tableau liste les pièces déclarées dans la Freebox. Pour chacune, choisir l'objet Jeedom où ranger ses équipements domotiques. Avec **Objet par défaut du plugin**, ils vont dans l'objet choisi à l'étape Réglages.
  > Le choix s'applique aux équipements créés lors des prochains scans des Tiles : les équipements déjà créés ne sont pas déplacés.
- Cliquer sur **Sauvegarder** pour prendre en compte les changements.

### Étape 7 : Scan des équipements

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_07.png" alt="Scan des équipements" width="700" /></p>

Chaque carte lance une recherche : cliquer n'importe où sur la carte ou sur son bouton.

- **Scan des équipements standards** : équipements système de la Freebox (système, Wifi, réseau, disques, téléphone, players...).
- **Scan des Contrôles parentaux** : un équipement par profil du contrôle parental.
- **Scan des Tiles** : équipements domotiques _(uniquement sur la Freebox Delta : la carte est grisée sur les autres box)_.

Une fois la recherche terminée, la carte devient grise et la barre de progression avance. Les scans peuvent être faits dans n'importe quel ordre, puis cliquer sur **Suivant**.

> Les scans peuvent aussi être relancés plus tard depuis la page principale du plugin.

### Étape 8 : Fin

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_08.png" alt="Appairage terminé" width="700" /></p>

L'appairage est terminé : la Freebox et Jeedom sont reliés par des signes =, avec au milieu le cadenas de la connexion : fermé en HTTPS, ouvert en HTTP. Cliquer sur **Fermer** pour fermer la fenêtre. Le démon du plugin démarre automatiquement si sa gestion automatique est activée.

<div style="display:flex;flex-wrap:wrap;gap:15px;align-items:flex-start"><figure style="flex:1 1 300px;margin:0;text-align:center"><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_08_HTTP-2.png" alt="Fin, connexion non sécurisée" style="width:100%" /><figcaption><i>Connexion non sécurisée (HTTP) : cadenas ouvert</i></figcaption></figure><figure style="flex:1 1 300px;margin:0;text-align:center"><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/appairage_08_HTTPS-2.png" alt="Fin, connexion sécurisée" style="width:100%" /><figcaption><i>Connexion sécurisée (HTTPS) : cadenas fermé</i></figcaption></figure></div>

### Problème d'appairage

En cas de problème, passer le log du plugin en mode **Debug** et fournir le log **Freebox_OS** sur le forum. Chaque étape de l'assistant y est indiquée :

```
0001|[2027-01-01 15:37:22] INFO  ──────────▶︎ Étape : setting
0002|[2027-01-01 15:37:22] INFO  ───▶︎ Nom API : Plugin Freebox OS
0003|[2027-01-01 15:37:22] INFO  ───▶︎ IP : mafreebox.freebox.fr
0004|[2027-01-01 15:37:22] INFO  ───▶︎ Id API : plugin.freebox.jeedom
0005|[2027-01-01 15:37:22] INFO  ───▶︎ Création de l'équipement Air Média : OK
0006|[2027-01-01 15:37:22] INFO  ───▶︎ Nom de votre Jeedom : JAG Jeedom-VM2
0007|[2027-01-01 15:37:22] INFO  ───▶︎ Objet par défaut : 16
0008|[2027-01-01 15:37:22] INFO  ───▶︎ Version API Freebox : v16
0009|[2027-01-01 15:37:23] INFO  ──────────▶︎ Étape : authentification
0010|[2027-01-01 15:37:24] INFO  ──────────▶︎ Étape : rights
0011|[2027-01-01 15:37:24] DEBUG  OK  [Freebox Password]
0012|[2027-01-01 15:37:24] DEBUG  [get Freebox Open Session Data] : OK - Droits : parental OK, contacts OK, explorer OK, tv OK, wdo OK, downloader OK, profile OK, camera OK, settings OK, calls OK, home OK, pvr OK, vm OK, player OK
0013|[2027-01-01 15:37:24] INFO  ───▶︎ Les droits sont OK
0014|[2027-01-01 15:37:25] INFO  ──────────▶︎ Étape : security
0015|[2027-01-01 15:37:25] DEBUG  [Freebox Request Connexion] : GET sur l'adresse : https://mafreebox.freebox.fr/api/v16/fw/incoming/
0016|[2027-01-01 15:37:25] DEBUG  [Freebox Request Result] : 
0017|[2027-01-01 15:37:25] DEBUG  [Freebox Request Connexion] : GET sur l'adresse : https://mafreebox.freebox.fr/api/v16/connection/ipv6/config/
0018|[2027-01-01 15:37:25] INFO  ───▶︎ Connexion sécurisée : OK
0019|[2027-01-01 15:37:25] DEBUG  [HTTPS] GET https://mafreebox.freebox.fr/api_version ───▶︎ HTTP 200 (10 ms)
0020|[2027-01-01 15:37:25] DEBUG  [Freebox Request Result] :
0021|[2027-01-01 15:37:25] DEBUG  [Freebox Request Connexion] : GET sur l'adresse : https://mafreebox.freebox.fr/api/v16/ftp/config/
0022|[2027-01-01 15:37:25] INFO  ───▶︎ Test de la connexion sécurisée : OK
0023|[2027-01-01 15:37:25] DEBUG  [Freebox Request Result] :
0024|[2027-01-01 15:37:25] DEBUG  [Freebox Request Connexion] : GET sur l'adresse : https://mafreebox.freebox.fr/api/v16/downloads/
0025|[2027-01-01 15:37:25] DEBUG  [Freebox Request Connexion] : GET sur l'adresse : https://mafreebox.freebox.fr/api/v16/fw/dmz/
0026|[2027-01-01 15:37:25] DEBUG  [Freebox Request Result] : {"success":true,"result":{"enabled":false,"ip":""}}
0027|[2027-01-01 15:37:25] DEBUG  [Freebox Request Connexion] : GET sur l'adresse : https://mafreebox.freebox.fr/api/v16/upnpigd/config/
0028|[2027-01-01 15:37:25] DEBUG  [Freebox Request Result] : {"success":true,"result":{"enabled":false,"version":1}}
0029|[2027-01-01 15:37:25] DEBUG  [Freebox Request Connexion] : GET sur l'adresse : https://mafreebox.freebox.fr/api/v16/fw/redir/
0030|[2027-01-01 15:37:25] INFO  ──────────▶︎ Étape : room
0031|[2027-01-01 15:37:25] INFO  ┌── Recherche des équipements (box) : détails dans le log Freebox_OS_EQ
0032|[2027-01-01 15:37:25] INFO  ───▶︎ Cron Global Titles ACTIVATION : NOK
0033|[2027-01-01 15:37:25] INFO  └── Fin de la recherche des équipements (box)
0034|[2027-01-01 15:37:25] INFO  ──────────▶︎ Étape : scan
0035|[2027-01-01 15:37:25] INFO  ───▶︎ Compatibilité avec la partie domotique : NOK
0036|[2027-01-01 15:37:26] INFO  ──────────▶︎ Étape : end
```

<p><img src="{{site.baseurl}}/plugin-freebox_os/{{site.img}}/debug_log.png" alt="Activation du log en debug" width="600" /></p>
