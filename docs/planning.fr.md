---
description: "Le planning de CleanOps : répartir les ordres de travail entre collaborateurs et jours, sur le tableau ou dans la liste, avec tournée."
---

# Planning

Dans le planning, vous répartissez le travail entre vos collaborateurs et sur les jours de la semaine. Vous voyez les
mêmes ordres de travail de deux façons : sur le **tableau de planning**, vous les glissez vers un autre jour ou un
autre collaborateur, et dans la **liste du planning**, vous en attribuez plusieurs à la fois, vous ouvrez l'itinéraire
du jour d'un chauffeur et vous imprimez le planning.

![Le tableau de planning de la démo : une semaine avec une ligne par collaborateur dans sa couleur, à gauche le travail sous Encore à planifier, en haut de chaque carte planifiée le numéro de téléphone du client et OK ou NOK, en haut à droite le bouton Nouvel ordre de travail](images/planning-bord-fr.png "Tableau de planning")

## Ouvrir l'écran

Dans le menu de gauche, sous **Travail**, cliquez sur **Planning**. Le tableau de planning s'ouvre sur la semaine en
cours, le samedi et le dimanche sur la semaine suivante. Avec **Vue liste** en haut à droite, vous passez à la liste
du planning, avec **Tableau de planning** vous revenez.
L'explication du tableau de planning se trouve derrière le **ⓘ** à côté du titre : un clic l'ouvre, un second clic la
referme, pour que le tableau prenne la hauteur de l'écran.

Le tableau de planning montre d'un coup d'œil ce qui reste à faire : le travail exécuté reste sur son jour, en vert et
avec un ✓, et le travail ouvert sur un jour déjà passé porte **Non exécuté**. La liste du planning ne montre par défaut
que le travail encore à faire ; avec le filtre **Statut**, vous voyez aussi le travail exécuté et facturé.

## Un client au téléphone : Nouvel ordre de travail

Lorsqu'un client vous appelle, vous notez la demande tout en gardant le tableau de planning sous les yeux. Cliquez en haut à
droite sur **Nouvel ordre de travail**. Un panneau s'ouvre à droite, la semaine reste à côté et le curseur est déjà dans le
champ de recherche. Vous pouvez changer de semaine entre-temps pour voir ce qui convient. Sur un écran de 1700 pixels de large
au maximum, la colonne **Encore à planifier** et l'explication du haut disparaissent pendant ce temps, pour que la semaine reste lisible.

![Le tableau de planning avec à droite le panneau Nouvel ordre de travail : Type de client, Nom, Téléphone ou GSM, E-mail, Rue, Tarif, Description, Instructions au collaborateur et Matériel à emporter](images/planning-paneel-fr.png "Nouvel ordre de travail")

1. **Le client** — tapez un nom, un numéro de téléphone ou un numéro de client et cliquez sur le client. Un numéro se trouve
   quelle que soit sa notation : *0478 12 34 56* et *+32 478 12 34 56* trouvent le même client. Si le client n'existe pas encore,
   cliquez sur **Nouveau client :** suivi de ce que vous avez tapé (voir [Un nouveau client](#un-nouveau-client)).
2. **Où** — l'adresse est déjà choisie : la seule adresse d'exécution du client, sinon son adresse principale. Choisissez-en une
   autre, ou ajoutez-en une avec **Nouvelle adresse d'exécution**. S'il s'agit d'un nouveau client et que le chantier se trouve
   ailleurs, décochez **Le chantier est à cette adresse** et remplissez l'adresse du chantier. Le client garde sa propre adresse.
3. **Travail** — choisissez le service sous **Tarif** : CleanOps complète la description, la quantité, le prix, le code TVA et la
   durée prévue. Vous adaptez ici la **Quantité** et le **Prix unitaire**. Sans tarif, c'est possible aussi. La **Description** est
   obligatoire et compte 150 caractères au maximum. De quoi il s'agit exactement, vous l'écrivez dans **Instructions au
   collaborateur**. C'est ce que lit le chauffeur. Sous **Matériel à emporter**, vous cochez ce que l'équipe doit emporter ; cela
   figure dans **Remarques matériel** sur l'ordre. **Durée prévue (heures)** indique combien de temps le travail prend normalement :
   *1,5* vaut une heure et demie. Si vous ne la connaissez pas, laissez le champ vide. Sous **Volume estimé (m³)**, vous indiquez combien
   d'eaux usées vous attendez, par exemple pour une grande fosse. Ce n'est pas obligatoire : remplissez-le seulement s'il s'écarte de
   l'habitude. Il figure alors sur le planning et chez le chauffeur, et pas sur la facture. Si le tarif a un
   [collaborateur préféré](beheer/tarieven.fr.md#modifier-ou-creer-un-tarif), il est déjà choisi sous **Planifier maintenant** ; vous
   pouvez choisir quelqu'un d'autre.
4. **Quand** — cochez **Urgent** si le travail doit se faire au plus vite : l'ordre reçoit alors une étiquette rouge et figure
   en haut de **Encore à planifier**. Cochez **À confirmer** si vous réservez une place mais que le client doit encore répondre
   (voir [À confirmer](#a-confirmer)). Si vous avez convenu d'une heure avec le client, choisissez *Avant*, *Entre*, *Après*
   ou *À* dans **Heure convenue** et indiquez l'heure (pour *Entre*, aussi la seconde s'il y en a une). *À* est une heure fixe : l'équipe doit être là exactement à cette heure. L'ordre reçoit alors la partie
   de journée *selon l'heure*. Si vous avez convenu d'un créneau, indiquez la première heure et cliquez sur **2 h** ou **3 h** : à partir
   de *9:00*, **2 h** donne *entre 9:00 et 11:00*. Par défaut, l'ordre va dans **Encore à planifier**. Cochez **Planifier maintenant** pour choisir le **Jour**, la
   **Partie de la journée** et le **Collaborateur**. Le jour est celui d'aujourd'hui, ou le premier jour de la semaine affichée
   sur le tableau si elle est encore à venir. Si vous laissez le collaborateur vide, l'ordre figure ce jour-là sur la ligne
   **(non attribué)**. Si le client connaît déjà le rendez-vous, cochez aussi **Client averti (OK)** : la carte est alors tout de
   suite sur **OK** (voir [Client averti](#client-averti)).
5. **Enregistrer** — le panneau se ferme, vous restez sur le planning et un message indique où se trouve l'ordre. S'il se trouve
   dans une autre semaine, le tableau va à cette semaine.

Pendant que vous remplissez, CleanOps indique ce que vous devez savoir :

- le client est **bloqué** : vous pouvez continuer normalement ;
- le client ou l'adresse n'accepte **pas de nouvelles missions**, le jour est **déjà passé**, ou le collaborateur est **en congé**
  ce jour-là : à l'enregistrement, CleanOps demande d'abord *Enregistrer quand même ?* ;
- le jour est un **jour férié ou de fermeture** : vous pouvez continuer normalement ;
- l'adresse est **difficilement ou pas accessible** certains jours ;
- des **contrats sont en cours** à cette adresse, avec un lien vers chaque contrat.

Si vous avez besoin d'un autre champ, comme le code TVA ou la remarque interne, cliquez chez un client existant sur **Tous les champs…**. Vous passez à
l'[écran complet](werkorders.fr.md#un-nouvel-ordre-de-travail), et ce que vous avez déjà rempli vous suit.

Si vous quittez l'écran alors que le panneau contient du texte, CleanOps demande d'abord confirmation. **Nouvel ordre de travail**
n'apparaît qu'avec le droit de modifier les ordres de travail, et un nouveau client ou une nouvelle adresse demande aussi le droit de
modifier les clients.

### Un nouveau client

| Champ | Explication |
|---|---|
| Type de client * | **Particulier** ou **Entreprise**. |
| Nom * | Ce que vous avez tapé dans le champ de recherche s'y trouve déjà. |
| Téléphone ou GSM | Peut rester vide. Un seul numéro : un numéro de GSM va dans **GSM**, un autre dans **Téléphone**. Un numéro du pays de votre entreprise (fiche d'entreprise) est enregistré sans indicatif de pays, un numéro d'un autre pays avec (p. ex. *+31 6 12345678*). |
| Langue * | La langue des documents pour ce client. |
| E-mail | Peut rester vide. Une adresse invalide empêche l'enregistrement. |
| Numéro de TVA | Uniquement pour une entreprise, et il peut rester vide. Avec **Rechercher**, CleanOps montre ce que la BCE sait, et vous reprenez le nom et l'adresse. |
| Rue *, N°, Code postal *, Commune * | L'adresse du client. Le pays est celui de votre [fiche d'entreprise](beheer/bedrijfsfiche.fr.md#identite-et-adresse) ; vous choisissez un autre pays sur la fiche client. |
| Délai de paiement * | N'apparaît que si la [fiche d'entreprise](beheer/bedrijfsfiche.fr.md#nouveaux-clients) n'a pas de délai de paiement par défaut. |

À l'enregistrement, CleanOps vérifie si le client existe peut-être déjà : d'après son téléphone, son numéro de TVA, et son nom avec le
code postal. Si un message apparaît, cliquez sur **Utiliser celui-ci**, ou sur **Non, créer un nouveau client**. Ce que vous avez
rempli sur le travail reste en place.

!!! warning "Une entreprise sans numéro de TVA"
    Un tel client reçoit sur sa fiche l'étiquette **Fiche à compléter**. CleanOps ne crée de facture pour lui qu'une fois le numéro
    rempli.

## Le tableau de planning

- **La semaine** — choisissez une semaine avec **◀ Semaine précédente** et **Semaine suivante ▶** ;
  **Aujourd'hui** vous ramène à la semaine en cours. La case **Week-end** affiche le samedi et le dimanche. Si du
  travail est planifié un jour de week-end, ce jour est toujours affiché.
- **Les lignes** — en haut, **(non attribué)** : le travail avec une date mais sans collaborateur. En dessous, une
  ligne par collaborateur, dans l'ordre de la [liste des collaborateurs](medewerkers.fr.md). Un collaborateur qui n'est
  plus actif ou qui est pensionné n'a une ligne que si du travail est planifié pour lui cette semaine-là.
- **La couleur** — le nom du collaborateur apparaît dans sa couleur de planning. Vous la choisissez sur la
  [fiche collaborateur](medewerkers.fr.md#longlet-fiche).
- **Le véhicule** — si le collaborateur a un véhicule fixe, sa plaque figure sous son nom. Vous le choisissez aussi
  sur la fiche collaborateur. Un autre véhicule pour un jour ou une période se choisit sur le tableau même : voir
  [Le véhicule du jour](#le-vehicule-du-jour).
- **Encore à planifier** — à gauche se trouve le travail qui n'a pas encore de date planifiée, avec leur nombre. Chaque carte
  montre le numéro, les étiquettes **urgent** et **à confirmer** et l'heure convenue s'il y en a, le client, l'adresse, le numéro de téléphone ou de
  GSM, la description et le volume estimé (par exemple *12 m³*) s'il est rempli. Les ordres urgents figurent en haut. Le crayon ✎ à côté du numéro ouvre la fiche de l'ordre de
  travail, comme sur le tableau ; un clic sur la carte elle-même la choisit pour la planifier.
- **L'affichage** — avec **Par collaborateur**, **Par jour** et **Heures**, à côté de la case Week-end, vous choisissez la
  disposition du tableau. Votre navigateur retient ce choix. Les trois affichages montrent le même ordre ; voir
  [Par jour](#par-jour) et [Heures](#heures).
- **Le défilement** — seul le tableau défile, vers le bas et sur le côté. Les boutons de semaine et **Encore à planifier**
  restent en place, et dans le tableau, les jours restent en haut et les noms à gauche. Vous glissez ainsi une carte depuis
  **Encore à planifier** jusqu'en bas d'une longue colonne ; arrivé au bord du tableau avec la carte, le tableau suit. **Encore à
  planifier** défile lui-même si la liste est longue.

Si un **jour férié** ou un **jour de fermeture** de votre entreprise tombe dans la semaine, son nom figure sous la date, avec une
pastille dans la couleur du jour férié, comme sur le [tableau des équipes](ploegen.fr.md). Dans l'affichage **Par jour**, le nom
figure à côté de la date. Le tableau ne vous bloque pas : un ordre de travail un jour férié reste en place, mais vous voyez
désormais qu'il s'agit d'un jour férié. Si les jours fériés légaux n'ont pas pu être récupérés, un message au-dessus du tableau
indique que seuls les jours de fermeture sont affichés.

### Par jour

Dans l'affichage **Par jour**, les jours figurent en haut et, en dessous, une colonne par collaborateur pour chaque jour, avec
le travail l'un sous l'autre. Ce sont les mêmes cases que dans **Par collaborateur** : glisser, choisir et cliquer, **À la fin**,
les congés, les blocs et l'itinéraire du jour fonctionnent de la même façon. Chaque jour commence par une ligne plus épaisse.

La colonne **(non attribué)** n'apparaît que s'il y a cette semaine du travail sans collaborateur. Si les colonnes ne tiennent
pas à l'écran, le tableau défile sur le côté ; en décochant **Week-end**, il y a moins de colonnes.

### Heures

L'affichage **Heures** montre à quelle heure chaque travail commence et combien de temps il dure. Vous voyez ainsi où il reste du
temps libre, qui arriverait trop tard et qui a trop de travail.

![L'affichage Heures du tableau de planning pour un jour : une colonne par collaborateur avec au-dessus le temps planifié et le temps disponible, sur la grille horaire les ordres de travail en blocs avec leur heure de début, un déchargement, et le temps libre entre eux](images/planning-uren-fr.png "Heures, un jour")

- **Jour** montre tous les collaborateurs côte à côte. Vous choisissez le jour avec les boutons à côté de **Jour** et **Semaine**.
- **Semaine** montre toute la semaine des collaborateurs que vous choisissez dans le champ à côté. Votre navigateur retient ce choix.

![L'affichage Heures avec Semaine : les jours de la semaine côte à côte pour le collaborateur choisi, chacun avec le temps planifié et le temps disponible](images/planning-uren-week-fr.png "Heures, une semaine")

**Comment l'heure est calculée.** CleanOps part du début de la journée de travail et suit l'[ordre de la
journée](#lordre-dans-une-journee). Un travail commence dès que le précédent est terminé, avec la marge entre les deux. Si une heure ou un
créneau est convenu, le travail ne commence jamais plus tôt : l'équipe attend. Le début et la fin de la journée de travail et la marge
se règlent sur la [fiche d'entreprise](beheer/bedrijfsfiche.fr.md#planning-avec-heures).

!!! info "L'heure est un calcul, pas un rendez-vous"
    L'heure sur un bloc n'est enregistrée nulle part. Si l'ordre ou la durée prévue change, les heures suivent. Ce que vous avez convenu
    avec le client, vous l'indiquez sous [Heure convenue](#un-client-au-telephone-nouvel-ordre-de-travail) ou sur la fiche de l'ordre.

**Sur un bloc** figurent l'heure de début, la description, le client avec la commune, le volume estimé s'il est rempli (par exemple *12 m³*) et
l'heure convenue. Plus le travail est long, plus le bloc est haut. Un bloc court ne peut pas tout montrer : pointez-le pour voir le reste.

| Signe | Signification |
|---|---|
| **+** et une durée, en rouge | L'équipe arrive avec ce retard sur le rendez-vous. |
| **!** | Urgent. |
| **?** | À confirmer. |
| ✗ | Non exécuté : planifié sur un jour déjà passé. |
| 📌 | Date fixe. |
| Bord en pointillés, avec *durée non remplie* | La durée prévue est vide. Le travail compte pour 1 heure. |

**Au-dessus de chaque colonne** figure le temps planifié par rapport au temps disponible, par exemple *7 h 15 sur 10 h*. En rouge figure ce
qui ne convient pas :

- **de trop** — le travail continue après la fin de la journée ;
- **en retard** — l'équipe arrive après l'heure convenue ou après le créneau. Si elle arrive dans le créneau, c'est bon, même si le travail
  lui-même dure plus longtemps ;
- **en même temps** — le collaborateur doit accompagner un travail comme collègue alors qu'il a son propre travail.

Ce sont des avertissements : ils ne bloquent rien.

**Le temps libre** figure comme *libre 2 h* sur la grille. Glissez un ordre à cet endroit, ou choisissez-le d'un clic puis cliquez sur le
temps libre : il prend cette place dans l'ordre. Lâché sur un autre bloc, il se place avant, comme dans les autres affichages. Dans
**Jour**, vous glissez un ordre sur un autre bouton de jour pour passer à ce jour.

**Les heures disponibles d'un jour** se modifient d'un clic sur le nom au-dessus de la colonne : remplissez **De** et **À**. Elles ne valent
que pour ce collaborateur et ce jour ; vide, c'est la journée normale. Les heures différentes figurent sous le nom.

![La fenêtre Heures disponibles avec le nom et le jour, et les champs De et À](images/planning-beschikbare-uren-fr.png "Heures disponibles")

Si quelqu'un est en congé toute la journée, la colonne est grise et indique **absent**. Pour une demi-journée de congé, la colonne reste
ouverte : vérifiez vous-même s'il s'agit du matin ou de l'après-midi, et adaptez au besoin les heures disponibles.

### Un ordre de travail sur le tableau

Chaque carte montre en haut le GSM du client (sans GSM : le numéro de téléphone comme sur le bon de travail), la partie de journée et le rendez-vous horaire (par exemple *Matin* ou
*Entre 13:00 et 15:00*), le client avec le code postal et la commune, la description et le type de travail (par exemple *vetput +/- 3 T*)
— ce dernier seulement s'il dit autre chose que la description. Si vous avez rempli un volume estimé, il figure en dessous, par exemple *12 m³*. Un ordre urgent porte l'étiquette rouge **urgent**,
jusqu'à son exécution. Si l'équipe doit repasser pour le même bon de travail, l'ordre porte l'étiquette orange **retour** :
glissez-le vers le jour de la deuxième visite. Cette étiquette reste aussi jusqu'à l'exécution.
Si vous attendez encore la réponse du client, l'ordre porte **à confirmer**. Si vous pointez une carte, vous voyez aussi le numéro de
l'ordre de travail, le chantier, le type de travail, la durée prévue et les signaux.

| Signe | Signification |
|---|---|
| 📌 | Date fixe — ne pas déplacer. |
| ↩ | Peut être exécuté plus tôt. |
| ⇅ | Placé à la main : l'ordre reste là où le planificateur l'a mis, même devant une partie de journée plus tôt. Cliquez dessus pour le remettre sur sa partie de journée. |
| ✎ | Ouvre la fiche de l'ordre de travail. Avec **← Planning**, vous revenez à la même semaine. |
| ✓ | Exécuté : l'ordre de travail est à facturer ou facturé. |
| OK / NOK | Le client connaît-il le rendez-vous ? Cliquez pour changer. Voir [Client averti](#client-averti). |

Le bord gauche de la carte en dit plus sur l'ordre :

- **bleu-vert** — planifié ;
- **orange** — le statut est encore *Encodé* ;
- **rouge** — le client est bloqué ;
- **vert** — exécuté. La carte est aussi un peu plus pâle et reste en place : vous ne pouvez pas la déplacer, et si
  vous lâchez un autre ordre dessus, celui-ci va sur sa partie de journée ce jour-là.

Une carte qui porte un **Non exécuté** rouge est planifiée sur un jour déjà passé et pas encore exécutée. Déplacez-la
vers un nouveau jour, ou indiquez la date sous **Exécuté** sur la fiche de l'ordre si le travail a bien été fait.

Si un ordre porte le code d'un collaborateur qui ne figure plus dans la liste, il se trouve sous **(non attribué)**,
avec ce code en italique en dessous.

### Les collègues sur le tableau

Si des [collègues](werkorders.fr.md#collegues) figurent sur un ordre de travail, l'ordre reste comme toujours dans la ligne du
collaborateur. Dans la ligne de chaque collègue figure ce jour-là une carte blanche **avec** suivie du nom du collaborateur,
avec le client, le code postal et la commune en dessous. Vous voyez ainsi que le collègue est occupé ce jour-là.

- Une carte *avec* ne se glisse pas. Déplacez l'ordre dans la ligne du collaborateur : les cartes des collègues suivent.
- Un clic sur la carte choisit l'ordre, comme une carte ordinaire. Si vous avez déjà choisi un ordre, le clic le place
  dans la case du collègue.
- Si vous glissez l'ordre vers la ligne d'un collègue, il devient le collaborateur et n'est plus collègue. Les autres
  collègues restent.

### À confirmer

Vous avez proposé un jour au client, par exemple dans un e-mail, et vous attendez encore sa réponse ? Placez déjà l'ordre sur ce jour
et cochez **À confirmer**, dans le panneau **Nouvel ordre de travail** ou sur la
[fiche de l'ordre](werkorders.fr.md#les-cases-a-cocher). La place est alors réservée, et la carte porte l'étiquette orange
**à confirmer**. Dans la liste du planning, elle figure à côté du client ; elle figure aussi sur le planning imprimé et sur le bon de travail.

Quand le client répond, ouvrez la fiche avec le crayon ✎ et décochez la case. Elle ne se décoche pas d'elle-même. Sur du travail
exécuté, le planning n'affiche pas l'étiquette.

C'est autre chose que **OK** et **NOK** ci-dessous : ceux-ci indiquent si le client sait quand l'équipe passe.

### Client averti

En bas à droite de chaque carte planifiée figure **NOK** (rouge) ou **OK** (vert) : le client sait-il quand l'équipe passe ?
Si vous avez téléphoné ou écrit au client, cliquez sur **NOK** et il devient **OK**. Un clic sur **OK** le remet sur **NOK**.
Vous voyez ainsi d'un coup d'œil qui vous devez encore prévenir.

- Si vous déplacez l'ordre vers un autre jour, ou si la partie de journée ou l'heure convenue change, l'étiquette repasse
  d'elle-même sur **NOK** : le client ne connaît alors que l'ancien rendez-vous. Un autre collaborateur le même jour ne
  change rien.
- Sur la fiche de l'ordre de travail, c'est la case **Client averti**. Si vous y changez le jour et cochez la case en même
  temps, elle reste cochée : vous avez annoncé le nouveau rendez-vous au client.
- Pour un nouvel ordre, vous le réglez déjà avec **Client averti (OK)** sous **Planifier maintenant**, ici dans le panneau et dans
  l'[application](app/kantoor-werkorders.fr.md). Sans jour, ce n'est pas possible : il n'y a pas encore de rendez-vous.
- Le travail sans jour (**Encore à planifier**) et le travail exécuté ne portent pas d'étiquette.
- Qui peut seulement consulter le tableau voit l'étiquette mais ne peut pas cliquer dessus.

### L'ordre dans une journée

Dans une journée, les ordres d'un collaborateur figurent dans l'ordre où ils seront exécutés :

- **par partie de journée**, dans l'ordre des [Parties de la journée](beheer/tijdsdelen.md) (par exemple **Premier travail**,
  **Matin**, **Journée entière**, **Après-midi**). Pour une partie **selon l'heure** (par exemple **Autre**), c'est l'heure
  du rendez-vous qui compte, et sans rendez-vous midi ;
- **pour la même partie de journée**, par code postal ;
- **ce qui est placé à la main** (⇅) reste à l'endroit où le planificateur l'a mis. Un nouvel ordre vient après le
  dernier ordre placé à la main dont la partie de journée est plus tôt ou la même.

Vous choisissez la partie de journée sur la [fiche de l'ordre de travail](werkorders.fr.md#planification-et-execution). Vous modifiez aussi l'ordre d'une journée dans l'[application](app/weekplanning.fr.md#modifier-lordre-dune-journee).

### Déplacer du travail

- **Vers un autre jour ou un autre collaborateur** — glissez la carte vers cette case. Le statut suit comme sur la
  fiche : avec une date et un collaborateur, l'ordre devient *Planifié*.
- **Devant un autre ordre** — lâchez la carte *sur* cette autre carte. Il est alors placé à la main (⇅).
- **Remettre à sa partie de journée** — lâchez la carte dans l'espace vide du jour, ou cliquez sur ⇅ sur la carte. La place manuelle disparaît.
- **À la fin de la journée** — pendant que vous glissez (ou après avoir choisi une carte), la case **↓ À la fin** figure
  sous le travail de chaque jour. Lâchez-y la carte, ou cliquez dessus : l'ordre vient après le dernier ordre de ce jour.
- **Sans souris** — cliquez une carte : en haut apparaît *Ordre … choisi*. Cliquez ensuite une autre carte ou un
  endroit vide d'un jour. **Annuler** ne choisit rien.
- **Revenir sur un déplacement** — après chaque déplacement, une ligne en haut indique où se trouve maintenant l'ordre. **Annuler le
  déplacement** le remet à son jour, chez son collaborateur et à sa place d'avant. La ligne disparaît à votre prochain
  déplacement. Si un collègue a déplacé l'ordre entre-temps, rien ne change et CleanOps l'indique. Le bouton n'apparaît pas si
  le nouveau collaborateur figurait déjà comme collègue sur l'ordre. Pour un bloc ou un déchargement, cette ligne n'existe pas : glissez-le vous-même.
- **Planifier du travail sans date** — glissez la carte de la gauche vers un jour.
- **Retour à Encore à planifier** — glissez une carte du tableau vers la colonne **Encore à planifier** à gauche. Tant que
  vous glissez ou avez choisi un ordre du tableau, une zone apparaît en haut de cette colonne pour le lâcher ou le cliquer.
  L'ordre perd sa date et son collaborateur, et redevient *Encodé*. Le travail exécuté ne peut pas revenir.
- **Vers une autre semaine** — pendant que vous glissez, une bande *Semaine précédente* et *Semaine suivante* apparaît à
  gauche et à droite du tableau. Restez-y un instant et le tableau saute d’une semaine, aussi longtemps que vous y
  restez. Lâchez ensuite la carte sur un jour de cette semaine. Si vous ne la lâchez nulle part, elle reste choisie :
  cliquez un jour pour la placer, ou **Annuler**.

Si l'ordre porte une **date fixe**, CleanOps demande *Le déplacer quand même ?* dès que vous le glissez vers un autre
jour, et *Le retirer quand même du planning ?* si vous le remettez dans **Encore à planifier**. Une autre place le même
jour ne demande rien.

Si vous glissez un ordre de travail vers un collaborateur un jour où il est absent (congé, maladie), l'ordre reste à cette
place et CleanOps vous avertit. Il le fait aussi si un collègue de l'ordre est absent ce jour-là, et pour un bloc libre ou un
déchargement que vous placez un tel jour.

### Blocs libres et congés

Un **bloc libre** réserve une journée ou une partie de journée d’un collaborateur sans ordre de travail : une formation,
le véhicule au garage, une journée au dépôt.

- Avec **+ Bloc** en haut, vous choisissez vous-même le collaborateur et le jour. Plus rapide : pointez une case et
  cliquez sur le **+** qui y apparaît ; le collaborateur et le jour sont alors déjà remplis.
- Saisissez la **description** et choisissez éventuellement une **partie de journée**. Sans partie de journée, le bloc
  vaut pour toute la journée et figure en haut de la case ; avec une partie de journée, il se place entre les ordres,
  avant le travail de cette partie de journée.
- Sous **Durée prévue**, indiquez combien de temps dure le bloc, en heures. Dans l'affichage [Heures](#heures), il prend alors ce temps. Un
  bloc sans partie de journée et sans durée prévue y remplit toute la journée.
- Un clic sur un bloc le rouvre, pour le modifier ou le **supprimer**.
- **Glissez** un bloc vers un autre jour ou un autre collaborateur ; la partie de journée et la description restent.
  Vers une autre semaine, passez par les bandes *Semaine précédente* et *Semaine suivante*, comme pour un ordre. Un
  bloc ne peut pas aller dans **(non attribué)** : il appartient toujours à un collaborateur.

Un bloc figure aussi sur le planning imprimé.

Les **congés** du module congés apparaissent d’eux-mêmes comme un bloc rouge en haut de la case, avec
« demi-journée » le premier jour d’une demi-journée. Seul celui qui a le droit **Voir les collaborateurs** voit le type et la
description ; pour les autres, il est écrit **Absent**. Vous ne les modifiez pas sur le tableau de
planning mais sur la fiche du collaborateur (voir [Collaborateurs](medewerkers.md)).

### Le véhicule du jour

Si un collaborateur roule un jour ou plus longtemps avec un autre véhicule, par exemple lors d'une panne ou d'un congé, vous le
choisissez une seule fois sur le tableau de planning. Tout le travail de ces jours suit.

1. Cliquez sur la **plaque** sous le nom. Si le collaborateur n'a pas de véhicule fixe, vous y voyez **+ véhicule**.
2. Choisissez **Du** et **Au**. Pour un seul jour, les deux dates sont égales ; une période dure 366 jours au maximum.
3. Choisissez le **Véhicule** et cliquez sur **Enregistrer**.

![La fenêtre Véhicule du jour avec le nom du collaborateur, les champs Du, Au et Véhicule, et le message que quelqu'un d'autre a aussi ce véhicule](images/planning-voertuig-dag-fr.png "Véhicule du jour")

Un jour avec un autre véhicule montre sa propre plaque dans la case, dans **Par collaborateur**. Dans **Par jour** et **Heures**, elle figure
sous le nom, en gras.

- **Ce qui suit** — les ordres de travail de ces jours qui ne sont pas encore exécutés, y compris le travail que vous ajoutez plus tard
  ou déplacez vers ce jour.
- **Ce qui reste** — le travail exécuté, et un véhicule que vous avez choisi à la main sur un ordre de travail.
- **Dans l'application mobile**, le collaborateur voit la plaque choisie en haut de ce jour.
- **Revenir au véhicule fixe** — cliquez à nouveau sur la plaque, choisissez les jours et videz le champ **Véhicule**.

Si quelqu'un d'autre a aussi ce véhicule un de ces jours, un message indique qui et quand. Vous pouvez enregistrer normalement : deux
collaborateurs peuvent rouler ensemble avec un seul véhicule. Une personne en congé ce jour-là ne compte pas.

### Décharger chez une entreprise de traitement

Si une équipe doit aller décharger le véhicule en cours de route, vous placez ce déchargement dans la journée. Il a sa place entre les
ordres de travail, et le chauffeur le voit dans l'[application](app/planning.fr.md#decharger).

![La fenêtre Nouveau déchargement avec Entreprise de traitement, Collaborateur, Jour, Durée prévue (heures), Instruction pour le chauffeur et Liens](images/planning-losbeurt-fr.png "Un déchargement")

1. Cliquez en haut sur **+ Déchargement**.
2. Choisissez l'**Entreprise de traitement**. Sa durée standard et son instruction fixe sont alors déjà remplies ; vous pouvez les adapter
   pour cette fois.
3. Choisissez le **Collaborateur** et le **Jour**.
4. Complétez au besoin l'**Instruction pour le chauffeur**, et ajoutez avec **+ Lien** une page web dont le chauffeur a besoin, avec un nom
   et l'adresse complète (*https://…*).
5. Cliquez sur **Enregistrer**. Le déchargement se trouve à la fin de la journée.

La liste contient les [entreprises de traitement](beheer/verwerkingsbedrijven.fr.md#dechargement) qui ont une durée standard. Si elle est
vide, réglez d'abord cette durée.

- **Déplacer** — glissez le déchargement vers une autre place, un autre jour ou un autre collaborateur, comme un ordre de travail. C'est
  possible dans chaque affichage.
- **Modifier ou supprimer** — cliquez dessus.
- **Déchargé** — quand le chauffeur indique dans l'application que c'est fait, le déchargement figure en vert avec ✓, avec le moment et le
  nom. L'entreprise, le collaborateur et le jour sont alors figés. Vous pouvez encore adapter la durée prévue, l'instruction et les liens.
  En cas d'erreur, le collaborateur l'annule dans l'application.

Un déchargement figure aussi sur le planning imprimé. La liste du planning ne montre que les ordres de travail. La fenêtre
[Itinéraire du jour](#litineraire-du-jour) ne compte pas les déchargements et l'indique ; l'itinéraire dans l'application y passe bien.

## La liste du planning

Les mêmes ordres sous forme de liste, groupés par jour — par défaut ceux de cette semaine. Le travail sans date se
trouve sous **Encore à planifier**. **Nouvel ordre de travail** en haut à droite vous amène au tableau de planning, avec [le panneau](#un-client-au-telephone-nouvel-ordre-de-travail) ouvert.

![La liste du planning de la démo : la semaine par jour, avec les signaux, le collaborateur dans sa couleur et le bouton Attribuer](images/planning-lijst-fr.png "Liste du planning")

Pour chaque ordre, vous voyez les signaux (*Urgent*, *Retour nécessaire*, *Date fixe — ne pas déplacer*, *Peut être exécuté plus tôt*,
*Gros travaux*, *À confirmer*, *Client bloqué*), le collaborateur dans sa couleur avec en dessous les codes des [collègues](werkorders.fr.md#collegues) qui l'accompagnent (*avec JLA*), le numéro (avec ⇅ si l'ordre est placé à la main), la
date demandée par le client (**Demandé**), **Quand** (la partie de journée et l'heure convenue), le client, le chantier, la
description et le type de travail. Avec le sélecteur de colonnes (l'icône à côté d'**Exporter**), vous ajoutez **Commandé**,
**Rue + n°**, **Code postal**, **Localité**, **Statut** et **Station d'épuration** ; un clic sur une colonne trie sur celle-ci, par exemple sur la
localité.

À droite se trouve le volet **Journal**. Dépliez-le pour voir l'ordre sélectionné sans quitter la liste : le client,
l'adresse et le téléphone, la date demandée et les heures, qui et avec quel véhicule, la description, le volume estimé, les instructions
pour le collaborateur, le matériel et la remarque interne — et en dessous les pièces jointes et l'historique. Il reste
ouvert quand vous choisissez une autre ligne.

- **Période** — choisissez **Aujourd'hui**, **Semaine passée**, **Cette semaine** (par défaut), **Semaine
  prochaine**, **Ce mois-ci** ou **Mois prochain**, ou indiquez sous *Période libre* un **Du** et un **Au** puis cliquez
  sur **Appliquer**. Une période dure au maximum trois mois. **← Précédent** et **Suivant →** avancent de la longueur de
  la période : une semaine à la fois, un mois à la fois. Sous les boutons figurent le nombre d'ordres planifiés sur
  cette période et le nombre encore à planifier.
- **Statut** — **À faire** (par défaut) : le travail encodé ou planifié. **Exécuté, à facturer** et **Facturé** montrent le
  travail de la période qui est déjà fait. Planifier n'est possible qu'avec **À faire** : avec les deux autres, **Attribuer**,
  le menu de l'ordre et les boutons d'une sélection n'apparaissent pas.
- **Contrat** — **Tous**, **Sans contrat** ou **Avec contrat** : le travail issu d'un [contrat](contracten.fr.md), ou
  les missions ponctuelles.
- **Jour** — **Toute la semaine** (ou **Toute la période**), ou un seul jour de la période. Sous les boutons figure
  alors le nombre d'ordres planifiés ce jour-là, et **Imprimer** n'imprime que ce jour. Si vous choisissez une autre
  période, **Jour** revient sur toute la période. La tuile *au planning aujourd'hui* du [tableau de bord](dashboard.md) ouvre la liste sur le jour même.
- **Collaborateur** — **Tous**, **Tous les attribués** (avec une date et un collaborateur), **Non attribués**, ou un
  seul collaborateur : vous ne voyez alors que son travail, y compris celui où il va comme collègue.
- **Rechercher** — le curseur est tout de suite dans le champ de recherche. La recherche porte sur le numéro, le client,
  la rue, le numéro de maison, le code postal, la localité, le téléphone, le collaborateur, les collègues, le véhicule, les travaux, la
  description, le contrat et la remarque interne, ainsi que sur le jour (par exemple *06/10*), le chantier, le type de
  travail, le statut et les autres colonnes — même si la colonne n'est pas affichée. Majuscules, accents et espaces ne
  comptent pas ; chaque mot doit figurer quelque part. Les compteurs et **Imprimer** suivent la recherche.
- **Ouvrir** — double-cliquez sur une ligne pour ouvrir la fiche de l'ordre de travail. Avec **← Planning**, vous revenez
  à la même période, avec les mêmes filtres.

### Attribuer un ordre

Cliquez sur **Attribuer** dans la ligne. Choisissez le **Collaborateur** et le **Jour planifié**, puis cliquez sur
**Enregistrer**. Si vous videz le jour planifié, l'ordre retourne au travail sans date.

### L'ordre dans la liste

Dans un jour et pour un collaborateur, la liste suit le même ordre que le tableau de planning (voir
[L'ordre dans une journée](#lordre-dans-une-journee)). La colonne **Quand** montre sur quoi cet ordre repose : la partie de
journée et l'heure convenue.

Pour déplacer un ordre, ouvrez le menu **⋯** à côté d'**Attribuer** dans sa ligne :

- **Monter** et **Descendre** — une place plus haut ou plus bas dans le jour et chez le collaborateur. L'ordre est alors
  placé à la main : ⇅ figure à côté du numéro.
- **Remettre sur sa partie de la journée** — seulement pour un ordre placé à la main : la place manuelle disparaît.

Le menu n'apparaît que s'il y a quelque chose à choisir, par exemple pas pour un ordre seul dans sa journée.

### Plusieurs ordres à la fois

Cochez les ordres de travail. Au-dessus de la liste apparaît ce que vous pouvez faire avec cette sélection. La case de
l'en-tête coche tout ce qui figure sur la page ; une page compte 200 ordres, de sorte qu'une semaine chargée y tient en une fois.

![La liste du planning avec deux ordres cochés et les boutons Attribuer, Déplacer, Échanger et Statut station d'épuration](images/planning-selectie-fr.png "Sélection")

| Bouton | Ce qui se passe |
|---|---|
| Attribuer… | Choisissez un collaborateur ; tous les ordres cochés vont à lui. Si vous laissez le champ vide, ils ne vont à personne. |
| Déplacer… | Choisissez un jour planifié ; tous les ordres cochés vont à ce jour, chez le même collaborateur. |
| Échanger | Le travail de deux collaborateurs est échangé. Ce n'est possible que si la sélection contient le travail d'exactement deux collaborateurs. CleanOps demande d'abord une confirmation. |
| Statut station d'épuration | Active la station d'épuration (RWZI) là où elle était désactivée et la désactive là où elle était active. CleanOps indique combien ont été activés et désactivés. |

Si le collaborateur ou un collègue est absent ce jour-là, ou s'il s'agit d'un jour férié ou de fermeture, CleanOps le signale. Le travail
reste là où vous l'avez mis.

Avec **Attribuer** et **Déplacer**, la place manuelle dans la journée disparaît : l'ordre vient à sa partie de
journée. Avec **Échanger**, l'ordre dans la journée reste.

Si l'équipe a terminé entre-temps un ordre coché, il reste tel quel et CleanOps cite son numéro. Avec **Échanger**, rien ne change
alors : actualisez la liste et réessayez.

Si vous choisissez une autre période, un autre filtre ou une autre recherche, la sélection disparaît. Ainsi, un bouton ne touche jamais du travail
que vous ne voyez plus.

### L'itinéraire du jour

Le signe d'itinéraire à côté de **Attribuer** dans la liste, ou le petit signe d'itinéraire dans une case du tableau de
planning (à partir de deux adresses), ouvre l'itinéraire de ce collaborateur ce jour-là : depuis l'adresse de la
[fiche d'entreprise](beheer/bedrijfsfiche.fr.md), par les adresses, et retour.

- **Ordre du planning** montre les adresses dans l'ordre du planning, avec pour chaque trajet la distance et le temps
  de route, et le total.
- **Itinéraire optimal** met les mêmes adresses dans l'ordre le plus court. Le total du planning figure à côté, pour
  voir la différence.
- **Les parties de la journée et les heures convenues** figurent près de l'arrêt, et l'itinéraire optimal en tient compte :
  le travail du matin passe avant celui de l'après-midi, et un client avec une heure convenue ne se retrouve pas en fin de
  tournée. Si l'équipe fait un détour à cause de cela, vous voyez combien de kilomètres et de minutes ferait l'itinéraire sans
  ces accords. Vous savez ainsi s'il vaut la peine d'appeler un client.
- **Ouvrir dans Google Maps** montre l'itinéraire sur la carte, dans l'ordre affiché. Google Maps accepte au plus 9
  arrêts par itinéraire ; si la journée en compte plus, vous recevez l'itinéraire en parties qui se suivent.
- **Reprendre cet ordre** (avec l'itinéraire optimal affiché) met les ordres de travail de ce jour dans cet ordre dans
  le planning, placés à la main (⇅). Le travail exécuté ne bouge pas. Le bouton n'apparaît que si vous pouvez modifier
  le planning et si l'ordre change vraiment.

Le travail exécuté figure avec ✓ dans l'itinéraire : il compte dans les kilomètres. Un ordre sans adresse n'y figure
pas.

<!-- AFBEELDING: la fenêtre Itinéraire avec les boutons Ordre du planning et Itinéraire optimal, les arrêts avec km et minutes, le Total, Ouvrir dans Google Maps et Reprendre cet ordre -->

!!! info "Quand l'itinéraire n'est pas calculé"
    Sans adresse sur la fiche d'entreprise, ou avec plus de 25 adresses le même jour, CleanOps ne calcule pas
    d'itinéraire : Google n'en accepte pas plus. La liste et le lien vers Google Maps restent disponibles.

### Imprimer

**Imprimer** ouvre un menu avec trois choix :

- **Planning par date et collaborateur** — l'aperçu de ce que la liste montre (voir ci-dessous).
- **Bons de travail par collaborateur et date** — les [bons de travail](werkbonnen.fr.md) pour la même période (ou le jour
  choisi) et, si vous en avez choisi un, le même collaborateur. Ils s'ouvrent dans le même **Aperçu avant impression** que
  sur l'écran Bons de travail. Ce choix n'est possible qu'avec le statut **À faire**, et pas avec **Non attribués** : un bon
  de travail est du travail encore à faire, pour un chauffeur.
- **Excel avec tous les champs** — un fichier Excel de ce que la liste montre, avec tous les champs de chaque ordre, aussi
  ceux des colonnes masquées : entre autres le jour, le nom du collaborateur, les collègues, les heures, les cases à cocher, le téléphone,
  le volume estimé, les instructions, le matériel, les remarques internes, le véhicule, le contrat et la facture.

**Planning par date et collaborateur** crée l'aperçu *Planning par date et par collaborateur* : ce que la liste montre maintenant, donc la même
période, le même jour, contrat, collaborateur et la même recherche. L'en-tête mentionne le collaborateur et la recherche
si vous en avez choisi. Par jour et par collaborateur figurent la partie de journée avec la date demandée par le client
(*Demandé le*), le numéro, le
client et le chantier, l'adresse, le téléphone de l'adresse (sinon celui du client, et celui de l'ordre en plus s'il est différent — avec
*Rappeler* tant que le client doit encore être rappelé), la description avec le volume estimé,
les instructions et le matériel (précédé de *Matériel :*), et le véhicule — cette colonne n'apparaît que si au moins un
ordre de la feuille a un véhicule. *Urgent*, *À confirmer* et les collègues qui accompagnent y figurent aussi. Chez chaque collègue, une
ligne colorée *avec* indique ce jour-là le nom du collaborateur, le numéro et le client. Sous chaque ordre figurent des cases vides **Heure de début**,
**Heure de fin** et **Notes**, que l'équipe remplit à la main. Pour qui est en congé ou malade, seul **Absent** est imprimé, jamais la raison : cette
feuille part avec les équipes. Le travail sans date se trouve à la fin sous *À planifier*.
Un jour ou un collaborateur ne reste jamais seul en bas d'une page : l'en-tête passe à la page suivante, avec ses ordres.

L'aperçu s'ouvre dans une fenêtre **Aperçu avant impression**. **Télécharger** l'enregistre en PDF ; avec l'icône
d'imprimante de la visionneuse, vous l'imprimez.

![La fenêtre Aperçu avant impression avec le planning par date et par collaborateur, en paysage, avec par jour les ordres de chaque collaborateur](images/planning-afdruk-fr.png "Impression")

## Carte et itinéraire

Sur la [fiche de l'ordre de travail](werkorders.fr.md#planification-et-execution), deux liens vers Google Maps
figurent sous l'adresse d'exécution : **Carte** montre l'adresse, **Itinéraire** le chemin pour y aller depuis
l'endroit où vous êtes.

## Questions fréquentes

**Je ne peux rien glisser, et je ne vois pas de bouton Attribuer.**
Vous pouvez seulement consulter le planning. Demandez à votre gestionnaire le droit de modifier le planning.

**Un ordre de travail ne figure pas sur le planning.**
Vérifiez qu'il a une date planifiée : sans date, il se trouve sous **Encore à planifier**, à gauche sur le tableau ou en
haut de la liste. Le travail exécuté figure en vert sur le tableau de planning ; dans la liste, choisissez
**Exécuté, à facturer** ou **Facturé** sous **Statut**.

**Comment remettre un ordre sans date ?**
Dans la liste du planning : **Attribuer**, videz le **Jour planifié** et cliquez sur **Enregistrer**.

**Je ne vois pas Nouveau client dans le panneau.**
Vous pouvez seulement consulter les clients. Demandez à votre gestionnaire le droit de modifier les clients.

**Le bouton Échanger est grisé.**
Les ordres cochés appartiennent à un seul collaborateur, ou à plus de deux. Cochez le travail d'exactement deux
collaborateurs.

**Dans Heures, un travail figure à une autre heure que celle convenue avec le client.**
L'heure sur le bloc est calculée. Indiquez le rendez-vous sur la fiche de l'ordre, avec la partie de journée **Autre**. Si une durée en
rouge avec **+** apparaît alors, la journée est trop pleine pour arriver à temps : placez l'ordre plus tôt dans la journée ou chez
quelqu'un d'autre.

**Dans Heures, chaque travail dure une heure, avec un bord en pointillés.**
La durée prévue n'est pas remplie. Remplissez-la sur l'ordre de travail, ou sur le [tarif](beheer/tarieven.fr.md#modifier-ou-creer-un-tarif) :
elle suit alors sur chaque nouvel ordre.

**Un collaborateur n'a pas de couleur.**
Choisissez une couleur sur sa [fiche collaborateur](medewerkers.fr.md#longlet-fiche).

**L'itinéraire dans Google Maps va au mauvais endroit.**
L'itinéraire utilise l'adresse de l'ordre de travail, avec le pays. Corrigez l'adresse d'exécution sur la fiche de l'ordre, et vérifiez
aussi le **pays** de cette adresse.

## Voir aussi

- [Ordres de travail](werkorders.fr.md)
- [Collaborateurs](medewerkers.fr.md)
- [Contrats](contracten.fr.md)
