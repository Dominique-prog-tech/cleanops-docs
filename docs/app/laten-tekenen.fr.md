---
description: "Faire signer le client dans l'application mobile CleanOps : vérifier, signer, envoyer le bon signé, terminer, ou repasser plus tard."
---

# Faire signer

Quand le travail est terminé, le collaborateur fait signer le bon de livraison par le client sur son appareil. L'ordre
de travail est alors terminé, et CleanOps crée aussitôt un bon de livraison signé. Si le client est absent, il termine
sans signature.

## Faire signer le client

En bas de l'ordre de travail, le collaborateur appuie sur **Faire signer le client**. Cela se fait en deux étapes.

Si votre entreprise facture des heures ou un tarif de démarrage, **Vérifier les heures** vient d'abord : le collaborateur
confirme les lignes proposées (voir [Heures et tarif de démarrage](werkorder.fr.md#heures-et-tarif-de-demarrage)). Après la
signature, les lignes sont figées.

### 1. Vérifier

L'application montre le client, l'adresse et le numéro de l'ordre de travail, puis ce qui est rempli : le travail
demandé, la remarque, le matériel, le temps, les lignes sous *Matériel et heures*, le montant et le mode de paiement. Le client vérifie ce qui a été fait. Le
collaborateur appuie sur **D'accord, signer**.

Sous **Texte pour la facture** figure le texte qui viendra sur la facture, pour que le client le vérifie aussi. Personne
ne le modifie ici : le collaborateur le remplit à l'avance sur l'ordre de travail (voir
[Texte pour la facture](werkorder.fr.md#texte-pour-la-facture), à partir de la version 1.4.13 de l'application). S'il n'y
a pas de texte, le titre n'apparaît pas non plus. Dans les versions 1.4.9 à 1.4.12, le collaborateur adaptait encore le
texte ici.

![L'écran Signature du client à la vérification : Résidence Les Tilleuls avec l'adresse et l'ordre de travail 900144, la Mission, le Temps, le Montant de 98,50 et le Mode de paiement Payconiq, et en bas D'accord, signer](../images/app-nakijken-fr.png "Vérifier"){ width="560" }

Un montant que le collaborateur a saisi sans l'enregistrer est d'abord transmis : le client signe ce qu'il a vu à
l'écran.

**Prix.** Si votre entreprise affiche les [prix sur le bon de livraison](../beheer/bedrijfsfiche.fr.md#prix-sur-le-bon-de-livraison),
toutes les lignes figurent ici sous **Prix** avec leur prix et leur TVA, ainsi que le **Total TVAC**, à partir de la version 1.4.22
de l'application. Le client lit donc avant de signer ce qui figurera sur le bon. Un montant sur place n'est plus repris que s'il
diffère de ce total. Si le bureau modifie un prix pendant que le client vérifie, l'application refuse la signature et demande de
vérifier à nouveau.

### 2. Signer

Le collaborateur indique le **Nom du signataire**. Si le client veut ajouter quelque chose, il appuie sur **Ajouter une
remarque**. Le client signe avec le doigt dans le cadre blanc ; **Effacer** permet de recommencer. Enfin, le
collaborateur appuie sur **Signer**.

À partir de la version 1.4.24 de l'application, le bouton retour de l'appareil le ramène ici à l'étape **Vérifier** ; la signature
reste. S'il ferme ensuite l'écran alors que quelque chose est déjà rempli, l'application pose d'abord la question.

![L'écran de signature avec le Nom du signataire Claire Dumont, Ajouter une remarque, le cadre blanc avec une signature, et les boutons Effacer et Signer](../images/app-tekenen-fr.png "Signer"){ width="560" }

L'ordre de travail est alors **terminé** : il passe au statut **À facturer** et est prêt pour la
[facturation](../facturatie.fr.md). CleanOps crée un **bon de livraison signé** en PDF, dans la langue du client, et le
conserve avec l'ordre de travail.

## Après la signature

En haut de l'ordre de travail figure maintenant la carte **Signé par le client**, avec le nom et le moment. Elle porte
deux boutons :

- **Voir le bon signé** ouvre le PDF sur l'appareil.
- **Envoyer au client** envoie le bon signé par e-mail.

![L'ordre de travail après la signature : la carte Signé par le client avec Claire Dumont et le moment, les boutons Voir le bon signé et Envoyer au client, et dans le planning l'étiquette Terminé](../images/app-getekend-fr.png "Signé par le client"){ width="560" }

Avec **Envoyer au client**, l'adresse e-mail du client est déjà remplie : l'adresse principale, sinon celle de la
facturation. Le collaborateur peut la modifier. Plusieurs adresses se séparent par `;` : la première est le
destinataire, les autres reçoivent une copie. **Envoyer** fait partir l'e-mail, avec le texte des
[Textes d'e-mail](../beheer/mailteksten.fr.md). Aucun e-mail ne part jamais tout seul. Si une adresse n'appartient pas au
client (ni sur la fiche client, ni sur l'adresse d'exécution), l'e-mail part quand même, mais l'app le signale après l'envoi.
Le bureau le retrouve dans le [journal des actions](../beheer/actielogboek.fr.md).

![La fenêtre Envoyer le bon signé avec l'Adresse e-mail du client remplie, l'explication sur le texte et les adresses, et les boutons Annuler et Envoyer](../images/app-mail-fr.png "Envoyer au client"){ width="560" }

Ce qui figure sur le bon de livraison est ensuite figé, aussi au bureau. Voir
[Signé par le client](../werkorders.fr.md#signe-par-le-client).

## Terminer sans signature

Si le client est absent, le collaborateur appuie sur **Terminer sans signature** et confirme. L'ordre de travail passe
aussi au statut **À facturer**. Si votre entreprise facture des heures ou un tarif de démarrage, **Vérifier les heures**
vient ici aussi d'abord.

L'ordre de travail reçoit comme date d'exécution le dernier jour où du temps de **travail** a été enregistré. S'il était planifié lundi et que
l'équipe n'y a travaillé que mercredi, mercredi figure sur le bon et sur la facture. Sans temps enregistré, c'est le jour planifié qui vaut.
Il en va de même pour la signature.

Une fois l'ordre terminé, le collaborateur ne peut plus le modifier dans l'application, ni y ajouter ou supprimer des
notes ou des photos ; corriger son propre temps reste possible. **Faire signer reste possible** tant que l'ordre n'est
pas facturé : si le client passe plus tard, le collaborateur appuie encore sur **Faire signer le client**.

Un ordre de travail planifié à une date future ne peut pas être terminé ni signé. À partir de la version 1.3.4, c'est indiqué
au-dessus des boutons. S'il peut planifier, il le place là sur aujourd'hui avec **Déplacer à aujourd'hui**, même s'il était dans
une autre semaine (voir [Déplacer un ordre de travail](kantoor-werkorders.fr.md#deplacer-un-ordre-de-travail)).

## Pas terminé : repasser

À partir de la version 1.4.0. Si l'équipe doit repasser pour le même bon de travail, le collaborateur appuie sur **Pas
terminé : repasser** au lieu de terminer, et confirme avec **Repasser**. L'ordre de travail reste ouvert : les heures, le
matériel, les photos et les notes y restent.

![La fenêtre Repasser plus tard ? au-dessus de l'ordre de travail 900157 : l'explication que le bon reste ouvert et que le bureau planifie la deuxième visite, avec Annuler et Repasser, et en bas les boutons Faire signer le client, Terminer sans signature et Pas terminé : repasser](../images/app-teruggaan-fr.png "Pas terminé : repasser"){ width="560" }

Sur l'ordre de travail et dans le planning figure ensuite l'étiquette orange **Retour**. Le bureau la voit sur le tableau
de planning et planifie la deuxième visite. Lors de cette visite, le collaborateur termine simplement, ou fait signer le
client : l'étiquette disparaît alors d'elle-même. En cas d'erreur, il appuie sur **Annuler le retour**.

## Questions fréquentes

**Le temps de la première visite compte-t-il s'il termine après la deuxième visite ?**
Oui. C'est le même ordre de travail : **Vérifier les heures** additionne le temps des deux visites.

**Le client était absent à la fin du travail. Peut-il encore signer plus tard ?**
Oui, tant que l'ordre de travail n'est pas facturé. Ouvrez l'ordre dans l'application et appuyez sur **Faire signer le
client**.

**Le client a signé, mais quelque chose ne va pas sur le bon.**
Demandez au bureau de retirer la signature sur l'ordre de travail (voir
[Signé par le client](../werkorders.fr.md#signe-par-le-client)). Le bureau peut ensuite corriger l'ordre, et le client
peut signer à nouveau.

**Notre entreprise affiche les prix sur le bon, mais l'application n'en montre aucun.**
Une ligne n'a pas encore de prix ou de code TVA. Le bureau les complète sur l'ordre de travail ; ouvrez ensuite l'ordre à nouveau.
Le client peut aussi signer sans prix : ils ne figurent alors pas non plus sur le bon.

**À la vérification, le client veut un autre texte sur la facture.**
Fermez la vérification avec la croix en haut, adaptez le texte sous **Texte pour la facture** sur l'ordre de travail et
faites vérifier le client à nouveau. Après la signature, seul le bureau modifie encore le texte, dans le **Commentaire
facture** de l'ordre de travail.

**Où trouver le bon signé au bureau ?**
Sur l'ordre de travail, avec **Bon signé (PDF)** dans la carte Signé par le client, et parmi les pièces jointes. Dans la
[Facturation](../facturatie.fr.md), *signé* figure à côté de l'ordre de travail, avec un lien vers le bon.

## Voir aussi

- [L'ordre de travail](werkorder.fr.md)
- [Ordres de travail](../werkorders.fr.md#signe-par-le-client), l'ordre signé au bureau
- [Textes d'e-mail](../beheer/mailteksten.fr.md), le texte de l'e-mail
