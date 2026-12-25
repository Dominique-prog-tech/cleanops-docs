---
description: "Facturer dans CleanOps : choisir par client le travail exécuté et le comptabiliser ; la facture reçoit numéro, échéance et communication."
---

# Facturation

Sur Facturation, vous facturez le travail exécuté. Vous voyez par client les ordres de travail à facturer, vous choisissez ce
qui va sur la facture et vous la comptabilisez. La facture reçoit immédiatement son numéro, son échéance et sa communication
structurée.

![L'écran Facturation de la démo : à gauche par client les colonnes Ordres et Total net avec le bouton Facturer…, à droite les ordres du client choisi avec leur mode de paiement, et au-dessus de cette liste le choix Tous les modes, l'interrupteur Tous les clients et le bouton Supprimer, avec une case par ordre](images/facturatie-lijst-fr.png "Facturation")

## Ouvrir l'écran

Dans le menu de gauche, sous **Ventes**, cliquez sur **Facturation**. Vous le voyez avec le rôle **Financieel** ou en tant
qu'administrateur. Comptabiliser des factures demande en plus le droit *Établir des factures* ; par défaut, seul l'administrateur
l'a.

## Ce qu'il y a à facturer

L'écran affiche deux listes. À gauche, par client, les ordres de travail au statut **À facturer** : du travail avec une date d'exécution qui ne figure
pas encore sur une facture. Le travail coché **Payé en espèces, sans facture** n'y figure pas. Le travail avec un mode de paiement (même *Espèces*) bien.
À droite, les ordres de travail du client sur lequel vous cliquez à gauche.

| Colonne | Contenu |
|---|---|
| Client | Pour qui. Double-cliquez pour ouvrir la fiche client. |
| Ordres | Le nombre d'ordres de travail à facturer pour ce client. |
| Total net | Leur montant hors TVA. |

Le sélecteur de colonnes affiche aussi le **N° client** et l'**Exécution la plus ancienne** : le travail qui attend depuis le plus longtemps.

### Les ordres de travail d'un client

Cliquez à gauche sur un client, ou parcourez la liste avec les flèches du clavier. À droite, vous voyez aussitôt ses ordres de travail avec le numéro,
la date d'exécution, la description, le [mode de paiement](beheer/betaalwijzen.fr.md), le code TVA et le montant. Chaque mode de
paiement donne une facture distincte ; avec la mention *sur place*, CleanOps comptabilise cette facture d'emblée comme payée. Un trait
signifie que l'ordre n'a pas de mode de paiement. La liste déroulante **Tous les modes** au-dessus de la liste n'affiche que les ordres
d'un mode de paiement, ou **Sans mode de paiement**. Ce choix reste actif quand vous cliquez à gauche sur un autre client ; la fenêtre
Facturer montre toujours tous les ordres du client. Sous la description figurent les mêmes signaux que dans la fenêtre
Facturer, par exemple **attestation manquante** ou **sans montant**. Le sélecteur de colonnes affiche aussi la **quantité** et le **prix unitaire**.

Si le client a payé sur place avec un [code QR](beheer/betaalwijzen.fr.md#payer-avec-un-code-qr-sur-place), vous voyez
**payé par code QR**. Si le montant de l'ordre a changé depuis, vous voyez en rouge par exemple
**code QR : 100,00 € scanné, facture 90,75 €**. Vérifiez-le avant de comptabiliser : le client a payé le montant scanné.

Si le client a payé **sur place** un autre montant que celui de la facture, vous voyez en rouge par exemple
**reçu 100,00 €, facture 145,20 €**. Voir [Moins ou plus reçu](#moins-ou-plus-recu).

Cliquez sur le numéro, ou double-cliquez sur la ligne, pour ouvrir l'ordre de travail et le compléter. **← Facturation** vous ramène au même
client et à la même date, avec les nouvelles données. Sans accès aux ordres de travail, le numéro reste du texte simple.

### Tous les clients à la fois

Activez l'interrupteur **Tous les clients** au-dessus de la liste de droite pour voir les uns sous les autres les ordres à facturer de
tous les clients, avec une colonne **Client**. Choisissez à côté un mode de paiement, par exemple celui des espèces sur place, et vous voyez en une
fois tous les paiements en espèces. À côté du nombre figure alors le montant total de ce que la liste affiche : vous recomptez ainsi l'argent reçu.

La facturation reste par client, avec **Facturer…** dans la liste de gauche. Cliquez à gauche sur un client et la liste de droite
n'affiche de nouveau que ses ordres, avec **Tous les modes**. Si vous ouvrez un ordre depuis la liste, **← Facturation** vous ramène dans
le même affichage.

### Supprimer des ordres de travail

Dans la liste de droite, cochez les ordres qui ne seront pas facturés, par exemple un travail payé en espèces sans montant, et cliquez
sur **Supprimer**. Ils vont dans la [corbeille](beheer/prullenbak.fr.md), d'où vous pouvez les restaurer ; cela fonctionne comme
**Supprimer** sur la fiche de l'ordre et dans l'application. Un ordre signé par le client ou déjà facturé reste : la question indique
d'avance lesquels. Vous avez besoin du droit *Modifier les ordres de travail*.

### Facturer jusqu'au

En haut figure la date **Facturer jusqu'au**, par défaut aujourd'hui. Elle fait trois choses :

- elle devient la **date de facture** ;
- elle détermine l'**exercice** ;
- le travail exécuté **plus tard** n'est pas repris.

Une date à plus de 50 jours dans le futur est refusée. Plus de 51 jours dans le passé est possible, mais CleanOps vous avertit.

### Vos propres données manquent

Votre nom, votre adresse et votre numéro de TVA doivent figurer sur chaque facture. S'il en manque un sur la
[fiche d'entreprise](beheer/bedrijfsfiche.fr.md), l'écran affiche en haut, en rouge, **Vous ne pouvez pas encore comptabiliser de
facture.**, avec ce qui manque.

1. Cliquez sur **Ouvrir la fiche d'entreprise ↗**. La fiche s'ouvre dans un nouvel onglet.
2. Complétez les données et cliquez sur **Enregistrer**.
3. Dans la facturation, cliquez sur **Vérifier à nouveau**. Le bloc rouge disparaît et vous pouvez comptabiliser.

Le lien n'apparaît que si vous pouvez modifier la fiche d'entreprise ; sinon, demandez-le à votre administrateur. Si votre entreprise est
établie aux Pays-Bas, le numéro KvK est aussi nécessaire. Une note de crédit reste toujours possible.

Un bloc **orange** ne bloque rien. Il indique que la fiche d'entreprise n'a pas d'IBAN, si bien que le client ne voit pas sur la facture où
il doit payer, ou qu'elle n'a pas d'adresse e-mail. Le même bloc figure dans [Nouvelle facture](facturen.fr.md#une-nouvelle-facture) et
dans la fenêtre **Facture d'acompte**.

## Comptabiliser une facture

Cliquez sur **Facturer…** à côté du client. La fenêtre affiche ses ordres de travail à facturer, tous cochés.

![La fenêtre Facturer avec les ordres de travail d'un client, les boutons Tout et Rien, et Comptabiliser la facture](images/factureren-venster-fr.png "Facturer")

- Décochez ce qui ne doit pas (encore) aller sur la facture ; **Tout** et **Rien** cochent ou décochent tout en une fois. Ce
  que vous décochez reste à facturer.
- Sous la description figure en rouge ce qui manque : **attestation manquante**, **sans montant**, **sans code TVA**. Un ordre
  de travail sans montant ou sans code TVA ne peut pas être comptabilisé.
- **pas encore de prix** figure en rouge lorsqu'un ordre de travail a un tarif ou une quantité, mais un montant de 0,00 €. Cliquez sur
  le numéro et complétez le prix. Si vous comptabilisez quand même, CleanOps cite d'abord ces ordres : ils figurent alors pour 0,00 €
  sur la facture. Ne cliquez sur **Oui, c'est gratuit** que si c'est le cas.
- Cliquez sur **attestation manquante**, ou sur **attestation** en vert s'il y en a déjà une, pour ouvrir les
  [attestations](attesten.fr.md) de cet ordre de travail dans un nouvel onglet. Votre choix dans la fenêtre reste tel quel.
- Le **rapport caméra** figure en vert lorsqu'un rapport est lié à l'ordre de travail, et en rouge sous la forme **rapport caméra
  manquant — l'établir** lorsque l'ordre de travail en demande un et n'en a pas. Un clic ouvre le rapport, ou un nouveau rapport
  pour cet ordre de travail, dans un nouvel onglet (voir [Rapports caméra](cameraverslagen.fr.md#dans-la-facturation)). Vous
  pouvez facturer sans.
- **signé** figure en vert lorsque le client a signé le bon de livraison dans l'[application mobile](app/laten-tekenen.fr.md).
  Un clic ouvre le bon signé dans un nouvel onglet : vous facturez ce que le client a signé.
- **note** ou **2 notes** figure en orange lorsque quelque chose a été noté sur l'ordre de travail, par exemple par le collaborateur
  dans l'[application mobile](app/werkorder.fr.md#notes). Pointez-le pour lire les notes ; un clic les ouvre sur l'ordre de travail,
  dans un nouvel onglet.
- **contrat** ouvre le contrat dans un nouvel onglet.
- Cliquez sur le numéro pour ouvrir l'ordre de travail dans un nouvel onglet et le corriger.
- Pour chaque ordre, vous voyez aussi le **code TVA**, la **quantité** et le **prix unitaire** (vides s'ils valent 0). Attention
  au 6 % : une attestation est alors requise.

Cliquez sur **Comptabiliser la facture** et confirmez. La facture reçoit le numéro suivant. Tant qu'elle n'est ni envoyée ni
payée, vous pouvez encore la [rouvrir](facturen.fr.md#rouvrir) ; ensuite, seule une note de crédit la corrige. La facture s'ouvre aussitôt avec l'aperçu avant impression (voir
[Factures](facturen.fr.md#imprimer)). Avec **← Facturation** en haut de la facture, vous continuez avec le client suivant : la date, le mode de paiement et votre
recherche sont encore là. Si aucun ordre de travail n'est coché, la fenêtre l'indique en haut et rien n'est
comptabilisé.

Si un ordre coché a changé depuis l'ouverture de la fenêtre, par exemple parce qu'un collègue a adapté le montant, CleanOps ne
comptabilise **rien**. En haut figurent l'ordre concerné et ce qui a changé, et la liste montre les nouvelles données. Vos coches
restent en place. Vérifiez votre choix et recommencez.

### Ce qui se passe à la comptabilisation

- Chaque ordre de travail devient une ligne, avec le tarif, la quantité et le prix de l'ordre de travail. S'il porte des [lignes supplémentaires](werkorders.fr.md#lignes-supplementaires), chacune devient une ligne à part en dessous. Une première ligne sans montant n'y figure alors pas.
- La **TVA** est additionnée par code TVA.
- L'**échéance** découle du délai de paiement du client. Une note de crédit échoit à sa propre date.
- La facture reçoit une **communication structurée** et un poste ouvert.
- Si une ligne porte **6 % de TVA**, la phrase d'attestation figure sur la facture, dans la langue du client. S'il n'y a
  pas de phrase d'attestation dans cette langue, rien n'est comptabilisé (voir [Textes de facture](beheer/factuurteksten.fr.md)).
  À **0 %**, la mention d'autoliquidation figure sur l'impression.
- Les ordres de travail passent à **Facturé**, avec le numéro de facture.

### Une facture par mode de paiement

Si les ordres cochés portent des [modes de paiement](beheer/betaalwijzen.fr.md) différents, CleanOps établit **une facture par mode
de paiement**. La fenêtre montre le mode par ordre et indique d'avance combien de factures il y aura ; le bouton s'appelle alors
**Comptabiliser les factures**. Après la comptabilisation, un message donne les numéros.

- La facture mentionne son mode de paiement.
- Si le mode est **payé sur place**, CleanOps enregistre directement le paiement dans le journal de ce mode. La facture est payée,
  ne demande pas de virement et n'arrive pas dans les rappels. L'impression et la facture électronique indiquent **Payé via …**. Si le
  collaborateur a noté un autre montant, voyez [Moins ou plus reçu](#moins-ou-plus-recu).
- Si un mode payé sur place n'a pas de journal valable, **rien** n'est comptabilisé, pas non plus les autres factures.
- Avec un acompte, un seul mode de paiement est possible : la déduction figure sur une seule facture.
- Un ordre payé avec un **code QR** reçoit toujours **sa propre facture**, avec la communication de ce code. La fenêtre le compte
  dans le nombre de factures. Il ne peut pas être ajouté à une facture existante.

Si le total net est négatif, le document devient une **note de crédit**. La fenêtre le dit d'avance : la phrase sous la liste
parle de la note de crédit et le bouton s'appelle **Comptabiliser la note de crédit**. Si des ordres avec un montant positif et
négatif sont cochés, la fenêtre signale qu'ils sont compensés sur un seul document ; pour une note de crédit séparée, décochez
les ordres négatifs et comptabilisez-les ensuite à part.

### Moins ou plus reçu

Le collaborateur note sur l'ordre de travail ce que le client a payé sur place (**Montant du terrain**). Si ce montant diffère de plus de
2 cents de la facture, les deux montants figurent en rouge près de l'ordre.

**Moins reçu.** La fenêtre Facturer demande ce que vous voulez enregistrer :

- **Le montant reçu** (choisi d'avance) : le reste demeure ouvert dans les [Postes ouverts](openstaande-posten.fr.md) et suit les rappels.
  La facture indique par exemple *Reçu via Espèces : 100,00 €* et ne demande que le solde.
- **Le montant total** : la facture est entièrement payée. Choisissez-le si le montant noté n'est pas correct et que le client a
  bien tout payé.

**Plus reçu.** La facture est payée pour son propre montant. Après la comptabilisation, CleanOps indique combien a été reçu en trop, pour
que vous puissiez le vérifier.

## Acomptes

Vous établissez une facture d'acompte sur la [fiche client](klanten.fr.md#les-boutons-en-bas) avec **Facture d'acompte** :
indiquez le **Montant net** et le **Code TVA**, puis cliquez sur **Créer**. S'il en manque un, la fenêtre indique lequel. Si
vous facturez ensuite le travail de ce client, la fenêtre de choix montre l'acompte ouvert avec une case **Déduire…**. Cochée,
CleanOps déduit l'acompte et la facture devient une **facture de solde**. La case est cochée d'office si le travail choisi couvre
l'acompte, et décochée pour un travail plus petit. Si vous la cochez quand même alors que l'acompte est plus élevé, la fenêtre
indique que la facture de solde devient une note de crédit et que l'acompte est épuisé. La confirmation mentionne aussi la déduction.

Si un ordre choisi a été **payé sur place** (un mode de paiement comme Cash ou Payconiq), la case est décochée et grisée. Le
client a déjà payé ce travail : la facture reste normale, sans déduction. L'acompte reste
ouvert pour une prochaine facture. Si vous décochez cet ordre, vous pouvez à nouveau déduire l'acompte du reste.

### Un acompte sur un devis

Sur un devis **accepté**, vous établissez un acompte avec **Facture d'acompte** — voir [Devis](offertes.fr.md#les-autres-boutons).
Indiquez un **pourcentage** ou un **montant** hors TVA ; la fenêtre montre aussitôt comment CleanOps le répartit sur les taux de
TVA du devis. La TVA est ainsi correcte : si le devis a des lignes à 21 % et à 6 %, l'acompte reçoit une ligne par taux, dans la
même proportion. Il ne peut y avoir qu'un acompte ouvert par devis.

L'acompte que propose la fenêtre de choix :

- Si le travail choisi provient d'un devis avec un acompte ouvert, **cet** acompte-là.
- Sinon un acompte établi sur la fiche client, sans devis.
- CleanOps ne propose jamais l'acompte d'un **autre** devis.

La déduction sur la facture de solde se fait par taux de TVA, comme l'acompte a été payé.

## Questions fréquentes

**Un ordre de travail ne figure pas dans la liste.**
Il n'a pas le statut À facturer, il porte la case Payé en espèces, sans facture, ou il a été exécuté après la date Facturer jusqu'au.

**La comptabilisation est refusée.**
CleanOps dit pourquoi : un ordre de travail sans montant ou sans code TVA, un délai de paiement inconnu sur la fiche client,
[des données manquantes de votre propre entreprise](#vos-propres-donnees-manquent), ou un ordre de travail qui figure entre-temps déjà sur
une facture. Corrigez-le et comptabilisez à nouveau.

**Je ne vois pas le bouton Facturer….**
Il faut pour cela le droit *Établir des factures*. Demandez-le à votre administrateur.

## Voir aussi

- [Factures](facturen.fr.md)
- [Ordres de travail](werkorders.fr.md)
- [Clients](klanten.fr.md)
