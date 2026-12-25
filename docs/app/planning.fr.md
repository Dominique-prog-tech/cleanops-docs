---
description: "Le planning dans l'application mobile CleanOps : le travail du jour par collaborateur et équipe, avec Itinéraire, Appeler et l'ordre à côté."
---

# Le planning

L'application s'ouvre sur le planning du jour : les ordres de travail du collaborateur et de son équipe, et ceux où il
est [collègue](../werkorders.fr.md#collegues), dans l'ordre de la journée.

![Le planning dans l'application sur une tablette le lundi 2 novembre, pour Julien Lambert avec Nina Van Hecke : à gauche un ordre de travail avec la partie de la journée, l'heure, le client, l'adresse et Itinéraire, et en bas le bouton Nouvel ordre ; à droite l'ordre choisi de Résidence Les Tilleuls avec Mon chrono](../images/app-planning-fr.png "Le planning"){ width="560" }

## Par ordre de travail

Chaque carte montre la partie de la journée avec l'heure convenue s'il y en a une (par exemple *Entre 9:00 et 11:00*), le client, le numéro de l'ordre de travail avec le collaborateur, ce qu'il
faut faire et l'adresse. **Itinéraire** ouvre le trajet dans l'application de cartes de l'appareil, ou dans celle que le
collaborateur a choisie sous [Profil](aan-de-slag.fr.md#le-profil).

À partir de la version 1.4.21, le **volume estimé**, par exemple *12 m³*, figure aussi sur un ordre de travail si le bureau l'a
[rempli](../werkorders.fr.md#un-nouvel-ordre-de-travail). Le chauffeur sait ainsi d'avance s'il reste de la place dans la citerne.

![Le planning du lundi 28 décembre : l'ordre de travail de Tuincentrum De Linde avec Premier travail et 12 m³, en dessous celui de Janssens Koen avec Matin, et la carte Déchargement](../images/app-planning-volume-fr.png "Le volume estimé")

Le cas échéant, une étiquette indique où en est l'ordre de travail :

| Étiquette | Signification |
|---|---|
| **Terminé** | En vert, la carte un peu plus pâle : le travail est fait. |
| **Chrono en cours** | Le collaborateur y enregistre du temps en ce moment. |
| **Non exécuté** | Planifié sur un jour déjà passé, et pas encore terminé. |
| **urgent** | En rouge (à partir de la version 1.4.4) : le bureau a marqué le travail comme urgent. Il doit se faire au plus vite. |
| **Retour** | En orange (à partir de la version 1.4.0) : l'équipe doit repasser pour ce bon de travail. Voir [Pas terminé : repasser](laten-tekenen.fr.md#pas-termine-repasser). |

![Le planning du lundi 21 décembre avec l'ordre de travail de Janssens Koen, Matin et l'étiquette rouge urgent, sous celui de Tuincentrum De Linde](../images/app-planning-dringend-fr.png "Un ordre de travail urgent")

## Équipe, véhicule et itinéraire du jour

En haut de la journée figurent, s'il y a lieu :

- **Avec** et les noms de ceux qui font partie de l'équipe ce jour-là, comme le bureau l'a composée dans
  [Équipes](../ploegen.fr.md) ;
- la plaque du véhicule : celui du chauffeur de l'équipe, ou sans équipe celui du collaborateur lui-même. C'est le
  véhicule fixe de la [fiche](../medewerkers.fr.md), ou le [véhicule du jour](../planning.fr.md#le-vehicule-du-jour) si le bureau en a
  choisi un ;
- **Chauffeur :** et un nom, si quelqu'un d'autre conduit ;
- le bouton **Itinéraire du jour dans Google Maps**, dès deux adresses ce jour-là : l'itinéraire part de l'entreprise,
  suit l'ordre du planning et revient. Si la journée compte plus d'arrêts que Google n'en accepte dans un seul itinéraire,
  des boutons **Itinéraire, partie 1**, **partie 2**, etc. apparaissent ;
- la **Remarque du planificateur** : la remarque du jour que le bureau a écrite dans Équipes.

![Le planning dans l'application le lundi 2 novembre : Avec Kevin De Wilde, la plaque 1-DEM-002, le bouton Itinéraire du jour dans Google Maps et la Remarque du planificateur, en dessous les ordres de travail](../images/app-planning-dag-fr.png "Équipe, véhicule et itinéraire"){ width="560" }

## Matériel à emporter

À partir de la version 1.4.19, la carte **Matériel à emporter** figure au-dessus des ordres de travail : tout ce dont l'équipe
a besoin ce jour-là. Chaque pièce n'y figure qu'une fois, avec en dessous les clients concernés. Le collaborateur prépare
ainsi tout en une fois le matin, ou la veille au soir en passant au jour suivant.

![Le planning du mercredi 23 décembre avec la carte Matériel à emporter : Caméra pour Van Damme Els et Peeters Annick, Pompe immergée pour Van Damme Els et Tuyau supplémentaire, 90 m pour Peeters Annick, en dessous les ordres de travail](../images/app-planning-materiaal-fr.png "Matériel à emporter")

- La liste vient des **Remarques matériel** de l'[ordre de travail](../werkorders.fr.md) : chaque ligne est une pièce. Au bureau,
  cochez sous **Matériel** ce qu'il faut emporter : la même pièce est alors écrite partout de la même façon et l'app la regroupe.
- Quand un ordre de travail est terminé, son matériel disparaît de la liste.
- Si aucun matériel n'est rempli pour ce jour-là, la carte n'apparaît pas.

## Décharger

Si le bureau planifie un [déchargement](../planning.fr.md#decharger-chez-une-entreprise-de-traitement) chez une entreprise de traitement, il figure
à partir de la version 1.4.20 comme une carte **Déchargement** entre les ordres de travail, à sa place dans la journée. Toute l'équipe de ce
jour la voit.

![Le planning avec la carte Déchargement : Demo Waterzuivering nv, la durée prévue, le collaborateur, l'instruction, un lien, l'adresse avec Itinéraire et le bouton Déchargé](../images/app-planning-lossen-fr.png "Un déchargement")

- La carte montre l'entreprise, la durée prévue, l'instruction du bureau et les liens utiles. Un appui sur un lien ouvre la page dans le
  navigateur. **Itinéraire** ouvre le trajet vers l'entreprise.
- Une fois le déchargement fait, le collaborateur appuie sur **Déchargé**. La carte devient verte, avec l'heure, et le bureau le voit sur le
  tableau de planning. Le bouton apparaît à partir du jour même.
- En cas d'erreur, **Finalement pas déchargé** l'annule.
- Cela fonctionne aussi sans réseau : l'application l'envoie plus tard, avec l'heure de l'appui.

L'**Itinéraire du jour dans Google Maps** passe par l'entreprise, à la place du déchargement dans la journée.

## Blocs et congés

À côté des ordres de travail, le planning montre aussi ce que le bureau a placé sur le [tableau de planning](../planning.md)
sans ordre de travail :

- un **bloc libre**, comme une formation ou un rendez-vous au garage, avec la partie de journée, la durée prévue ou **Toute la journée** ;
- le **congé** du collaborateur lui-même, en haut dans une carte rouge avec **Absence** : le type, « demi-journée » le
  premier jour d'une demi-journée, et la description, comme sur le tableau de planning.

Un bloc ou un congé n'ouvre pas d'ordre de travail. Le bureau modifie un congé sur la fiche du collaborateur ; le
collaborateur le demande via **Congés** dans le menu de l'app.

## Un autre jour

Les flèches à côté de la date passent au jour précédent ou suivant, et **Aujourd'hui** ramène au jour même.

## Un nouvel ordre de travail

Avec **Nouvel ordre** en bas, le collaborateur crée lui-même un ordre de travail, pour lui-même ou un collègue. Voir
[Créer un ordre de travail](werkorder-aanmaken.fr.md). Si vous avez aussi le droit **Modifier les ordres de travail**, le bouton ouvre à partir de la version 1.3.1
le [formulaire du bureau](kantoor-werkorders.fr.md#un-nouvel-ordre-de-travail), avec lequel vous créez aussi un nouveau client.

## Ouvrir l'ordre de travail

Un appui sur une carte ouvre l'ordre de travail. Sur une tablette, le planning et l'ordre choisi sont côte à côte ;
sur un téléphone, l'ordre s'ouvre dans un écran à part.

En haut de l'ordre figurent le client, l'adresse avec **Itinéraire**, **Appeler** pour le numéro de téléphone (le fixe et le GSM, si les deux sont remplis), et ce
qu'il faut faire : **Mission**, **Instruction**, **Matériel** et **Remarque**, s'ils sont remplis. Ce que le
collaborateur fait sur l'ordre de travail est décrit dans [L'ordre de travail](werkorder.fr.md).

## Voir aussi

- [Bien démarrer avec l'application](aan-de-slag.fr.md)
- [Planning](../planning.fr.md) au bureau : qui reçoit quel travail
