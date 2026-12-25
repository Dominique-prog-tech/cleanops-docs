---
description: "De planning in de mobiele app van CleanOps: het werk van de dag per medewerker en ploeg, met Route, Bellen en de werkorder ernaast."
---

# De planning

De app opent op de planning van vandaag: de werkorders van de medewerker en zijn ploeg, en die waar hij
[collega](../werkorders.md#collegas) op is, in de volgorde van de dag.

![De planning in de app op een tablet op maandag 2 november, met de ploeg van Tom Verbeke: links twee werkorders, elk met het tijdsdeel, de klant, het adres en Route, en onderaan de knop Nieuwe werkorder; rechts de gekozen werkorder van Tuincentrum De Linde met Mijn teller](../images/app-planning.png "De planning"){ width="560" }

## Per werkorder

Op elke kaart staan het tijdsdeel met het afgesproken uur als dat er is (bijvoorbeeld *Tussen 9:00 en 11:00*), de klant, het nummer van de werkorder met de medewerker, wat er moet gebeuren en het
adres. Met **Route** opent de weg in de kaartapp van het toestel, of in de app die de medewerker onder
[Profiel](aan-de-slag.md#het-profiel) koos.

Vanaf versie 1.4.21 staat bij een werkorder ook de **geschatte hoeveelheid**, bijvoorbeeld *12 m³*, als het kantoor die
[invulde](../werkorders.md#een-nieuwe-werkorder). Zo weet de chauffeur vooraf of er nog plaats is in de tank.

![De planning op maandag 28 december: de werkorder van Tuincentrum De Linde met Eerste werk en 12 m³, daaronder die van Janssens Koen met Voormiddag, en de kaart Lossen](../images/app-planning-volume.png "De geschatte hoeveelheid")

Staat het er, dan zegt een label hoe de werkorder ervoor staat:

| Label | Betekenis |
|---|---|
| **Afgerond** | In het groen, de kaart iets vager: het werk is gedaan. |
| **Teller loopt** | De medewerker registreert er nu tijd op. |
| **Niet uitgevoerd** | Gepland op een dag die al voorbij is, en nog niet afgerond. |
| **dringend** | In het rood (vanaf versie 1.4.4): het kantoor markeerde het werk als dringend. Het moet zo snel mogelijk gebeuren. |
| **Teruggaan** | In het oranje (vanaf versie 1.4.0): de ploeg moet nog eens terug voor deze werkbon. Zie [Nog niet klaar: teruggaan](laten-tekenen.md#nog-niet-klaar-teruggaan). |

![De planning op maandag 21 december met de werkorder van Janssens Koen, Voormiddag en het rode label dringend, onder die van Tuincentrum De Linde](../images/app-planning-dringend.png "Een dringende werkorder")

## Ploeg, voertuig en dagroute

Bovenaan de dag staat, als het er is:

- **Met** en de namen van wie die dag mee in de ploeg zit, zoals het kantoor het op [Ploegen](../ploegen.md) samenstelde;
- het kenteken van de wagen: die van de chauffeur van de ploeg, of zonder ploeg die van de medewerker zelf. Dat is
  het vaste voertuig van de [fiche](../medewerkers.md), of het [voertuig van de dag](../planning.md#het-voertuig-van-de-dag) als het
  kantoor er een koos;
- **Chauffeur:** en een naam, als iemand anders rijdt;
- de knop **Dagroute in Google Maps**, vanaf twee adressen op die dag: de route vertrekt aan het bedrijf, volgt de
  volgorde van de planning en komt terug. Telt de dag meer stops dan Google in één route toelaat, dan staan er knoppen
  **Dagroute, deel 1**, **deel 2** enzovoort;
- de **Opmerking van de planner**: de dagopmerking die het kantoor op Ploegen bij die dag schreef.

![De planning in de app op maandag 2 november: Met Kevin De Wilde, het kenteken 1-DEM-002, de knop Dagroute in Google Maps en de Opmerking van de planner, daaronder de werkorders](../images/app-planning-dag.png "Ploeg, voertuig en dagroute"){ width="560" }

## Mee te nemen materiaal

Vanaf versie 1.4.19 staat boven de werkorders de kaart **Mee te nemen**: alles wat de ploeg die dag nodig heeft. Elk stuk
materiaal staat er één keer, met daaronder de klanten waarvoor het mee moet. Zo zet de medewerker 's ochtends alles in één
keer klaar, of de avond voordien door naar de volgende dag te bladeren.

![De planning op woensdag 23 december met de kaart Mee te nemen: Camera voor Van Damme Els en Peeters Annick, Dompelpomp voor Van Damme Els en Extra darm nodig, 90 m voor Peeters Annick, met daaronder de werkorders](../images/app-planning-materiaal.png "Mee te nemen materiaal")

- De lijst komt uit **Materiaal-opmerkingen** op de [werkorder](../werkorders.md): elke regel is een stuk materiaal. Vink op
  kantoor bij **Materiaal** aan wat mee moet, dan staat hetzelfde stuk overal gelijk geschreven en telt de app het samen.
- Is een werkorder afgerond, dan verdwijnt haar materiaal uit de lijst.
- Is er voor die dag geen materiaal ingevuld, dan staat de kaart er niet.

## Lossen

Plant het kantoor een [losbeurt](../planning.md#lossen-bij-een-verwerker) bij een verwerker, dan staat ze vanaf versie 1.4.20 als een kaart
**Lossen** tussen de werkorders, op haar plaats in de dag. De hele ploeg van die dag ziet ze.

![De planning met de kaart Lossen: Demo Waterzuivering nv, de voorziene tijd, de medewerker, de instructie, een link, het adres met Route en de knop Gelost](../images/app-planning-lossen.png "Een losbeurt")

- Op de kaart staan de verwerker, de voorziene tijd, de instructie van het kantoor en de links die erbij horen. Een tik op een link opent de
  pagina in de browser. **Route** opent de weg naar de verwerker.
- Is er gelost, dan tikt de medewerker op **Gelost**. De kaart wordt groen, met het uur, en het kantoor ziet het op het planbord. De knop staat
  er vanaf de dag zelf.
- Was het een vergissing, dan zet **Toch niet gelost** het terug.
- Zonder bereik werkt het ook: de app verstuurt het later, met het uur van de tik.

De **Dagroute in Google Maps** rijdt langs de verwerker, op de plaats van de losbeurt in de dag.

## Blokken en verlof

Naast de werkorders toont de planning ook wat het kantoor op het [planbord](../planning.md) zette zonder werkorder:

- een **vrij blok**, zoals een opleiding of een afspraak in de garage, met het tijdsdeel, de voorziene tijd of **Hele dag**;
- het **verlof** van de medewerker zelf, bovenaan in een rode kaart met **Afwezig**: de soort, "halve dag" op de
  eerste dag van een halve dag, en de omschrijving, zoals op het planbord.

Een blok of verlof opent geen werkorder. Verlof wijzigt het kantoor op de fiche van de medewerker; de medewerker vraagt
het aan via **Verlof** in het menu van de app.

## Een andere dag

Met de pijltjes naast de datum bladert de medewerker naar de vorige of de volgende dag, en met **Vandaag** keert hij
terug.

## Een nieuwe werkorder

Met **Nieuwe werkorder** onderaan maakt de medewerker zelf een werkorder aan, voor zichzelf of een collega. Zie
[Een werkorder aanmaken](werkorder-aanmaken.md). Hebt u ook het recht **Werkorders bewerken**, dan opent de knop vanaf versie 1.3.1
het [formulier voor kantoor](kantoor-werkorders.md#een-nieuwe-werkorder), waarmee u ook een nieuwe klant aanmaakt.

## De werkorder openen

Een tik op een kaart opent de werkorder. Op een tablet staan de planning en de gekozen werkorder naast elkaar; op een
telefoon opent de werkorder in een eigen scherm.

Bovenaan de werkorder staan de klant, het adres met **Route**, **Bellen** voor het telefoonnummer (het vaste nummer en de gsm, als ze allebei ingevuld zijn), en wat er moet
gebeuren: **Opdracht**, **Instructie**, **Materiaal** en **Opmerking**, als ze ingevuld zijn. Wat de medewerker op de
werkorder doet, leest u in [De werkorder](werkorder.md).

## Zie ook

- [Aan de slag met de app](aan-de-slag.md)
- [Planning](../planning.md) op kantoor: wie welk werk krijgt
