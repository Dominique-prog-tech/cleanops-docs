---
description: "Devis dans CleanOps : établir un devis, le suivre jusqu'à son acceptation ou sa perte, et transformer un devis accepté en ordre de travail."
---

# Devis

Sur Devis, vous établissez des devis pour vos clients, vous les suivez jusqu'à ce qu'ils soient acceptés ou perdus, et
vous transformez un devis accepté directement en ordre de travail.

![La liste des devis de la démo avec quatre devis : Envoyé, Accepté, Brouillon et Perdu, et une date en rouge sous Suivi le](images/offertes-lijst-fr.png "Devis")

## Ouvrir l'écran

Dans le menu de gauche, sous **Ventes**, cliquez sur **Devis**. La liste affiche par défaut la dernière version de chaque
devis.

## La liste

| Colonne | Contenu |
|---|---|
| N° | Le numéro du devis. La numérotation recommence à 1 chaque année. Les devis de l'année la plus récente figurent en haut. |
| Version | La version du devis. |
| Date, Validité | La date du devis et jusqu'à quand il est valable (sur la fiche : **Valable jusqu'au**). |
| Client, Description | Pour qui, et à quel sujet. |
| HTVA, Total | Le montant hors TVA et TVA comprise. |
| Utilisateur | Qui a établi le devis. |
| Statut | Brouillon, Envoyé, Accepté, Perdu ou Expiré. Accepté figure en vert. |
| Suivi le | Quand vous relancez le client. **En rouge et en gras** pour un devis envoyé dès que cette date est aujourd'hui ou passée. |

En haut, choisissez un **Statut** et, sous **Versions**, la **Dernière** ou **Toutes** les versions. Sous **Statut**
figure aussi **À suivre** : les devis envoyés dont la date de suivi est aujourd'hui ou passée. Sélectionnez un devis
et ouvrez à droite le volet **Journal** pour ses pièces jointes et son historique. Double-cliquez pour ouvrir le devis.

Le nombre à côté de **Devis** dans le menu compte les devis envoyés que vous deviez relancer aujourd'hui ou avant.

## Un nouveau devis

Cliquez sur **Nouveau devis**, cherchez le client par nom ou numéro de client et cliquez dessus. Sous chaque nom figure l'adresse, pour distinguer les clients qui portent le même nom. Le même bouton
figure sur la [fiche client](klanten.fr.md#les-boutons-en-bas).

Si le client est **bloqué**, ou n'accepte **plus de nouvelles affaires**, c'est indiqué en haut du nouveau devis. Dans le second
cas, **Enregistrer** demande d'abord *Enregistrer quand même ?*. Il en va de même quand vous choisissez un autre client avec
**Changer…**.

Un nouveau devis reçoit la date du jour, **Valable jusqu'au** dans 30 jours et **Suivi le** dans 10 jours. Il commence
comme **Brouillon**. Il reçoit son numéro à l'enregistrement : le numéro suivant de l'année de la date du devis.

## Le devis

![Le devis du Tuincentrum De Linde : le client avec Changer, les champs et la première ligne avec sa description détaillée](images/offerte-fiche-fr.png "Un devis")

Le devis est réparti en trois blocs : **Devis**, **Remarques et impression** et **Lignes**.

**Devis**

| Champ | Ce que vous indiquez |
|---|---|
| Client | Pour qui est le devis. Avec **Changer…**, vous choisissez un autre client ; il vaut pour toutes les versions du devis. |
| Description | Le sujet du devis, en quelques mots. 200 caractères au maximum. |
| Statut | Où en est le devis. Voir aussi [Le statut](#le-statut). |
| Référence | Par exemple la référence du client. 50 caractères au maximum. |
| Date du devis, Valable jusqu'au, Suivi le | Les trois dates du devis. |

**Remarques et impression**

| Champ | Ce que vous indiquez |
|---|---|
| Remarques (client) | Figurent sur le devis pour le client. **Insérer un texte…** en dessous ajoute à la fin un texte des [textes de facture](beheer/factuurteksten.fr.md), dans la langue du client ; vous l'adaptez ensuite librement. La mention TVA 6 % n'y figure pas : elle va sur la facture. |
| Remarques internes | Pour vous seul ; elles ne figurent pas sur le devis. |
| Sur l'impression | Si les **Colonnes** (quantité, unité, prix unitaire) et les **Totaux** figurent sur le devis. Sans colonnes, le client ne voit que les descriptions et les montants par ligne. Sans totaux, **Montants hors TVA.** figure sous les lignes, pour que le client sache que la TVA s'y ajoute. |

### Les lignes

Le bloc **Lignes** porte les lignes du devis.

Chaque ligne est une partie de l'offre.

- Choisissez d'abord un **Tarif** : il remplit en une fois la description, la description détaillée, l'unité, le prix
  unitaire et le code TVA. Vous ne voyez que les tarifs dans la langue du client. Le crayon ✎ à côté permet de créer ou de choisir
  un tarif sans quitter le devis ([Tarifs](beheer/tarieven.fr.md#potlood)).
- Adaptez la **Description**, la **Quantité**, l'**Unité** et le **P. unitaire** si nécessaire. Une ligne sans tarif est
  possible.
- Choisissez un **Code TVA**. Il est obligatoire ; le pourcentage vient du code TVA.
- Le bouton **⋯** au bout de la ligne ouvre un menu : **Monter** et **Descendre** déplacent la ligne, **Dupliquer la
  ligne** en fait une copie en dessous, **Supprimer la ligne** la supprime.
- Si la ligne ne porte pas encore de tarif et que vous pouvez gérer les tarifs, **Enregistrer comme tarif…** en fait tout de suite un tarif : vous choisissez un code et le reste vient de la ligne.
- Dans le même menu, **Description** ouvre la **description détaillée** de la ligne : un texte plus long qui figure sur le
  devis et sur l'ordre de travail. Le libellé indique s'il y en a déjà une : *ajouter*, *afficher* ou *masquer*.

**+ Ajouter une ligne** ajoute une ligne vide en dessous. En bas figurent le total hors TVA et TVA comprise.

### Enregistrer

Un devis en brouillon s'enregistre avec **Enregistrer**. S'il est déjà envoyé, accepté ou perdu, CleanOps vous demande ce
que vous voulez :

- **Enregistrer / nouvelle version** : le client garde la version qu'il a reçue, et vos modifications deviennent une
  nouvelle version avec le même numéro. Celle-ci commence en **Brouillon**, car elle n'est pas encore partie ; si vous avez choisi
  vous-même un autre **Statut** à l'écran, c'est celui-là qui compte.
- **Écraser la version** : les modifications remplacent la version actuelle.

S'il manque quelque chose, comme un code TVA sur une ligne, CleanOps l'indique.

## Les versions

L'onglet **Versions** affiche toutes les versions du devis, la plus récente en haut. **Ouvrir** affiche une version plus
ancienne, **Activer** en refait la version actuelle.

![L'onglet Versions d'un devis avec deux versions, dont la version 2 est l'actuelle](images/offerte-versies-fr.png "Versions")

**Plus… → Commencer une nouvelle version** copie le devis enregistré vers une nouvelle version en brouillon. Les modifications non
encore enregistrées ne sont pas reprises ; utilisez pour cela **Enregistrer / nouvelle version**. Si de telles
modifications figurent à l'écran, CleanOps demande d'abord si vous voulez les abandonner — comme pour **Dupliquer**,
réactiver une version antérieure et créer un ordre de travail à partir du devis.

Un devis a toujours exactement une version actuelle. Si vous supprimez la version actuelle, seule celle-ci disparaît et la précédente
redevient l'actuelle ; la fenêtre indique laquelle. Si vous la restaurez depuis la [corbeille](beheer/prullenbak.fr.md), elle
redevient l'actuelle, sauf s'il existe entre-temps une version plus récente.

Si vous créez un ordre de travail à partir d'une version plus ancienne, CleanOps demande d'abord si c'est bien celle-là. Si vous
confirmez, l'ordre reprend le texte et les montants de cette version, et celle-ci redevient l'actuelle.

## Les autres boutons

**Statut…**, **Créer un ordre de travail**, **Devis en ligne…**, **Facture d'acompte**, **Commencer une nouvelle version**
et **Dupliquer…** se trouvent sous **Plus…** en bas de la fiche, pour que les boutons tiennent sur une seule ligne.

| Bouton | Ce qu'il fait |
|---|---|
| Statut… | Change le statut, par exemple en **Accepté** ou **Perdu**, sans ouvrir le devis pour le modifier. |
| Envoyer par e-mail… | Envoie le devis au client avec le PDF — voir [Envoyer par e-mail](#envoyer-par-e-mail). |
| Envoyer un rappel… | Remplace **Envoyer par e-mail…** tant que le devis est **Envoyé**. Renvoie le devis avec le texte de rappel — voir [Un rappel](#un-rappel). |
| Créer un ordre de travail | Crée un ordre de travail à l'adresse du client, avec la description et les lignes du devis comme travail et le montant hors TVA. Les pièces jointes du devis sont reprises. Le devis passe à **Accepté**. Si le devis a des lignes avec des codes TVA différents, par exemple 6 % et 21 %, l'ordre de travail contient une ligne par code TVA, chacune avec son propre montant. Si un ordre de travail a déjà été créé à partir de ce devis, le nouveau ne reçoit pas de montant et CleanOps l'indique ; avec des codes TVA différents, vous choisissez alors aussi le code TVA vous-même. |
| Devis en ligne… | Met le devis sur une page où le client l'accepte ou le refuse — voir [Faire accepter en ligne](#faire-accepter-en-ligne). |
| Facture d'acompte | Uniquement sur un devis **accepté**, si vous pouvez facturer. Un pourcentage ou un montant hors TVA, réparti sur les taux de TVA du devis — la fenêtre montre la répartition avant la création. La facturation propose cet acompte pour le travail de ce devis ; voir [Facturation](facturatie.fr.md#un-acompte-sur-un-devis). |
| Dupliquer… | Crée un nouveau devis avec son propre numéro à partir de celui-ci, pour le même client ou un autre. Les lignes, la description et les remarques pour le client sont reprises ; la référence et la remarque interne non. Le doublon porte votre nom comme utilisateur. |
| Aperçu | Affiche le devis en PDF, dans la langue du client. **Télécharger** l'enregistre. À la fin figurent, sur une page à part, les conditions générales de la [fiche d'entreprise](beheer/bedrijfsfiche.fr.md#conditions-generales) dans la langue du devis — si elles y sont remplies. L'aperçu montre le devis enregistré : si vous avez modifié quelque chose qui n'est pas encore enregistré, CleanOps demande d'abord si vous voulez enregistrer, puis affiche l'aperçu. Pour un devis déjà envoyé au client, cette question enregistre dans une **nouvelle version** ; pour écraser la version, annulez et utilisez **Écraser la version**. |
| Supprimer | Déplace le devis vers la [corbeille](beheer/prullenbak.fr.md), après confirmation. S'il est en ligne, CleanOps retire aussi le lien. |

### Le statut

| Statut | Signification |
|---|---|
| Brouillon | En préparation, pas encore chez le client. |
| Envoyé | Chez le client. **Envoyer par e-mail…** met un brouillon automatiquement sur Envoyé. La date de suivi compte. |
| Accepté | Le client est d'accord. **Créer un ordre de travail** met lui-même le devis sur Accepté. |
| Perdu | Le client ne donne pas suite au devis. |
| Expiré | Le devis n'est plus valable. |

## Envoyer par e-mail

**Envoyer par e-mail…** envoie le devis au client avec le PDF en pièce jointe. La fenêtre s'ouvre, déjà remplie :

![La fenêtre Envoyer par e-mail pour un devis de Camping Zonnedal avec À, l'adresse de facturation cochable sous Cc, Objet, le Message, la Pièce jointe et l'Expéditeur, avec le bouton Envoyer](images/offerte-mailen-fr.png "Envoyer par e-mail")

- **À** — l'adresse e-mail du client. Ses autres adresses, comme celle de facturation, figurent comme case à cocher sous
  **Cc**.
- **Objet** et **Message** — le texte d'e-mail d'un devis, dans la langue du client, avec le numéro et la date jusqu'à
  laquelle le devis est valable. Vous réglez ce texte dans [Textes d'e-mail](beheer/mailteksten.fr.md) ; ici, vous
  l'adaptez pour cet e-mail seulement.
- En bas figurent la **Pièce jointe** et l'**Expéditeur**. À partir de la version 2, la pièce jointe porte le numéro de
  version, par exemple *devis-12-version-2.pdf*. **Voir** à côté de la pièce jointe l'ouvre dans un aperçu ; ce que vous avez déjà modifié dans la fenêtre reste en place.
  En haut à droite, **Fiche client ↗** ouvre la fiche du client dans un nouvel onglet.
- **Joindre un fichier** — glissez votre propre fichier dans la zone ou cliquez dessus, par exemple un plan. 10 Mo maximum par
  fichier et 20 Mo ensemble.

Cliquez sur **Envoyer**. L'e-mail part réellement chez le client. Un devis en **Brouillon** passe ensuite sur **Envoyé** ;
un devis accepté, perdu ou expiré garde son statut.

Quelques points à savoir :

- L'e-mail porte le devis **enregistré**, comme l'aperçu avant impression. Si vous avez modifié quelque chose qui n'est pas
  encore enregistré, la fenêtre d'e-mail ne s'ouvre pas et CleanOps vous demande d'abord d'enregistrer.
- Si le devis a été modifié ou envoyé pendant que la fenêtre d'e-mail était ouverte, l'e-mail ne part pas et la fenêtre dit
  pourquoi. Fermez-la et rouvrez-la.
- L'envoi n'est possible que pour la **version actuelle**. Une version plus ancienne n'a pas de bouton
  **Envoyer par e-mail…**.
- Si le devis n'imprime pas ses totaux, l'e-mail ne mentionne pas non plus le total.
- Dans l'**Aperçu avant impression**, un bouton permet aussi d'envoyer le devis par e-mail.

### Un rappel

Tant que le devis est **Envoyé**, **Envoyer un rappel…** le renvoie avec le texte de rappel de
[Textes d'e-mail](beheer/mailteksten.fr.md) et le PDF. Un rappel ne change rien au devis : le statut et la date de suivi
restent. Si vous voulez relancer plus tard, adaptez vous-même la date de suivi.

Sur un devis envoyé, **Envoyer un rappel…** remplace donc **Envoyer par e-mail…**. Pour renvoyer le devis lui-même,
utilisez **Envoyer par courriel** dans l'**Aperçu avant impression** ; CleanOps demande d'abord si vous voulez le renvoyer.

### L'onglet E-mails

Sous **Journal**, **E-mails** montre ce qui a été envoyé par e-mail pour cette version du devis : quand, à qui, si
l'e-mail a été remis, le texte tel qu'il est parti (**Afficher le texte**) et le PDF joint.

![L'onglet E-mails d'un devis : un e-mail avec le statut Remis, l'objet, À, le PDF envoyé et Afficher le texte](images/offerte-mails-fr.png "E-mails")

## Faire accepter en ligne

Avec **Plus… → Devis en ligne…**, vous mettez le devis sur une page où le client le consulte et l'accepte ou le refuse
directement. Pour accepter, le client tape son nom et coche son accord. Sa réponse arrive d'elle-même sur le devis.

![La fenêtre Devis en ligne pour un devis de Camping Zonnedal : en ligne depuis, valable jusqu'au, le lien avec Copier et Voir comme le client, et les boutons Présenter à nouveau, Envoyer par e-mail…, Retirer et Fermer](images/offerte-online-fr.png "Devis en ligne")

### Mettre le devis en ligne

1. Ouvrez le devis et cliquez sur **Plus… → Devis en ligne…**.
2. La fenêtre indique ce que le client reçoit. Cliquez sur **Mettre en ligne**.
3. La fenêtre affiche le lien. Envoyez-le au client avec **Envoyer par e-mail…**, ou copiez-le avec **Copier**.

La mise en ligne n'est possible que si :

- le devis est enregistré : si vous avez modifié quelque chose qui n'est pas encore enregistré, CleanOps demande d'abord
  d'enregistrer ;
- c'est la **version actuelle** ;
- le devis est **Brouillon** ou **Envoyé** ;
- la date **Valable jusqu'au** n'est pas dépassée. Sinon, modifiez-la d'abord.

Si ce n'est pas possible, CleanOps dit pourquoi dès que vous cliquez sur **Devis en ligne…**.

Le lien reste ouvert jusqu'à la fin du jour **Valable jusqu'au**. Sans date, il reste ouvert 30 jours. La fenêtre indique
jusqu'à quand.

### Ce que voit le client

- La page est dans la langue du client, avec le numéro et la description du devis. Le devis complet est joint en PDF à
  votre e-mail.
- Le total n'y figure que si le devis imprime ses totaux (**Totaux** sous **Sur l'impression**). Sinon, la fenêtre indique
  que le total n'apparaît pas sur la page.
- Si votre [fiche d'entreprise](beheer/bedrijfsfiche.fr.md#conditions-generales) contient des conditions générales dans la
  langue du client, le client les accepte aussi.
- Le client ne peut répondre qu'une fois. Ensuite, le lien n'affiche plus que sa réponse.

**Voir comme le client ↗** ouvre la page telle que le client la voit, avec une barre jaune au-dessus. Les boutons n'y
fonctionnent pas : vous n'acceptez donc rien par erreur. N'envoyez jamais ce lien au client.

### Le lien dans l'e-mail

Si le devis est en ligne, **Envoyer par e-mail…** met le lien dans l'e-mail, dans un paragraphe à part : *Vous pouvez aussi
consulter ce devis en ligne et l'accepter ou le refuser directement*. C'est aussi le cas pour **Envoyer un rappel…**.
L'emplacement de ce paragraphe dépend de `{{document.onlinelink}}` dans le texte de l'e-mail (voir
[Textes d'e-mail](beheer/mailteksten.fr.md#les-variables)). Si cette variable manque dans votre propre texte, le paragraphe
vient à la fin. Si le devis n'est pas en ligne, il n'y a pas de paragraphe.

**Envoyer par e-mail…** dans la fenêtre Devis en ligne ferme la fenêtre et ouvre la fenêtre d'envoi habituelle.

### Ouvert

Tant que le client n'a pas répondu, une ligne grise figure en haut du devis, par exemple :
*En ligne depuis le 06/12/2026, valable jusqu'au 23/12/2026. Ouvert le 07/12/2026 à 09:14, 2 fois (dernière fois le
08/12/2026 à 16:40).*

- Une ouverture ne compte que lorsque quelqu'un fait quelque chose sur la page : faire défiler, toucher ou cliquer. Ainsi,
  un logiciel de sécurité qui teste le lien à l'avance ne compte pas.
- Il est écrit **ouvert**, pas lu. CleanOps ne sait pas non plus qui a ouvert la page : un lien peut être transféré.
- Si vous ouvrez le lien vous-même, cela compte aussi. **Voir comme le client** ne compte pas.
- Si vous présentez une nouvelle version, le comptage recommence.
- Si CleanOps ne peut pas le vérifier à ce moment-là, rien n'est indiqué sur l'ouverture. Cela ne veut donc pas dire que
  personne n'a ouvert la page.

### Présenter une nouvelle version

Si vous créez une nouvelle version d'un devis en ligne, le lien affiche encore la version précédente. La fenêtre indique
quelle version est en ligne. Cliquez sur **Présenter à nouveau** : la nouvelle version vient derrière le même lien, et le
client n'a pas besoin d'un nouveau lien.

### Modifier le devis alors qu'il est en ligne

Si vous modifiez le devis lui-même, par exemple un prix, avec **Écraser la version**, le client voit encore le contenu précédent derrière
le lien. En haut du devis figure alors en orange : *Ce devis a changé depuis sa mise en ligne. Derrière le lien, le client voit encore le
contenu précédent, pour 1.000,00 € TVA comprise.* La fenêtre d'envoi par e-mail dit la même chose.

Cliquez sur **Présenter à nouveau…** et présentez le devis à nouveau : le même lien affiche alors le nouveau contenu. Si vous ne le faites
pas et que le client répond entre-temps, CleanOps conserve sa réponse, mais le statut du devis ne change pas : le client a vu autre chose
que ce qui figure maintenant.

Une remarque interne ou une autre date de suivi ne compte pas comme une modification : le client ne la voit pas.

### Retirer

**Retirer** met le devis hors ligne. Le client ne peut alors plus l'accepter ni le refuser ; qui ouvre le lien reçoit un
message. Un lien retiré ne revient pas : si vous remettez le devis en ligne plus tard, un nouveau lien est créé.

### La réponse du client

Quand le client répond, CleanOps la traite de lui-même :

- **Accepté** — le devis passe à **Accepté**. Aucun ordre de travail n'est créé automatiquement : utilisez
  **Plus… → Créer un ordre de travail**.
- **Refusé** — le devis passe à **Perdu**.

En haut du devis figurent alors qui a répondu et quand, par exemple *Accepté en ligne par Els Peeters le 08/12/2026 à
16:42.* Le nom est celui que le client a tapé. CleanOps vous envoie aussi un e-mail, à l'adresse e-mail de votre
[fiche d'entreprise](beheer/bedrijfsfiche.fr.md). S'il n'y a pas d'adresse, aucun e-mail ne part ; le devis affiche quand
même la réponse.

Avec la réponse, CleanOps conserve comme preuve ce que le client a vu et fait : son choix, le nom qu'il a tapé, le moment,
l'adresse IP et le navigateur, le texte d'accord, le titre et le montant tels qu'il les a vus, et la langue.

![Le devis de Tuincentrum De Linde avec en haut, en vert : Accepté en ligne par Els Peeters, avec la date et l'heure](images/offerte-online-aanvaard-fr.png "Accepté en ligne")

!!! warning "Un message orange : la réponse n'a pas été appliquée"
    Parfois, CleanOps ne peut pas appliquer la réponse au devis, par exemple parce que vous l'avez entre-temps mis vous-même
    sur **Accepté** ou **Perdu**, que vous avez retiré le lien, que vous avez modifié le devis sans le présenter à nouveau, ou
    qu'il existe une version plus récente qui n'est pas encore en ligne. La réponse figure alors en orange en haut du devis, avec la raison, et le statut ne change pas. Le
    client a pourtant vu « Merci » et pense que c'est réglé : contactez-le.

## Travaux supplémentaires de l'app

Si un collaborateur voit sur place un travail qui ne figure pas dans la mission, il le propose dans l'
[app mobile](app/werkorder.fr.md#travaux-supplementaires) : quoi et combien, avec des photos, mais sans prix. Chaque
proposition devient un devis en **Brouillon** pour le client de l'ordre de travail.

- Le menu **Suppléments** sous Vente montre les propositions encore en brouillon. Le compteur rouge les compte.
- En haut du devis figure **Supplément de l'app sur l'ordre de travail …**, avec l'adresse de cet ordre de travail.
  Cliquez sur le numéro pour ouvrir l'ordre de travail. Le collaborateur figure comme auteur.
- Les lignes n'ont pas encore de prix. Si l'ordre de travail avait un code TVA, il figure déjà sur les lignes ; sinon,
  vous en choisissez un. Complétez les prix et enregistrez. Les photos du collaborateur se trouvent dans les pièces jointes.
- Dès que le devis n'est plus en brouillon (envoyé, accepté ou perdu) ou qu'il est supprimé, il ne compte plus. Le
  collaborateur voit dans l'app où en est sa proposition.

## L'onglet Journal

En haut à droite figure l'onglet **Journal**. Il contient les **Pièces jointes** — les documents du devis, comme un plan ou
une photo —, les **E-mails** (voir ci-dessus) et l'**Historique** : qui a modifié quoi et quand.

## Questions fréquentes

**Je ne vois pas de bouton Envoyer par e-mail… ou Envoyer un rappel….**
Vous consultez une version plus ancienne, ou vous n'avez pas le droit de modifier les devis. L'un des deux figure toujours :
**Envoyer un rappel…** pour un devis **Envoyé**, sinon **Envoyer par e-mail…**.

**Je ne vois pas Devis en ligne… sous Plus….**
Vous consultez une version antérieure, ou vous n'avez pas le droit de modifier les devis.

**Le client dit qu'il a accepté, mais le devis est toujours Envoyé.**
Regardez en haut du devis. S'il y a un message orange, la réponse n'a pas été appliquée ; la raison y figure. S'il n'y a
rien, aucune réponse n'est arrivée : le client a peut-être fermé la page avant de cliquer sur **Accepter le devis**.

**Il est écrit « Pas encore ouvert » : le client n'a-t-il pas reçu l'e-mail ?**
Pas forcément. Cela dit seulement que personne n'a rien fait sur la page. Vérifiez sous **E-mails**, dans **Journal**, si
l'e-mail a été délivré.

**Pourquoi le total ne figure-t-il pas dans l'e-mail ?**
Le devis n'imprime pas ses totaux (la case sous **Sur l'impression**). L'e-mail le tait aussi, et la fenêtre indique que
ces données restent vides.

**Un tarif ne figure pas dans la liste.**
Vous ne voyez que les tarifs non archivés dans la langue du client. S'il n'y a aucun tarif dans cette langue, l'écran
l'indique. Les tarifs se gèrent dans [Tarifs](beheer/tarieven.fr.md).

**Pourquoi un nouveau devis porte-t-il le numéro 1 ?**
La numérotation recommence chaque année, comme dans l'application précédente. L'année vient de la date du devis.

**Sous Plus…, je ne vois pas Créer un ordre de travail.**
Il faut pour cela le droit de modifier les ordres de travail.

**Je reçois le message « quelqu'un d'autre a aussi modifié … entre-temps ».**
Un collègue a enregistré le même champ pendant que votre fiche était ouverte. Aucune de vos modifications n'a été enregistrée.
Rouvrez la fiche : vous y voyez ce qui s'y trouve maintenant et pouvez saisir à nouveau votre modification. Si votre collègue
a modifié un autre champ que vous, vous ne recevez pas ce message : les deux modifications sont conservées.
Les lignes d'un devis comptent comme un tout : si vous et un collègue avez tous deux modifié les lignes, celui qui enregistre en
second reçoit ce message.

## Voir aussi

- [Clients](klanten.fr.md)
- [Ordres de travail](werkorders.fr.md)
- [Textes d'e-mail](beheer/mailteksten.fr.md)
- [Tarifs](beheer/tarieven.fr.md)
