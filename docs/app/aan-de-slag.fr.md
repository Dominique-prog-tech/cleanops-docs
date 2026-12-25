---
description: "Bien démarrer avec l'application mobile CleanOps : donner l'accès à un collaborateur, se connecter, le menu et le profil."
---

# Bien démarrer avec l'application

Avec l'application CleanOps, vos collaborateurs sur le terrain ont leur planning et leurs ordres de travail sous la
main. Ils enregistrent leurs heures avec un chrono, notent ce que le bureau doit savoir, prennent des photos, notent un
paiement sur place et font signer le bon de livraison par le client. Ils y voient aussi leurs congés et en demandent. Ce qu'ils font dans l'application, vous le voyez
immédiatement dans CleanOps au bureau.

L'application fonctionne sur un iPhone, un iPad et un appareil Android, en néerlandais et en français. Le collaborateur
ne voit que son propre travail et celui de son équipe. L'application n'utilise pas sa position.

| Quoi | Où |
|---|---|
| Le planning du jour et l'ouverture d'un ordre de travail | [Le planning](planning.fr.md) |
| Le chrono, les notes, les photos et le paiement sur place | [L'ordre de travail](werkorder.fr.md) |
| Faire signer le client, envoyer le bon signé, terminer | [Faire signer](laten-tekenen.fr.md) |
| Créer soi-même un ordre de travail, pour soi ou un collègue | [Créer un ordre de travail](werkorder-aanmaken.fr.md) |
| Le solde de congés, les congés enregistrés et demander un congé | [Congés](verlof.fr.md) |
| Chercher un client, avec les données de travail par adresse | [Clients](klanten.fr.md) |
| Son propre temps presté par semaine | [Mes heures](uren.fr.md) |

Vous travaillez au bureau ? Dans la même application, vous suivez l'entreprise en déplacement : voir [L'application pour le bureau](kantoor.fr.md).

## Donner l'accès

Un collaborateur se connecte avec son adresse e-mail et un mot de passe qu'il choisit lui-même. Vous lui donnez accès
sur sa fiche, dans le bloc [Accès à l'app](../medewerkers.fr.md#acces-a-lapp) :

1. Ouvrez le collaborateur et cliquez sur **Donner l'accès…**.
2. Indiquez son adresse e-mail et cliquez sur **Inviter**.
3. Le collaborateur reçoit un e-mail. Il y choisit son mot de passe avec le lien (valable 24 heures) et trouve
   l'application dans l'[App Store](https://apps.apple.com/be/app/cleanops-drain-sewer/id6748907113) ou dans
   [Google Play](https://play.google.com/store/apps/details?id=com.admconcept.cleanops).
4. Il ouvre l'application et se connecte avec son adresse e-mail et son mot de passe.

S'il a oublié son mot de passe, envoyez-lui un lien pour en choisir un nouveau via **Nouveau mot de passe** sur sa
fiche.

## Le menu

Les trois traits en haut à gauche ouvrent le menu : le nom et l'adresse e-mail du collaborateur, **Planning**,
**Congés**, **Clients**, **Mes heures**, **Profil** et en bas **Se déconnecter**.

![Le menu de l'application sur une tablette : en haut Tom Verbeke avec son adresse e-mail, puis Planning, Congés, Clients, Mes heures et Profil, et en bas Se déconnecter](../images/app-menu-fr.png "Le menu"){ width="560" }

## Le profil

Sous **Profil**, le collaborateur choisit :

- l'**Affichage** : comme le **Téléphone**, **Clair** ou **Sombre** ;
- la **Langue** de l'application : comme le **Téléphone**, **Nederlands** ou **Français** ;
- à partir de la version 1.3.3, la **Navigation** : l'application dans laquelle **Itinéraire** ouvre le trajet. **Téléphone** est
  l'application de cartes de l'appareil (sur un iPhone, Plans) ; à côté, **Google Maps** et **Waze**, s'ils sont installés. Si
  aucun des deux ne l'est, il n'y a rien à choisir et le choix n'apparaît pas. Si l'application choisie est désinstallée par la
  suite, Itinéraire s'ouvre de nouveau dans l'application de cartes de l'appareil. L'**Itinéraire du jour dans Google Maps** reste
  toujours Google Maps : Waze ne connaît pas de trajet passant par plusieurs adresses.

**Se déconnecter** le déconnecte. Cela ne vaut que pour cet appareil.

![Le Profil dans l'application : Tom Verbeke avec son adresse e-mail, les choix pour Affichage et Langue, et le bouton Se déconnecter](../images/app-profiel-fr.png "Profil"){ width="560" }

## Toujours la dernière situation

À partir de la version 1.4.23, l'app récupère tout à nouveau quand le collaborateur la rouvre après deux minutes ou plus. La situation précédente
reste affichée jusqu'à la réponse. Ce qu'il était en train de remplir reste en place. Entre-temps, il actualise lui-même en tirant l'écran vers le bas.

Si l'actualisation échoue, il est indiqué par exemple *Mis à jour à 10:15. L'actualisation a échoué.*

## Sans réseau

L'application conserve sur l'appareil le planning d'**aujourd'hui et de demain**, avec chaque ordre de travail de ces
jours, la fiche client de ces clients, **Mes heures** de la semaine et les **Congés**. Cela se fait automatiquement,
chaque fois que le collaborateur ouvre l'application avec du réseau.

Si le réseau tombe, l'application montre ce qu'elle a récupéré en dernier. Une barre en haut indique de quand, par
exemple *Mis à jour à 07:12. CleanOps est injoignable pour le moment.* Tant que l'application réessaie, elle indique
*Actualisation…*. Dès que le réseau revient, la barre disparaît.

**Rechercher** un client demande du réseau. Un client d'aujourd'hui ou de demain s'ouvre aussi sans réseau, avec
**Ouvrir la fiche client** sur l'ordre de travail.

Même sans réseau, le collaborateur peut continuer à travailler : démarrer, mettre en pause et arrêter le **chrono**,
ajouter ou corriger du **temps**, ajouter ou supprimer des **notes**, des **photos** et des **attestations**, compléter le **paiement sur
place** et **terminer** l'ordre de travail. L'application conserve chaque action sur l'appareil et la montre aussitôt,
avec **Pas encore envoyé** en dessous. Dès que le réseau revient, tout part automatiquement vers CleanOps, dans l'ordre
où cela s'est fait, et avec l'heure à laquelle cela s'est fait : un chrono démarré à 7:12 démarre à 7:12, même s'il
n'arrive qu'à 9 heures.

En haut du planning et de l'ordre de travail apparaît alors une bande, par exemple *2 actions pas encore envoyées*.
Un appui dessus affiche la liste, avec le bouton **Envoyer maintenant**.

![L'application sans réseau sur une tablette : à gauche le planning avec en haut la barre Mis à jour à 10:09. CleanOps est injoignable pour le moment. et la bande 1 action pas encore envoyée, à droite l'ordre de travail 900147 avec le chrono en pause et Pas encore envoyé sous le chrono et sous l'enregistrement du temps](../images/app-zonder-bereik-fr.png "Sans réseau"){ width="560" }

!!! warning
    La **signature** du client n'est possible qu'avec du réseau, et seulement quand tout ce qui concerne cet ordre de
    travail est chez CleanOps : le client signe ce que CleanOps a. Ce que l'application montre est l'état à l'heure
    indiquée dans la barre. Ce que le bureau a modifié entre-temps, le collaborateur ne le voit qu'avec du réseau.

### Si CleanOps refuse quelque chose

Si CleanOps refuse une action faite sans réseau (l'ordre de travail a été terminé au bureau entre-temps, par exemple),
la bande devient rouge. La liste indique la raison, avec deux boutons :

- **Réessayer** : envoyer encore une fois, par exemple après une panne.
- **Supprimer** : l'action est abandonnée et n'arrivera jamais chez CleanOps.

Une action de plus de 30 jours ne part plus : vérifiez si elle se trouve déjà dans CleanOps, refaites-la si nécessaire
et supprimez-la.

### Se déconnecter

Celui qui se déconnecte ne laisse rien derrière lui : les données conservées quittent l'appareil. S'il reste quelque
chose dans la liste **Pas encore envoyé**, l'application demande d'abord ce qu'il faut faire : **Voir** (et envoyer),
ou **Se déconnecter et supprimer**. Après la déconnexion, plus personne n'enverra ces actions.

## Questions fréquentes

**Un collaborateur ne parvient pas à se connecter.**
Regardez sur sa fiche le bloc [Accès à l'app](../medewerkers.fr.md#acces-a-lapp). S'il indique *Invité*, il n'a pas
encore choisi son mot de passe : envoyez un nouveau lien avec **Inviter à nouveau**. Si l'accès est révoqué, ou si le
collaborateur est inactif ou retraité, il ne peut pas se connecter.

**Un collaborateur ne voit pas un ordre de travail.**
L'application montre le travail du collaborateur et de son équipe. Vérifiez dans le [planning](../planning.fr.md) que
l'ordre de travail est attribué à lui ou à son équipe ce jour-là.

## Voir aussi

- [Collaborateurs](../medewerkers.fr.md), le bloc Accès à l'app
- [Ordres de travail](../werkorders.fr.md), avec les onglets Temps et Notes
