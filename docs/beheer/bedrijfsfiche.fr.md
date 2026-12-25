---
description: "La fiche d'entreprise dans CleanOps : nom, adresse, TVA, banque et logo, le code TVA par défaut, les heures dans l'app, rappels et Peppol."
---

# Fiche d'entreprise

Les données de votre propre entreprise : nom, adresse, coordonnées, numéro de TVA et banque, votre logo, le
délai entre deux rappels, le code TVA déjà rempli, les heures que l'app facture, et comment votre entreprise figure
dans une facture électronique via Peppol.

![La fiche d'entreprise avec les blocs TVA, Heures et tarif de démarrage dans l'app, Planning avec heures, Bon de livraison, Facture, Comptabilité avec l'Adresse du bureau comptable et l'Adresse pour les factures d'achat, Peppol et Attestations de traitement](../images/bedrijfsfiche-fr.png "Fiche d'entreprise")

!!! note "Où CleanOps utilise ces données aujourd'hui"
    Le **délai entre deux rappels** détermine directement quels postes figurent dans la liste *Prochain rappel*
    des postes ouverts.

    Le nom, l'adresse, le contact, le numéro de TVA, l'IBAN, le BIC et le logo forment l'**en-tête** des factures,
    notes de crédit, devis, lettres de rappel et attestations que vous imprimez ou envoyez par e-mail dans CleanOps —
    voir [Factures](../facturen.fr.md#imprimer).

    Le nom, la rue, le code postal, la commune et le numéro de TVA sont **nécessaires pour facturer**, aux Pays-Bas aussi le numéro KvK.
    S'il en manque un, CleanOps ne comptabilise pas de facture : voir
    [Vos propres données manquent](../facturatie.fr.md#vos-propres-donnees-manquent).

    Les **conditions générales** figurent sur une page à part à la fin de chaque facture et de chaque devis — voir
    [Conditions générales](#conditions-generales).

## Ouvrir l'écran

Cliquez sur **Administration** en bas du menu, puis sur la tuile **Fiche d'entreprise**.

## Identité et adresse

Le **nom** est obligatoire, 60 caractères au maximum. C'est le nom tel qu'il doit figurer sur vos propres
documents — votre en-tête. Il est indépendant du nom sous lequel ADM-Concept vous connaît.

En dessous : rue, numéro, code postal, commune et pays. Le code postal et la commune se complètent
mutuellement : si vous choisissez un code postal, la commune apparaît automatiquement. Le champ Commune propose
ensuite les localités de ce code postal — pour 9800 par exemple Deinze, Astene, Vinkt et les autres sections.
Vous pouvez aussi taper vous-même un nom. Le pays est une liste de choix.

Le pays de votre entreprise est aussi le pays par lequel commence chaque nouvelle adresse : pour un nouveau client, une
nouvelle adresse d'un client, un fournisseur, un collaborateur, une entreprise de traitement et un nouveau client depuis le
planning, il est déjà rempli. Pour chaque adresse, vous choisissez un autre pays.

## Contact

Téléphone, e-mail et site web. Lors de l'enregistrement, CleanOps vérifie qu'un numéro et une adresse e-mail
saisis sont valides. Les laisser vides est permis ; les remplir à moitié ne l'est pas.

Si un client répond à un e-mail pour lequel vous n'avez pas choisi d'[expéditeur](mailafzenders.fr.md) propre, sa réponse arrive à cette
adresse e-mail. S'il n'y en a pas, cette réponse ne vous parvient pas ; la fenêtre d'envoi et la facturation l'indiquent en orange.

## Données fiscales et bancaires

Le **numéro de TVA** doit figurer sur chaque facture. CleanOps vérifie le chiffre de contrôle d'un numéro belge
et l'enregistre dans son écriture fixe, par exemple `BE 0123.456.749`. À côté du champ se trouve
**Rechercher** : ce bouton consulte le numéro auprès de la Banque-Carrefour des Entreprises et complète votre
adresse avec ce qui y est enregistré. Si le pays de votre entreprise est les Pays-Bas, ce bouton n'apparaît pas, et
CleanOps vérifie la forme néerlandaise (p. ex. NL123456789B01).

!!! note "Rien ne revient ?"
    L'écran dit pourquoi. *« La BCE ne connaît pas ce numéro »* : le numéro a été recherché et n'y figure
    pas — vérifiez-le. *« La recherche BCE est momentanément indisponible »* : rien n'a été recherché ;
    réessayez plus tard. Dans les deux cas, vous pouvez aussi compléter l'adresse à la main.

Votre nom n'est **pas** écrasé lors de la recherche.

Si votre entreprise est établie aux Pays-Bas, un champ **N° KvK (Pays-Bas)** apparaît aussi sous le numéro de TVA :
les huit chiffres de votre inscription à la Chambre de commerce néerlandaise (KvK). Vous pouvez taper des espaces et
des points ; CleanOps n'enregistre que les chiffres. Le numéro figure dans l'en-tête de vos factures, offres, rappels,
attestations et rapports caméra, à côté du numéro de TVA : `TVA NL123456789B01 · KvK 12345678`. Si vous le laissez
vide, l'en-tête ne change pas.

L'**IBAN** est lui aussi vérifié sur son chiffre de contrôle et enregistré par groupes de quatre
(`BE68 5390 0754 7034`). À côté, le **BIC**. Le fichier SEPA de la [proposition de paiement](../betalingsvoorstel.md)
paie vos fournisseurs depuis cet IBAN.

## Logo

Glissez une image dans le cadre, ou cliquez dessus pour en choisir une. Les formats autorisés sont **PNG et
JPEG**, jusqu'à 2 MB. Pour remplacer un logo, choisissez simplement une nouvelle image. **Supprimer** l'enlève
définitivement.

## Style des documents

À côté du logo, vous donnez aux documents la couleur et la ligne de pied de page de votre entreprise. Elles
figurent sur la **facture et la note de crédit**, le **devis**, la **lettre de rappel**, l'**attestation** et le
**rapport caméra**.

![Le bloc Style des documents avec une couleur d'accent vert foncé, un texte de pied de page et l'aperçu en dessous](../images/bedrijfsfiche-huisstijl-fr.png "Style des documents")

- **Couleur d'accent** : choisissez une couleur dans la case, ou tapez le code de votre charte graphique (p. ex.
  `#1A6B3C`). Le titre, le nom de votre entreprise, les lignes sous l'en-tête et les en-têtes de tableau, et le total
  prennent cette couleur. CleanOps refuse une couleur trop claire (jaune, gris clair) : elle est illisible sur du
  papier blanc. **Sans couleur** revient à la mise en page grise habituelle.
- **Texte de pied de page** : une ligne en bas de chaque page, jusqu'à 150 caractères, par exemple votre
  disponibilité ou votre site web. Avec une couleur d'accent, il s'affiche en lettres blanches sur une bande de
  cette couleur ; sans couleur, en gris au-dessus du numéro du document.

L'**aperçu** sous les champs montre aussitôt le résultat. Si vous laissez les deux champs vides, les documents
restent comme avant.

## Rappels

Le **délai entre deux rappels** fixe le nombre minimum de jours entre deux relances pour un même poste : un poste
ne revient dans la liste *Prochain rappel* que lorsque son dernier rappel date d'au moins ce délai. Si vous
laissez le champ vide, 15 jours s'appliquent.

## Nouveaux clients

Le **délai de paiement par défaut** s'applique à un client que vous créez [depuis le planning](../planning.fr.md#un-client-au-telephone-nouvel-ordre-de-travail) :
au téléphone, personne ne le demande, et sans délai de paiement, CleanOps ne peut pas créer de facture. Si vous laissez le champ
vide, le panneau demande le délai pour chaque nouveau client. Vous en choisissez un autre plus tard sur la fiche client.

## TVA

Le **Code TVA par défaut** est déjà rempli pour tout ce que vous créez : un ordre de travail, un contrat, une ligne d'offre
ou de facture, un tarif, et dans l'[app](../app/werkorder.fr.md#materiel-et-heures). Vous l'y modifiez à chaque fois. Vous
choisissez parmi les [codes TVA](btw-codes.fr.md) actifs. Si vous laissez le champ vide, vous choisissez le code TVA vous-même
à chaque fois.

Le matériel qu'un collaborateur ajoute dans l'app reçoit le code TVA du tarif. Si le tarif n'en a pas, il reçoit le code TVA
par défaut.

Avec **Les collaborateurs peuvent choisir la TVA du matériel dans l'app**, vous laissez le collaborateur choisir un autre code TVA
pour cette ligne, par exemple 6 % s'il apparaît sur place que l'habitation y a droit. Par défaut, c'est désactivé : seul le bureau
modifie alors la TVA. Le réglage vaut pour tous les collaborateurs de votre entreprise, à partir de la version 1.4.22 de l'app. Un
ordre de travail déjà ouvert dans l'app suit la modification après actualisation (tirer l'écran vers le bas).

## Planning avec heures

Ces champs valent pour l'affichage [Heures](../planning.fr.md#heures) du tableau de planning.

| Champ | Ce que vous indiquez |
|---|---|
| **Début de la journée de travail**, **Fin de la journée de travail** | les heures de travail normales de vos équipes. Vide, c'est de 7:00 à 17:00. |
| **Marge entre deux travaux (minutes)** | le temps fixe ajouté entre deux travaux, pour le trajet et le rangement, jusqu'à 120 minutes. Elle ne compte pas avant le premier ni après le dernier travail. |

![Le bloc Planning avec heures avec Début de la journée de travail, Fin de la journée de travail et Marge entre deux travaux (minutes)](../images/bedrijfsfiche-planning-uren-fr.png "Planning avec heures")

Si quelqu'un travaille à d'autres heures un jour donné, vous l'adaptez sur le tableau de planning, d'un clic sur son nom au-dessus de la colonne.

## Heures et tarif de démarrage dans l'app

Avant qu'un collaborateur termine un ordre de travail dans l'app ou fasse signer le client, l'app propose des lignes à partir
du temps que l'équipe a enregistré sur cet ordre (voir [Matériel et heures](../app/werkorder.fr.md#materiel-et-heures)). Ici,
vous choisissez quels tarifs et comment arrondir.

| Champ | Ce que vous indiquez |
|---|---|
| **Tarif travail sur place** | le tarif du temps de travail, par exemple un tarif horaire. |
| **Tarif déplacement** | le tarif du temps de déplacement. Ce peut être le même tarif que pour le travail, ou un autre. |
| **Arrondir par** | quart d'heure, demi-heure ou heure. Un bloc entamé compte entièrement : 61 minutes arrondies au quart d'heure font 1,25 heure. |
| **Tarif de démarrage** | un tarif ajouté une fois par ordre de travail, par exemple des frais de déplacement fixes ou un tarif minimum. |
| **Temps de travail compris (minutes)** | le temps de travail compris dans le tarif de démarrage. Les heures de travail ne comptent qu'au-delà. Uniquement avec un tarif de démarrage. |

![La fiche d'entreprise avec le bloc TVA et le code TVA par défaut 21 %, et le bloc Heures et tarif de démarrage dans l'app avec Heure de travail, Déplacement à l'heure, arrondi au quart d'heure, Tarif de démarrage et 30 minutes de temps de travail compris](../images/bedrijfsfiche-app-fr.png "TVA et heures dans l'app")

Un exemple : un tarif de démarrage avec 30 minutes de temps de travail compris, arrondi au quart d'heure. L'équipe a
travaillé 1 heure 10 et a roulé 20 minutes. L'app propose :

- **Tarif de démarrage**, 1 fois ;
- **Travail sur place**, 0,75 heure : 70 minutes moins les 30 comprises font 40 minutes, arrondies à 45 minutes ;
- **Déplacement**, 0,5 heure : 20 minutes, arrondies à 30 minutes.

Le prix et la TVA viennent du tarif. Le collaborateur peut adapter la quantité ; la ligne porte alors *quantité adaptée*. Il
n'adapte pas le prix.

- Le temps est celui de **tous les collaborateurs ensemble** sur l'ordre de travail, comme dans l'onglet [Temps](../werkorders.fr.md#temps).
- Un champ vide : cette ligne ne vient pas. Tous les champs vides : l'app ne propose rien.
- Avec 0 minute de temps compris, le tarif de démarrage est un montant fixe en plus des heures, comme des frais de
  déplacement. S'il coûte autant que le temps compris au tarif horaire, il fonctionne comme un temps minimum.
- Un tarif archivé n'est plus proposé. Choisissez-en alors un autre ici.

## Bon de livraison

Sous **Heures sur le bon de livraison**, vous choisissez ce que le [bon de livraison](../werkorders.fr.md#le-bon-de-livraison) indique sur les heures :

| Choix | Ce qui figure sur le bon |
|---|---|
| **Début et fin** | de la première à la dernière heure enregistrée, par exemple *08:00 – 16:30*. Une pause n'est pas déduite ici. C'est le réglage par défaut. |
| **Heures de travail** | les heures de travail facturées : la quantité de la ligne *heures de travail de l'app*, par exemple *5,00 h*. Sans ligne d'heures, aucune ligne n'y figure. |
| **Pas d'heures** | rien sur les heures. |

![Le bloc Bon de livraison avec les listes Heures sur le bon de livraison sur Début et fin et Prix sur le bon de livraison sur Pas de prix, et l'explication en dessous](../images/bedrijfsfiche-leveringsbon-fr.png "Bon de livraison")

### Prix sur le bon de livraison

Sous **Prix sur le bon de livraison**, vous choisissez si le client signe avec ou sans les prix :

| Choix | Ce qui figure sur le bon |
|---|---|
| **Pas de prix** | aucun prix. C'est le réglage par défaut. |
| **Uniquement en cas de paiement sur place** | les prix, pour un client qui paie sur place : les ordres de travail où l'app montre le bloc *Paiement sur place*. |
| **Toujours** | les prix, sur chaque bon de livraison. |

Avec les prix, le bon montre chaque ligne avec sa quantité, son prix, sa TVA et son montant, puis le total hors TVA, la TVA par
taux et le **total TVA comprise**. C'est le même total que sur une facture pour ce seul ordre. Si la facture porte plusieurs
ordres, il peut y avoir un centime de différence à cause de l'arrondi de la TVA. Dans l'app, le client vérifie les mêmes lignes avant de
signer (voir [Faire signer](../app/laten-tekenen.fr.md#1-verifier)).

- **S'il manque un prix ou un code TVA, le bon ne montre aucun prix.** Sinon, le client signerait pour un total trop bas. Un prix de
  0 compte aussi comme manquant. Au bureau, un message au-dessus du bon indique quelle ligne n'a pas encore de prix.
- **Après la signature, les prix sont figés.** Pour en modifier un malgré tout, retirez la signature (voir
  [Signé par le client](../werkorders.fr.md#signe-par-le-client)).
- Les collaborateurs ont besoin de la version 1.4.22 de l'app. N'activez ce choix que lorsque tous l'ont : dans une version plus
  ancienne, le client ne voit pas les prix à la vérification, mais bien sur le bon signé.

Un bon déjà signé par le client reste tel qu'il a été signé, même si vous changez ce choix.

## Facture

Sous **Lignes sur la facture**, vous choisissez comment les lignes figurent sur la [facture](../facturen.fr.md#imprimer) :

| Choix | Ce qui figure sur la facture |
|---|---|
| **Chaque ligne séparément** | chaque ligne avec la quantité, l'unité, le prix unitaire et le montant : l'ordre de travail, les heures de travail, le matériel. C'est le réglage par défaut. |
| **Une ligne par ordre de travail** | par ordre de travail une seule ligne avec la date, la description, la remarque de facturation et le montant total. Pas d'heures, pas de matériel, pas de prix unitaires. |

Avec **Une ligne par ordre de travail** :

- Si l'ordre de travail n'a pas de description propre, parce que tout vient de l'app, la ligne indique *Ordre de travail* et le numéro, avec la remarque de facturation en dessous.
- Un ordre de travail soumis à deux taux de TVA reçoit deux lignes : une par taux.
- Les lignes sans ordre de travail, comme une ligne libre ou un acompte, restent chacune une ligne à part.
- Le choix vaut pour l'impression, la facture dans le mail et la copie jointe à un rappel. Une facture déjà envoyée suit aussi ce choix quand vous la réimprimez.
- La facture électronique (Peppol) et la comptabilité gardent toujours chaque ligne. Le total et la TVA restent les mêmes.

## Comptabilité

Avec **Envoyer chaque jour les factures et notes de crédit au bureau comptable**, chaque document part automatiquement
chez votre comptable. Chaque matin, CleanOps envoie par facture ou note de crédit jusqu'à la veille un e-mail à
l'**adresse du bureau comptable**, avec la facture électronique (UBL) et le PDF inclus.

| Champ | Ce que vous complétez |
|---|---|
| **Envoyer chaque jour les factures et notes de crédit au bureau comptable** | activé ou non. |
| **Adresse du bureau comptable** | l'adresse e-mail où votre comptable reçoit les factures, par exemple la boîte de son logiciel comptable. Obligatoire dès que la case est cochée. |
| **Langue des e-mails** | néerlandais ou français, pour les e-mails des factures et des factures d'achat. L'objet et les noms des fichiers suivent cette langue : *Facture_20262356.xml* ou *Factuur_20262356.xml*, *Facture_achat_…* ou *Aankoopfactuur_…*. La facture elle-même reste dans la langue du client. |
| **Envoyer à partir du** (à côté de l'adresse) | seules les factures et notes de crédit dont la date de document est à partir de ce jour partent chez votre comptable. Quand vous cochez la case, CleanOps complète la date du jour ; vous pouvez choisir un jour antérieur. |
| **Envoyer chaque jour les factures d'achat au bureau comptable** | activé ou non. |
| **Adresse pour les factures d'achat** | l'adresse e-mail où votre comptable reçoit les factures d'achat. Obligatoire dès que la case est cochée ; peut être la même que ci-dessus. |
| **Envoyer à partir du** (à côté de cette adresse) | la même chose pour les factures d'achat, sur la date de comptabilisation. |
| **Envoyer les fichiers pour le comptable seulement à la main** | activé : les [fichiers pour le comptable](../aankoopfacturen.md#un-fichier-pour-le-comptable) ne partent pas chaque matin, mais seulement quand vous choisissez **Comptabilité → Vers la comptabilité…** dans Factures d'achat, et alors tous en une fois. Désactivé (par défaut) : chaque matin. |

Avec la deuxième case, les factures et notes de crédit d'achat que vous enregistrez dans CleanOps (à la main ou via
Peppol) partent aussi chaque matin chez votre comptable, vers une adresse propre : beaucoup de logiciels comptables ont
une boîte distincte pour les achats. Une facture d'achat envoyée ne peut ensuite plus être modifiée — voir
[Factures d'achat](../aankoopfacturen.md#vers-la-comptabilite).

!!! note "Tant que votre application précédente établit les factures, CleanOps n'envoie rien"
    Sinon, votre comptable recevrait chaque facture deux fois. CleanOps ne commence qu'après le passage, et alors
    exactement aux documents que votre application précédente n'avait pas encore envoyés.

Sous la case, CleanOps indique combien de documents partent le premier matin. Vérifiez ce nombre avant d'enregistrer :
sans date à **Envoyer à partir du**, tout ce qui n'a jamais été envoyé part, même des documents d'il y a des années, et la
phrase s'affiche dans une autre couleur.

!!! tip "Lors du passage depuis votre application précédente"
    Choisissez à **Envoyer à partir du** le premier jour dont votre application précédente n'envoyait plus les
    documents à votre comptable. Ce qui précède, votre comptable l'a déjà.

Si l'envoi d'un document échoue, il repart le lendemain matin.

Si quelqu'un enregistre une facture rouverte au moment même où elle part au bureau, votre comptable a reçu la version précédente.
CleanOps ne coche alors rien et envoie la nouvelle version lors du prochain envoi ; le rapport de l'envoi le signale. Votre
comptable reçoit alors ce numéro deux fois : le second e-mail est le bon.

## Peppol

Le bloc **Peppol** indique comment votre entreprise figure comme expéditeur dans une facture électronique, lorsque vous envoyez une
facture via Peppol (voir [Factures](../facturen.fr.md#envoyer)).

| Champ | Ce que vous remplissez |
|---|---|
| **Identifiant Peppol** | votre adresse sur le réseau Peppol, par exemple `0208:0123456749` — 0208 suivi de votre numéro d'entreprise. |
| **Nom** | le nom dans la facture électronique, par exemple votre nom légal. |
| **Rue et numéro**, **Code postal**, **Commune**, **Pays** | l'adresse dans la facture électronique. |
| **E-mail**, **IBAN**, **Site web** | votre contact et le compte sur lequel le client paie. |

Un champ vide reprend la donnée de la fiche ci-dessus. Si vous ne remplissez rien, votre entreprise figure dans la facture
électronique comme sur votre en-tête. Lors d'un passage, CleanOps reprend ces données de votre application précédente.

## Attestations de traitement

Le bloc **Attestations de traitement** porte deux données qui figurent sur chaque
[attestation de traitement](../attesten.fr.md) :

| Champ | Ce que vous indiquez |
|---|---|
| **N° d'enregistrement** | le numéro d'enregistrement qui figure dans l'en-tête de l'attestation, 50 caractères au plus. |
| **Signataire des attestations** | le nom en bas de l'attestation, après « Pour » et le nom de votre entreprise — par exemple *Jean Dupont, gérant*. 60 caractères au plus. |

Un champ vide ne figure pas sur l'attestation. Lors d'une migration, CleanOps ne les reprend pas : votre application
précédente les avait dans le modèle de l'attestation. Remplissez-les ici une fois.

![Le bloc Attestations de traitement sur la fiche entreprise avec N° d'enregistrement et Signataire des attestations](../images/bedrijfsfiche-attesten-fr.png "Attestations de traitement")

## Conditions générales

Dans le bloc **Conditions générales**, vous indiquez le texte de vos conditions générales, en deux langues :

| Champ | Ce que vous indiquez |
|---|---|
| **En néerlandais** | les conditions pour vos documents en néerlandais. |
| **En français** | les conditions pour vos documents en français. |

Le texte figure sur une **page à part à la fin** de chaque [facture](../facturen.fr.md#imprimer) et de chaque
[devis](../offertes.fr.md), dans la langue du document. Une note de crédit ne reçoit pas cette page, une lettre de rappel
non plus. Une ligne vide commence un nouveau paragraphe. Si vous laissez un champ vide, il n'y a pas de page dans cette
langue.

## Enregistrer ou annuler

**Enregistrer** conserve vos modifications. **Annuler** les abandonne et vous ramène à l'administration.

## Questions fréquentes

**Mon client demande pourquoi les heures et le matériel figurent sur la facture.**
Choisissez **Une ligne par ordre de travail** sous *Facture*. Chaque ordre de travail n'affiche alors que le montant total, avec la
description et la remarque de facturation. Indiquez dans cette remarque ce que vous avez fait : c'est ce que le client lit.

**L'app ne propose pas d'heures.**
Vérifiez qu'un tarif est rempli sous *Heures et tarif de démarrage dans l'app*. Si vos ordres de travail viennent encore de
votre application précédente, l'app ne propose rien : les lignes ne peuvent pas y être ajoutées. Le collaborateur a besoin
de la version 1.4.0 de l'app ou plus récente.

**Mon numéro de TVA est refusé.**
Le chiffre de contrôle ne correspond pas : les deux derniers chiffres découlent du reste du numéro. Vérifiez le
numéro sur un document officiel, ou récupérez-le avec **Rechercher**.

**J'ai cliqué sur Rechercher et mon adresse a changé.**
C'est l'effet voulu : le bouton reprend l'adresse telle qu'elle figure à la Banque-Carrefour. Si elle est
incorrecte, corrigez-la à la main et enregistrez.

**J'ai modifié le délai, mais la liste Prochain rappel ne change pas.**
Les derniers rappels de vos postes datent alors tous d'avant l'ancien comme le nouveau délai. La différence ne
se voit que pour des postes relancés récemment.
