---
description: "De app van CleanOps voor kantoor: de zaak onderweg opvolgen, van planning tot afwezigheden, en een werkorder noteren. Met de rechten van uw rol."
---

# De app voor kantoor

Met de app CleanOps volgt wie op kantoor werkt de zaak ook onderweg op. Is de offerte voor een klant al aanvaard? Wie is
er vandaag afwezig? Staat de werkorder van vanmorgen al op uitgevoerd? U leest het in de app, met dezelfde cijfers als in
CleanOps op de computer.

De app voor kantoor is **vooral om te lezen**. Eén ding kunt u er vanaf versie 1.3.0 ook doen, als uw rol het toelaat: een
[werkorder noteren en inplannen](kantoor-werkorders.md#een-nieuwe-werkorder), bijvoorbeeld terwijl de klant aan de lijn is. Een
factuur maken of een verlofaanvraag goedkeuren doet u in CleanOps op de computer.

| Wat | Waar |
|---|---|
| De cijfers en lijsten van het dashboard | [Het overzicht](#het-overzicht) op deze pagina |
| Het planbord per week | [Weekplanning](weekplanning.md) |
| Een werkorder zoeken en openen | [Werkorders](kantoor-werkorders.md) |
| Een nieuwe werkorder noteren | [Een nieuwe werkorder](kantoor-werkorders.md#een-nieuwe-werkorder) |
| Werk zonder datum inplannen | [Nog in te plannen](weekplanning.md#nog-in-te-plannen) |
| Facturen, offertes en openstaande posten | [Facturen, offertes en openstaande posten](kantoor-verkoop.md) |
| Klanten en leveranciers, met hun saldo | [Klanten en leveranciers](kantoor-relaties.md) |
| Peppol-documenten en aankoopfacturen | [Aankoop](kantoor-aankoop.md) |
| Wie vandaag afwezig is en de verlofaanvragen | [Afwezigheden](afwezigheden.md) |

## Toegang

U meldt zich in de app aan met **uw e-mailadres en hetzelfde wachtwoord** als in CleanOps op de computer.

Kreeg u een tijdelijk wachtwoord van uw beheerder, meld u dan eerst één keer aan in CleanOps op de computer en kies er zelf een.
Pas daarna kunt u zich aanmelden in de app.

Toegang tot de app staat niet vanzelf open voor iedere gebruiker: een login op een telefoon is een grotere deur dan een
login op kantoor. **Wie medewerkers mag bewerken, zet de toegang per persoon aan** onder
[Platformbeheer › App-toegang](../medewerkers.md#app-toegang-voor-kantoor). Wordt ze ingetrokken, dan meldt de app die
persoon af bij het volgende scherm dat ze opent.

Werkt u zelf ook mee op de baan, koppel dan uw login aan uw medewerker: op zijn fiche, met
[Kantooraccount koppelen…](../medewerkers.md#een-kantooraccount-koppelen). De app opent dan op uw planning van vandaag,
zoals bij elke medewerker, en het **Overzicht** en de schermen voor kantoor staan erbij in het menu.

## Wat u ziet

De app toont **wat uw rol in CleanOps toont**. Mag u op de computer de facturen niet zien, dan staat **Facturen** ook niet
in het menu van de app. Er is geen apart recht voor de app: wat u aanpast in [Rollen](../beheer/rollen.md), geldt in de
app bij de volgende aanmelding, en uiterlijk na een uur.

Zette uw bedrijf een functie uit in [Platformbeheer › Functies](../beheer/functies.md), dan ontbreekt ze ook in de app.

| Menu | Op de computer | Recht |
|---|---|---|
| Overzicht | Het dashboard | Elke tegel en lijst volgt het recht van het scherm waar ze naartoe leidt |
| Weekplanning | [Planning](../planning.md) | Planning |
| Werkorders | [Werkorders](../werkorders.md) | Werkorders |
| Facturen | [Facturen](../facturen.md) | Facturen |
| Offertes | [Offertes](../offertes.md) | Offertes |
| Openstaande posten | [Openstaande posten](../openstaande-posten.md) | Openstaande posten |
| Klanten | [Klanten](../klanten.md) | Klanten (het saldo en de facturen met het recht daarop) |
| Leveranciers | [Leveranciers](../leveranciers.md) | Leveranciers (het saldo met het recht Aankoop) |
| Peppol ontvangen, Aankoopfacturen | [Binnengekomen documenten](../binnengekomen-documenten.md), [Aankoopfacturen](../aankoopfacturen.md) | Aankoop |
| Afwezigheden | [Verlofaanvragen](../verlofaanvragen.md) | Verlofaanvragen |

Onderaan het menu staan **Profiel** en **Afmelden**, zoals bij elke medewerker (zie
[Aan de slag](aan-de-slag.md#het-profiel)).

![Het menu van de app voor kantoor op een tablet: Demo kantoor met zijn e-mailadres, daaronder Overzicht, Weekplanning, Werkorders, Facturen, Offertes, Openstaande posten, Klanten, Leveranciers, Peppol ontvangen, Aankoopfacturen, Afwezigheden en Profiel, en onderaan Afmelden](../images/app-kantoor-menu.png "Het menu voor kantoor"){ width="560" }

## Het overzicht

Het **Overzicht** is het startscherm voor kantoor. Het toont het dashboard van CleanOps, in dezelfde woorden en met
dezelfde cijfers. Op een tablet staan de cijfers en *Vandaag & werk* links en *Vraagt aandacht* rechts; op een telefoon
staat alles onder elkaar.

![Het Overzicht op een tablet: links de vier geldtegels en Vandaag & werk met de werkorders die nog niet ingepland zijn en die te factureren zijn, rechts Vraagt aandacht met een offerte op te volgen en twee cameraverslagen te maken](../images/app-kantoor-overzicht.png "Het overzicht"){ width="560" }

- **De geldtegels**: *vervallen bij klanten*, *gefactureerd deze maand (excl. btw)*, *ontvangen van klanten deze maand* en
  *te betalen aan leveranciers*. U ziet enkel de tegels waarvoor uw rol het recht heeft.
- **Vandaag & werk**: *Op de planning vandaag*, *Nog in te plannen* (vóór versie 1.3.0: *Nog niet ingepland*), *Werkorders te factureren* en *Afwezig vandaag*.
- **Vraagt aandacht**: *Toe aan een volgende rappel*, *Offertes op te volgen*, *Cameraverslagen te maken*, *Datum zonder medewerker* (vanaf versie 1.3.0), *Voertuigen te
  keuren* en *Vervallen posten leveranciers*. Het aantal staat in het oranje zodra er iets is, in het rood als het om
  vervallen geld gaat.

Elke lijst toont eerst enkele regels. Met **Toon nog** klapt ze verder open; staan er meer dan de app toont, dan zegt ze
hoeveel er nog op het web staan. Een tik op een werkorder, een offerte of een factuur opent die in de app, als uw rol het
recht heeft op die lijst.

Bovenaan staat vanaf versie 1.4.23 wanneer de cijfers opgehaald zijn, bijvoorbeeld *Bijgewerkt om 10:15*. Dat staat ook bij de
[weekplanning](weekplanning.md). Trek het scherm naar beneden om het te verversen.

## Veelgestelde vragen

**Ik kan me niet aanmelden in de app.**
De app is voor een kantoorgebruiker enkel open als iemand de toegang voor u aanzette: onder **Platformbeheer ›
App-toegang**, of door uw login aan uw medewerker te koppelen. Maak uzelf **geen tweede account** als medewerker: dat
werkt enkel in de app en niet op de computer. Deelt u uw e-mailadres met een andere gebruiker, dan kan de app u niet
herkennen: elke gebruiker heeft een eigen adres nodig.

**Een scherm staat niet in mijn menu.**
Dan heeft uw rol het recht op dat scherm niet, of uw bedrijf zette de functie uit. Dat is in de app hetzelfde als op de
computer.

**Ik zie een cijfer dat niet overeenkomt met de computer.**
Ververs het scherm door het naar beneden te trekken. Houdt uw bedrijf de gegevens nog in de vorige toepassing bij, dan
tonen de app en CleanOps allebei de stand van de laatste overzetting.

**Ik wil een factuur aanpassen of een verlofaanvraag goedkeuren.**
Dat kan niet in de app. Doe het in CleanOps op de computer.

## Zie ook

- [Aan de slag met de app](aan-de-slag.md)
- [Rollen](../beheer/rollen.md)
- [Functies](../beheer/functies.md)
