---
description: "Ordres de travail dans CleanOps : quoi faire, chez quel client, où, quand et par qui — issus d'un contrat ou créés pour une mission isolée."
---

# Ordres de travail

Un ordre de travail est une mission pour vos équipes : ce qu'il faut faire, chez quel client, à quelle adresse,
quand et par qui. Les ordres de travail naissent d'un [contrat](contracten.fr.md), ou vous les créez vous-même pour
une mission ponctuelle.

![La liste des ordres de travail de la démo sur Ouverts, avec des ordres encodés, planifiés et à facturer](images/werkorders-lijst-fr.png "Ordres de travail")

## Ouvrir l'écran

Dans le menu de gauche, sous **Travail**, cliquez sur **Ordres de travail**.

## La liste

Pour chaque ordre, vous voyez le numéro, le client, la date de commande, le statut, les dates **Planifié** et
**Exécuté**, la commune, le **tarif** (le travail à faire), le collaborateur et le montant. Un ordre avec **Gros
travaux** apparaît en vert clair.

Contrat, À exécuter, Chantier, Collègues, Quantité, Unité, Prix unit., Facture, Date facture, Note de crédit et Comptant sont masqués par défaut,
pour que la liste tienne aussi sur un écran plus petit : le sélecteur de colonnes les affiche. Si un ordre est facturé, le
statut l'indique déjà ; le numéro de facture se retrouve aussi via **Rechercher**. La colonne **Note de crédit** montre le numéro
de la note de crédit lorsque la facture de l'ordre a été créditée.

- **Statut** — la liste s'ouvre sur **Ouverts** : tout ce qui est encodé, planifié ou à facturer. Choisissez un
  statut, ou **Tous les statuts** pour voir aussi les ordres facturés.
- **Compteur** — à côté des filtres figure le nombre d'ordres de travail de la sélection. Si vous ouvrez la liste depuis le
  [tableau de bord](dashboard.md), c'est le chiffre de la tuile.
- **Période sur** et **Période** — choisissez d'abord la date sur laquelle vous filtrez (**Commandé**, **Planifié**,
  **Exécuté** ou **Facturé**), puis la période. Avec **Planifié**, les choix fixes regardent vers l'avant ; avec les
  autres, vers l'arrière. **Facturé** filtre sur la date de facture du travail : vous retrouvez ainsi tout ce qui a été
  facturé un mois donné. Les ordres de travail sans date de facture dans votre application précédente n'apparaissent pas
  avec ce choix.
- **Tarif** — tapez une partie de la description et choisissez le tarif : la liste ne montre alors que les ordres de
  travail avec ce tarif. Les tarifs archivés y figurent aussi, car des ordres plus anciens les portent encore. La croix
  efface votre choix.
- **Planning** — **Encore à planifier** affiche le travail ouvert sans date planifiée, **Date sans collaborateur** le travail ouvert
  avec une date mais sans personne, et **Jour passé, non exécuté** le travail ouvert dont le jour planifié est passé. Vous arrivez
  aussi ici depuis les cartes du [tableau de bord](dashboard.fr.md).
- **Créé** — choisissez **Depuis l'app** pour ne voir que les ordres de travail qu'un collaborateur a créés dans
  l'[application](app/werkorder-aanmaken.fr.md), par exemple pour y ajouter le tarif.
- **Client** — **Plus… → Ordres de travail** sur la [fiche client](klanten.md#les-boutons-en-bas) ouvre cette liste
  avec uniquement les ordres de ce client, tous statuts confondus. En haut figure alors **Client :** suivi du nom ; la
  croix à côté affiche à nouveau les ordres de tous les clients.
- **Rechercher** — le curseur est directement dans le champ de recherche. La recherche porte sur le numéro, le client (par nom ou numéro de client),
  le chantier, l'adresse, le téléphone, le collaborateur et ses [collègues](#collegues) (par leur code), le véhicule, la description, les instructions, la remarque
  interne, le numéro de facture et le numéro de contrat. Les accents et les espaces n'ont pas d'importance : *Liege* trouve
  aussi *Liège*, *0475123456* trouve aussi *0475 12 34 56*, et *dewaele* trouve aussi le client *De Waele*. Un
  numéro précédé de *+32* et une rue avec son numéro (*Kerkstraat 12*) fonctionnent aussi. Si rien n'est trouvé, CleanOps dit où il
  a cherché : la liste est en général sur **Ouverts**, et un ordre facturé le mois dernier n'y figure pas. **Chercher dans tous les
  ordres de travail** cherche partout en un clic.
- **Trier** — cliquez sur un titre de colonne ; un second clic inverse l'ordre.
- **Exporter** — le bouton en haut à droite vous donne la liste, telle qu'elle est filtrée, sous forme de fichier. Si la
  sélection est trop grande pour un seul fichier, CleanOps indique combien de lignes il contient ; affinez alors votre
  filtre.
- **Ouvrir** — double-cliquez sur une ligne. Quand vous revenez à la liste, vos filtres sont toujours là.
- **Journal** — le volet de droite montre les pièces jointes et l'historique de l'ordre sélectionné dans la liste.

## Un nouvel ordre de travail

Un nouvel ordre de travail se crée depuis la fiche du [client](klanten.fr.md) : cliquez en bas sur
**Nouvel ordre de travail**. Ou commencez dans cette liste : cliquez en haut à droite sur
**Nouvel ordre de travail**, cherchez le client par nom, téléphone ou numéro et cliquez dessus. **Annuler** vous ramène alors à la
liste, avec vos filtres. Les clients dont le nom commence par votre texte figurent en haut. S'il y en a plus que la liste n'en
montre, CleanOps indique combien : ajoutez la commune ou la rue. S'il n'en reste qu'un, **Enter** le choisit. S'il n'y figure pas,
cliquez sur **Pas dans la liste ? Nouveau client :** ; après l'enregistrement, vous continuez avec son ordre de travail. Si le client est au téléphone, c'est plus rapide [depuis le planning](planning.fr.md#un-client-au-telephone-nouvel-ordre-de-travail) :
vous y créez aussi tout de suite un nouveau client.

![L'écran Nouvel ordre de travail pour Résidence Les Tilleuls, avec les blocs Où et quand, Travail et Affectation et facturation](images/werkorder-nieuw-fr.png "Nouvel ordre de travail")

| Champ | Explication |
|---|---|
| Adresse d'exécution | L'adresse principale du client ou l'une de ses adresses d'exécution. Si le client a exactement une adresse d'exécution, elle est déjà choisie (aussi pour un ordre issu d'un devis). L'instruction de travail, le matériel et les remarques de l'adresse sont repris sur l'ordre. Si l'adresse n'existe pas encore, cliquez sur **Nouvelle adresse d'exécution** ; **Ouvrir l'adresse** vous permet de modifier l'adresse choisie. Après **Enregistrer**, vous revenez avec cette adresse choisie et tout ce que vous aviez déjà rempli. Si des contrats sont en cours à l'adresse choisie, un message les cite ; si le travail appartient à un contrat, liez-le après l'enregistrement avec **Lier…** sur la fiche. **Historique…** montre les ordres précédents à cette adresse ; **Insérer** place les instructions, le matériel et la remarque interne de l'ordre choisi après ce qui figure déjà. |
| À exécuter | Le jour où le travail doit être fait. Si ce jour est déjà passé, CleanOps demande d'abord *Enregistrer quand même ?* lors de **Enregistrer** — enregistrer un travail après coup est permis. S'il s'agit d'un jour férié ou de fermeture, c'est indiqué en dessous. |
| Chantier (nom) | Un nom reconnaissable pour le lieu, 100 caractères au maximum. Si vous choisissez une adresse d'exécution, CleanOps y inscrit la rue et le numéro ; vous pouvez modifier ce texte. |
| Description * | Ce qu'il faut faire, 150 caractères au maximum. Si vous choisissez un tarif alors que le champ est vide ou porte encore le texte d'un tarif précédent, CleanOps y inscrit la description du tarif ; vous pouvez la modifier. Sur la facture figure le texte du tarif s'il y en a un, sinon cette description. |
| Volume estimé (m³) | Combien d'eaux usées vous attendez, par exemple pour une grande fosse : le planificateur voit ainsi s'il reste de la place dans la citerne. Ce n'est pas obligatoire : remplissez-le seulement s'il s'écarte de l'habitude. Vous le voyez sur le [planning](planning.fr.md), sur le [bon de travail](werkbonnen.fr.md) et dans l'application mobile. **Il ne figure pas sur la facture** : ce que vous facturez se trouve sous **Quantité**, dans le bloc Facturation de la fiche. |
| Instructions au collaborateur | Ce que l'équipe doit savoir sur place. |
| Matériel, Remarques matériel | Cochez sous **Matériel** ce que l'équipe doit emporter. Avec **Insérer**, ou automatiquement à l'enregistrement, cela figure dans **Remarques matériel**, où vous pouvez le compléter. |
| Remarque interne | Pour vos propres collaborateurs ; ce texte ne figure pas sur le bon de livraison. Quand vous choisissez une adresse d'exécution, la remarque interne de l'ordre de travail précédent à cette adresse y figure d'office, avec en dessous l'ordre dont elle provient ; s'il n'en avait pas, c'est la remarque de l'adresse elle-même. Vous pouvez adapter ou effacer le texte. Ce que vous avez déjà tapé vous-même reste en place. |
| Collaborateur, Code TVA, Tarif | Vous pouvez les choisir maintenant, ou plus tard sur la fiche. Si le tarif a un [collaborateur préféré](beheer/tarieven.fr.md#modifier-ou-creer-un-tarif), il est choisi tant que vous n'avez choisi personne. Si le collaborateur est absent à la date *À exécuter* (congé, maladie), un message le signale ; vous pouvez quand même le choisir. |
| Durée prévue (heures) | Combien de temps le travail prend normalement, en heures : *1,5* vaut une heure et demie. Si vous choisissez un tarif, sa durée vient ici, même si elle est vide ; vous pouvez l'adapter. |
| Urgent, À confirmer, Gros travaux, Attestation requise | Voir [les cases à cocher](#les-cases-a-cocher) plus bas. |

Au-dessus des champs, CleanOps signale ce que vous devez savoir avant d'encoder :

- le client est **bloqué** — vous pouvez continuer normalement ;
- le client ou l'adresse n'accepte **plus de nouvelles commandes** — à l'**enregistrement**, CleanOps demande d'abord
  *Enregistrer quand même ?* ;
- l'adresse est **difficilement ou pas accessible** certains jours — à titre d'information pour choisir une date.

Après **Enregistrer**, la fiche du nouvel ordre s'ouvre.

## La fiche de l'ordre de travail

En haut figurent le numéro et le statut. Si un collaborateur a créé l'ordre de travail dans
l'[application](app/werkorder-aanmaken.fr.md), **Depuis l'app** figure à côté avec son nom ; survolez-le avec la souris pour
voir le jour. En dessous, une carte avec les faits autour de l'ordre : le client, le
contrat dont il est issu, le devis dont il découle, la date d'encodage, le téléphone de l'ordre, l'e-mail de l'adresse — ou du
client, si l'adresse n'en a pas —, le montant avec le code TVA, et la facture. Cliquez sur le client ou le contrat pour l'ouvrir. Si le client est bloqué,
**Client bloqué** figure à côté du nom ; vous pouvez continuer normalement.

![La fiche d'un ordre de travail de Résidence Les Tilleuls : la carte en haut, la planification avec collaborateur, Collègues et véhicule, les cases à cocher du planning et l'adresse](images/werkorder-fiche-fr.png "Fiche de l'ordre de travail")

### Lier un ordre de travail isolé à un contrat

Si un ordre de travail que vous avez créé vous-même appartient tout de même à un contrat, cliquez sur **Lier…** à côté de
**Contrat : non** et choisissez l'un des contrats en cours du client (un contrat en pause porte la mention *(en pause)*). S'il y a
déjà un ordre de travail ouvert pour ce contrat, la fenêtre l'indique, avec sa date : vérifiez qu'il ne s'agit pas d'un doublon.
**Lier** enregistre tout de suite.

Le lien est une étiquette. Le tarif, l'adresse et les instructions de l'ordre de travail restent tels quels, et l'ordre ne compte
pas comme un passage du contrat : les passages que le contrat crée lui-même s'y ajoutent normalement. La fiche indique *(lié à la
main)*, et **Détacher** retire le lien. Un ordre de travail issu du contrat lui-même ne peut pas être détaché, et un ordre
facturé ne peut plus être lié.

### Planification et exécution

Sous la carte figurent trois blocs : **Planning**, **Adresse** et **Travail à exécuter**. Le bloc **Facturation** suit
en bas (voir [Facturation](#facturation)).

**Planning**

| Champ | Explication |
|---|---|
| Statut | Découle des dates ; vous ne le choisissez pas vous-même. Voir [le statut](#le-statut). |
| Collaborateur, Collègues, Véhicule | Qui fait le travail, qui l'accompagne (voir [Collègues](#collegues)) et avec quel véhicule. Si le collaborateur est absent le jour planifié, un message figure sous son nom. Si vous choisissez un collaborateur avec un véhicule fixe, ce véhicule y figure si la case était vide ou portait encore le véhicule du collaborateur précédent ; un véhicule que vous avez choisi vous-même reste. Si vous avez choisi un [véhicule du jour](planning.fr.md#le-vehicule-du-jour) sur le tableau de planning, il remplace le véhicule fixe. Il en va de même sur le planning et pour les ordres de travail d'un contrat. |
| À exécuter | Si vous déplacez cette date, **Planifié** suit — tant que l'ordre n'est pas exécuté. |
| Planifié, Exécuté | Le jour où le travail est planifié et le jour où il a été fait. Si vous déplacez **Planifié** vers un jour déjà passé, CleanOps demande d'abord *Enregistrer quand même ?* lors de **Enregistrer**. Si le travail tombe un jour férié ou de fermeture, c'est indiqué sous **Planifié** tant qu'il n'est pas exécuté. |
| Partie de la journée | Premier travail, Matin, Après-midi, Journée entière ou Autre. Avec **Autre**, un accord d'heure apparaît : *avant*, *entre*, *après* ou *à* une heure. Seul *entre* a une seconde heure (**À**) ; *à* est une heure fixe, par exemple *À 10:00*. Avec **2 h** et **3 h**, vous faites de l'heure indiquée un créneau : *9:00* devient *entre 9:00 et 11:00*. La seconde heure doit suivre la première. Si vous choisissez ensuite une autre partie de la journée, l'heure convenue disparaît. La partie de la journée détermine l'[ordre dans le planning](planning.fr.md#lordre-dans-une-journee). |
| Heure de début, Heure de fin | Quand le travail a réellement commencé et fini. Une heure de fin avant l'heure de début est refusée. |
| Durée prévue (h) | Combien de temps le travail prend normalement, comme pour un nouvel ordre. L'affichage [Heures](planning.fr.md#heures) du tableau de planning l'utilise ; dans les autres affichages, vous la voyez quand vous pointez la carte. |

**Adresse**

| Champ | Explication |
|---|---|
| Adresse d'exécution | Si vous choisissez une autre adresse, son instruction de travail, son matériel et ses remarques s'ajoutent ; ce qui y figurait déjà reste. Sous l'adresse figure son numéro de téléphone (ou celui du client, si l'adresse n'en a pas), et **Carte** et **Itinéraire** ouvrent l'adresse et le chemin pour y aller dans Google Maps. Si l'adresse **n'accepte plus de nouvelles commandes**, ou si elle est **difficile ou impossible d'accès** certains jours, c'est indiqué en dessous aussi — à titre d'information : l'ordre de travail s'enregistre normalement. Sous l'adresse figurent sur une seule ligne **Nouvelle adresse d'exécution**, **Ouvrir l'adresse** et **Historique…**. Les deux premiers créent ou modifient une adresse ; après **Enregistrer**, elle est choisie — enregistrez alors l'ordre de travail. **Historique…** montre les ordres précédents à cette adresse, du plus récent au plus ancien ; choisissez-en un et cliquez sur **Insérer** (ou double-cliquez) : ses instructions, son matériel et sa remarque interne viennent après ce qui figure déjà — ce qui y est déjà ne s'ajoute pas une seconde fois. Enregistrez ensuite l'ordre. Le lien **Tous les ordres de cette adresse** ouvre la fiche de l'adresse dans un nouvel onglet. |
| Chantier (nom) | Comme pour un nouvel ordre. |

**Travail à exécuter**

| Champ | Explication |
|---|---|
| Description | Comme pour un nouvel ordre. |
| Type de travail | Une courte description du travail, par exemple *fosse septique*. |
| Volume estimé (m³) | Comme pour un nouvel ordre : seulement pour le planning et le chauffeur, pas sur la facture. |
| Travaux, Matériel | Cochez ce qui s'applique et cliquez sur **Insérer** : les lignes choisies vont dans **Instructions au collaborateur** ou **Remarques matériel**, où vous pouvez encore les compléter. |
| Instructions au collaborateur, Remarques matériel | Ce que l'équipe doit faire et emporter. Les deux figurent sur le bon de livraison. |
| Remarque interne | Pour vos propres collaborateurs. |

Si l'ordre porte le code d'un collaborateur qui n'est plus dans la liste, vous voyez ce code suivi de
*n'est plus dans la liste*. Il reste jusqu'à ce que vous choisissiez quelqu'un d'autre.

### Collègues

Si plusieurs personnes partent sur un chantier, ajoutez-les sous **Collègues**, dans le bloc **Planning**. Le
**collaborateur** reste celui qui dirige le travail : l'ordre figure dans sa ligne du planning, et il compte à son nom dans le
[chiffre d'affaires par collaborateur](omzet-per-medewerker-en-voertuig.fr.md). Les collègues l'accompagnent.

1. Cliquez dans **Collègues** et choisissez un collaborateur. Tapez une partie du nom pour chercher. Vous choisissez parmi
   les collaborateurs actifs, sauf le collaborateur lui-même. Un emplacement comme *En attente*, un pensionné ou un collaborateur
   archivé n'y figure pas, sauf s'il était déjà collègue.
2. Choisissez-en autant que nécessaire. La croix à côté d'un nom retire un collègue.
3. Cliquez sur **Enregistrer**.

Si un collègue est absent le jour planifié (congé, maladie), un message figure sous la case. Vous pouvez enregistrer
normalement.

Voici ce qu'un collègue change dans le reste de CleanOps :

| Où | Quoi |
|---|---|
| Planning | Dans la ligne du collègue figure ce jour-là une carte **avec** suivie du nom du collaborateur. Voir [Les collègues sur le tableau](planning.fr.md#les-collegues-sur-le-tableau). |
| Application | Le collègue voit l'ordre dans son [planning du jour](app/planning.fr.md) et y note ses propres heures. La proposition d'[heures](app/werkorder.fr.md#heures-et-tarif-de-demarrage) additionne le temps de tout le monde. |
| Liste du planning et impression | Sous le collaborateur figure qui l'accompagne, et un filtre sur un collègue trouve aussi l'ordre. |
| Bon de travail | Chaque collègue y figure avec une étiquette **+** et son nom. |
| Congés | Si vous encodez un congé pour un collègue, CleanOps compte aussi les ordres où il est collègue. |
| Liste des ordres | **Rechercher** sur le code d'un collaborateur trouve aussi les ordres où il était collègue. Le sélecteur de colonnes affiche la colonne **Collègues**. |

!!! info "Avant : le convoyeur"
    Un ordre de travail avait auparavant un seul convoyeur. Il figure désormais comme collègue sur l'ordre.

### Les cases à cocher

Les cases à cocher figurent sur deux lignes : **Planning** en bas du bloc **Planning**, et **Exécution** dans le bloc **Travail à exécuter**.

| Ligne | Case | Signification |
|---|---|---|
| Planning | Urgent | À planifier au plus vite. L'ordre reçoit une étiquette rouge sur le planning et figure en haut de *Encore à planifier*. |
| | Retour nécessaire | L'équipe doit repasser pour ce bon de travail. L'ordre reçoit une étiquette orange sur le planning ; planifiez la deuxième visite comme tout travail ouvert. En général, l'équipe l'active elle-même dans l'application ([Pas terminé : repasser](app/laten-tekenen.fr.md#pas-termine-repasser)). Elle se désactive d'elle-même quand le travail est exécuté, et vous ne pouvez pas la cocher sur du travail exécuté. |
| | Client averti | Le client connaît le jour et l'heure du rendez-vous : **OK** sur le tableau de planning, sinon **NOK**. Uniquement avec une date planifiée. Si vous changez le jour, la partie de journée ou l'heure sans toucher à cette case, elle est décochée après **Enregistrer**. Voir [Client averti](planning.md#client-averti). |
| | À confirmer | L'ordre a déjà une place, mais le client doit encore répondre. Il reçoit une étiquette orange sur le planning. Décochez la case dès que le client répond. Voir [À confirmer](planning.fr.md#a-confirmer). |
| | Date fixe | L'ordre ne peut pas être déplacé. L'emporte sur *Peut commencer plus tôt* si les deux sont cochées. Si vous modifiez la date planifiée sur la fiche, un message rappelle le jour convenu. |
| | Peut commencer plus tôt | Le travail peut être exécuté plus tôt que prévu. |
| | Gros travaux | Une mission importante ; elle figure comme étiquette sur le bon de livraison. |
| | Rappeler, Rappelé | Le client souhaite être appelé ; cochez la seconde case une fois que c'est fait. |
| Exécution | Attestation requise, Attestation établie | Une attestation accompagne ce travail. Vous ne cochez pas **Attestation établie** vous-même : elle est cochée dès que l'ordre de travail a une attestation (voir [Attestations](#attestations) plus bas). Les deux figurent comme étiquette sur le bon de livraison. |
| | Station d'épuration | Le travail concerne une station d'épuration. |
| | Rapport caméra requis | Un rapport caméra accompagne ce travail. Sur la ligne **Rapport caméra** en dessous, vous choisissez un rapport de l'adresse d'exécution, vous en établissez un, ou vous défaites le lien (voir [Rapports caméra](cameraverslagen.fr.md#sur-lordre-de-travail)). |

### Le statut

| Statut | Quand |
|---|---|
| Encodé | Il n'y a pas encore de date planifiée. |
| Planifié | Il y a une date planifiée et un collaborateur. |
| À facturer | Il y a une date d'exécution. |
| Facturé | L'ordre figure sur une facture, ou le client a payé en espèces. |

Si vous modifiez une date, la fiche montre aussitôt le statut que l'ordre recevra à l'enregistrement.

### Facturation

Le bloc **Facturation**, en bas de la fiche, indique ce qui sera facturé.

Si l'ordre de travail porte des [notes](#notes), par exemple du collaborateur dans l'application mobile, elles figurent en haut
de ce bloc dans un cadre orange, avec leur auteur et leur moment : ce qui s'est passé sur place peut changer la facture.
**Toutes les notes** vous mène à l'onglet, où vous les modifiez ou en ajoutez une. Le cadre montre les notes telles qu'elles
étaient à l'ouverture de la fiche.

![Le bloc Facturation d'un ordre de travail : en haut, en orange, les notes avec Toutes les notes, puis Tarif, Référence client, Quantité, Unité, Prix unitaire, Montant et Code TVA](images/werkorder-facturatie-fr.png "Facturation")

| Champ | Explication |
|---|---|
| Tarif | La liste montre les tarifs dans la langue de l'ordre de travail. C'est la langue du client : si elle change, un ordre de travail qui n'est pas encore facturé la suit au prochain enregistrement. Si le tarif de l'ordre de travail n'existe pas dans cette langue, il reste affiché, dans une autre langue, avec un message en dessous. Choisissez un tarif, et CleanOps remplit l'unité, le prix unitaire, le code TVA et le commentaire de facture, ainsi que la description si vous n'y avez rien tapé vous-même. La quantité reste. Si vous videz le tarif, ces champs restent. Le crayon ✎ à côté permet de créer ou de choisir un tarif sans quitter cet écran ([Tarifs](beheer/tarieven.fr.md#potlood)). |
| Référence client | Le numéro de commande ou la référence du client, 30 caractères au maximum. Figure sur la facture. |
| Quantité, Unité, Prix unitaire | Ce qui est facturé. Une correction se fait avec une quantité négative. |
| Montant | Quantité × prix unitaire, calculé par CleanOps. Le saisir à la main n'est possible que si la quantité et le prix unitaire sont tous deux à zéro, par exemple pour un forfait. S'il y a un tarif ou une quantité et que le montant est de 0,00 €, la fiche indique **Pas encore de prix** : lors de la facturation, CleanOps demande si ce travail est gratuit. |
| Code TVA | Le code TVA de l'ordre. |
| Mode de paiement | Comment le client paie : Payconiq, espèces, ultérieurement … (voir [Modes de paiement](beheer/betaalwijzen.fr.md)). L'ordre est facturé ; si le mode est payé sur place, la facture est directement payée. |
| Montant du terrain (TVAC) | Ce que le client a payé sur place, tel que le chauffeur le note. Il n'est **pas** facturé automatiquement : **Reprendre** le convertit en quantité × un nouveau prix unitaire (HTVA, avec le code TVA de l'ordre) ; la quantité reste, sans quantité elle devient 1. S'il reste un cent de différence dû à l'arrondi du prix unitaire, la fiche l'indique. Enregistrez ensuite. Même après la facturation, vous pouvez corriger le montant ; le reprendre n'est alors plus possible. Si le client a signé le bon de livraison, le montant est figé (voir [Le bon de livraison](#le-bon-de-livraison)). Si l'ordre porte des [lignes supplémentaires](#lignes-supplementaires), le reprendre n'est pas possible. |
| Payé en espèces, sans facture | Vient de votre application précédente : le client a payé en espèces et l'ordre ne passe **pas** en facturation. Différent du mode de paiement *Espèces*. |
| Commentaire facture | Un texte qui figure sur la facture pour cet ordre. |

À l'enregistrement, CleanOps refuse deux choses : une unité sans quantité, et un prix unitaire négatif.

#### Lignes supplémentaires

S'il faut plus d'une ligne sur la facture, par exemple un déplacement ou une inspection caméra à côté du travail habituel, vous
l'ajoutez sous **Lignes supplémentaires**, avec **+ Ajouter une ligne**. Les champs ci-dessus forment la première ligne ; chaque
ligne supplémentaire vient en dessous, avec son numéro.

| Champ | Explication |
|---|---|
| Tarif | Choisissez un tarif, et CleanOps remplit la description, l'unité, le prix unitaire et le code TVA. La quantité reste. |
| Description | Texte libre, 150 caractères au plus. Elle figure sur la facture ; sans description, c'est le texte du tarif qui y figure. |
| Quantité, Unité, P. unitaire, Montant, Code TVA | Comme pour la première ligne. CleanOps calcule le montant ; à la main seulement si la quantité et le prix unitaire sont à zéro. |

Les lignes qui viennent de l'[app mobile](app/werkorder.fr.md#materiel-et-heures) portent sous leur description leur origine :
*matériel de l'app*, *heures de travail de l'app*, *déplacement de l'app* ou *tarif de démarrage de l'app*. Si le collaborateur a
adapté la quantité proposée, la mention *quantité modifiée par le collaborateur* figure aussi. Vous modifiez ces lignes comme
toute autre.

Avec le menu **⋯** à droite, vous supprimez une ligne. Si la ligne ne porte pas encore de tarif et que vous pouvez gérer les
tarifs, **Enregistrer comme tarif…** en fait tout de suite un tarif : vous choisissez un code et le reste vient de la ligne. Le
tarif figure ensuite dans chaque liste de choix.

Sous les lignes figure le **Total hors TVA** de tout l'ordre. Ce montant figure aussi en haut de la fiche, dans les listes, dans
[Facturation](facturatie.fr.md) et sur le bon de travail. Vous enregistrez les lignes avec **Enregistrer**, avec le reste de la
fiche. Sur la facture, chaque ligne devient une ligne de facture à part, sous la première, avec son propre code TVA.

Une quantité ou un prix compte au plus **deux chiffres après la virgule**. Si vous en saisissez davantage, par exemple 0,125, CleanOps
n'enregistre pas et indique la ligne concernée. Cela vaut aussi pour les contrats, les tarifs, les devis et les attestations.

Les lignes supplémentaires sont figées dès que l'ordre est facturé ou que le client a signé le bon de livraison. Si le client a signé
un bon sans prix, vous complétez encore le prix, le montant et le code TVA d'une ligne. Si vos ordres
viennent encore de votre application précédente, vous ne pouvez pas y ajouter de lignes supplémentaires.

S'il manque un montant ou un code TVA, aussi sur une ligne supplémentaire, la fiche affiche **Pas encore facturable** avec ce qui
manque. Vous pouvez enregistrer l'ordre normalement, mais il n'arrive sur une facture que lorsque tout est rempli.

**Une première ligne sans montant, à côté de lignes supplémentaires, ne figure pas sur la facture.** Un ordre venant de l'app porte
ses heures et son matériel en lignes supplémentaires ; la première ligne reste alors vide, et c'est normal. Sous le total, la fiche
affiche *La ligne principale n'a pas de montant : elle ne figure pas sur la facture, les lignes supplémentaires bien.* S'il y a une
remarque de facturation, elle figure sous la ligne 2. Si la première ligne doit quand même figurer sur la facture, indiquez un
montant (0 est permis). N'y remettez pas le même tarif qu'une ligne supplémentaire : il figurerait deux fois sur la facture.

Une fois l'ordre facturé, ces données sont figées. S'il faut y changer quelque chose, créditez la facture.
Si la facture a été créditée, la fiche l'indique sous le numéro de facture : *créditée par la note de crédit …*, avec un lien
vers la note de crédit.

### Le bon de livraison

**Bon de livraison** ouvre le bon que l'équipe emporte et que le client signe, dans la langue du client. On y trouve
le client, l'adresse d'exécution avec son téléphone et son e-mail (sinon ceux du client ; un autre numéro sur
l'ordre s'y ajoute), le nom de l'exécutant, les heures, la description, les
instructions sous **Travail demandé**, le matériel, le montant du terrain et le mode de paiement (s'ils sont remplis) et
les signatures. La date y figure toujours au format
jour/mois/année. **Imprimer** n'imprime que le bon.

Les heures qui figurent sur le bon se choisissent sur la [fiche d'entreprise](beheer/bedrijfsfiche.fr.md#bon-de-livraison) : le début
et la fin (le réglage par défaut), les heures de travail facturées, ou pas d'heures. Vous y choisissez aussi si les
[prix](beheer/bedrijfsfiche.fr.md#prix-sur-le-bon-de-livraison) figurent sur le bon : chaque ligne avec sa TVA, et le total. Si
*Pas de prix sur ce bon* apparaît au-dessus du bon, le message indique quelle ligne n'a pas encore de prix ou de code TVA. Il
n'est pas imprimé.

![Le bon de livraison d'un ordre de Résidence Les Tilleuls, avec en bas les cases pour les signatures](images/leveringsbon-fr.png "Bon de livraison")

Le bon montre ce qui est enregistré. Si vous avez modifié quelque chose, *enregistrez d'abord* apparaît à côté du
bouton, et vous ne pouvez l'ouvrir qu'après **Enregistrer**.

### Signé par le client

Le client peut signer le bon de livraison sur l'appareil du collaborateur, dans l'[application mobile](app/laten-tekenen.fr.md).
L'ordre de travail est alors terminé. En haut de la fiche figure la carte **Signé par le client**, avec le nom du
signataire, le moment, le collaborateur qui a présenté le bon et la remarque du client.

![La carte Signé par le client en haut de la fiche : qui a signé et quand, avec Bon signé (PDF), Envoyer par e-mail… et Retirer la signature](images/werkorder-getekend-fr.png "Signé par le client")

| Bouton | Ce qu'il fait |
|---|---|
| Bon signé (PDF) | Ouvre le bon de livraison signé dans un nouvel onglet. Le PDF figure aussi parmi les pièces jointes de l'ordre de travail. |
| Créer le bon signé | N'apparaît que si le PDF n'a pas pu être créé lors de la signature. CleanOps le crée alors. |
| Envoyer par e-mail… | Envoie le bon signé au client, avec le texte des [Textes d'e-mail](beheer/mailteksten.fr.md). L'adresse principale du client est proposée, sinon celle de la facturation. L'e-mail figure ensuite sous **Journal** › **E-mails**. |
| Retirer la signature | Retire la signature, après confirmation. Le PDF signé reste parmi les pièces jointes, comme preuve de ce qui a été signé à ce moment. Sa description indique alors *signature retirée le*, avec la date et l'heure. |

Si vous cliquez sur **Bon de livraison** pour un ordre signé, vous voyez qui a signé et quand, avec un bouton vers le PDF signé. Vous
lisez ainsi toujours ce que le client a signé, même si la fiche client ou la fiche entreprise a changé entre-temps.

**Ce que le client a signé est figé.** Tant que la signature est là, vous ne pouvez pas modifier les données du bon de
livraison : le client et l'adresse d'exécution, l'exécutant, la date d'exécution et les heures, la description, le
travail demandé, le matériel, le montant du terrain, le mode de paiement et les cases **Attestation requise** et
**Gros travaux**. Le déplacer sur le [planning](planning.fr.md) ou le supprimer n'est pas possible non plus. La
**facturation** reste ouverte : vous complétez normalement le tarif, le montant et le code TVA, et aussi le prix, le montant et le
code TVA des lignes supplémentaires.

**Si le client a signé un bon avec les prix** (voir
[Prix sur le bon de livraison](beheer/bedrijfsfiche.fr.md#prix-sur-le-bon-de-livraison)), le tarif, la quantité, l'unité, le prix, le
montant et le code TVA sont figés aussi. Seuls le commentaire facture et la référence client restent alors ouverts.

Si quelque chose doit malgré tout changer, retirez la signature. Vous pouvez alors à nouveau modifier l'ordre de
travail, et le client peut signer à nouveau dans l'application tant que l'ordre n'est pas facturé.

### Attestations

En haut à droite de la fiche figure l'onglet **Attestations**, avec le nombre d'attestations de traitement de cet ordre de
travail. **Nouvelle attestation** en établit une ; double-cliquez sur une attestation pour l'ouvrir, l'imprimer ou
l'envoyer par e-mail. Tout sur l'attestation elle-même se trouve dans [Attestations](attesten.fr.md).

![L'onglet Attestations (1) sur la fiche de l'ordre de travail, avec Produit, Quantité, Code EURAL, Entreprise de traitement et Envoyée, et le bouton Nouvelle attestation](images/werkorder-attesten-fr.png "Attestations d'un ordre de travail")

### Temps

En haut à droite de la fiche figure l'onglet **Temps**, avec le nombre d'enregistrements entre parenthèses. Il montre le
temps que les collaborateurs ont enregistré sur cet ordre de travail, dans l'[application mobile](app/aan-de-slag.fr.md) ou
au bureau.

En haut figure le total pour **Travail** et pour **Déplacement**. Si un chrono tourne encore, **Un chrono est en
cours** apparaît à côté.

| Colonne | Explication |
|---|---|
| Collaborateur | Qui a enregistré le temps. |
| Type | **Travail** ou **Déplacement**. |
| Début, Fin | Quand le chrono a démarré et s'est arrêté. S'il tourne encore, **en cours** remplace la fin. |
| Pause (min) | La pause dans cet enregistrement, en minutes. |
| Travaillé | Le temps entre le début et la fin (ou jusqu'à maintenant, si le chrono tourne encore), sans la pause. |
| À la main | Coché si le temps a été encodé ou corrigé à la main, dans l'application ou au bureau, et donc pas mesuré par le chrono. |
| Description | Ce que l'application y a noté. |

![L'onglet Temps (2) sur un ordre de travail : en haut Travail et Déplacement, en dessous un déplacement et un enregistrement À la main avec la description Oublié d'arrêter le chrono, et le bouton Ajouter du temps](images/werkorder-tijd-fr.png "L'onglet Temps")

**Ajouter du temps** permet d'encoder du temps pour un collaborateur : le collaborateur, le type, la date, **De**, **À**
et la pause. Le collaborateur et le jour de l'ordre sont déjà remplis ; adaptez-les si nécessaire. Double-cliquez sur un enregistrement pour le corriger. Dans cette fenêtre, **Arrêter le chrono** arrête
un chrono que le collaborateur a oublié d'arrêter, et **Supprimer** retire l'enregistrement.

CleanOps refuse du temps dans le futur, un enregistrement de plus de 16 heures, et du temps qui chevauche un autre temps
du même collaborateur. Un chrono qui tourne encore ne se modifie qu'après l'avoir arrêté.

Ajouter et corriger du temps est réservé à qui peut modifier les ordres de travail.

### Notes

L'onglet **Notes** regroupe ce qui a été noté sur cet ordre de travail : par les collaborateurs dans
l'[application mobile](app/werkorder.fr.md#notes), ou au bureau. Une note de l'application figure avec **par** et le nom du
collaborateur. **Rechercher dans les notes…** vous permet d'en retrouver une. L'onglet indique combien de notes il y a, par
exemple **Notes (2)**, et elles figurent aussi dans la [facturation](#facturation).

L'équipe lit ces notes dans l'application, y compris ce que vous écrivez au bureau. Si c'est uniquement pour le bureau, notez-le dans
**Remarque interne** sur la fiche : l'équipe ne voit pas ce champ.

Avec **+ Note**, vous en ajoutez une vous-même : un **Objet** (obligatoire), **Quand** et le **Texte**. Passez la souris
sur une note pour **Modifier** et **Supprimer**. Une note supprimée disparaît de la liste, mais reste conservée dans
l'historique.

![L'onglet Notes d'un ordre de travail avec une note venant de l'application, par Julien Lambert](images/werkorder-notities-fr.png "Notes")

Ajouter, modifier et supprimer des notes est réservé à qui peut modifier les ordres de travail.

### Journal

En haut à droite de la fiche figure l'onglet **Journal**, avec **Pièces jointes** — les documents de cet ordre — et
**Historique** : qui a modifié quel champ, quand, et de quelle valeur à quelle valeur. Les photos que les
collaborateurs prennent dans l'[application mobile](app/werkorder.fr.md#photos) se trouvent aussi dans les Pièces jointes.

!!! info "Tous les liens ne sont pas des liens pour tout le monde"
    Vous ne pouvez cliquer sur le numéro du devis ou de la facture que si vous avez accès à cette partie. Sinon, il
    figure comme texte.

## Supprimer un ordre de travail

**Supprimer**, en bas de la fiche, place l'ordre dans la [corbeille](beheer/prullenbak.fr.md). Un ordre facturé ne
peut pas être supprimé, un ordre signé non plus : retirez d'abord la signature.

## Questions fréquentes

**Je ne peux pas modifier la date, le collaborateur ou le travail demandé.**
Le client a signé le bon de livraison. Ce qui figure sur le bon est alors figé. Cliquez sur **Retirer la signature** dans
la carte **Signé par le client** si cela doit malgré tout changer.

**Je ne peux pas choisir le statut.**
Le statut découle des dates. Remplissez une date planifiée et un collaborateur pour *Planifié*, une date d'exécution
pour *À facturer*.

**Je ne peux pas modifier le montant.**
Le montant vaut quantité × prix unitaire. Pour un montant propre, mettez la quantité et le prix unitaire à zéro. Si
l'ordre est facturé, ou si le client a signé un bon de livraison avec les prix, il est figé.

**Le bouton Bon de livraison ne fonctionne pas.**
Vous avez modifié quelque chose qui n'est pas encore enregistré. Cliquez d'abord sur **Enregistrer**.

**Je reçois « Une unité sans quantité n'est pas possible ».**
Indiquez une quantité, ou videz l'unité.
